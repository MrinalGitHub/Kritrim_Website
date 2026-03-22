import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Form submissions table for contact/inquiry form
export const formSubmissions = mysqlTable("formSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  requirementBrief: text("requirementBrief").notNull(),
  originationCard: varchar("originationCard", { length: 50 }), // Tracks which service card generated the lead: CONSULT, ACCELERATE, VISION, or null
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FormSubmission = typeof formSubmissions.$inferSelect;
export type InsertFormSubmission = typeof formSubmissions.$inferInsert;

// Resources table for blog posts, whitepapers, case studies, guides
export const resources = mysqlTable("resources", {
  id: int("id").autoincrement().primaryKey(),
  /** URL-friendly slug for shareable public URLs (e.g., /resources/ai-strategy-whitepaper) */
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  description: text("description").notNull(),
  /** Rich text content body (HTML or markdown) */
  content: text("content"),
  category: mysqlEnum("category", ["whitepaper", "case_study", "guide", "blog_post"]).notNull(),
  /** Content type determines how the resource is rendered and previewed */
  contentType: mysqlEnum("contentType", ["writeup", "post", "demo", "video", "infographic", "whitepaper"]).default("writeup").notNull(),
  /** Publication status */
  status: mysqlEnum("status", ["draft", "published"]).default("draft").notNull(),
  /** Supabase storage URL for the main file (PDF, video, etc.) */
  fileUrl: text("fileUrl"),
  /** Original filename for display */
  fileName: varchar("fileName", { length: 500 }),
  /** MIME type of the uploaded file */
  fileMimeType: varchar("fileMimeType", { length: 100 }),
  /** Supabase storage URL for thumbnail image */
  thumbnailUrl: text("thumbnailUrl"),
  /** Author name */
  author: varchar("author", { length: 255 }),
  /** Tags for filtering (comma-separated) */
  tags: text("tags"),
  /** View count for analytics */
  viewCount: int("viewCount").default(0).notNull(),
  /** Download count for analytics */
  downloadCount: int("downloadCount").default(0).notNull(),
  /** Whether this resource is featured as Editor's Pick */
  isFeatured: boolean("isFeatured").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  /** When the resource was published */
  publishedAt: timestamp("publishedAt"),
});

export type Resource = typeof resources.$inferSelect;
export type InsertResource = typeof resources.$inferInsert;

// LinkedIn articles table for Recent Posts widget
export const linkedinArticles = mysqlTable("linkedinArticles", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  /** Short description / content brief extracted from OG metadata */
  description: text("description"),
  url: text("url").notNull(),
  coverImageUrl: text("coverImageUrl"),
  publishedAt: timestamp("publishedAt"),
  /** Display order (lower = shown first) */
  displayOrder: int("displayOrder").default(0).notNull(),
  /** Whether to show this article in the widget */
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LinkedinArticle = typeof linkedinArticles.$inferSelect;
export type InsertLinkedinArticle = typeof linkedinArticles.$inferInsert;