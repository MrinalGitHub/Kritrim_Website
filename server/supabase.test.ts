import { describe, it, expect } from "vitest";
import { testConnection, ensureBucket } from "./supabaseStorage";

describe("Supabase Storage Integration", () => {
  it("should connect to Supabase successfully", async () => {
    const connected = await testConnection();
    expect(connected).toBe(true);
  });

  it("should ensure storage bucket exists", async () => {
    const bucketName = await ensureBucket();
    expect(bucketName).toBe("kritrim-resources");
  });
});
