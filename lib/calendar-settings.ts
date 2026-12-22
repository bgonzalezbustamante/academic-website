import { requirePublicEnv } from '@/lib/supabase/env'
import type { PublicCalendarSettings } from '@/types/public'

// The footer calls this in the browser on every page, so it uses a plain request
// instead of the Supabase library, which would add more than 50 KB to each page.
export async function getPublicCalendarSettings(): Promise<PublicCalendarSettings> {
  const { url, publishableKey } = requirePublicEnv()
  const response = await fetch(
    `${url}/rest/v1/rpc/get_public_calendar_settings`,
    {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        'Content-Type': 'application/json',
      },
      body: '{}',
    }
  )

  if (!response.ok) {
    throw new Error('Could not load public calendar settings.')
  }

  const data: unknown = await response.json()
  const row = Array.isArray(data) ? data[0] : data

  if (
    !row ||
    typeof row.catholic_calendar_active !== 'boolean' ||
    typeof row.stress_test_active !== 'boolean'
  ) {
    throw new Error('Invalid public calendar settings payload.')
  }

  return {
    catholic_calendar_active: row.catholic_calendar_active,
    stress_test_active: row.stress_test_active,
  }
}
