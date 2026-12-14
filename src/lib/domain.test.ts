import { describe, expect, it } from "vitest";
import {
  formatCardCount,
  nextBox,
  orderForSession,
  summarize,
  validateCard,
  validateDeckName,
} from "./domain";

describe("summarize", () => {
  it("counts correct answers out of all answers", () => {
    expect(summarize([true, false, true])).toEqual({ correct: 2, total: 3 });
  });

  it("returns zeros for an empty list", () => {
    expect(summarize([])).toEqual({ correct: 0, total: 0 });
  });
});

describe("orderForSession", () => {
  const card = (id: string, box: number, day: number) => ({
    id,
    box,
    created_at: `2026-01-0${day}T00:00:00+00:00`,
  });
  const ids = (cards: { id: string }[]) => cards.map((c) => c.id);

  it("shows the box 1 card first among boxes 3, 1 and 2", () => {
    const cards = [card("three", 3, 1), card("one", 1, 2), card("two", 2, 3)];
    expect(ids(orderForSession(cards))).toEqual(["one", "two", "three"]);
  });

  it("shows the oldest card first within a box", () => {
    const cards = [card("A", 3, 1), card("B", 1, 3), card("C", 1, 2)];
    expect(ids(orderForSession(cards))).toEqual(["C", "B", "A"]);
  });

  it("does not change its input", () => {
    const cards = [card("high", 2, 1), card("low", 1, 2)];
    orderForSession(cards);
    expect(ids(cards)).toEqual(["high", "low"]);
  });

  it("returns an empty list for an empty list", () => {
    expect(orderForSession([])).toEqual([]);
  });
});

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 5],
  ])("moves a correct card in box %i to box %i", (from, to) => {
    expect(nextBox(from, true)).toBe(to);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong card in box %i to box 1", (from) => {
    expect(nextBox(from, false)).toBe(1);
  });
});

describe("validateDeckName", () => {
  it("rejects empty input", () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("rejects a name made only of spaces", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("trims spaces from both ends", () => {
    expect(validateDeckName("  Biology  ")).toEqual({ ok: true, name: "Biology" });
  });

  it("accepts a name of 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
  });

  it("rejects a name of 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });
});

describe("formatCardCount", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [2, "2 cards"],
  ])("formats %i as %s", (count, text) => {
    expect(formatCardCount(count)).toBe(text);
  });
});

describe("validateCard", () => {
  it("rejects a missing front", () => {
    expect(validateCard({ front: "", back: "Paris" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a missing back", () => {
    expect(validateCard({ front: "Capital of France?", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports both fields when both are missing", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("treats input made only of spaces as missing", () => {
    expect(validateCard({ front: "   ", back: "   " })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("trims spaces from both ends of both fields", () => {
    expect(validateCard({ front: "  2 + 2  ", back: "  4  " })).toEqual({
      ok: true,
      front: "2 + 2",
      back: "4",
    });
  });

  it("accepts 200 characters on each side", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front, back })).toEqual({ ok: true, front, back });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCard({ front: "f".repeat(201), back: "4" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCard({ front: "2 + 2", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });
});
