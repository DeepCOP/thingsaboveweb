import { Database } from '@/src/types/supabase.gen.types';
import { createBrowserClient } from '@supabase/ssr';

/**
 * Supabase throws while creating a client if the runtime has no WebSocket, as with search
 * crawlers, and that takes down every page. This stand-in fails only if realtime is used.
 */
class UnavailableWebSocket {
  constructor() {
    throw new Error('WebSocket is not available in this environment.');
  }
}

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    typeof WebSocket === 'undefined'
      ? { realtime: { transport: UnavailableWebSocket as unknown as typeof WebSocket } }
      : undefined,
  );
}
