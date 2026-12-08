# Phase 3B.6.2 — Learning Engine

## Vocabulary identity
Day 001–060: 830 distinct spellings, 842 learning entries after known homograph separation. This is an index of learning entries, not a verified exhaustive count of dictionary senses or lemmas. The engine separates 배 (pear/belly/boat), 밤 (night/chestnut), 눈 (snow/eye), 저, 이, 안, 일, 열, 보다 and 쓰다. Related meanings may remain together; equivalent glosses in current lessons use curated aliases. Each entry retains all source days. For future lessons, reuse an existing sense ID (the value returned by the sense logic in assets/learning.js) for the same sense; explicitly set a new stable `senseId` for a new sense. Do not change existing IDs casually. Review new gloss variants and new bundled homographs as part of content QA.

## Review scheduling
- Completed-day entries not yet scheduled: first review after 1 day.
- In a fresh unscheduled flashcard, Good advances to 1 day; successive Good ratings use 3, 7, 14, 30 days, then 30 days.
- Again resets the interval and schedules 10 minutes; Hard reduces the step and schedules 1 day; Easy advances two steps, capped at 30 days.
- Marking a word as weak schedules it immediately; unmarking clears the weak flag without deleting the schedule.
- Weak is independent of due status. The due queue shows items whose timestamps have arrived, not all items due later in the calendar day.
- A reviewed card leaves the current Review session. Reselect a pool or revisit Review to refresh. No push notifications.
- All and unscheduled pools include published words not yet studied; the automatic due queue does not.

## Migration and persistence
The local storage key remains unchanged. Version 2 migration keeps old completion, scores, notes, answers and rubrics. Existing completed-day vocabulary is initially due; a historical weak marker for a spelling is copied to all its indexed senses. No automatic enrollment of unstudied vocabulary otherwise. Schedule and weak flags are local to the browser; exporting progress includes both. No cross-device sync or import in this phase.

## Validation
Deterministic grade and migration checks, full published-dataset index checks (842 entries, 830 spellings), and simulated DOM route rendering for Home, Library, Review, Progress, vocabulary skill, Day 002 and Day 060 passed during implementation. Run `node scripts/qa-learning.mjs` for regression checks. Simulated rendering is not a real-browser interaction or physical-device test. Native pronunciation validation, audio upgrade, full responsive and storage testing remain later phases.
