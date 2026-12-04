import { createClient } from "@supabase/supabase-js";
import {
  requireSupabaseServiceRoleKey,
  requireSupabaseUrl,
} from "./env";

/**
 * Service-role client for seed scripts and trusted server jobs.
 * Bypasses RLS — never import this into Client Components or browser code.
 */
export function createAdminClient() {
  return createClient(requireSupabaseUrl(), requireSupabaseServiceRoleKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
