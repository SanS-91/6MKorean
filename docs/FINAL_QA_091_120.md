# Phase 4.6 — Month 04 integrated QA
Source: 73fbde5bf6fea3b1635bcdca51e40133da92a253. Day 001–120, 20 batches.

## 4.6.1 Content
30 Month 04 lessons checked; 3843 targeted assertions passed, no example-to-task exact-reuse warning above 20%. Fixed 만들느라고 → 만드느라고, 듣다 → 들을수록 explanation, selected lexical notes, and Day 120 ambiguous item (quiz version 2). Applied conservative within-word liaison and common endings, 1309 changed annotation occurrences including repeated views, 6 word annotation edits. Not comprehensive G2P or native-speaker review; explicit approximation label.

## 4.6.2 Learning
Rebuilt Month 04 extension using actual KoreanLearningEngine.expand and the Day 001–090 catalog; preserved all 1645 prior sense keys and existing local storage schema. Day 120 stale score remains visible, reattempt required to qualify under new quiz version. Assessment per-group display now uses 60% target, guards incomplete group data; total 75% unchanged. Existing completed flags not reset.

## 4.6.3 Audio
Keep tested engine and user-selected Google/Yuna profiles; clarify Month 04 automatic rates and single-voice fallback in UI. No MP3 generation or physical speaker verification.

## 4.6.4 UI/UX
Long Korean/Latin sentences, choices, and assessment text wrap on mobile; focus outline and mobile answer touch targets. Existing Home/Roadmap/Review and lazy loading unchanged. App/style/batch cache revisions bumped. Permanent Day 120 UI regression added.

## 4.6.5 Final QA
Run node scripts/qa-all.mjs in Node for complete offline gate. Targeted assertions above executed before commit. Separate mock-DOM and audio results to be reported if run; real browser/device and Pages deployment remain separate.

## Executed post-change tests
- Audio: original 114 assertions plus 210 Month 04 speed checks, zero failures; mock speech only.
- Learning: 44 assertions using repository unit tests and current published index, zero failures.
- UI mock DOM in three disjoint lesson subsets: Day 001–012 & 091–120 (7,703 assertions), 013–054 (7,838), 055–090 (6,942). 120 lessons, 20 batches × 6 skill routes, 6 roadmap months; 21,157 rendered audio controls across runs. Cache/retry, assessment v2, old backup compatibility and old assessment regressions passed. Counts include repeated setup, not unique cases; no real browser.
- Post-scan corrected 21 past-ending annotation occurrences (including repeated views). No quiz, content source text or sense key changes in this follow-up. Final read-back of revised batches required.
