import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createLeadsTable() {
  console.log('Creating leads table in Supabase...');
  
  // Use Supabase's rpc to execute raw SQL
  const { data, error } = await supabase.rpc('exec_sql', {
    sql: `
      CREATE TABLE IF NOT EXISTS leads (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(320) NOT NULL,
        phone VARCHAR(20),
        requirement_brief TEXT NOT NULL,
        origination_card VARCHAR(50),
        created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
      );
    `
  });
  
  if (error) {
    console.log('RPC method not available, trying direct insert approach...');
    // If rpc doesn't work, try creating via REST API
    // First test if table exists by trying to select from it
    const { data: testData, error: testError } = await supabase
      .from('leads')
      .select('id')
      .limit(1);
    
    if (testError && testError.message.includes('does not exist')) {
      console.log('Table does not exist. Please create it via Supabase SQL Editor:');
      console.log(`
SQL to run in Supabase Dashboard > SQL Editor:

CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(320) NOT NULL,
  phone VARCHAR(20),
  requirement_brief TEXT NOT NULL,
  origination_card VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow service role to insert
CREATE POLICY "Service role can insert leads" ON leads
  FOR INSERT TO service_role
  WITH CHECK (true);

-- Allow service role to read leads
CREATE POLICY "Service role can read leads" ON leads
  FOR SELECT TO service_role
  USING (true);
      `);
    } else if (testError) {
      console.log('Error checking table:', testError.message);
    } else {
      console.log('Table "leads" already exists!');
    }
  } else {
    console.log('Table created successfully!');
  }
  
  // Test insert
  console.log('\nTesting insert...');
  const { data: insertData, error: insertError } = await supabase
    .from('leads')
    .insert({
      name: 'Test Lead',
      email: 'test@example.com',
      phone: '+1234567890',
      requirement_brief: 'Test submission from setup script',
      origination_card: 'CONSULT',
    })
    .select();
  
  if (insertError) {
    console.log('Insert test failed:', insertError.message);
    if (insertError.message.includes('does not exist')) {
      console.log('\nThe leads table needs to be created manually via Supabase SQL Editor.');
      console.log('URL:', `${supabaseUrl}/project/default/sql`);
    }
  } else {
    console.log('Insert test successful!', insertData);
    // Clean up test data
    if (insertData && insertData[0]) {
      await supabase.from('leads').delete().eq('id', insertData[0].id);
      console.log('Test data cleaned up.');
    }
  }
}

createLeadsTable().catch(console.error);
