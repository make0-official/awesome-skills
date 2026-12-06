---
name: redub-in-my-voice
description: Fix or replace lines in an existing video or recording in the speaker's own voice — correct a wrong word, update a price or date, swap a sentence — without reshooting. Use for "redub", "fix what I said at 0:42", or "change this line".
metadata:
  make0:
    category: voice
    requires: [code_sandbox, generate_speech]
    author: Make0
    version: 1
---
# Redub in my voice

Change what's said in a recording so nobody can tell it was edited.

## 1. Consent and inputs

- The speaker must be the user, or the user must say they have the speaker's permission. Ask if unclear. Never clone public figures.
- Get the file (attached or earlier in the chat) and what to change: the old line and the new line, or a timestamp.

## 2. Transcribe with timestamps

In `code_sandbox`: download the file, `ffprobe` it, extract audio, and transcribe with word timestamps (`faster-whisper`). Show the user the lines around each change with times, so you both agree on exactly what's replaced.

If they gave a timestamp but no new text, show what's said there and ask for the replacement.

## 3. Pick the voice

- The user's saved voice (customVoiceId) if the speaker is them and it sounds like this recording.
- Otherwise clone from this file: `referenceAudio` with the uploadedFileId/fileKey and a 15–60s range where the speaker talks alone, no music. Pick the range from the transcript. Same mic and room as the line you're replacing gives the closest match.

## 4. Write the new line to fit

- Keep it close to the original length: count syllables. Within ±15% sounds natural; beyond that, the video will need a cut or a freeze.
- Match the speaker's phrasing and filler level; a too-clean line stands out.
- Include a word or two either side of the change if the cut point would land mid-phrase.

## 5. Generate and splice

1. `generate_speech` with the new line in the chosen voice (expressiveness 0.6–0.9).
2. In `code_sandbox`:
   - Cut points at silences or word boundaries from the transcript, never mid-word.
   - Loudness-match the new clip to the surrounding audio (EBU R128 / `loudnorm`), match sample rate and channels.
   - 10–30 ms crossfades at both edges. If there's room tone or music under the original, lay a bit of matching room tone or the music bed under the new clip.
   - If the new clip is longer, slow it ≤ 5% or extend the gap; never stretch more than that.
   - Remux with the original video stream unchanged (`-c:v copy`).
3. Listen-check by re-transcribing the edited section and comparing it to the intended text.

## 6. Hand back

The edited file, a list of what changed with timestamps, and a note if lips visibly don't match (on-camera talking heads): offer to cover those moments with B-roll or a zoom cut.
