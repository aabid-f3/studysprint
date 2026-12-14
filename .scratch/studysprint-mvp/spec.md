# Spec: StudySprint MVP

Status: ready-for-agent

## Problem and Users

The users are learners, such as students preparing for an exam, who want to memorise question-and-answer facts without signing up for anything. Rereading notes does not tell them which facts they actually know, and it wastes time on facts they already know well. They want a simple place to write flashcards in decks and to drill them so that the cards they keep getting wrong come up first. There is no login, so every user sees and adds to the same shared set of decks.

## Solution

StudySprint is a small web app with no login. Anyone who opens it can create a deck, add cards to it (front = question, back = answer) and study the deck.

Studying uses Leitner boxes:

- Every card sits in a box from 1 to 5 and starts in box 1.
- A study session shows every card in the deck once, lowest box first.
- For each card the learner sees the front, reveals the back, and grades themselves Correct or Wrong.
- Correct moves the card up one box (no higher than 5). Wrong sends it back to box 1.
- Each card's box is saved after every answer, so progress carries over between sessions.
- At the end of the session the learner sees how many cards they got right.

## Leitner Rules

1. There are exactly five boxes, numbered 1 to 5.
2. A new card starts in box 1.
3. **Correct:** the card moves up one box. A card in box 5 stays in box 5.
4. **Wrong:** the card goes back to box 1, whatever box it was in. A card in box 1 stays in box 1.
5. **Order:** a study session shows every card in the deck exactly once. Cards are sorted by box from lowest to highest (box 1 first). Cards in the same box are shown oldest first, by `created_at`.
6. A card answered wrong is not shown again in the same session.
7. The new box is saved after each answer, before the next card is shown. The server works out the new box from the box it has stored; the browser never sends a box number.
8. There are no due dates or review intervals. Every card is shown in every session, whatever its box.

## Data Model

Supabase Postgres, with row level security enabled on both tables and no policies.

**`decks`**

| Column       | Type        | Rules                                          |
| ------------ | ----------- | ---------------------------------------------- |
| `id`         | uuid        | primary key, generated                         |
| `name`       | text        | not null; trimmed, 1–80 characters; not unique |
| `created_at` | timestamptz | not null, default `now()`                      |

**`cards`**

| Column       | Type        | Rules                                            |
| ------------ | ----------- | ------------------------------------------------ |
| `id`         | uuid        | primary key, generated                           |
| `deck_id`    | uuid        | not null, foreign key to `decks.id`              |
| `front`      | text        | not null; trimmed, 1–200 characters              |
| `back`       | text        | not null; trimmed, 1–200 characters              |
| `box`        | integer     | not null, default 1, check `box between 1 and 5` |
| `created_at` | timestamptz | not null, default `now()`                        |

The length rules are enforced by server-side validation. Matching database checks are optional.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
2. As a learner, I want to see how many cards each deck has in the list, so that I know how big it is before I open it.
3. As a learner, I want to create a deck by entering a name, so that I can group related cards.
4. As a learner, I want to be told when the deck name is empty, so that I don't create a deck with no name.
5. As a learner, I want a name made only of spaces to count as empty, so that blank-looking decks can't be created.
6. As a learner, I want to be told when the deck name is longer than 80 characters, so that names stay readable.
7. As a learner, I want spaces at the start and end of a deck name removed, so that names are stored cleanly.
8. As a learner, I want two decks to be able to share a name, so that I'm never blocked by a name clash.
9. As a learner, I want to open a deck and see its name, so that I know which deck I'm in.
10. As a learner, I want to add a card with a front and a back to a deck, so that I can build up material to study.
11. As a learner, I want to be told when the front or back is empty, so that I don't save half-finished cards.
12. As a learner, I want a front or back made only of spaces to count as empty, so that blank-looking cards can't be saved.
13. As a learner, I want to be told when the front or back is longer than 200 characters, so that cards stay short.
14. As a learner, I want spaces at the start and end of the front and back removed, so that cards are stored cleanly.
15. As a learner, I want my input to be checked on the server, so that invalid cards can't get in by going around the form.
16. As a learner, I want to see every card in a deck with its box number, so that I can tell which cards I know well.
17. As a learner, I want new cards to start in box 1, so that they are studied first.
18. As a learner, I want a Study button on the deck page, so that I can start a session.
19. As a learner, I want the Study button disabled with the message "Add a card first" when the deck is empty, so that I don't start a session with nothing in it.
20. As a learner, I want a session to show each card in the deck exactly once, so that a session has a clear end.
21. As a learner, I want cards in lower boxes shown first, so that I spend my effort on what I know least.
22. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
23. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
24. As a learner, I want a Show answer button that reveals the back, so that I can check myself.
25. As a learner, I want to grade myself Correct or Wrong after the answer is revealed, so that I don't have to type answers.
26. As a learner, I want a correct answer to move the card up one box, so that cards I know come up less urgently.
27. As a learner, I want a card already in box 5 to stay in box 5 when I answer correctly, so that the boxes have a ceiling.
28. As a learner, I want a wrong answer to send the card back to box 1, so that cards I forget get drilled again.
29. As a learner, I want a card already in box 1 to stay in box 1 when I answer wrong, so that the rule is consistent.
30. As a learner, I want each answer saved right away, so that my progress is not lost if I leave in the middle of a session.
31. As a learner, I want a card I missed not to come back in the same session, so that the session stays short.
32. As a learner, I want to see "Done — X of Y correct" at the end of a session, so that I know how I did.
33. As a learner, I want a link back to the deck at the end of a session, so that I can add cards or study again.
34. As a learner, I want my box progress to still be there in later sessions, so that the boxes reflect my learning over time.

## Acceptance Criteria

Error messages must match the text below exactly.

**Decks**
1. On `/`, every deck is listed with its name and card count, for example "Biology · 3 cards". The count reads "1 card" when the deck has exactly one card, and "N cards" otherwise (including "0 cards").
2. Creating a deck named "Biology" adds it to the list on `/` with "0 cards".
3. Creating a deck with an empty name shows "Deck name is required", and no deck is created.
4. Creating a deck whose name is only spaces shows "Deck name is required", and no deck is created.
5. Creating a deck with an 80-character name succeeds.
6. Creating a deck with an 81-character name shows "Deck name must be 80 characters or fewer", and no deck is created.
7. Creating a deck named "  Biology  " stores and displays it as "Biology".
8. Creating a second deck with the same name as an existing deck succeeds, and both are listed.

**Cards**
9. Opening `/decks/[id]` for a deck shows the deck's name and lists its cards, each with its front, back and box number.
10. Opening `/decks/[id]` with an unknown ID shows a not-found page.
11. Saving a card with an empty front shows "Front is required", and no card is saved.
12. Saving a card with an empty back shows "Back is required", and no card is saved.
13. Saving a card with both fields empty shows both "Front is required" and "Back is required".
14. Saving a card whose front or back is only spaces shows the matching "is required" message.
15. Saving a card with a 200-character front and a 200-character back succeeds.
16. Saving a card with a 201-character front shows "Front must be 200 characters or fewer"; a 201-character back shows "Back must be 200 characters or fewer". No card is saved.
17. Spaces at the start and end of the front and back are removed before saving.
18. A newly saved card appears in the deck's card list in box 1.
19. Sending an invalid card straight to the server action, without going through the form, is rejected with the same messages and saves nothing.

**Study**
20. When a deck has no cards, the Study button is disabled and "Add a card first" is shown.
21. When a deck has at least one card, the Study button opens `/decks/[id]/study`.
22. Given cards A (box 3, oldest), B (box 1, newest) and C (box 1, oldest), the session shows C, then B, then A.
23. Each card first shows only its front, with a "Show answer" button.
24. Clicking "Show answer" reveals the back and the "Correct" and "Wrong" buttons.
25. Clicking "Correct" on a card in box 2 saves it in box 3; on a card in box 5, it stays in box 5.
26. Clicking "Wrong" on a card in box 4 saves it in box 1; on a card in box 1, it stays in box 1.
27. Every card in the deck is shown exactly once per session, including cards answered wrong.
28. After the last card, the page shows "Done — X of Y correct", where Y is the number of cards in the deck and X is the number answered "Correct", plus a link back to the deck.
29. Reloading the deck page after a session shows each card's updated box.
30. Leaving a session halfway keeps the new boxes of the cards already answered.

**Security**
31. No client component imports the Supabase client or reads `SUPABASE_SECRET_KEY`.
32. Row level security is enabled on `decks` and `cards`, with no policies.

## Implementation Decisions

**Stack.** Next.js App Router with TypeScript, Tailwind for styling, Supabase Postgres for data, Vitest for tests, deployed on Vercel. No new npm packages beyond the standard Next.js, Supabase and Vitest setup without asking first.

**Glossary.** A *deck* is a named group of cards. A *card* has a front (the question) and a back (the answer). A *box* is a card's Leitner level, from 1 to 5. A *study session* is one pass through every card in a deck.

**Schema.** See the Data Model section. Server-side validation is the source of truth for text length.

**Security.**
- Row level security (RLS) is enabled on both tables, with no policies. The public key therefore gets no access at all.
- The app reaches Supabase only from server code, through a server-only client built with `SUPABASE_SECRET_KEY` read from `process.env`. That key bypasses RLS.
- No client component imports the Supabase client or the secret key.
- Nothing is per user. All decks are shared by everyone who uses the app.

**Domain module.** This is a pure module with no imports from Next.js or Supabase, and it is the only place that holds business rules:
- `validateDeckName(input)`: trims the input. Fails if the result is empty or longer than 80 characters. On success it returns the trimmed name, otherwise an error message from the Acceptance Criteria.
- `validateCard({ front, back })`: trims both fields. Each is required and limited to 200 characters. On success it returns the trimmed fields, otherwise an error per field, using the exact messages from the Acceptance Criteria.
- `nextBox(currentBox, correct)`: when correct, returns the current box plus 1, but no more than 5. When wrong, returns 1.
- `orderForSession(cards)`: returns a new array sorted by box from lowest to highest, then by `created_at` from oldest to newest. It does not change the input.
- `summarize(results)`: takes a list of answers marked correct or wrong and returns `{ correct, total }`.
- `formatCardCount(n)`: returns "1 card" when `n` is 1, and "N cards" otherwise.

**Data access layer.** A thin server-only module of query functions:
- list decks with their card counts
- get a deck with its cards
- create a deck
- add a card
- set a card's box

**Server Actions.**
- Create deck: validates with `validateDeckName`, inserts the deck, and refreshes the home page.
- Add card: validates with `validateCard`, inserts the card with box 1, and refreshes the deck page.
- Record answer: takes a card ID and whether the answer was correct, reads the card's current box on the server, writes `nextBox(currentBox, correct)` and returns the new box. The client never sends a box number.
- When validation fails, an action returns field errors for the form to display and writes nothing.

**Routes.**
- `/`: the list of decks with card counts, plus a form to create a deck.
- `/decks/[id]`: the deck's name, a form to add a card, the list of cards with their box numbers, and the Study button (disabled with "Add a card first" when the deck has no cards). An unknown ID returns a not-found page.
- `/decks/[id]/study`: the server loads the cards and orders them with `orderForSession`. A small client component then walks through them one at a time: show the front, Show answer, Correct or Wrong (which calls Record answer), then the next card. After the last card it shows "Done — X of Y correct" and a link back to the deck.

**Files.** Keep each file under about 200 lines.

## Testing Decisions

**What makes a good test.** A test checks behaviour you can see through the domain module's public functions: given these inputs, expect this output. Tests don't reach into internals, mock collaborators, or touch the database or Next.js.

**What gets tested.** Only the pure domain module, with Vitest, written test-first. This is the single test seam.
- `validateDeckName`: empty input, input of only spaces, trimming, exactly 80 characters passes, 81 characters fails. Each failure asserts the exact message.
- `validateCard`: front missing or back missing (each on its own and both together), input of only spaces, trimming, exactly 200 characters passes, 201 characters fails. Each failure asserts the exact message.
- `nextBox`: correct from box 1 to 4 moves up one; correct at box 5 stays at 5; wrong from any box gives 1, including when already in box 1.
- `orderForSession`: sorts by box, breaks ties by `created_at`, does not change its input, and returns an empty list when given one.
- `summarize`: counts correct answers and the total, including for an empty list.
- `formatCardCount`: 0 gives "0 cards", 1 gives "1 card", 2 gives "2 cards".

**What is not tested automatically.** The Server Actions, the data access layer and the pages are thin wrappers. They are checked by hand in the running app.

**Prior art.** None. This is a new repo, and these will be its first tests.

## Out of Scope

- Deleting or editing decks or cards, including renaming
- Login, user accounts, and data kept separate per user or per browser
- Due dates or review intervals for each box
- Showing a missed card again within the same session
- Typed answers and automatic answer checking
- Stats, charts, study history, and a way to reset progress
- Import or export, search, reordering, tags
- AI features and paid APIs

## Further Notes

- The project is a 2-hour assignment, so keep the code as small as possible within this spec.
- Never print or commit `.env` files. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` come from `process.env`, and Vercel needs both set.
- Schema setup (tables, constraints and enabling RLS) should be kept as a SQL migration file in the repo so it can be rerun.
