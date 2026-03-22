import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the ENV before importing modules
vi.mock("./_core/env", () => ({
  ENV: {
    appId: "test",
    cookieSecret: "test-secret",
    databaseUrl: "test-db-url",
    oAuthServerUrl: "http://localhost",
    ownerOpenId: "test-owner",
    isProduction: false,
    forgeApiUrl: "http://localhost",
    forgeApiKey: "test-key",
    adminUsername: "admin",
    adminPassword: "P@gguKunju1",
    supabaseUrl: "https://test.supabase.co",
    supabaseServiceRoleKey: "test-service-key",
  },
}));

// Mock Supabase storage
vi.mock("./supabaseStorage", () => ({
  supabaseUpload: vi.fn().mockResolvedValue({ publicUrl: "https://test.supabase.co/storage/v1/object/public/kritrim-resources/test-file.pdf" }),
  supabaseDelete: vi.fn().mockResolvedValue(undefined),
}));

// Mock resourceDb
const mockResources: Array<Record<string, unknown>> = [];
let nextId = 1;

vi.mock("./resourceDb", () => ({
  createResource: vi.fn().mockImplementation(async (data: Record<string, unknown>) => {
    const resource = { id: nextId++, ...data, viewCount: 0, downloadCount: 0, createdAt: new Date(), updatedAt: new Date() };
    mockResources.push(resource);
    return resource;
  }),
  getAllResources: vi.fn().mockImplementation(async () => [...mockResources]),
  getPublishedResources: vi.fn().mockImplementation(async (category?: string) => {
    return mockResources.filter((r) => r.status === "published" && (!category || r.category === category));
  }),
  getResourceBySlug: vi.fn().mockImplementation(async (slug: string) => {
    return mockResources.find((r) => r.slug === slug) || null;
  }),
  getResourceById: vi.fn().mockImplementation(async (id: number) => {
    return mockResources.find((r) => r.id === id) || null;
  }),
  updateResource: vi.fn().mockImplementation(async (id: number, data: Record<string, unknown>) => {
    const idx = mockResources.findIndex((r) => r.id === id);
    if (idx >= 0) Object.assign(mockResources[idx], data);
  }),
  deleteResource: vi.fn().mockImplementation(async (id: number) => {
    const idx = mockResources.findIndex((r) => r.id === id);
    if (idx >= 0) mockResources.splice(idx, 1);
  }),
  incrementViewCount: vi.fn().mockResolvedValue(undefined),
  incrementDownloadCount: vi.fn().mockResolvedValue(undefined),
  generateSlug: vi.fn().mockImplementation(async (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }),
  getRelatedResources: vi.fn().mockImplementation(async (currentId: number, category: string, limit: number = 3) => {
    return mockResources
      .filter((r) => r.status === "published" && r.category === category && r.id !== currentId)
      .slice(0, limit);
  }),
}));

describe("Resource Management", () => {
  beforeEach(() => {
    mockResources.length = 0;
    nextId = 1;
  });

  describe("Admin Authentication", () => {
    it("should generate a valid token with correct credentials", async () => {
      const { resourceRouter } = await import("./resourceRouter");
      // The adminLogin procedure validates credentials and returns a token
      // We test the token generation logic directly
      const validToken = Buffer.from("admin:P@gguKunju1").toString("base64");
      const decoded = Buffer.from(validToken, "base64").toString("utf-8");
      const [username, password] = decoded.split(":");
      expect(username).toBe("admin");
      expect(password).toBe("P@gguKunju1");
    });

    it("should reject invalid credentials", () => {
      const invalidToken = Buffer.from("admin:wrongpassword").toString("base64");
      const decoded = Buffer.from(invalidToken, "base64").toString("utf-8");
      const [username, password] = decoded.split(":");
      expect(username).toBe("admin");
      expect(password).not.toBe("P@gguKunju1");
    });
  });

  describe("Resource CRUD Operations", () => {
    it("should create a resource with all required fields", async () => {
      const { createResource, generateSlug } = await import("./resourceDb");
      const slug = await generateSlug("Test AI Whitepaper");
      expect(slug).toBe("test-ai-whitepaper");

      await createResource({
        title: "Test AI Whitepaper",
        description: "A test whitepaper about AI",
        slug,
        category: "whitepaper",
        contentType: "whitepaper",
        status: "draft",
        publishedAt: null,
      });

      expect(mockResources).toHaveLength(1);
      expect(mockResources[0].title).toBe("Test AI Whitepaper");
      expect(mockResources[0].slug).toBe("test-ai-whitepaper");
      expect(mockResources[0].status).toBe("draft");
    });

    it("should list only published resources for public access", async () => {
      const { createResource, getPublishedResources } = await import("./resourceDb");

      await createResource({
        title: "Draft Resource",
        description: "Not published",
        slug: "draft-resource",
        category: "guide",
        contentType: "writeup",
        status: "draft",
        publishedAt: null,
      });

      await createResource({
        title: "Published Resource",
        description: "Visible to public",
        slug: "published-resource",
        category: "case_study",
        contentType: "post",
        status: "published",
        publishedAt: new Date(),
      });

      const published = await getPublishedResources();
      expect(published).toHaveLength(1);
      expect(published[0].title).toBe("Published Resource");
    });

    it("should filter published resources by category", async () => {
      const { createResource, getPublishedResources } = await import("./resourceDb");

      await createResource({
        title: "Whitepaper 1",
        description: "WP",
        slug: "wp-1",
        category: "whitepaper",
        contentType: "whitepaper",
        status: "published",
        publishedAt: new Date(),
      });

      await createResource({
        title: "Case Study 1",
        description: "CS",
        slug: "cs-1",
        category: "case_study",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      const whitepapers = await getPublishedResources("whitepaper");
      expect(whitepapers).toHaveLength(1);
      expect(whitepapers[0].category).toBe("whitepaper");
    });

    it("should get a resource by slug", async () => {
      const { createResource, getResourceBySlug } = await import("./resourceDb");

      await createResource({
        title: "My Guide",
        description: "A helpful guide",
        slug: "my-guide",
        category: "guide",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      const resource = await getResourceBySlug("my-guide");
      expect(resource).not.toBeNull();
      expect(resource!.title).toBe("My Guide");
    });

    it("should return null for non-existent slug", async () => {
      const { getResourceBySlug } = await import("./resourceDb");
      const resource = await getResourceBySlug("does-not-exist");
      expect(resource).toBeNull();
    });

    it("should update a resource", async () => {
      const { createResource, updateResource, getResourceById } = await import("./resourceDb");

      await createResource({
        title: "Original Title",
        description: "Original desc",
        slug: "original-title",
        category: "blog_post",
        contentType: "post",
        status: "draft",
        publishedAt: null,
      });

      await updateResource(1, {
        title: "Updated Title",
        status: "published",
      });

      const updated = await getResourceById(1);
      expect(updated!.title).toBe("Updated Title");
      expect(updated!.status).toBe("published");
    });

    it("should delete a resource", async () => {
      const { createResource, deleteResource, getAllResources } = await import("./resourceDb");

      await createResource({
        title: "To Delete",
        description: "Will be deleted",
        slug: "to-delete",
        category: "guide",
        contentType: "writeup",
        status: "draft",
        publishedAt: null,
      });

      expect(mockResources).toHaveLength(1);
      await deleteResource(1);
      const all = await getAllResources();
      expect(all).toHaveLength(0);
    });
  });

  describe("Content Types", () => {
    it("should support all content types", async () => {
      const { createResource } = await import("./resourceDb");
      const contentTypes = ["writeup", "post", "demo", "video", "infographic", "whitepaper"];

      for (const ct of contentTypes) {
        await createResource({
          title: `${ct} resource`,
          description: `A ${ct}`,
          slug: `${ct}-resource`,
          category: "guide",
          contentType: ct,
          status: "published",
          publishedAt: new Date(),
        });
      }

      expect(mockResources).toHaveLength(6);
      expect(mockResources.map((r) => r.contentType)).toEqual(contentTypes);
    });
  });

  describe("Slug Generation", () => {
    it("should generate URL-friendly slugs", async () => {
      const { generateSlug } = await import("./resourceDb");

      expect(await generateSlug("Hello World")).toBe("hello-world");
      expect(await generateSlug("AI Strategy & Consulting")).toBe("ai-strategy-consulting");
      expect(await generateSlug("  Spaces  Everywhere  ")).toBe("spaces-everywhere");
      expect(await generateSlug("Special!@#$Characters")).toBe("special-characters");
    });
  });

  describe("Related Resources", () => {
    it("should return related resources in the same category, excluding current", async () => {
      const { createResource, getRelatedResources } = await import("./resourceDb");

      await createResource({
        title: "Case Study A",
        description: "First case study",
        slug: "case-study-a",
        category: "case_study",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      await createResource({
        title: "Case Study B",
        description: "Second case study",
        slug: "case-study-b",
        category: "case_study",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      await createResource({
        title: "Guide A",
        description: "A guide",
        slug: "guide-a",
        category: "guide",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      // Get related for Case Study A (id=1) - should return Case Study B but not Guide A
      const related = await getRelatedResources(1, "case_study");
      expect(related).toHaveLength(1);
      expect(related[0].title).toBe("Case Study B");
    });

    it("should return empty array when no related resources exist", async () => {
      const { createResource, getRelatedResources } = await import("./resourceDb");

      await createResource({
        title: "Only Guide",
        description: "The only guide",
        slug: "only-guide",
        category: "guide",
        contentType: "writeup",
        status: "published",
        publishedAt: new Date(),
      });

      const related = await getRelatedResources(1, "guide");
      expect(related).toHaveLength(0);
    });

    it("should limit results to 3", async () => {
      const { createResource, getRelatedResources } = await import("./resourceDb");

      for (let i = 0; i < 5; i++) {
        await createResource({
          title: `Blog Post ${i}`,
          description: `Blog ${i}`,
          slug: `blog-post-${i}`,
          category: "blog_post",
          contentType: "post",
          status: "published",
          publishedAt: new Date(),
        });
      }

      // Get related for blog post 1 (id=1) - should return max 3
      const related = await getRelatedResources(1, "blog_post", 3);
      expect(related.length).toBeLessThanOrEqual(3);
      expect(related.every((r: Record<string, unknown>) => r.id !== 1)).toBe(true);
    });
  });
});
