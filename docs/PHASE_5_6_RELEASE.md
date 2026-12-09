# Phase 5.6.2–5.6.5 — Month 05 release

- 5.6.2 Learning Engine: version-2 repair for missing/invalid SRS schedules, keeping valid schedules, historical quiz scores, notes, answers and IDs. Progress table marks older quiz versions; resume after all published days leads to latest day.
- 5.6.3 Audio: consistent Apple preference in standard player, Yuna on iOS / Google elsewhere; preserve direct iOS player, no change to adaptive speed profiles. Month 05 audio description updated. Tests updated for correct fallback order. No MP3 added. Actual device audio not tested.
- 5.6.4 UI/UX: dynamic Home publication status, cached normalized Library search per render, touch target / wrapping / mobile input improvements, no change to layout theme. No measured browser performance or screenshots.
- 5.6.5 Final QA: 150 continuous published days, 25 batches, 1937 existing sense keys, 180 roadmap days, 5 changed quiz versions maintained. Content QA report remains in PHASE_5_6_1_CONTENT_QA.md. Added Month 05 regression coverage to the existing Node scripts. Static checks passed in connector; full Node execution must be confirmed from actual runner. Do not describe this as real iPhone/iPad testing or language certification.

The previous five batches and progress storage schema are unchanged. Keep backup/export available. Next: Month 06 (151–180).

CI: `.github/workflows/qa.yml` runs `node scripts/qa-all.mjs` on pushes and manual dispatch; checks do not alter progress data or deployment. See Actions run conclusion for verification.
