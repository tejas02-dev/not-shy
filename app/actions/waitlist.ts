"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

/** Matches table in Supabase (quoted identifier in SQL: "not-shy-wishlist"). */
const WISHLIST_TABLE = "not-shy-wishlist";

export type WaitlistFormState = {
  ok?: boolean;
  duplicate?: boolean;
  error?: string;
} | null;

/**
 * RLS: allow anonymous inserts, e.g.
 *
 * create policy "Anyone can join waitlist"
 * on public."not-shy-wishlist"
 * for insert
 * to anon
 * with check (true);
 */
export async function submitWaitlistEmail(
  _prev: WaitlistFormState,
  formData: FormData,
): Promise<WaitlistFormState> {
  const raw = formData.get("email");
  const email = typeof raw === "string" ? raw.trim().toLowerCase() : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from(WISHLIST_TABLE).insert({ email });

    if (error) {
      if (error.code === "23505") {
        return { duplicate: true };
      }
      console.error("Waitlist insert:", error.message, error.code);
      return { error: "Something went wrong. Please try again." };
    }

    return { ok: true };
  } catch (e) {
    console.error(e);
    return { error: "Something went wrong. Please try again." };
  }
}
