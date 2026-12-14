import { describe, expect, it } from "vitest";
import { formatCardCount, validateCard, validateDeckName } from "./domain";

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
