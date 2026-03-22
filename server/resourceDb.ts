import { eq, desc, and, ne, sql } from "drizzle-orm";
import { resources, type Resource, type InsertResource } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a new resource
 */
export async function createResource(data: InsertResource): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(resources).values(data);
}

/**
 * Get all resources (admin view - includes drafts)
 */
export async function getAllResources(): Promise<Resource[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(resources).orderBy(desc(resources.createdAt));
}

/**
 * Get only published resources (public view)
 */
export async function getPublishedResources(category?: string): Promise<Resource[]> {
  const db = await getDb();
  if (!db) return [];

  if (category && category !== "all") {
    return db
      .select()
      .from(resources)
      .where(
        and(
          eq(resources.status, "published"),
          eq(resources.category, category as "whitepaper" | "case_study" | "guide" | "blog_post")
        )
      )
      .orderBy(desc(resources.publishedAt));
  }

  return db
    .select()
    .from(resources)
    .where(eq(resources.status, "published"))
    .orderBy(desc(resources.publishedAt));
}

/**
 * Get a single resource by slug (public)
 */
export async function getResourceBySlug(slug: string): Promise<Resource | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(resources).where(eq(resources.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get a single resource by ID (admin)
 */
export async function getResourceById(id: number): Promise<Resource | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(resources).where(eq(resources.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update a resource
 */
export async function updateResource(
  id: number,
  data: Partial<InsertResource>
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(resources).set(data).where(eq(resources.id, id));
}

/**
 * Delete a resource
 */
export async function deleteResource(id: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(resources).where(eq(resources.id, id));
}

/**
 * Increment view count
 */
export async function incrementViewCount(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db
    .update(resources)
    .set({ viewCount: sql`${resources.viewCount} + 1` })
    .where(eq(resources.id, id));
}

/**
 * Increment download count
 */
export async function incrementDownloadCount(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db
    .update(resources)
    .set({ downloadCount: sql`${resources.downloadCount} + 1` })
    .where(eq(resources.id, id));
}

/**
 * Get related resources: same category, excluding the current resource, limited to 3
 */
export async function getRelatedResources(
  currentId: number,
  category: string,
  limit: number = 3
): Promise<Resource[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(resources)
    .where(
      and(
        eq(resources.status, "published"),
        eq(resources.category, category as "whitepaper" | "case_study" | "guide" | "blog_post"),
        ne(resources.id, currentId)
      )
    )
    .orderBy(desc(resources.publishedAt))
    .limit(limit);
}

/**
 * Generate a unique slug from a title
 */
export async function generateSlug(title: string): Promise<string> {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 200);

  const db = await getDb();
  if (!db) return base;

  // Check if slug exists, append number if needed
  let slug = base;
  let counter = 1;
  while (true) {
    const existing = await db
      .select()
      .from(resources)
      .where(eq(resources.slug, slug))
      .limit(1);
    if (existing.length === 0) break;
    slug = `${base}-${counter}`;
    counter++;
  }
  return slug;
}
