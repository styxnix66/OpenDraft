# Typewriter project: notes for the next chat

## How to work
Explain in plain language and give exact click steps. One milestone at a time,
then stop for approval. The spec and mockup are in `typewriter-handoff.zip` on the
`typewriter` branch (extract it outside the repo; don't merge that branch).

## Where things stand
- Repo: `styxnix66/OpenDraft` (public). Never open a PR against the upstream repo.
- Milestone 0 (spec check) done.
- Milestone 1 (Android build) done: merged through PR 1, built with a green check,
  installed on the tablet, and the owner reports it works. Milestone 2 is next.
- Small fix for Milestone 2: the build warns that `actions/upload-artifact@v4`
  targets Node 20. Move to a current version.
- GitHub is connected to Claude. The owner wants Claude to do the GitHub work:
  branch, commit, push, open a pull request into `styxnix66/OpenDraft` main (never
  upstream) and merge it once the owner approves the milestone's changes.
- Signing key: stored as repository secrets `ANDROID_KEYSTORE_BASE64` and
  `ANDROID_KEYSTORE_PASSWORD`. Never ask for it in chat or make a new one.
- Build: Actions > Typewriter Android build > Run workflow. See `docs/typewriter.md`.

## Spec problems found in Milestone 0
- `npm run lint` already fails on untouched code (323 problems). Rule: add none.
- One test (`platformFetch.test.ts`) fails on Node 22 and passes on Node 20.
- The real page is 816 of 1280 px (64%); the mockup's sheet is about 90%.
  Extend the paper to both sides; show both ways in Milestone 2.
- The app has menus, toolbar, status bar and scene panel that the mockup lacks.
- The app's typewriter scrolling works only in Focus Mode, holds at 40% and cannot
  hold the first lines. Write our own in `frontend/src/typewriter/`.
- Leave out the mockup's uneven, struck letters (would mean altering editable text).
- The app's existing typing click must be off while typewriter sounds are on.

## Choices the owner accepted
- Keep separate pages.
- Hide toolbar and scene panel in Typewriter mode, with a button to bring them back.
- Add the mockup's bottom row of element buttons, using the app's existing commands.

## Using Antigravity (optional)
Gemini Helium: Medium for uploads, translations and guide text; High for reviews.
Only one assistant edits at a time, always on a branch, never directly on `main`.
The app has 18 non-English languages; new UI labels are a good job to hand over.
If Claude can't push, give the owner a zip with repo folder paths and a prompt for
Antigravity to upload it on a new branch and open a pull request without merging.
