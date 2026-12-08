# Phase 3B.6.4 — UI/UX & Performance

## Changes
- Home: next learning day, Korean topic, objective and self-marked section progress; due review summary retained. Mobile: bottom navigation, compact lesson jump selector, collapsible audio settings with always-visible stop/status, safe-area padding. Desktop retains sidebar. Progress indicators distinguish self-reported section work from official day completion.
- Lesson: 9 trackable sections (assessment: 4), saved independently. Existing completed days show all sections done; original quiz and assessment completion rules remain unchanged. Unmarking completion restores explicit section marks. No automatic skill or TOPIK proficiency assessment.
- Review skill pages load/render one six-day batch; reading answers keep their original global IDs. Vocabulary, topic, roadmap, review center, library and progress use the published index. Library keeps 48-entry pagination.
- My Progress: month and section completion, mean quiz score across scored days, detailed rows; export and validated import of local JSON, with explicit replacement confirmation. No cloud sync. Import writes successfully to storage before replacing in-memory data; malformed files rejected.
- Lazy loading: curriculum + published index initially, on-demand lesson batch fetched once per session with per-batch content fingerprint; failures show retry and Home/Roadmap links. Route tokens prevent stale responses from replacing a later route. No new lesson content.

## Data transfer comparison
Raw UTF-8 JSON bytes, excluding HTML, CSS, JS, audio and transport compression:
- Before: 3,068,673 bytes (curriculum + 10 full lesson batches).
- After, Home: 435,620 bytes (curriculum + compact index), 85.8% less.
- Home + first lesson batch: 650,421 bytes (78.8% less than previous startup data).
- 60 published days, 842 sense entries. These are data sizes, not measured real-world load times.

## Release workflow
After adding or editing lesson JSON, run `node scripts/build-index.mjs` to regenerate `data/published-index.json`, then `node scripts/build-index.mjs --check`. Commit the index with the lesson changes. Bump the startup index/curriculum query version in app.js and script/style version in index.html when releasing new content. Batch URLs receive deterministic content fingerprints. The index uses the existing sense keys from learning.js.

## Validation
21 mocked-DOM and backup checks passed during implementation: index-only routes, one-group fetch and reuse, partial failure/retry, assessment and reading key continuity, migration and backup validation. Run `node scripts/qa-ui.mjs`. Actual iOS/Safari, Android, desktop rendering, real network timings, scroll behavior and audio quality still need device verification. The MP3 neural manifest remains empty from Phase 3B.6.3; Browser TTS is actual audio.

## Data safety
Local storage key unchanged. No deletion or reset of user progress. Import is explicitly replacement, not merge: export an existing backup before confirming. File limits and schema validation apply; invalid backup cannot silently replace progress. Recording remains transient.
