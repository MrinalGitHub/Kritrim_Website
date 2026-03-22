import { describe, it, expect, afterAll } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import { linkedinArticles } from "../drizzle/schema";
import { eq } from "drizzle-orm";

// Helper: create a caller with admin token
function createAdminCaller() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "P@gguKunju1";
  const token = Buffer.from(`${username}:${password}`).toString("base64");

  return appRouter.createCaller({
    user: null,
    req: { headers: { "x-admin-token": token } } as any,
    res: {} as any,
  });
}

// Helper: create a caller without admin token (public)
function createPublicCaller() {
  return appRouter.createCaller({
    user: null,
    req: { headers: {} } as any,
    res: {} as any,
  });
}

// Track IDs of test-created articles for cleanup
const testArticleIds: number[] = [];

afterAll(async () => {
  const db = await getDb();
  if (db && testArticleIds.length > 0) {
    for (const id of testArticleIds) {
      await db.delete(linkedinArticles).where(eq(linkedinArticles.id, id)).catch(() => {});
    }
  }
});

describe("linkedinArticles", () => {
  describe("list (public)", () => {
    it("should return active articles ordered by displayOrder", async () => {
      const caller = createPublicCaller();
      const result = await caller.linkedinArticles.list();

      expect(Array.isArray(result)).toBe(true);
      // Should return at most 3 articles
      expect(result.length).toBeLessThanOrEqual(3);

      // All returned articles should be active
      for (const article of result) {
        expect(article.isActive).toBe(true);
      }

      // Should be ordered by displayOrder (ascending)
      for (let i = 1; i < result.length; i++) {
        expect(result[i].displayOrder).toBeGreaterThanOrEqual(result[i - 1].displayOrder);
      }
    });

    it("should return articles with expected fields", async () => {
      const caller = createPublicCaller();
      const result = await caller.linkedinArticles.list();

      if (result.length > 0) {
        const article = result[0];
        expect(article).toHaveProperty("id");
        expect(article).toHaveProperty("title");
        expect(article).toHaveProperty("url");
        expect(article).toHaveProperty("coverImageUrl");
        expect(article).toHaveProperty("publishedAt");
        expect(article).toHaveProperty("displayOrder");
        expect(article).toHaveProperty("isActive");
      }
    });
  });

  describe("create (admin)", () => {
    it("should create a new LinkedIn article with admin token", async () => {
      const caller = createAdminCaller();
      const result = await caller.linkedinArticles.create({
        title: "Test Article - Vitest",
        url: "https://www.linkedin.com/pulse/test-article-vitest/",
        coverImageUrl: "https://example.com/test-cover.jpg",
        publishedAt: "2026-03-20T10:00:00.000Z",
        displayOrder: 99,
        isActive: false, // inactive so it doesn't show in public list
      });

      expect(result.success).toBe(true);

      // Find the created article to track for cleanup
      const db = await getDb();
      if (db) {
        const rows = await db
          .select()
          .from(linkedinArticles)
          .where(eq(linkedinArticles.displayOrder, 99));
        if (rows.length > 0) {
          testArticleIds.push(rows[0].id);
        }
      }
    });

    it("should reject creation without admin token", async () => {
      const caller = createPublicCaller();
      await expect(
        caller.linkedinArticles.create({
          title: "Unauthorized Article",
          url: "https://www.linkedin.com/pulse/unauthorized/",
        })
      ).rejects.toThrow("Invalid admin credentials");
    });

    it("should reject creation with invalid URL", async () => {
      const caller = createAdminCaller();
      await expect(
        caller.linkedinArticles.create({
          title: "Bad URL Article",
          url: "not-a-url",
        })
      ).rejects.toThrow();
    });
  });

  describe("update (admin)", () => {
    it("should update an existing article", async () => {
      // First, create an article to update
      const adminCaller = createAdminCaller();
      await adminCaller.linkedinArticles.create({
        title: "Update Test Article",
        url: "https://www.linkedin.com/pulse/update-test/",
        displayOrder: 98,
        isActive: false,
      });

      // Find the article
      const db = await getDb();
      if (!db) return;
      const rows = await db
        .select()
        .from(linkedinArticles)
        .where(eq(linkedinArticles.displayOrder, 98));
      expect(rows.length).toBeGreaterThan(0);
      const articleId = rows[0].id;
      testArticleIds.push(articleId);

      // Update it
      const result = await adminCaller.linkedinArticles.update({
        id: articleId,
        title: "Updated Title",
      });
      expect(result.success).toBe(true);

      // Verify the update
      const updated = await db
        .select()
        .from(linkedinArticles)
        .where(eq(linkedinArticles.id, articleId));
      expect(updated[0].title).toBe("Updated Title");
    });

    it("should reject update without admin token", async () => {
      const caller = createPublicCaller();
      await expect(
        caller.linkedinArticles.update({ id: 1, title: "Hacked" })
      ).rejects.toThrow("Invalid admin credentials");
    });
  });

  describe("delete (admin)", () => {
    it("should delete an article", async () => {
      // Create an article to delete
      const adminCaller = createAdminCaller();
      await adminCaller.linkedinArticles.create({
        title: "Delete Test Article",
        url: "https://www.linkedin.com/pulse/delete-test/",
        displayOrder: 97,
        isActive: false,
      });

      const db = await getDb();
      if (!db) return;
      const rows = await db
        .select()
        .from(linkedinArticles)
        .where(eq(linkedinArticles.displayOrder, 97));
      expect(rows.length).toBeGreaterThan(0);
      const articleId = rows[0].id;

      // Delete it
      const result = await adminCaller.linkedinArticles.delete({ id: articleId });
      expect(result.success).toBe(true);

      // Verify deletion
      const deleted = await db
        .select()
        .from(linkedinArticles)
        .where(eq(linkedinArticles.id, articleId));
      expect(deleted.length).toBe(0);
    });

    it("should reject delete without admin token", async () => {
      const caller = createPublicCaller();
      await expect(
        caller.linkedinArticles.delete({ id: 1 })
      ).rejects.toThrow("Invalid admin credentials");
    });
  });

  describe("saveAll (admin)", () => {
    it("should save multiple LinkedIn articles at once", async () => {
      const caller = createAdminCaller();
      const result = await caller.linkedinArticles.saveAll({
        articles: [
          {
            url: "https://www.linkedin.com/feed/update/urn:li:activity:test1/",
            title: "Test SaveAll Article 1",
            description: "Description for article 1",
          },
          {
            url: "https://www.linkedin.com/feed/update/urn:li:activity:test2/",
            title: "Test SaveAll Article 2",
            description: "Description for article 2",
          },
        ],
      });

      expect(result.success).toBe(true);

      // Verify the new articles are active
      const publicCaller = createPublicCaller();
      const listed = await publicCaller.linkedinArticles.list();
      expect(listed.length).toBe(2);
      expect(listed[0].title).toBe("Test SaveAll Article 1");
      expect(listed[1].title).toBe("Test SaveAll Article 2");

      // Track for cleanup
      const db = await getDb();
      if (db) {
        const rows = await db.select().from(linkedinArticles).where(eq(linkedinArticles.isActive, true));
        rows.forEach((r) => testArticleIds.push(r.id));
      }
    });

    it("should reject saveAll without admin token", async () => {
      const caller = createPublicCaller();
      await expect(
        caller.linkedinArticles.saveAll({
          articles: [{ url: "https://www.linkedin.com/test/", title: "Hack", description: "" }],
        })
      ).rejects.toThrow("Invalid admin credentials");
    });

    it("should reject saveAll with more than 3 articles", async () => {
      const caller = createAdminCaller();
      await expect(
        caller.linkedinArticles.saveAll({
          articles: [
            { url: "https://www.linkedin.com/1/", title: "A", description: "" },
            { url: "https://www.linkedin.com/2/", title: "B", description: "" },
            { url: "https://www.linkedin.com/3/", title: "C", description: "" },
            { url: "https://www.linkedin.com/4/", title: "D", description: "" },
          ],
        })
      ).rejects.toThrow();
    });
  });

  describe("extractMetadata (admin)", () => {
    it("should reject extractMetadata without admin token", async () => {
      const caller = createPublicCaller();
      await expect(
        caller.linkedinArticles.extractMetadata({ url: "https://www.linkedin.com/test/" })
      ).rejects.toThrow("Invalid admin credentials");
    });

    it("should reject extractMetadata with invalid URL", async () => {
      const caller = createAdminCaller();
      await expect(
        caller.linkedinArticles.extractMetadata({ url: "not-a-url" })
      ).rejects.toThrow();
    });
  });

  describe("listAll (admin)", () => {
    it("should return all articles including inactive ones", async () => {
      const caller = createAdminCaller();
      const result = await caller.linkedinArticles.listAll();

      expect(Array.isArray(result)).toBe(true);
      // Should include both active and inactive articles
      expect(result.length).toBeGreaterThanOrEqual(3); // At least the 3 seeded + deactivated ones
    });

    it("should reject listAll without admin token", async () => {
      const caller = createPublicCaller();
      await expect(caller.linkedinArticles.listAll()).rejects.toThrow(
        "Invalid admin credentials"
      );
    });
  });
});
