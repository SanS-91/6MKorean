# Month 03 — Phase 3C.0 Content Architecture

Baseline: Phase 3B.6.5 (138c872). Planning only; no lesson routes published by this phase.
Machine-readable planning matrix: [month-03-content-matrix.json](month-03-content-matrix.json).

## Scope
25 teaching days, four six-day-cycle reviews (066, 072, 078, 084), cumulative assessment 090. Korean-first titles and existing Home/Roadmap/Review layout remain unchanged. Follow LESSON_STANDARD.md v1.2 and its 90-minute design.

## Vocabulary audit
Compared candidates with all 842 indexed sense entries (830 distinct spellings) in published-index.json. The matrix contains 543 candidate exposures (405 first-seen spellings, 98 foundation spelling matches, 40 repeated Month 03 spellings not in foundation). Each teaching day has 20–23 candidates. These are orthographic matches, not verified novel senses. During authoring confirm lemma + sense + POS, remove accidental inflections/fragments, replace awkward chunks, verify Hangul reading and syllable-separated Latin pronunciation, preserve sense IDs and review flags. Do not claim 405 verified new words.

## Grammar and progression
Matrix distinguishes introduction, extension and retrieval. In particular 061 -아/어하다 revisits 032; 074 experience and change revisit 046/047; 076 intention revisits 044; 079/087 -다가 revisits 045; 085 condition revisits 050. Quoted statements on 081 precede quoted questions/proposals on 082. For reported statements distinguish action verb -ㄴ/는다고, descriptive verb -다고, noun -(이)라고; include tense and register. Verify prerequisite coverage against actual lessons, not just curriculum descriptions. Advanced patterns may appear as annotated chunks only before explicit teaching.

## Authoring requirements per teaching day
- 20–25 vocabulary exposures including planned retrieval; 2–3 grammar patterns/contrasts; 15–18 contextual examples.
- 8–10 listening items as editorial target: blend information extraction, dictation, inference and discrimination; independent texts and hidden answers.
- Coherent reading of 4–8 sentences; dialogue of 10–14 turns with named speaker roles, relationship and consistent register.
- Two connected translation paragraphs (one per direction), with natural alternatives; guided 1–2 minute output. These are targets within 90 minutes, not mandatory additional study time.
- Original contexts in each module; compare normalized Korean against all earlier lessons and within batch. <=20% exact example reuse in practice categories, subject to documented purposeful retrieval exceptions. Also check semantic/template repetition manually.
- Annotate actual representative Hangul reading, RR-based syllable guide, POS, forms and sound-change notes according to existing schema. Avoid Vietnamese respelling.
- Keep daily check existing completion rules and stable IDs. Review days use review templates, not forced new vocabulary quotas.

## Batch review focus
066: emotions versus observations, personality description, invitations; new social-club scenario.
072: subject honorifics and lexical honorifics, polite boundaries, misunderstanding; family visit and friend conflict.
078: chronological storytelling, experience, changed habits, decisions and regret; interview.
084: retelling media, direct to indirect speech, preference, photo description; cultural club.
090: cumulative Day 001–090, balanced listening/reading/vocabulary-grammar (10 each), six translation/writing tasks, three speaking tasks; include all three months and explicit error correction. Objective threshold 23/30 and separate self-assessed rubrics; do not label an official TOPIK score.

## Release sequence
3C.1 061–066; 3C.2 067–072; 3C.3 073–078; 3C.4 079–084; 3C.5 085–090; 3C.6.1–5 content/engine/audio/UI/final QA.
For each batch use existing lesson schema; rebuild published index; run node scripts/qa-all.mjs; independently verify uncertain Korean forms; record editorial findings. No progress reset. Do not expose unpublished lessons as complete. Test actual browser/mobile and audio separately. Browser TTS remains fallback/current source; distinct speaker voices not guaranteed until verified fixed audio exists.

## Limitations
This phase compares published vocabulary spellings and curriculum grammar descriptions, not every example or actual grammar object in all 60 lessons. Candidate lists require editorial correction and semantic audit during batch authoring. No audio synthesis, runtime changes, or browser certification in this phase.
