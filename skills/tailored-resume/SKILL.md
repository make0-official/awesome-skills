---
name: tailored-resume
description: Tailor a resume and cover letter to a specific job post — matched to the role's must-haves, using only real experience from the user's Brain and files — delivered as Word and PDF. Use for "tailor my resume", "apply to this job" or "write a cover letter for <link>".
metadata:
  make0:
    category: canvas
    requires: [web_search, retrieve_memories, spotlight_search, code_sandbox]
    author: Make0
    version: 1
---
# Tailored resume

Same person, same facts, framed for this one job. Never invent experience.

## 1. Read the job

`web_search` with the job post URL in `urls` (or use pasted text). Pull out:

- Title, level, company, location/remote.
- **Must-haves** (skills, years, tools, certifications) and **nice-to-haves**.
- The 5–8 words and phrases the post repeats; applicant tracking systems match on them.
- What the team is trying to achieve (from the post and a quick look at the company).

## 2. Gather the real material

- The user's current resume (attached, or on the Mac via `read_file`).
- `retrieve_memories` and `spotlight_search` for roles, projects, results, numbers and skills they've mentioned before.
- Ask only for gaps that matter: a must-have with no evidence ("Have you used Kubernetes in a role?"). If the answer is no, leave it out; don't stretch.

## 3. Match

Make a short table: each must-have → the best evidence from their history → where it goes on the resume. Show it with any honest gaps, so the user knows where they're weak before applying.

## 4. Write the resume

- 1 page for < 10 years' experience, 2 pages max otherwise.
- Summary: 2–3 lines aimed at this role, using its title and top keywords naturally.
- Bullets: verb + what + measurable result ("Cut onboarding time 40% by…"). Reorder bullets so the most relevant come first; cut ones that don't serve this job.
- Skills section mirrors the post's wording where true.
- Plain, single-column layout: no tables, text boxes, icons or images (they break applicant tracking systems). Standard headings.

## 5. Write the cover letter

≤ 250 words: why this company (one specific thing), the two strongest matches with proof, and a confident close. Their voice, not generic; check Brain for how they write.

## 6. Build the files

In `code_sandbox`: `.docx` with python-docx (clean fonts, consistent spacing) and a PDF of each. Name files `Firstname-Lastname-Resume-Company.pdf`.

## 7. Hand back

Both files, the match table, and 3 interview questions they should prepare for given the gaps.
