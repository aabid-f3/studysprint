import "server-only";
import type { CardFields } from "./domain";
import { getSupabase } from "./supabase";

export type Card = CardFields & { id: string; box: number };
export type DeckWithCards = { id: string; name: string; cards: Card[] };

// Postgres error code for text that is not a valid uuid.
const INVALID_UUID = "22P02";

export async function getDeck(id: string): Promise<DeckWithCards | null> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(id, front, back, box)")
    .eq("id", id)
    .order("created_at", { referencedTable: "cards" })
    .maybeSingle();
  if (error?.code === INVALID_UUID) return null;
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

export async function addCard(deckId: string, { front, back }: CardFields): Promise<void> {
  const { error } = await getSupabase().from("cards").insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not add card: ${error.message}`);
}
