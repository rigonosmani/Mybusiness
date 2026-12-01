import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Përdoret vetëm për login-in e adminit; të dhënat publike vijnë nga API Node.
export const supabase = url && key ? createClient(url, key) : null;
