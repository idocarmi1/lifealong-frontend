import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

// Fail closed when a checkout has no public client configuration.
export const supabase = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)
    && /^sb_publishable_[\w-]+$/.test(key)
  ? createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null
