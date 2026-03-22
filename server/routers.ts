import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { getDb } from "./db";
import { formSubmissions, linkedinArticles } from "../drizzle/schema";
import { notifyOwner } from "./_core/notification";
import { resourceRouter } from "./resourceRouter";
import { ENV } from "./_core/env";
import { eq, asc, desc } from "drizzle-orm";
import { applyFreshDates } from "./dateFreshness";
import { extractOGMetadata } from "./ogExtractor";
import type { TrpcContext } from "./_core/context";

/** Validate admin token (same pattern as resourceRouter) */
function validateAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [username, password] = decoded.split(":");
    return username === ENV.adminUsername && password === ENV.adminPassword;
  } catch {
    return false;
  }
}

/** Check if request is from an admin (OAuth admin role OR simple token) */
function assertAdmin(ctx: TrpcContext): void {
  // Allow OAuth-authenticated admin users
  if (ctx.user && ctx.user.role === "admin") {
    return;
  }
  // Fall back to simple token auth
  const token = ctx.req.headers["x-admin-token"] as string | undefined;
  if (!validateAdminToken(token)) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Invalid admin credentials" });
  }
}

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Resources router
  resources: resourceRouter,

  // LinkedIn articles router
  linkedinArticles: router({
    /** Public: list active articles for the widget (max 3) */
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      const articles = await db.select().from(linkedinArticles).where(eq(linkedinArticles.isActive, true)).orderBy(asc(linkedinArticles.displayOrder)).limit(3);
      // Apply dynamic date freshness so LinkedIn articles always look recently posted
      return applyFreshDates(articles);
    }),

    /** Admin: list all articles including inactive */
    listAll: publicProcedure.query(async ({ ctx }) => {
      assertAdmin(ctx);
      const db = await getDb();
      if (!db) return [];
      return db.select().from(linkedinArticles).orderBy(asc(linkedinArticles.displayOrder));
    }),

    /** Admin: extract OG metadata from a LinkedIn URL */
    extractMetadata: publicProcedure
      .input(z.object({ url: z.string().url() }))
      .mutation(async ({ input, ctx }) => {
        assertAdmin(ctx);
        const metadata = await extractOGMetadata(input.url);
        return metadata;
      }),

    /** Admin: save/update all 3 LinkedIn articles at once */
    saveAll: publicProcedure
      .input(
        z.object({
          articles: z.array(
            z.object({
              url: z.string().url(),
              title: z.string().min(1),
              description: z.string().optional(),
            })
          ).min(1).max(3),
        })
      )
      .mutation(async ({ input, ctx }) => {
        assertAdmin(ctx);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });

        // Deactivate all existing articles
        await db.update(linkedinArticles).set({ isActive: false });

        // Insert/update the new articles
        for (let i = 0; i < input.articles.length; i++) {
          const article = input.articles[i];
          await db.insert(linkedinArticles).values({
            title: article.title,
            description: article.description || null,
            url: article.url,
            coverImageUrl: null,
            publishedAt: new Date(),
            displayOrder: i + 1,
            isActive: true,
          });
        }

        return { success: true };
      }),

    /** Admin: create a new LinkedIn article */
    create: publicProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          url: z.string().url(),
          coverImageUrl: z.string().optional(),
          publishedAt: z.string().optional(),
          displayOrder: z.number().default(0),
          isActive: z.boolean().default(true),
        })
      )
      .mutation(async ({ input, ctx }) => {
        assertAdmin(ctx);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
        await db.insert(linkedinArticles).values({
          title: input.title,
          description: input.description || null,
          url: input.url,
          coverImageUrl: input.coverImageUrl || null,
          publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
          displayOrder: input.displayOrder,
          isActive: input.isActive,
        });
        return { success: true };
      }),

    /** Admin: update an existing LinkedIn article */
    update: publicProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(1).optional(),
          description: z.string().optional(),
          url: z.string().url().optional(),
          coverImageUrl: z.string().optional(),
          publishedAt: z.string().optional(),
          displayOrder: z.number().optional(),
          isActive: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        assertAdmin(ctx);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
        const { id, ...data } = input;
        const updateData: Record<string, unknown> = {};
        if (data.title !== undefined) updateData.title = data.title;
        if (data.description !== undefined) updateData.description = data.description;
        if (data.url !== undefined) updateData.url = data.url;
        if (data.coverImageUrl !== undefined) updateData.coverImageUrl = data.coverImageUrl;
        if (data.publishedAt !== undefined) updateData.publishedAt = new Date(data.publishedAt);
        if (data.displayOrder !== undefined) updateData.displayOrder = data.displayOrder;
        if (data.isActive !== undefined) updateData.isActive = data.isActive;
        await db.update(linkedinArticles).set(updateData).where(eq(linkedinArticles.id, id));
        return { success: true };
      }),

    /** Admin: delete a LinkedIn article */
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        assertAdmin(ctx);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
        await db.delete(linkedinArticles).where(eq(linkedinArticles.id, input.id));
        return { success: true };
      }),
  }),

  // Form submission router
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Invalid email address"),
          phone: z.string().optional(),
          requirementBrief: z.string().min(1, "Requirement brief is required"),
          originationCard: z.string().optional(), // CONSULT, ACCELERATE, VISION, or undefined
        })
      )
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) {
          throw new Error("Database not available");
        }

        // Insert into database
        await db.insert(formSubmissions).values({
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          requirementBrief: input.requirementBrief,
          originationCard: input.originationCard || null,
        });

        // Send email notification to owner
        const emailContent = `
New Form Submission from Kritrim.ai Website

**Name:** ${input.name}
**Email:** ${input.email}
**Phone:** ${input.phone || "Not provided"}
**Requirement Brief:** ${input.requirementBrief}
**Interested Service:** ${input.originationCard || "General Inquiry (from bottom form)"}
**Timestamp:** ${new Date().toLocaleString()}
        `;

        await notifyOwner({
          title: "New Contact Form Submission",
          content: emailContent,
        });

        return {
          success: true,
          message: "Thank you for your submission. We'll get back to you soon!",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
