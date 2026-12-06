---
name: meeting-recording-to-notes
description: Turn a meeting recording (audio or video) into a transcript with speakers, a summary, decisions, action items with owners and dates, and open questions, saving decisions to Brain if wanted. Use for "notes from this recording", "summarize this meeting" or "what did we agree on this call".
metadata:
  make0:
    category: voice
    requires: [code_sandbox, retrieve_memories, add_or_update_memory, create_document]
    author: Make0
    version: 1
---
# Meeting recording to notes

Notes people act on: who decided what, who does what by when.

## 1. Transcribe

The file is attached or on the Mac (`read_file` path / chat folder). In `code_sandbox`:

- `ffprobe` it; extract mono 16 kHz audio.
- Transcribe with timestamps (`faster-whisper`; `medium` or larger for accuracy, set the language if known).
- Split speakers if possible (diarization, e.g. `pyannote` when available; otherwise mark turns by pauses and label "Speaker 1, 2…").

Recordings of other people: assume the user has the right to process their own meetings, but don't clone any voice from it.

## 2. Name the speakers

`retrieve_memories` for the meeting's people and project. Guess names from context ("Thanks, Priya"), then show the user a short list of "Speaker 1 = Priya?" to confirm. Unconfirmed speakers stay labeled.

## 3. Extract

- **Summary**: 3–5 sentences — purpose, outcome, mood.
- **Decisions**: only things explicitly agreed, each with a timestamp. Proposals that weren't agreed go under discussion.
- **Action items**: task, owner, due date (only if said; otherwise "no date"), timestamp.
- **Open questions** and **risks** raised.
- **Key numbers** mentioned (prices, dates, targets), verbatim.

Quote sparingly; paraphrase accurately. Don't infer commitments nobody made.

## 4. Deliver

`create_document`: summary, decisions, action items table, open questions, then the full transcript with timestamps at the end. Offer a follow-up email draft to the attendees as text they can copy.

## 5. Save to Brain (ask first)

Offer to save the decisions and action items as one memory ("Meeting <topic>, <date>: decided …; actions …"). Call `add_or_update_memory` only after the user says yes.
