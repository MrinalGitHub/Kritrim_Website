import pg from 'pg';

// Supabase PostgreSQL connection
// Format: postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres
const projectRef = 'pcqkgvxfivdmroyxczeh';
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Supabase direct connection uses the project's database password
// We'll use the Supabase client to create the table via a different approach
// Actually, let's try the Supabase SQL API endpoint

async function createTableViaAPI() {
  console.log('Attempting to create leads table via Supabase SQL API...');
  
  const sql = `
    CREATE TABLE IF NOT EXISTS public.leads (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(320) NOT NULL,
      phone VARCHAR(20),
      requirement_brief TEXT NOT NULL,
      origination_card VARCHAR(50),
      created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
    );

    ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'leads' AND policyname = 'Service role full access'
      ) THEN
        CREATE POLICY "Service role full access" ON public.leads
          FOR ALL TO service_role
          USING (true)
          WITH CHECK (true);
      END IF;
    END
    $$;
  `;

  // Try the Supabase Management API SQL endpoint
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/`, {
    method: 'POST',
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: sql }),
  });
  
  console.log('API response status:', response.status);
  const text = await response.text();
  console.log('Response:', text.substring(0, 300));
  
  if (response.status !== 200) {
    console.log('\nTrying alternative approach via pg_net...');
    
    // Try using the database connection string
    // Supabase provides connection pooler at port 6543
    const connectionString = `postgresql://postgres.${projectRef}:${supabaseKey}@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?sslmode=require`;
    
    try {
      const client = new pg.Client({ connectionString });
      await client.connect();
      console.log('Connected to Supabase PostgreSQL!');
      
      await client.query(sql);
      console.log('Leads table created successfully!');
      
      // Verify
      const result = await client.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'leads' ORDER BY ordinal_position");
      console.log('\nTable columns:');
      result.rows.forEach(row => console.log(`  ${row.column_name}: ${row.data_type}`));
      
      await client.end();
    } catch (pgError) {
      console.log('PG connection failed:', pgError.message);
      console.log('\nThe database password is needed for direct connection.');
      console.log('Please create the table manually via Supabase Dashboard > SQL Editor.');
    }
  }
}

createTableViaAPI().catch(console.error);
