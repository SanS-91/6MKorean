# 🌸 6MKorean
한국어를 매일 조금씩 — tiếng Hàn đời thường trong 180 ngày.

## Phase 1 — Curriculum
- [Master Curriculum Map — 180 days](docs/CURRICULUM.md)
- [Machine-readable curriculum](data/curriculum.json)
- [Lesson authoring and quality standard](docs/LESSON_STANDARD.md)

Status: Phase 3B.6.3. Days 001–060 are implemented; Day 061–180 are roadmap-only. Spaced repetition is implemented; fixed neural audio is not yet implemented.
90 minutes per day, 270 hours; TOPIK level 4 is an aspirational goal, not a guarantee. Everyday communication, Korean culture, travel, hobbies and relationships take priority over specialized business Korean.

## Run / preview
- Serve the repository root over HTTP (e.g. `python -m http.server 8000`), open `http://localhost:8000/`.
- GitHub Pages: Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save. Expected URL after successful deployment: https://sans-91.github.io/6MKorean/
- Browser Korean TTS requires a ko-KR voice installed on the device; audio is not a pre-generated native recording.
- Local progress, scores, answers, notes and weak flashcards are stored per browser. Recording is temporary, requires HTTPS/localhost and microphone permission.
- Phase 2 QA: JavaScript parse, curriculum schema, answer key ranges, six 90-minute plans, asset paths and template generation checked. Full real-browser/device/audio QA remains Phase 7.

## Phase 2.1 — pilot refinement
- More spacious homepage hero, five cycle palettes, distinct color accents for ten lesson sections.
- Day 001–006: 99 timed subactivities (90 minutes/day), 20 audio contrast groups / 99 audio items, 33 contextual examples, 51 listening prompts, 75 writing/translation prompts and 66 quiz questions. Counts include review repetitions.
- Sequential TTS at 1× / 0.75×, replay twice, cancel on navigation; still device-dependent ko-KR, not validated human speech.
- QA: 55 data/template checks passed; sequential audio queue, cancellation and replacement verified with mocked speech synthesis. Physical-device layout, natural pronunciation and real playback remain unverified.

## Phase 2.2 — Korean-first & study enrichment
- Korean primary titles for all 180 days, 6 months, 30 cycles; Vietnamese subtitles preserved.
- Day 001–006: 123 vocabulary exposures (94 distinct Korean entries), 63 annotated examples; Hangul pronunciation, approximate Vietnamese reading cue, part of speech, lemma/inflection and sound change notes. Vietnamese cues are approximate, not Korean tones or IPA.
- 90-minute guided schedules, vocabulary 20–25 minutes and examples 15–20 minutes per day. Prior knowledge sections retained; schedule is authoritative.
- Eight skill review routes: pronunciation, vocabulary, grammar, listening, reading, speaking, writing/translation and topics. Includes two short comprehension passages; pilot scope only. More advanced content not yet published.
- QA: 78/78 data and simulated template/routing checks passed. Physical-browser/voice testing remains unverified.

## Phase 2.3 — pronunciation convention
- Replaced Vietnamese respelling in pilot vocabulary, examples, dialogues and annotated exercise answers with hyphenated Latin pronunciation using the Revised Romanization alphabet and annotated Hangul reading. This is a learner-oriented reading guide rather than exact official RR in every sound-change case. See NIKL: https://www.korean.go.kr/front_eng/roman/roman_01.do .
- Roadmap revisions are proposals pending approval; Day 007–180 remain unpublished.

## Phase 3A.1 — introductions, family and objects
- Published Day 007–012 as a separate batch JSON: 5 lessons, 1 review, 90 vocabulary slots plus 28 review slots, 75 annotated examples, 24 sentence expansion steps, 36 dialogue lines, 50 listening prompts, 50 translation tasks and 70 quiz questions.
- Structured grammar cards and reading comprehension passages per lesson; integrated 8 skill review routes, automatically generated published range and Review Day links. RR-based hyphenated reading guides follow annotated Hangul.
- Audio remains browser ko-KR TTS; native voice playback and physical-device QA pending. SRS not yet implemented. Library flashcard keys currently group identical spelling, including some multiple senses; lesson metadata distinguishes senses.

## Phase 3A.1 content diversity revision
- Audited all Days 001–012. Replaced repetitive drill subsets in Days 001–006; rewrote independent listening, transfer exercises, contextual dialogue, connected reading and review quiz in Days 007–012. New content keeps RR-based annotated reading. Intentional recall and beginner phonology repetitions retained.
- Revision keys isolate changed prompts from old saved answers; previous completion stays intact. Day 012 quiz version 2 is scored separately from the previous result. Real-browser/audio and independent native-language validation remain pending.

## Phase 3A.2 — routines, numbers and time
- Days 013–018: 5 learning days and 1 fresh review day. 128 vocabulary slots, 72 contextual examples, 50 independent listening prompts, 50 transfer tasks, 70 quiz items, 36 dialogue turns, 6 reading passages, 24 sentence expansion steps. Added audible number/clock/weekday reference charts and two-number-system comparison.
- Applied diversity gate: five learning days contain no exact example reuse in listening/reading, at most 12.5% in writing per day and 16.7% in dialogue per day. Phrase-level pronunciation may vary in connected speech; native audit and real-device audio testing pending.

## Phase 3A.3 — weather, experiences, plans, hobbies and ability
- Days 019–024: 5 learning days and 1 review; 136 vocabulary slots (including 36 review slots; not unique new lemmas), 72 contextual examples, 50 listening prompts, 50 transfer tasks, 70 quiz items, 36 dialogue turns, 6 reading passages, 24 expansion steps, 6 audible reference charts. Each day 90 minutes of guided study.
- Independent listening and reading; exact example overlap checked per day. Grammar includes adjective conjugation, short negation, ㅂ/ㄷ irregulars, past, future, desire, ability and 못. Browser TTS remains the audio engine; real-device and independent native-language QA pending.

## Phase 3A.4 — Month 01 complete
- Days 025–029 cover ordering food, shopping, directions, invitations and connecting sentences; independent practice, 100 vocabulary slots, 60 contextual examples, 40 listening prompts, 40 transfer tasks, 50 quiz items, 30 dialogue turns, 5 reading passages and 20 expansion steps.
- Day 030 is a dedicated 90-minute cumulative internal assessment: 30 objective items (10 listening, 10 reading, 10 vocabulary/grammar incl. pronunciation), 6 writing tasks, 3 speaking tasks, separate self-assessment rubrics and local saved skill scores. Objective target 23/30; writing/speaking self-rated, not automatically scored. Review material collapsed until opened. Not an official TOPIK exam.
- Browser ko-KR TTS, native-language editorial and physical-device validation still pending.

## Phase 3B.1 — food and everyday ordering
- Days 031–036: 100 focus vocabulary slots and 38 review slots; 70 examples, 50 listening tasks, 50 writing/translation tasks (7 short paragraph prompts and 6 reverse-translation prompts), 70 objective items, 48 dialogue turns, 38 reading lines, 24 expansion steps and 6 audio charts. Each day 90 minutes. Everyday scenarios only.
- Added multiline paragraph input, saved locally, plus Korean-source display and answer-side audio for reverse translation. Listening/reading/dialogue/writing examples authored separately; exact overlap checked. RR-based annotated pronunciation; device/native QA pending. Browser TTS remains in use.

## Phase 3B.2 — fashion and beauty
- Days 037–042: 100 focus vocabulary slots + 40 review slots, 70 contextual examples, 50 listening tasks, 50 translation tasks (7 paragraph and 6 reverse-translation prompts), 70 quiz items, 48 dialogue turns, 38 reading lines in 6 passages, 24 expansion steps, 6 audible charts. 90 minutes/day.
- Topics: clothing and style, personal skincare routines (language practice, not medical advice), salon requests, hypothetical online returns and product comparisons. Added present relative clauses, temporal clauses, polite negative requests, permission/condition and superlatives. Balanced answer positions; exact overlap checked across examples and practice within each lesson. RR-based annotated pronunciation; native and device QA pending.

## Phase 3B.3 — travel and transport
- Days 043–048: 100 focus vocabulary slots + 40 review slots, 70 contextual examples, 50 listening tasks, 50 translation tasks (7 paragraph and 6 reverse translation prompts), 70 quiz items, 48 dialogue turns, 38 reading lines in 6 passages, 24 expansion steps and 6 audio charts. 90 minutes/day.
- Airport procedures, lodging, transfers, sightseeing and resolving travel problems; obligation, intention, polite requests, interruption, experience and resulting changes. Travel schedules/routes/rules are hypothetical; not real travel guidance. Quiz answer positions balanced and shuffled. RR-based representative pronunciation; independent native/device QA pending.

## Phase 3B.4 — everyday health and exercise
- Days 049–054: 100 focus vocabulary slots + 40 review slots, 70 contextual examples, 50 listening tasks, 50 translation tasks (7 paragraph and 6 reverse translation prompts), 70 quiz items, 48 dialogue turns, 38 reading lines in 6 passages, 24 expansion steps and 6 audio charts. 90 minutes/day.
- Body and symptoms, appointment and pharmacy communication, exercise vocabulary and logs, sleep/rest, and eating habits. Reason, conditions, purpose, temporal clauses, polite prohibitions, suggestions and commitments. Hypothetical language practice, not medical, medication, exercise or nutrition advice. Quiz positions balanced/shuffled; representative RR-based pronunciation; independent native/device QA pending.

## Phase 3B.5 — home and communication; Month 02 assessment
- Days 055–059: 100 focus vocabulary slots, 60 contextual examples, 40 listening items, 40 writing/translation tasks, 50 quiz items, 40 dialogue turns, 30 reading lines, 20 expansion steps. Day 060: 30 objective questions (10 listening, 10 reading across five passages, 10 language), six writing tasks and three speaking tasks, separately self-scored. 90 minutes/day, cumulative scope Days 001–059, emphasis on Month 02. Objective pass 23/30, separate self-rating; not official TOPIK.
- Home/furniture, chores, neighborhood, rescheduling, messages and promises. Review vocabulary 50 existing entries. Balanced shuffled answer positions; representative RR-based pronunciation and browser TTS; native/device QA pending. Month 02 complete at content level.

## Phase 3B.6.1 — Content QA
- Days 001–060 static audit: 56 exercise annotations filled, 5 titles aligned, two review labels corrected, Day 034 quiz repaired with versioned scoring. No new lesson days. See [QA report](docs/CONTENT_QA_001_060.md); run `node scripts/qa-content.mjs`. Independent native editorial and real-device audio QA pending.

## Phase 3B.6.2 — Learning Engine
- Sense-aware index: 842 learning entries from 830 distinct Korean spellings in Day 001–060. Explicit IDs and curated aliases distinguish homographs and merge known equivalent glosses. Existing bundled 배, 밤 and 눈 entries display separately with context.
- Four-grade flashcards, 1/3/7/14/30-day intervals, 10-minute retry and one-day hard review; only completed-day vocabulary or explicitly reviewed/marked entries are scheduled. Legacy weak markers migrate conservatively to every corresponding sense; original completion, scores, notes and answers preserved. Existing completed-day items initially due.
- Home/Progress due summary; Review due/weak/unscheduled/all queues; Library search, month/topic/POS/status filters, source days and pagination (48 entries). Browser-local storage only. No device synchronization or actual native/device QA yet.
- Run `node scripts/qa-learning.mjs` for deterministic engine and full-dataset tests. See [Learning Engine](docs/LEARNING_ENGINE.md).

## Phase 3B.6.3 — Audio Upgrade
- Korean-only voice selection with separately saved A/B device voice preferences, six rates (0.65–1.25), 1–3 repeats and configurable pauses. Role-play silence, shadowing, contiguous passage playback and clear source/fallback labels. Recording stops model playback.
- Fixed MP3-ready manifest and opt-in Azure Speech generation script; SunHiNeural (A), InJoonNeural (B). No credentials configured and no paid synthesis performed; manifest initially empty, browser TTS remains actual playback. Run `node scripts/generate-audio.mjs` for a free local inventory dry run; see [Audio Upgrade](docs/AUDIO_UPGRADE.md).
- Deterministic audio tests: `node scripts/qa-audio.mjs`. Native audio and real-device verification pending.

## Phase 3B.6.4 — UI/UX & Performance
- Startup data now uses a compact published index; on-demand six-day batches. Raw startup JSON 435,620 bytes vs 3,068,673 bytes (85.8% reduction); real network timings not measured.
- Home learning task, mobile navigation, section checklist, compact audio settings, batch-filtered skill review, month/section progress, validated JSON backup restore. No cross-device automatic synchronization.
- After changing lessons, regenerate the index: `node scripts/build-index.mjs`; check with `node scripts/build-index.mjs --check`. Run `node scripts/qa-ui.mjs` for mock regression checks. See [UI/UX & Performance](docs/UI_UX_PERFORMANCE.md). Device and native audio QA pending.

### Phase 3B.6.4r1 — Home & Dialogue refinements
Home is a compact two-path dashboard (Roadmap / Review), without the full day grid or skill grid. Roadmap contains only the daily curriculum, including its scheduled review and assessment days. Skill-based review lives in Review. Dialogue now displays actual browser voice names, includes identical-phrase A/B tests and visually marks roles. When the selected voice IDs are identical, the engine selects a distinct Korean B voice if available; when only one voice exists, optional pitch contrast (A 1.12, B 0.82) simulates a role distinction. This is not a second real speaker and some devices may ignore pitch. The fixed neural MP3 manifest remains empty. Audio tests 28 and mock UI tests 30 passed; no physical-device listening verification.

### Phase 3B.6.4r2 — Six-month overview
Home restores the spacious hero and keeps two distinct Roadmap/Review paths. Six color-coded month cards summarize the actual curriculum themes, learning goals, publication status, personal progress and links to the selected Roadmap month. Course summary: 150 topic lessons, 24 review days, 6 monthly assessments and 270 planned study hours. Roadmap restores the pre-r1 header, statistics, month selector, cycle/day grids and release banner; only the duplicate skill review hub is removed. No content, progress, or audio changes. 40 mock UI checks passed; physical-device rendering not verified.

## Phase 3B.6.5 — Final QA
- Content and published index checks passed; 684 learning/audio/mock UI assertions passed (45 + 28 + 611), including all 60 lesson routes, 60 batch-specific skill routes and six roadmap months. Exact quiz threshold and backup consistency hardened. Lesson standard v1.2 matches actual assessment format and Month 03 targets.
- [Final QA report](docs/FINAL_QA_001_060.md). Rebuild index after content edits; run `node scripts/qa-all.mjs`. Physical-device, native-language and fixed neural audio QA remain outstanding. Ready to start Month 03 content authoring, not full release certification.

## Phase 3C.1A — Google Korean voice preference
- Main learning audio prefers Google 한국의 when available, independent of dialogue roles; natural pitch, Korean-only fallback, and one-main-voice dialogue option. See [Google voice update](docs/AUDIO_GOOGLE_PRIORITY.md).

## Phase 3C.2 — Relationship & honorifics (Day 067–072)
- Five new lessons and review, 90 minutes/day; 72 days published. See [batch QA](docs/PHASE_3C_2_RELEASE.md).

## Phase 3C.3 — Memories & plans (Day 073–078)
- Five new lessons and review, 90 minutes/day; 78 days published. See [batch QA](docs/PHASE_3C_3_RELEASE.md).

## Phase 3C.4 — Leisure & hobbies (Day 079–084)
- Five new lessons and review, 90 minutes/day; 84 days published. See [batch QA](docs/PHASE_3C_4_RELEASE.md).
