# Phase 3C.1A Final — Audio standard and Roadmap QA

User confirmed iPhone silent mode caused missing built-in-speaker TTS; switching it off restored audio. iPad and external speaker also worked. No MP3 generation or paid service needed now.

1. Audit: 66 published lessons, 11 batches, 180-day curriculum. Playback routes use speak / KoreanAudio. Single-line, sequence, dialogue, roleplay, shadowing, review, library and assessment controls retained.
2. Calibration: automatic Google (desktop), Yuna (Apple mobile); manual choice remains. Month 1–6 Google .80/.85/.85/.90/.95/1.00, Yuna .90/1/1/1/1.05/1.10, other .85/.90/.90/.95/1/1.05. Vocabulary/pronunciation subtract .05 (floor Month 1); shadow subtract .10 (.15 for Yuna), min .65. Manual absolute speed and explicitly labeled speed buttons override automatic. Actual TTS pace differs by engine; values are user-feedback based, not measured equalization. Default pitch 1.0; desktop optional role contrast retained.
3. Integration: daily route provides day; vocabulary/flashcard uses source day when available; skill review uses selected batch; generic review uses current resume day. No lesson or score changes. Existing rate=1 without a standard marker migrates to Auto (cannot distinguish old default from explicit 1); other existing manual rates preserved. Backup accepts auto.
4. Compatibility: keep direct Apple mobile path and desktop engine, retain diagnostic page, add Silent Mode reminder, remove temporary historical snapshot directories. No rewrite of working playback architecture.
5. QA: 114 simulated audio assertions passed; syntax checked. Full UI QA is a separate verification step. No physical-device validation or acoustic measurement for this release.
