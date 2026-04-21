import { SignupForm } from "@/app/signup/signup-form";
import { isSupabaseConfigured } from "@/lib/env";
import Link from "next/link";

export default async function SignupPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/35 via-zinc-950 to-zinc-950" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            ICQA Workspace
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Create account
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Registers a new user in your Supabase project.
          </p>
        </div>

        {!configured && (
          <div className="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            Add Supabase environment variables to <code className="text-xs">.env.local</code>{" "}
            before signing up.
          </div>
        )}

        {configured ? <SignupForm /> : null}

        <p className="mt-8 text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-violet-400 hover:text-violet-300"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
