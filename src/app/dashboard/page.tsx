import { addTask, signOut, toggleTaskById } from "@/app/dashboard/actions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: tasks, error } = await supabase
    .from("tasks")
    .select("id, title, done, created_at")
    .order("created_at", { ascending: false });

  const list = error ? [] : tasks ?? [];
  const schemaHint = error?.message?.includes("relation") || error?.code === "42P01";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="border-b border-white/5 bg-zinc-900/50 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-indigo-400">
              Dashboard
            </p>
            <h1 className="text-lg font-semibold text-white">Tasks</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden truncate text-sm text-zinc-400 sm:inline max-w-[200px]">
              {user.email}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {error && (
          <div
            className={`mb-8 rounded-2xl border px-4 py-3 text-sm ${
              schemaHint
                ? "border-amber-500/40 bg-amber-500/10 text-amber-100"
                : "border-red-500/40 bg-red-500/10 text-red-100"
            }`}
          >
            <p className="font-medium">Could not load tasks</p>
            <p className="mt-1 opacity-90">{error.message}</p>
            {schemaHint && (
              <p className="mt-2 text-xs text-amber-200/90">
                Run the SQL in <code className="rounded bg-black/30 px-1">supabase/schema.sql</code>{" "}
                in the Supabase SQL editor, then refresh.
              </p>
            )}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 shadow-xl">
            <h2 className="text-sm font-semibold text-white">Your tasks</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Stored in Supabase with row-level security per user.
            </p>
            <ul className="mt-6 space-y-3">
              {list.length === 0 && !error && (
                <li className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-zinc-500">
                  No tasks yet. Add one on the right.
                </li>
              )}
              {list.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-zinc-950/60 px-4 py-3"
                >
                  <form action={toggleTaskById}>
                    <input type="hidden" name="id" value={task.id} />
                    <button
                      type="submit"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                        task.done
                          ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-200"
                          : "border-white/10 bg-white/5 text-zinc-500 hover:border-white/20"
                      }`}
                      aria-label={task.done ? "Mark incomplete" : "Mark complete"}
                    >
                      {task.done ? "✓" : ""}
                    </button>
                  </form>
                  <span
                    className={`min-w-0 flex-1 text-sm ${
                      task.done ? "text-zinc-500 line-through" : "text-zinc-100"
                    }`}
                  >
                    {task.title}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-2xl border border-indigo-500/20 bg-gradient-to-b from-indigo-600/20 to-zinc-900/60 p-6">
            <h2 className="text-sm font-semibold text-white">Quick add</h2>
            <form action={addTask} className="mt-4 space-y-3">
              <input
                name="title"
                placeholder="Task title"
                className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-400/50"
                maxLength={200}
                required
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-500 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
              >
                Add task
              </button>
            </form>
            <p className="mt-6 text-xs leading-relaxed text-zinc-400">
              REST-style access is also available at{" "}
              <code className="rounded bg-black/40 px-1 py-0.5 text-[11px] text-indigo-200">
                GET /api/tasks
              </code>{" "}
              (same session cookie).
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
