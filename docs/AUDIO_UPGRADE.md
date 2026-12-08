# Phase 3B.6.3 — Audio Upgrade

## Playback today
- Actual playback: Korean-only browser TTS. A/B voice preferences saved locally; automatic selection prefers ko-KR and known higher-quality voice names, not a guarantee of native pronunciation or gender. If only one Korean voice exists, both roles use it and the UI says so. No English fallback.
- 0.65, 0.75, 0.85, 1, 1.15, 1.25 rates; 1–3 repetitions; configurable 0.35/0.65/1.5/3-second pauses. Explicit lesson controls override defaults. Shadowing adds longer estimated pauses; roleplay skips the learner's lines and displays the turn status. Contiguous reading uses full original Korean text.
- Start recording stops playback. Route changes cancel speech, audio and timers. Recording remains temporary and local. Pronunciation scoring is not implemented. Isolated Hangul/Jamo, sound contrasts and connected speech still require native verification.

## Optional fixed neural clips
The playback engine checks the local manifest for the original Korean text plus A/B role, uses local MP3 if available, and falls back to browser Korean TTS on missing/error. No user text or secret is sent to Azure from the Webapp. Fixed voice proposal: ko-KR-SunHiNeural (female, A) and ko-KR-InJoonNeural (male, B). Official references: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support and https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-text-to-speech .

The initial manifest is empty. There are 3,253 candidate role/text pairs across the first 60 days (195 B, 3,058 A; approximately 40,326 text characters). This is an inventory, not actual files. Isolated Jamo and pronunciations need manual QA, and a character count is not a price quotation. Verify provider pricing, terms and redistribution rights before generating and publishing clips.

## Opt-in generation (maintainer only)
1. Clone the repo locally, Node.js 18+.
2. Run `node scripts/generate-audio.mjs` (dry run, no network, no cost).
3. If authorized and after reviewing pricing and rights, configure SPEECH_KEY and SPEECH_REGION as local environment variables. Do not put credentials in repository files or HTML.
4. Run a small explicitly capped pilot: `node scripts/generate-audio.mjs --from=1 --to=6 --execute --limit=10`. The script writes MP3 and updates the manifest one clip at a time. It makes no automatic retries; review the result and listen before extending the batch.
5. Commit only checked MP3 files and manifest, not credentials. The same text/role is reused across lessons. The script can resume existing clips.

No credentials were supplied or configured, no neural requests executed and no MP3 files generated in this phase. No automatic paid workflow is enabled.

## Validation
21 deterministic assertions passed for Korean voice selection, override, one/no Korean voice, roleplay, repeat, safe manifest path, fixed-clip playback, fallback, cancellation and shadowing. Eight mock DOM routes rendered (Day 001, 002, 055, 060, Library, Review, speaking and reading skill). JavaScript parsing and existing progress retention checked. Run `node scripts/qa-audio.mjs`. These are simulated tests; actual browser autoplay restrictions, voice availability, native-quality audio and physical devices remain unverified.

## Follow-up 3B.6.4r1: dialogue diagnostics
Day 010 has seven alternating A/B turns. Duplicate explicit voice selections are corrected by choosing a different Korean B voice when available. When only one Korean voice is exposed, optional pitch contrast differentiates A (1.12) and B (0.82) without claiming true male/female speech. A/B test buttons use the same phrase; the dialogue displays voice status and role colors. Browser engines may ignore pitch, so actual audible differentiation still requires device testing. Manifest remains empty; no fixed neural clips have been produced.
