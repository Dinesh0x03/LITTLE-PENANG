import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://udcubqnkuyrcmndqpihk.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_xFtso6xJRczhZwzrbus-xQ_HMMbVlIP';

const rawServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseServiceRoleKey = (rawServiceKey && rawServiceKey !== 'YOUR_SUPABASE_SERVICE_ROLE_KEY') 
  ? rawServiceKey 
  : supabaseAnonKey;

// Client-side public Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Admin Supabase client initialized with valid fallback key
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
