import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL ?? "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = "kritrim-resources";

/**
 * Ensure the storage bucket exists, create if not
 */
export async function ensureBucket() {
  const { data: buckets, error: listError } = await supabase.storage.listBuckets();
  if (listError) throw new Error(`Failed to list buckets: ${listError.message}`);

  const exists = buckets?.some((b: { name: string }) => b.name === BUCKET_NAME);
  if (!exists) {
    const { error: createError } = await supabase.storage.createBucket(BUCKET_NAME, {
      public: true,
      fileSizeLimit: 52428800, // 50MB
    });
    if (createError) throw new Error(`Failed to create bucket: ${createError.message}`);
  }
  return BUCKET_NAME;
}

/**
 * Upload a file to Supabase Storage
 */
export async function supabaseUpload(
  filePath: string,
  fileBuffer: Buffer | Uint8Array,
  contentType: string
): Promise<{ path: string; publicUrl: string }> {
  await ensureBucket();

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, fileBuffer, {
      contentType,
      upsert: true,
    });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(data.path);

  return {
    path: data.path,
    publicUrl: urlData.publicUrl,
  };
}

/**
 * Delete a file from Supabase Storage
 */
export async function supabaseDelete(filePath: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);
  if (error) throw new Error(`Delete failed: ${error.message}`);
}

/**
 * Get public URL for a file
 */
export function getPublicUrl(filePath: string): string {
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
  return data.publicUrl;
}

/**
 * Insert a lead into the Supabase 'leads' table for data ownership independence.
 * The table is created via Supabase SQL editor with columns:
 * id (uuid, PK), name, email, phone, requirement_brief, origination_card, created_at
 */
export async function insertLeadToSupabase(lead: {
  name: string;
  email: string;
  phone?: string | null;
  requirementBrief: string;
  originationCard?: string | null;
}): Promise<boolean> {
  try {
    const { error } = await supabase.from("leads").insert({
      name: lead.name,
      email: lead.email,
      phone: lead.phone || null,
      requirement_brief: lead.requirementBrief,
      origination_card: lead.originationCard || null,
    });
    if (error) {
      console.error("Supabase leads insert error:", error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Supabase leads insert exception:", err);
    return false;
  }
}

/**
 * Test connection to Supabase
 */
export async function testConnection(): Promise<boolean> {
  try {
    const { data, error } = await supabase.storage.listBuckets();
    if (error) return false;
    return true;
  } catch {
    return false;
  }
}
