# 02: Deck page and adding cards

**What to build:** A learner opens a deck at `/decks/[id]`, sees its name and its cards (front, back and box number), and adds new cards with a front and a back. Cards are checked on the server, saved in Supabase, and start in box 1. Opening a deck ID that doesn't exist shows a not-found page.

**Blocked by:** 01 (Project setup, schema, and create and list decks).

**Status:** ready-for-agent

- [ ] Tests written first: `validateCard` covers a missing front, a missing back, both missing, input made only of spaces, trimming, 200 characters (passes) and 201 characters (fails). The tests check these exact messages: "Front is required", "Back is required", "Front must be 200 characters or fewer" and "Back must be 200 characters or fewer".
- [ ] `/decks/[id]` shows the deck's name and lists its cards, each with its front, back and box number.
- [ ] `/decks/[id]` with an unknown ID shows a not-found page.
- [ ] Saving a card with an empty front shows "Front is required" and saves nothing.
- [ ] Saving a card with an empty back shows "Back is required" and saves nothing.
- [ ] Saving a card with both fields empty shows both messages.
- [ ] A front or back made only of spaces shows the matching "is required" message.
- [ ] A 201-character front or back shows the matching "must be 200 characters or fewer" message and saves nothing. A card with 200 characters on each side saves.
- [ ] Spaces at the start and end of the front and back are removed before saving.
- [ ] A newly saved card appears in the list in box 1, and the deck's count on `/` goes up.
- [ ] Validation runs in the Server Action: an invalid card sent straight to the action is rejected with the same messages.
