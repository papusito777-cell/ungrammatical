# *Ungrammatical Without You

A private daily linguistics puzzle calendar Pau is making for his partner, a theoretical linguist. One puzzle unlocks each day from Dec 16 to Dec 31, 2026 (Europe/Berlin midnight). Each solve reveals a short cute line plus one or more words of a hidden sentence (Hamlet's letter to Ophelia), completed on New Year's Eve.

Pau prefers terse, direct answers and wants to **learn the linguistics as we go**: every time you write a puzzle, also add a short "Lesson for Pau" for that day in `notes/PLAN.md`.

## Layout

```
site/            ← the only folder that gets deployed (Hostinger public_html)
  index.html     markup + font links
  style.css      all styles
  days.js        content: SLOTS, DAYS (calendar), art helpers, PUZZLES (playable days), MOCK (placeholders)
  app.js         engine: calendar, date gating, answer check, progress, preview mode
tools/
  encrypt.mjs    makes a day's enc block from answer + reveal
  qa.mjs         full test: answers vs PLAN, date unlocking, every day wrong+right, reward moment, layouts, errors (`node tools/qa.mjs`, `--live` for the site)
notes/
  PLAN.md        PRIVATE: calendar, hidden-sentence word map, answer keys, puzzle ideas, lessons
```

## Fun first

Read **Fun rules** and the **Day-by-day plan** in `notes/PLAN.md` before writing any day. A puzzle that feels like homework is a failed puzzle, even if it is correct.

## Hard rules

1. **Never put plaintext answers, reveal lines or hidden-sentence words in `site/`.** She may open dev tools. Answers and reveals only exist as `enc` (encrypted with the answer). Keep keys and lessons in `notes/`.
2. **Never deploy `notes/`, `tools/` or this file.** Deploy `site/` contents only.
3. The repo must stay **private** (`notes/PLAN.md` holds the answer keys).
4. Wrong option letters must never spell a real word (avoid MISS/MOSS-style leaks).
5. Every answer is a word, number or short string, never a full tree, so her preferred framework (Minimalism, HPSG, LFG…) doesn't change the answer.
6. Run `node --check site/days.js site/app.js` after edits: one script error blanks the page.

## How the site works

- `DAYS = [[day, badge, type], …]` drives the calendar grid. Badges mark special dates (Solstice, Heiligabend, Christmas, St. Stephen's, Inocentes, Silvester).
- A day is playable when `PUZZLES[day]` exists; otherwise `MOCK[day]` shows as a placeholder.
- Puzzle fields: `intro` (html), `items` (optional multiple-choice panels: `{scene, s, o:[[letter, text]]}`; the picked letters show as the answer line), `body` (optional free html), `hints` (array of html strings), `hintHours` (default `[6,12]` after midnight), `wrong` (message), `enc`, and optional `onShow(viewEl, alreadySolved)` for days that need their own script (the answer panel is `#ansPanel`; see Dec 28).
- Answer check: normalize input (lowercase, strip accents and punctuation), PBKDF2-SHA256 150k → AES-GCM decrypt of `enc`. Success = correct. Reveal JSON: `{line, word, slot}` or `{line, word: "two words", slots:[8,9]}`. Optional `art` (html/svg drawing shown under the line, e.g. the Dec 19 rose): add it with `--art file.html` in `tools/encrypt.mjs`; it is encrypted too.
- Progress is in localStorage key `ugwy`.
- Date gating uses the Europe/Berlin date. `#preview-pau` on the URL opens every day plus the in-page Encrypt tool for that browser tab only.
- Characters: `fig(x, PAU)` and `fig(x, HER)` in `days.js` are minimalist SVG figures drawn to resemble them. Her: long dark-brown hair, glasses pushed up on her head, grey sweater. `roses:true` adds a bouquet to either figure (Pau holding it = he gives her roses). Pau: messy wavy brown hair, short beard, grey-beige shirt. No earrings, no collar.
- Look: deep plum hero `#3b0f31`, mint accent `#5fe0bf`, rose `#ff7a9c`; fonts Young Serif (titles) and Atkinson Hyperlegible (body). Light and dark themes via `light-dark()`.

## Adding a day

1. Write the puzzle in `PUZZLES[d]` in `site/days.js` (follow Day 16's shape).
2. Look up that day's word(s) and slot(s) in `notes/PLAN.md`. Get the cute line from Pau.
3. `node tools/encrypt.mjs --answer "…" --line "…" --word "…" --slot N` (two or more words: `--word "the sun" --slot 8,9`). Paste the printed `enc:{…}` into the puzzle.
4. Test: `node tools/qa.mjs` (needs the day's `## Day N (Dec D): …: answer X` heading in PLAN.md). Also open `site/index.html#preview-pau` and play it once yourself.
5. In `notes/PLAN.md`: mark the day Live, add its answer key and a "Lesson for Pau".
6. Commit, push, deploy `site/`.

Stay 2–3 days ahead: each day must be playable before midnight Berlin time the night before it unlocks.

## Sync and deploy

- **GitHub is the shared source of truth** between Pau's Claude Code and his claude.ai chat. Always `git pull` before editing and commit and push after.
- **Deploy to Hostinger:** upload the contents of `site/` to `public_html/` (or a subfolder), via hPanel File Manager, FTP, or Git deployment from this repo with `site/` as the deploy path. Hostinger's MCP can be added to Claude Code with `claude mcp add --transport http hostinger https://mcp.hostinger.com` (OAuth in the browser).
- A preview copy also lives as a claude.ai artifact. It isn't updated automatically. The Hostinger site is the real one.
