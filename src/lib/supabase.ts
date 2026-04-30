import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Fail-safe initialization to prevent crashing on startup if env vars are missing
export const supabase = (function() {
  if (!isConfigured) {
    const noopAuth = {
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      getSession: async () => ({ data: { session: null } }),
      signOut: async () => {},
      signInWithPassword: async () => { throw new Error("Supabase URL/Key missing. Check Secrets."); },
      signUp: async () => { throw new Error("Supabase URL/Key missing. Check Secrets."); },
    };

    return new Proxy({}, {
      get(_, prop) {
        if (prop === 'auth') return noopAuth;
        if (prop === 'from') return () => ({
          select: () => ({ gte: () => ({ eq: () => ({ order: () => Promise.resolve({ data: [], error: null }) }) }) }),
          insert: () => Promise.resolve({ data: null, error: null }),
          delete: () => ({ eq: () => Promise.resolve({ data: null, error: null }) }),
        });
        
        // Prevent throwing on standard JS/React checks
        if (typeof prop === 'symbol' || prop === 'then' || prop === 'toJSON' || prop === 'constructor') {
          return undefined;
        }

        return () => {
          throw new Error(`Supabase ${String(prop)} failed: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required in Secrets.`);
        };
      }
    }) as any;
  }
  return createClient(supabaseUrl, supabaseAnonKey);
})();

export { isConfigured as isSupabaseConfigured };
