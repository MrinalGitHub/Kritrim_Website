/**
 * Script to create the 'leads' table in Supabase
 * Run with: node server/setupSupabaseLeads.mjs
 */
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL ?? "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function createLeadsTable() {
  console.log("Creating 'leads' table in Supabase...");
  console.log("Supabase URL:", supabaseUrl);

  // Use Supabase's SQL execution via the REST API
  const { data, error } = await supabase.rpc("exec_sql", {
    query: `
      CREATE TABLE IF NOT EXISTS leads (
        id BIGSERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        requirement_brief TEXT NOT NULL,
        origination_card TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `,
  });

  if (error) {
    console.log("RPC method not available, trying direct SQL...");
    // Alternative: Use the Supabase Management API or just verify we can insert
    // The table needs to be created via the Supabase Dashboard SQL editor
    console.log("\n=== PLEASE CREATE THE TABLE MANUALLY ===");
    console.log("Go to your Supabase Dashboard > SQL Editor and run:\n");
    console.log(`
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  requirement_brief TEXT NOT NULL,
  origination_card TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow service role full access
CREATE POLICY "Service role can do everything" ON leads
  FOR ALL
  USING (true)
  WITH CHECK (true);
    `);
    console.log("\n=== END SQL ===\n");
  } else {
    console.log("Table created successfully!");
  }
}

createLeadsTable().catch(console.error);
