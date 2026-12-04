import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";

/** Returns the signed-in user, or null when missing / unconfigured. */
export async function getAdminUser() {
  if (!hasSupabaseEnv()) return null;
  // Supabase auth validates JWT expiry with Date.now(); wait for the request
  // so Cache Components prerender does not treat that as unstable sync IO.
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** Redirects to login when there is no authenticated admin session. */
export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}
