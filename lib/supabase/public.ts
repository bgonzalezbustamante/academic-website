import { createClient } from '@supabase/supabase-js'

import { requirePublicEnv } from '@/lib/supabase/env'

export function createPublicSupabaseClient() {
  const { url, publishableKey } = requirePublicEnv()

  return createClient(url, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        'X-Client-Info': 'bgonzalezbustamante-academic-website',
      },
    },
  })
}
