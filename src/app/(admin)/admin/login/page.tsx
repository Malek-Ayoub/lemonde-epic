import { Suspense } from "react";
import { redirect } from "next/navigation";
import { loginAction } from "@/lib/admin/actions";
import { getAdminUser } from "@/lib/admin/auth";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { Field } from "@/components/admin/Field";

/** Session check via connection() — allow blocking; Instant Shell is not appropriate. */
export const instant = false;

type LoginSearchParams = Promise<{ error?: string }>;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: LoginSearchParams;
}) {
  const user = await getAdminUser();
  if (user) redirect("/admin");

  const configured = hasSupabaseEnv();

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col justify-center px-5 py-16">
      <p className="text-xs tracking-[0.18em] text-muted uppercase">
        LE MONDE × EPIC
      </p>
      <h1 className="mt-2 text-2xl font-bold">تسجيل الدخول</h1>
      <p className="mt-2 text-sm text-muted">
        لوحة التحكم لإدارة قوائم المطعمين.
      </p>

      {!configured ? (
        <p className="mt-8 rounded border border-hairline bg-surface p-4 text-sm text-muted">
          لم تُضبط متغيرات Supabase بعد. انسخ{" "}
          <code className="font-mono text-foreground">.env.example</code> إلى{" "}
          <code className="font-mono text-foreground">.env.local</code> وأضف
          المفاتيح، ثم شغّل الهجرة وسكربت{" "}
          <code className="font-mono text-foreground">npm run seed:menu</code>.
        </p>
      ) : (
        <form action={loginAction} className="mt-8 space-y-4">
          <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
          </Suspense>
          <Field
            label="البريد الإلكتروني"
            name="email"
            type="email"
            required
            dir="ltr"
          />
          <Field
            label="كلمة المرور"
            name="password"
            type="password"
            required
            dir="ltr"
          />
          <button
            type="submit"
            className="w-full rounded bg-foreground px-4 py-2.5 text-sm text-background hover:opacity-90"
          >
            دخول
          </button>
        </form>
      )}
    </div>
  );
}

async function LoginError({
  searchParams,
}: {
  searchParams: LoginSearchParams;
}) {
  const { error } = await searchParams;
  if (!error) return null;

  return (
    <p className="rounded border border-hairline bg-surface px-3 py-2 text-sm text-foreground">
      {error}
    </p>
  );
}
