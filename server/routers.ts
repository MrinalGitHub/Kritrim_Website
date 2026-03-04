import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { formSubmissions } from "../drizzle/schema";
import { notifyOwner } from "./_core/notification";
import { resourceRouter } from "./resourceRouter";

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
