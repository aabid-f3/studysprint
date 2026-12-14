const DECK_NAME_MAX = 80;
const CARD_TEXT_MAX = 200;
const LAST_BOX = 5;

export function nextBox(currentBox: number, correct: boolean): number {
  return correct ? Math.min(currentBox + 1, LAST_BOX) : 1;
}

export function orderForSession<T extends { box: number; created_at: string }>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}

export function summarize(results: boolean[]): { correct: number; total: number } {
  return { correct: results.filter(Boolean).length, total: results.length };
}

export type DeckNameResult = { ok: true; name: string } | { ok: false; error: string };

export function validateDeckName(input: string): DeckNameResult {
  const name = input.trim();
  if (name === "") return { ok: false, error: "Deck name is required" };
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, name };
}

export function formatCardCount(count: number): string {
  return count === 1 ? "1 card" : `${count} cards`;
}

export type CardFields = { front: string; back: string };
export type CardErrors = Partial<CardFields>;
export type CardResult = ({ ok: true } & CardFields) | { ok: false; errors: CardErrors };

function cardTextError(label: string, text: string): string | undefined {
  if (text === "") return `${label} is required`;
  if (text.length > CARD_TEXT_MAX) {
    return `${label} must be ${CARD_TEXT_MAX} characters or fewer`;
  }
}

export function validateCard(input: CardFields): CardResult {
  const front = input.front.trim();
  const back = input.back.trim();
  const errors: CardErrors = {};
  const frontError = cardTextError("Front", front);
  const backError = cardTextError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (errors.front || errors.back) return { ok: false, errors };
  return { ok: true, front, back };
}
