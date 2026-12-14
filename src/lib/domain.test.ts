import { describe, expect, it } from "vitest";
import { formatCardCount, validateDeckName } from "./domain";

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
