# Typewriter fork

## Edits to existing files

None yet.

## Added files

- `.github/workflows/typewriter-android.yml`: builds the signed APK (run by hand).
- `.github/scripts/typewriter-android.py`: reuses release.yml's Android steps and renames the app.

## Android build

App name "OpenDraft Typewriter", install ID `com.proteus.opendraft.typewriter`,
64-bit ARM only, without the separate add-ons (Sidekick, Scribe, TalkingBook).

Repository secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`
(key alias `opendraft`). Every update must be signed with the same key.
