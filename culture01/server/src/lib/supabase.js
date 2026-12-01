import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.warn('⚠️  SUPABASE_URL ose SUPABASE_SERVICE_ROLE_KEY mungon – kopjo .env.example në .env');
}

// Klient me service_role: përdoret VETËM në server.
export const supabase = createClient(url || 'http://localhost', key || 'missing', {
  auth: { persistSession: false, autoRefreshToken: false },
});
