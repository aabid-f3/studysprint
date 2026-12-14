# 03: Study session with Leitner boxes

**What to build:** A learner clicks Study on a deck and goes through every card once, starting with the lowest box. For each card they see the front, click Show answer, then grade themselves Correct or Wrong. The server works out the card's new box using the Leitner rules and saves it right away. At the end, the learner sees how many they got right. See the Leitner Rules section of `.scratch/studysprint-mvp/spec.md`.

**Blocked by:** 02 (Deck page and adding cards).

**Status:** ready-for-agent

- [ ] Tests written first: `nextBox`. A correct answer in boxes 1–4 moves the card up one box. A correct answer in box 5 stays in box 5. A wrong answer in any box gives box 1, including when the card is already in box 1.
- [ ] Tests written first: `orderForSession`. It sorts by box from lowest to highest, breaks ties by `created_at` from oldest to newest, does not change its input, and returns an empty list for an empty list.
- [ ] Tests written first: `summarize`. It counts correct answers and the total, including for an empty list.
- [ ] On the deck page, the Study button is disabled and shows "Add a card first" when the deck has no cards. Otherwise it opens `/decks/[id]/study`.
- [ ] Given cards A (box 3, oldest), B (box 1, newest) and C (box 1, oldest), the session shows C, then B, then A.
- [ ] Each card shows only its front at first, with a "Show answer" button. Clicking it reveals the back and the "Correct" and "Wrong" buttons.
- [ ] Correct on a card in box 2 saves box 3. Correct on a card in box 5 keeps box 5.
- [ ] Wrong on a card in box 4 saves box 1. Wrong on a card in box 1 keeps box 1.
- [ ] The Record answer action takes only the card ID and whether the answer was correct. It reads the current box on the server, and the browser never sends a box number.
- [ ] Every card is shown exactly once per session. A card answered wrong is not shown again.
- [ ] After the last card, the page shows "Done — X of Y correct" and a link back to the deck.
- [ ] Reloading the deck page shows the updated boxes. Leaving halfway through a session keeps the boxes of the cards already answered.
