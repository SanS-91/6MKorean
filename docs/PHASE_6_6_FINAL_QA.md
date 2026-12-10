# 6MKorean v1.0 – Phase 6.6 final release candidate

- Scope: 180 published days, 30 batches, 270 planned hours, 6 monthly assessments, 2157 vocabulary sense entries.
- Content QA: prior CI run 48466519330 passed after canonical index rebuild. 3,746 vocabulary occurrences, 2,090 examples, 1,265 listening tasks, 1,333 practice tasks, 2,156 quiz items, 10,815 annotations. Static QA is not native editorial certification.
- Learning: canonical index generated with KoreanLearningEngine; SRS keys, saved answers and progress schema unchanged. Course assessment history added to My progress. Scores are internal and not comparable as a standardized scale.
- Audio: existing Google/Yuna device preference, iOS legacy path, speed profiles, roleplay and fallback retained. Manifest has zero fixed MP3 clips; browser/device TTS. Actual audio, iOS silent switch and microphones need device tests.
- UI: existing pastel Home/Roadmap/Review/Library preserved; TOPIK 53/54 approximate live character count, paragraph display and horizontal assessment table added. Mock DOM is not visual browser validation.
- Release: assets cache version 6.6; 180-day index canonical. Run node scripts/qa-all.mjs. GitHub Pages deployment, device testing and native editorial review remain separate.

## Acceptance checklist on actual devices
1. Load Home and Month 06, verify 180/180 published (not completed); open Day 001, 090, 174, 179, 180.
2. On desktop Chrome/Edge and iPhone/iPad Safari, test main TTS, A/B, slow/shadowing and stop; switch out of Silent Mode; test microphone permission.
3. Type a Korean essay and verify character count survives reload. Test progress backup and restore using a copy.
4. Check mobile navigation, long paragraphs, chart labels and assessment table horizontal scroll; avoid resetting existing progress.
5. Have a native editor sample each month, particularly pronunciation, register, distractor validity and essay models; revise if needed.
