# Phase 3B.6.1 — Content QA (Days 001–060)

Baseline: 93b67462d73d9d80b02163e47567615ed718e189. Static audit and targeted editorial corrections, not native-speaker certification. No Month 03 lessons added.

## Changes
- Days 001–006: annotated 8 listening and 48 practice tasks (reading, RR-based guide, POS/type, form and sound note). For analysis questions, annotation describes the Korean target, not the Vietnamese answer. Original prompts/answers and saved task keys unchanged.
- Five lesson titles aligned to Korean roadmap titles; existing day IDs unchanged.
- Day 022 정말 and Day 035 늦다 marked review. Other homographs (저, 안, 일, 쓰다, 보다) have different senses/functions and remain new. Sense-aware library belongs to Phase 3B.6.2.
- Day 034 quiz Q5 duplicate options repaired; specified Sino-Korean numbers and kept answer 일 킬로그램. Incremented quizVersion, preserving prior completion.
- Added reusable dependency-free audit: `node scripts/qa-content.mjs`. Checks data structure, metadata, roadmap alignment, quiz and assessment structure, exact example overlap (warnings only, excluding foundational sound drills).

## Static audit of corrected data
60 published days, 180 roadmap entries, 3,748 annotated items, 716 quiz questions, 2 assessments; zero errors and zero overlap warnings under the script's rules. Totals unchanged: 1,346 vocabulary exposures, 702 examples, 501 listening, 517 practice.

## Remaining limitations
The audit checks structural completeness, not accuracy of every pronunciation, translation, semantic paraphrase, or answer key. No independent native-language or physical-device/audio review. Intentional retrieval repetitions retained. Existing local progress schema unchanged.
