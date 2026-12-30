# Typewriter fork

## Edits to existing files

- `frontend/src/components/ScreenplayEditor.tsx`: imports and mounts `TypewriterLayer` (2 lines).
- `frontend/src/components/MenuBar.tsx`: View > Typewriter mode entry (3 lines).
- `README.md`: credits for the borrowed art and sounds.

## Added files

- `frontend/src/typewriter/`: Typewriter mode (settings, paper, backdrop, style panel).
- `frontend/public/typewriter/`: licence and credit files shipped with the app.

- `.github/workflows/typewriter-android.yml`: builds the signed APK (run by hand).
- `.github/scripts/typewriter-android.py`: reuses release.yml's Android steps and renames the app.

## Typewriter mode

Off until turned on under View > Typewriter mode. Screen only: print and PDF do
not read any of it, and it switches itself off under Increase Contrast. Its
wording is English only and is not in the translation files.

## Android build

App name "OpenDraft Typewriter", install ID `com.proteus.opendraft.typewriter`,
64-bit ARM only, without the separate add-ons (Sidekick, Scribe, TalkingBook).

Repository secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`
(key alias `opendraft`). Every update must be signed with the same key.
