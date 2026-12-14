"use server";

import { revalidatePath } from "next/cache";
import { addCard } from "@/lib/cards";
import { createDeck } from "@/lib/decks";
import { type CardErrors, validateCard, validateDeckName } from "@/lib/domain";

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

export type AddCardState = { front: string; back: string; errors?: CardErrors };

export async function addCardAction(
  deckId: string,
  _previous: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const front = formData.get("front");
  const back = formData.get("back");
  const input = {
    front: typeof front === "string" ? front : "",
    back: typeof back === "string" ? back : "",
  };

  const result = validateCard(input);
  if (!result.ok) return { ...input, errors: result.errors };

  await addCard(deckId, result);
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/");
  return { front: "", back: "" };
}
