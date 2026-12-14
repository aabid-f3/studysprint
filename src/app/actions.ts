"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/domain";

export type CreateDeckState = { name: string; error?: string };

export async function createDeckAction(
  _previous: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const value = formData.get("name");
  const input = typeof value === "string" ? value : "";

  const result = validateDeckName(input);
  if (!result.ok) return { name: input, error: result.error };

  await createDeck(result.name);
  revalidatePath("/");
  return { name: "" };
}
