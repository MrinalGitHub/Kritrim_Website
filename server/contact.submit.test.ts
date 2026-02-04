import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import { getDb } from "./db";
import { formSubmissions } from "../drizzle/schema";
import { eq } from "drizzle-orm";

describe("contact.submit", () => {
  let testEmail: string;

  beforeAll(() => {
    // Generate unique email for this test run
    testEmail = `test-${Date.now()}@example.com`;
  });

  afterAll(async () => {
    // Clean up test data
    const db = await getDb();
    if (db) {
      await db.delete(formSubmissions).where(eq(formSubmissions.email, testEmail));
    }
  });

  it("should successfully submit a contact form with all fields", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.contact.submit({
      name: "Test User",
      email: testEmail,
      phone: "+91 9876543210",
      requirementBrief: "I need help with AI implementation for my business.",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Thank you");

    // Verify data was inserted into database
    const db = await getDb();
    expect(db).toBeTruthy();

    if (db) {
      const submissions = await db
        .select()
        .from(formSubmissions)
        .where(eq(formSubmissions.email, testEmail));

      expect(submissions).toHaveLength(1);
      expect(submissions[0].name).toBe("Test User");
      expect(submissions[0].email).toBe(testEmail);
      expect(submissions[0].phone).toBe("+91 9876543210");
      expect(submissions[0].requirementBrief).toBe(
        "I need help with AI implementation for my business."
      );
      expect(submissions[0].createdAt).toBeTruthy();
    }
  });

  it("should successfully submit a contact form without optional phone field", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const testEmailNoPhone = `test-nophone-${Date.now()}@example.com`;

    const result = await caller.contact.submit({
      name: "Test User No Phone",
      email: testEmailNoPhone,
      requirementBrief: "Testing without phone number.",
    });

    expect(result.success).toBe(true);

    // Verify data was inserted
    const db = await getDb();
    if (db) {
      const submissions = await db
        .select()
        .from(formSubmissions)
        .where(eq(formSubmissions.email, testEmailNoPhone));

      expect(submissions).toHaveLength(1);
      expect(submissions[0].phone).toBeNull();

      // Clean up
      await db.delete(formSubmissions).where(eq(formSubmissions.email, testEmailNoPhone));
    }
  });

  it("should reject submission with invalid email", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    await expect(
      caller.contact.submit({
        name: "Test User",
        email: "invalid-email",
        requirementBrief: "Test requirement",
      })
    ).rejects.toThrow();
  });

  it("should reject submission with missing required fields", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    await expect(
      caller.contact.submit({
        name: "",
        email: "test@example.com",
        requirementBrief: "",
      })
    ).rejects.toThrow();
  });
});
