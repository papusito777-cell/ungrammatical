# Plan, answer keys and lessons (PRIVATE: never upload this folder)

Daily linguistics puzzle calendar for Pau's partner, a theoretical linguist. One puzzle a day, Dec 16–31, 2026. Each solve reveals a cute line plus words of the hidden sentence.

## Hidden sentence

Hamlet's letter to Ophelia (23 words, 23 slots):

> Doubt thou the stars are fire; doubt that the sun doth move; doubt truth to be a liar; but never doubt I love.

Slots are 0-based here (same as `tools/encrypt.mjs` and the site's Encrypt tool).

| Date | Badge | Puzzle type | Reveals | Slot(s) | Status |
| --- | --- | --- | --- | --- | --- |
| Wed Dec 16 | | Attachment ambiguity | stars | 3 | **Live** |
| Thu Dec 17 | | Binding | doubt | 6 | To write |
| Fri Dec 18 | | Rosetta Stone morphology | Doubt | 0 | To write |
| Sat Dec 19 | Weekend | Garden paths | thou | 1 | To write |
| Sun Dec 20 | Weekend | Phonology | fire; | 5 | To write |
| Mon Dec 21 | Solstice | Ellipsis | the sun | 8–9 | To write |
| Tue Dec 22 | | Islands | liar; | 17 | To write |
| Wed Dec 23 | | Quantifier scope | are | 4 | To write |
| Thu Dec 24 | Heiligabend | Feature checking | doth move; | 10–11 | To write |
| Fri Dec 25 | Christmas | Reverse tree | truth | 13 | To write |
| Sat Dec 26 | St. Stephen's | Reconstruction | that | 7 | To write |
| Sun Dec 27 | Weekend | Semantic composition | to be | 14–15 | To write |
| Mon Dec 28 | Inocentes | Prank puzzle | a | 16 | To write |
| Tue Dec 29 | | Spectrogram | the | 2 | To write |
| Wed Dec 30 | | Syntax typology | doubt | 12 | To write |
| Thu Dec 31 | Silvester | 12 grapes finale | but never doubt I love | 18–22 | To write |

Two-word days and the finale: put the words in one `word` string and pass all slots, e.g. `--word "the sun" --slot 8,9` or `--word "but never doubt I love" --slot 18,19,20,21,22`.

## Day ideas (not yet written)

- **Dec 17 Binding:** six sentences about the two of them full of pronouns/anaphors; coindex via Conditions A, B, C; indices map to letters.
- **Dec 18 Rosetta Stone:** 8 sentences in an invented language + translations; translate the 9th. Same invented language reused Dec 20 and Dec 30.
- **Dec 19 Garden paths:** 3 custom garden-path sentences; letters at the reanalysis point.
- **Dec 20 Phonology:** allophonic rule in the invented language; apply to new form.
- **Dec 21 Ellipsis:** shortest puzzle; strict vs sloppy reading.
- **Dec 22 Islands:** 10 extractions; first letters of grammatical ones. Leave leeway for contested judgments.
- **Dec 23 Scope:** "Every gift is hidden in some room." Rooms of their flat; one reading fits a clue.
- **Dec 24 Feature checking:** lexical items as ornament cards; one convergent derivation.
- **Dec 25 Reverse tree:** labeled tree, blank leaves, word bank; only grammatical fill = Christmas message.
- **Dec 26 Reconstruction:** cognates in 3 invented daughter languages; reconstruct "Proto-Us".
- **Dec 27 Lambda:** compose denotations; result evaluates to a date that matters to them.
- **Dec 28 Inocentes:** deliberately unsolvable data set; answer "inocente"; then a small real puzzle.
- **Dec 29 Spectrogram:** Pau records a phrase; export spectrogram from Praat.
- **Dec 30 Typology:** invented language with V2 + ergative + wh-in-situ; translate final question.
- **Dec 31 12 grapes:** 12 micro-puzzles, callbacks to earlier days; reveal last five words.

Design rules: every answer is a word/number/short string (never a tree), so her framework choice doesn't matter. Wrong option letters must never spell a real word.

## Still needed from Pau

- Personal details: names, places, inside jokes; her name/nickname for the invented language; flat rooms (Dec 23); a meaningful date (Dec 27); a voice recording (Dec 29).
- A cute line per day, 1–2 days ahead.

---

## Day 1 (Dec 16): attachment ambiguity: answer KISS

| # | Sentence | Drawing | Correct structure | Letter | Wrong letter |
| --- | --- | --- | --- | --- | --- |
| 1 | Pau kissed the linguist with the glasses. | She has glasses (on her head) | PP inside the DP | K | G |
| 2 | Pau texted the friend of the linguist who lives in Spain. | Friend is in Spain | Relative clause attaches high | I | A |
| 3 | Pau bought old books and records. | Old books, new record | *old* scopes over *books* only | S | E |
| 4 | Pau said on Sunday he would kiss her. | Said Monday, kiss Sunday | PP inside the embedded clause | S | R |

Reveal line: "Low attachment, high attachment: I'm attached to you either way. (syntax joke)". Word: **stars**, slot 3.

### Lesson for Pau

**Constituents.** Words group into chunks (phrases) that nest inside bigger chunks. Brackets and trees write the same grouping.

**Attachment.** A modifier (PP, relative clause, adjective) joins the structure at one spot and modifies whatever it attaches to (its sister in the tree). Same words, different attachment, different meaning = structural ambiguity.

- **Item 1:** PP inside the DP *the linguist* → describes her. PP on the VP → describes the kissing (kissed using glasses).
- **Item 2:** *who lives in Spain* attaches low (to *the linguist*) or high (to *the friend of the linguist*). English speakers lean low, Spanish speakers lean high. That's a real research topic.
- **Item 3:** Scope. *old* combines with *books* only, or with *books and records* as a unit.
- **Item 4:** *on Sunday* modifies *said* (high) or sits in the embedded clause (low).

**DP vs NP:** the brackets call *the linguist* a DP (determiner heads the phrase, the modern standard). Older textbooks say NP.

**High vs low:** refers to where the attachment point sits in the tree. The bigger chunk is higher up.
