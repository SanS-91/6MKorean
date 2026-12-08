# Month 03 final QA — Phase 3C.6.2–3C.6.5

Source baseline: 46bf6f36fc327901c9d24e8590887cd4b5fcf859. Day 001–090, 15 batches. Tests executed in a JavaScript connector runtime with the repository source, in-memory JSON and mock DOM/audio; they do not certify a real browser, physical iOS device, native speaker or actual network performance.

## Learning Engine / Audio
- Repository qa-learning assertions: 45 passed, all 90 lessons; 1,265 sense entries / 1,234 spellings. Actual LearningEngine.build output exactly matches published index words. Existing state keys and schemas unchanged.
- Repository qa-audio assertions: 114 passed. Six-month adaptive speed, Google desktop / Yuna iOS, role A/B, system fallback, errors, silent start, legacy mobile direct speech, queue/cancel.
- No changes to audio.js, learning.js, backup.js, lesson data or index.

## UI / UX
- Pre-change mock-DOM regression in two subsets: 48 + 42 lessons, 8,593 + 8,111 assertions (includes repeated setup; not unique cases), 8,087 + 7,648 rendered audio controls. All 15 batches × 6 skill routes and six Roadmap months covered. Lazy load, retry, cache, backup and quiz thresholds covered.
- Found: assessment reverse-translation tasks did not show Korean source and played Vietnamese answer with Korean TTS. Regular reverse-translation placeholder also requested Korean output.
- Fixed: source displayed, Vietnamese answer correctly labeled, Korean-only source playback, correct placeholder, explicit listening skill/day metadata for both quiz renderers; kept answer keys and assessment scores unchanged.
- Added permanent Month 03 regression checks to scripts/qa-ui.mjs. Post-change subset (Day 049–090, seven batches + two startup batches): 8,129 assertions passed. Full post-change mock-DOM regression should be run with qa-all.mjs in Node; separate physical device checks remain pending.

## Performance and release
- Startup requests curriculum/index only; lesson batches loaded on demand, cached once per session and retry on failure. No extra lesson batch downloaded on Home/Roadmap/Review/Library; checked in mock DOM.
- Responsive CSS and layout retained. No real browser screen-width or latency benchmark performed.
- Published Pages workflow for baseline commit succeeded: https://github.com/SanS-91/6MKorean/actions/runs/48113674303 . Final commit deployment needs separate status check.
- Keep iOS Silent Mode off when testing speaker output. Verify Day 010, 085, 090: play vocabulary, dialogue, assessment listening, translation source; test repeat/stop and progress backup.
