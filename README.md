# 🌸 6MKorean
한국어를 매일 조금씩 — tiếng Hàn đời thường trong 180 ngày.

## Phase 1 — Curriculum
- [Master Curriculum Map — 180 days](docs/CURRICULUM.md)
- [Machine-readable curriculum](data/curriculum.json)
- [Lesson authoring and quality standard](docs/LESSON_STANDARD.md)

Status: Phase 2 pilot source committed. Responsive web UI and Day 001–006 are implemented; Day 007–180 are roadmap-only. Fixed neural audio and automated spaced repetition are not yet implemented.
90 minutes per day, 270 hours; TOPIK level 4 is an aspirational goal, not a guarantee. Everyday communication, Korean culture, travel, hobbies and relationships take priority over specialized business Korean.

## Run / preview
- Serve the repository root over HTTP (e.g. `python -m http.server 8000`), open `http://localhost:8000/`.
- GitHub Pages: Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save. Expected URL after successful deployment: https://sans-91.github.io/6MKorean/
- Browser Korean TTS requires a ko-KR voice installed on the device; audio is not a pre-generated native recording.
- Local progress, scores, answers, notes and weak flashcards are stored per browser. Recording is temporary, requires HTTPS/localhost and microphone permission.
- Phase 2 QA: JavaScript parse, curriculum schema, answer key ranges, six 90-minute plans, asset paths and template generation checked. Full real-browser/device/audio QA remains Phase 7.
