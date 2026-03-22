import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { supabaseUpload, supabaseDelete } from "./supabaseStorage";
import { ENV } from "./_core/env";
import {
  createResource,
  getAllResources,
  getPublishedResources,
  getResourceBySlug,
  getResourceById,
  getRelatedResources,
  updateResource,
  deleteResource,
  incrementViewCount,
  incrementDownloadCount,
  generateSlug,
} from "./resourceDb";
import { applyFreshDates } from "./dateFreshness";

/**
 * Simple admin auth - validates credentials and returns a token.
 * The token is just a base64 of "username:password" checked on each request.
 */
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

/** Admin-gated procedure: accepts either simple token auth OR OAuth admin role */
const simpleAdminProcedure = publicProcedure.use(async (opts) => {
  // Allow OAuth-authenticated admin users
  if (opts.ctx.user && opts.ctx.user.role === "admin") {
    return opts.next({ ctx: opts.ctx });
  }
  // Fall back to simple token auth
  const token = opts.ctx.req.headers["x-admin-token"] as string | undefined;
  if (!validateAdminToken(token)) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Invalid admin credentials" });
  }
  return opts.next({ ctx: opts.ctx });
});

export const resourceRouter = router({
  // ===== PUBLIC PROCEDURES =====

  /** Admin login - validates credentials and returns a token */
  adminLogin: publicProcedure
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
      })
    )
    .mutation(({ input }) => {
      if (
        input.username === ENV.adminUsername &&
        input.password === ENV.adminPassword
      ) {
        const token = Buffer.from(`${input.username}:${input.password}`).toString("base64");
        return { success: true, token };
      }
      throw new TRPCError({ code: "FORBIDDEN", message: "Invalid credentials" });
    }),

  /** Get all published resources (with optional category filter) */
  listPublished: publicProcedure
    .input(
      z
        .object({
          category: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const resources = await getPublishedResources(input?.category);
      // Apply dynamic date freshness: resources come sorted newest-first (desc publishedAt)
      return applyFreshDates(resources);
    }),

  /** Get a single resource by slug (public detail page) */
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const resource = await getResourceBySlug(input.slug);
      if (!resource || resource.status !== "published") {
        return null;
      }
      // Increment view count asynchronously
      incrementViewCount(resource.id).catch(() => {});
      return resource;
    }),

  /** Get related resources by category (excluding current) */
  related: publicProcedure
    .input(z.object({ id: z.number(), category: z.string() }))
    .query(async ({ input }) => {
      const related = await getRelatedResources(input.id, input.category, 3);
      return applyFreshDates(related);
    }),

  /** Track a download */
  trackDownload: publicProcedure
    .input(z.object({ slug: z.string() }))
    .mutation(async ({ input }) => {
      const resource = await getResourceBySlug(input.slug);
      if (resource) {
        await incrementDownloadCount(resource.id);
      }
      return { success: true };
    }),

  // ===== ADMIN PROCEDURES (simple token auth) =====

  /** Get all resources including drafts (admin) */
  listAll: simpleAdminProcedure.query(async () => {
    return getAllResources();
  }),

  /** Get a single resource by ID (admin) */
  getById: simpleAdminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getResourceById(input.id);
    }),

  /** Create a new resource */
  create: simpleAdminProcedure
    .input(
      z.object({
        title: z.string().min(1, "Title is required"),
        description: z.string().min(1, "Description is required"),
        content: z.string().optional(),
        category: z.enum(["whitepaper", "case_study", "guide", "blog_post"]),
        contentType: z
          .enum(["writeup", "post", "demo", "video", "infographic", "whitepaper"])
          .default("writeup"),
        status: z.enum(["draft", "published"]).default("draft"),
        author: z.string().optional(),
        tags: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const slug = await generateSlug(input.title);
      await createResource({
        ...input,
        slug,
        publishedAt: input.status === "published" ? new Date() : null,
      });
      return { success: true, slug };
    }),

  /** Update an existing resource */
  update: simpleAdminProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        description: z.string().min(1).optional(),
        content: z.string().optional(),
        category: z
          .enum(["whitepaper", "case_study", "guide", "blog_post"])
          .optional(),
        contentType: z
          .enum(["writeup", "post", "demo", "video", "infographic", "whitepaper"])
          .optional(),
        status: z.enum(["draft", "published"]).optional(),
        author: z.string().optional(),
        tags: z.string().optional(),
        fileUrl: z.string().optional(),
        fileName: z.string().optional(),
        fileMimeType: z.string().optional(),
        thumbnailUrl: z.string().optional(),
        isFeatured: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      const existing = await getResourceById(id);
      if (!existing) throw new Error("Resource not found");

      // If publishing for the first time, set publishedAt
      if (data.status === "published" && existing.status === "draft") {
        (data as Record<string, unknown>).publishedAt = new Date();
      }

      // If title changed, regenerate slug
      if (data.title && data.title !== existing.title) {
        (data as Record<string, unknown>).slug = await generateSlug(data.title);
      }

      await updateResource(id, data);
      return { success: true };
    }),

  /** Delete a resource */
  delete: simpleAdminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const resource = await getResourceById(input.id);
      if (!resource) throw new Error("Resource not found");

      // Delete associated files from Supabase if they exist
      if (resource.fileUrl) {
        try {
          const filePath = extractSupabasePath(resource.fileUrl);
          if (filePath) await supabaseDelete(filePath);
        } catch (e) {
          console.warn("Failed to delete file from Supabase:", e);
        }
      }
      if (resource.thumbnailUrl) {
        try {
          const thumbPath = extractSupabasePath(resource.thumbnailUrl);
          if (thumbPath) await supabaseDelete(thumbPath);
        } catch (e) {
          console.warn("Failed to delete thumbnail from Supabase:", e);
        }
      }

      await deleteResource(input.id);
      return { success: true };
    }),

  /** Upload a file to Supabase storage */
  uploadFile: simpleAdminProcedure
    .input(
      z.object({
        resourceId: z.number(),
        fileType: z.enum(["file", "thumbnail"]),
        fileName: z.string(),
        contentType: z.string(),
        fileData: z.string(), // base64 encoded
      })
    )
    .mutation(async ({ input }) => {
      const buffer = Buffer.from(input.fileData, "base64");
      const timestamp = Date.now();
      const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath =
        input.fileType === "thumbnail"
          ? `thumbnails/${timestamp}-${safeName}`
          : `files/${timestamp}-${safeName}`;

      const { publicUrl } = await supabaseUpload(
        storagePath,
        buffer,
        input.contentType
      );

      // Update the resource record
      if (input.fileType === "thumbnail") {
        await updateResource(input.resourceId, { thumbnailUrl: publicUrl });
      } else {
        await updateResource(input.resourceId, {
          fileUrl: publicUrl,
          fileName: input.fileName,
          fileMimeType: input.contentType,
        });
      }

      return { success: true, url: publicUrl };
    }),
});

/**
 * Extract the storage path from a Supabase public URL
 */
function extractSupabasePath(url: string): string | null {
  const match = url.match(/\/kritrim-resources\/(.+)$/);
  return match ? match[1] : null;
}
