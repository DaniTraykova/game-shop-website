import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Липсват REACT_APP_SUPABASE_URL / REACT_APP_SUPABASE_ANON_KEY в .env.local');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
