"use server";

import { revalidatePath } from "next/cache";
import { addCard, getCard, setCardBox } from "@/lib/cards";
import { createDeck } from "@/lib/decks";
import { type CardErrors, nextBox, validateCard, validateDeckName } from "@/lib/domain";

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

export async function recordAnswerAction(cardId: string, correct: boolean): Promise<number> {
  // A Server Action can be called with anything, whatever its types say.
  if (typeof cardId !== "string" || typeof correct !== "boolean") {
    throw new Error("Invalid answer");
  }

  const card = await getCard(cardId);
  const box = nextBox(card.box, correct);
  await setCardBox(cardId, box);
  revalidatePath(`/decks/${card.deckId}`);
  return box;
}
