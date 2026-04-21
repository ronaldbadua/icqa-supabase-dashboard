import { LoginForm } from "@/app/login/login-form";
import { isSupabaseConfigured } from "@/lib/env";
import Link from "next/link";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ config?: string; error?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();
  const onVercel = Boolean(process.env.VERCEL);
  const showAuthCallbackError =
    configured && params.error === "auth";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-600/40 via-zinc-950 to-zinc-950" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            ICQA Workspace
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Supabase authentication — email and password.
          </p>
        </div>

        {!configured && (
          <div className="mb-6 space-y-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            <p className="font-medium text-amber-50">Supabase is not configured yet</p>
            {onVercel ? (
              <p>
                In{" "}
                <strong className="text-amber-50">Vercel</strong>: open this project →{" "}
                <strong className="text-amber-50">Settings → Environment Variables</strong>{" "}
                and add{" "}
                <code className="rounded bg-black/30 px-1 py-0.5 text-xs">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="rounded bg-black/30 px-1 py-0.5 text-xs">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>{" "}
                (from Supabase → Project Settings → API). Then{" "}
                <strong className="text-amber-50">Redeploy</strong> the latest deployment so the
                browser receives those values.
              </p>
            ) : (
              <p>
                Create <code className="rounded bg-black/30 px-1 text-xs">.env.local</code> in the
                project root and add{" "}
                <code className="rounded bg-black/30 px-1 text-xs">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>{" "}
                and{" "}
                <code className="rounded bg-black/30 px-1 text-xs">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>{" "}
                (copy from Supabase → Project Settings → API). See{" "}
                <code className="text-xs">.env.example</code>. Restart{" "}
                <code className="text-xs">npm run dev</code> after saving.
              </p>
            )}
          </div>
        )}

        {params.config === "1" && configured && (
          <div className="mb-6 rounded-xl border border-zinc-600 bg-zinc-800/80 px-4 py-3 text-sm text-zinc-200">
            Configure Supabase first, then sign in again.
          </div>
        )}

        {showAuthCallbackError && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
            <p className="font-medium">Sign-in link expired or was invalid</p>
            <p className="mt-1 text-red-200/90">
              Try email and password again, or request a new magic link from Supabase. If you just
              added env vars on Vercel, redeploy and clear this page’s{" "}
              <code className="rounded bg-black/30 px-1 text-xs">?error=auth</code> from the address
              bar.
            </p>
          </div>
        )}

        {configured ? <LoginForm /> : null}

        <p className="mt-8 text-center text-sm text-zinc-500">
          No account?{" "}
          <Link
            href="/signup"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
