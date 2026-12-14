# 04: Polished, phone-friendly UI

**What to build:** Restyle the three pages (`/`, `/decks/[id]` and `/decks/[id]/study`) with one clear, consistent visual direction that works well on a phone. Use the `frontend-design` skill to choose and apply the direction. This is styling and layout only. The behaviour, wording and error messages stay exactly as they are.

**Blocked by:** 03 (Study session with Leitner boxes).

**Status:** ready-for-agent

- [ ] The plan names the visual direction (type, colour, spacing) chosen with the `frontend-design` skill, and it is approved before coding starts.
- [ ] Every page works at 375px wide with no horizontal scrolling. Forms, card lists and study controls fit the screen.
- [ ] Buttons and inputs are at least 44px tall, and Correct and Wrong are easy to tell apart and to tap with a thumb.
- [ ] The study card makes the front and the revealed back easy to read at a glance, and shows the current card's position, for example "3 / 10".
- [ ] Validation errors appear next to the field they belong to and are easy to see.
- [ ] Empty states are styled: no decks yet, a deck with no cards, and the disabled Study button with "Add a card first".
- [ ] All form inputs have labels, and the text has enough contrast to read.
- [ ] No new npm packages are added without asking.
- [ ] `npm test`, `npm run lint` and `npm run build` still pass, and no test is changed or removed.
- [ ] Every acceptance criterion from tickets 01–03 still holds.
