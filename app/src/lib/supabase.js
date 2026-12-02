import { createClient } from '@supabase/supabase-js'

// The app's connection to your Supabase project.
//
// The URL and publishable key are safe to have in the web page: they only
// let the app ask the database. The database's rules (row level security)
// decide what each signed-in person is allowed to see and change.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
