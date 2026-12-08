# Phase 3C.1A r2 — Dialogue + Safari iPhone/iPad

Default full dialogue, slow playback, shadowing, roleplay and individual dialogue lines use main voice (Google Korean when exposed). Optional two-voice A/B playback and comparison buttons remain. Roleplay preserves silent learner turns. No lesson or progress data changes.

Apple mobile: refresh voice list on focus, pageshow and direct playback; start speech synchronously from tap, skip redundant cancel on idle, resume paused synthesis. When no Korean voice is exposed, attempt system language ko-KR without setting a voice object. For a pre-start voice error, try system selection once (not permission, timeout or cancellation errors). A system-voice test button and short start watchdog surface failures. This is a best-effort fallback, not guaranteed Korean output or successful playback on every iOS version. Google voices depend on browser availability. No paid synthesis or fixed MP3 files.

Validation: 55 assertions in isolated mock JS, app parsed, actual iPhone/Safari playback and Pages deployment not verified. WebKit source documents iOS user gesture restrictions; MDN documents dynamic voice inventory. https://github.com/WebKit/WebKit/blob/main/Source/WebCore/Modules/speech/SpeechSynthesis.cpp ; https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices .
