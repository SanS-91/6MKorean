# iPhone audio regression — historical A/B snapshots

User reports Month 01 and Month 02 were audible on the same iPhone earlier on 2026-12-08, and all months became silent during Month 03 work. Treat this as a regression report, not proof of a device configuration fault. The root app remains r6 and all 66 lessons/progress remain unchanged.

- compat-month2/: actual commit 93b67462d73d9d80b02163e47567615ed718e189; Phase 3B.5, Day 001–060; original direct TTS in app.js.
- compat-before-month3/: actual commit 138c87203efe9e6dbb02c8bcdb143c4dbbeacebb; Phase 3B.6.5, Day 001–060; original pre-Month-3 audio engine.

Each snapshot contains the corresponding original index, assets and data trees, including audio directory if present. The only source modification is the localStorage KEY in app.js so test activity cannot overwrite production progress. No external calls or paid speech service added. Snapshots are temporary diagnostic builds and not the main learning route. The same-origin browser environment is intentionally retained. Compare identical Day 010 utterances on both builds and root app. If historical builds play, rollback the shared playback path to the last working build while preserving lessons. If both fail, it does not prove a device fault; inspect Safari speech session, cached assets, browser version and actual events before changing architecture. No physical iPhone test performed.
