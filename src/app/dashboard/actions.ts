"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}

export async function addTask(formData: FormData): Promise<void> {
  const title = (formData.get("title") as string)?.trim();
  if (!title) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const { error } = await supabase.from("tasks").insert({
    title,
    user_id: user.id,
    done: false,
  });

  if (error) return;

  revalidatePath("/dashboard");
}

export async function toggleTaskById(formData: FormData) {
  const id = formData.get("id") as string;
  if (!id) return;

  const supabase = await createClient();
  const { data: row, error: readError } = await supabase
    .from("tasks")
    .select("done")
    .eq("id", id)
    .single();

  if (readError || !row) return;

  const { error } = await supabase
    .from("tasks")
    .update({ done: !row.done })
    .eq("id", id);

  if (error) return;

  revalidatePath("/dashboard");
}
