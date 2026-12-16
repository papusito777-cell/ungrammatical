# Plan, answer keys and lessons (PRIVATE: never upload this folder)

Daily linguistics puzzle calendar for Pau's partner, a theoretical linguist. One puzzle a day, Dec 16–31, 2026. Each solve reveals a cute line plus words of the hidden sentence.

## Hidden sentence

Hamlet's letter to Ophelia (23 words, 23 slots):

> Doubt thou the stars are fire; doubt that the sun doth move; doubt truth to be a liar; but never doubt I love.

Slots are 0-based here (same as `tools/encrypt.mjs` and the site's Encrypt tool).

| Date | Badge | Puzzle type | Reveals | Slot(s) | Status |
| --- | --- | --- | --- | --- | --- |
| Wed Dec 16 | | Attachment ambiguity | stars | 3 | **Live** |
| Thu Dec 17 | | Binding | doubt | 6 | **Live** |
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

## Personal details from Pau (use these in puzzles)

- On the page Pau is called **the Spanish lover boy**, not Pau (his request, Dec 16; done on Day 16: sentences, options, figure label). Use it on new days too unless he says otherwise.
- They watched both Dune films together (Dune 2021, 155 min; Dune: Part Two 2024, 166 min). Part Three comes out around Dec 18, 2026.
- They went to church for a Christmas gospel service/concert together.
- They watched *The Rehearsal* (Nathan Fielder's HBO show) together.
- They both read *Neuromancer* (William Gibson).
- She loves it when Pau gives her roses (`roses:true` works on both figures now).
- Day 16 uses roses (item 1), Dune (item 2), Neuromancer + The Rehearsal (item 3). The Christmas gospel is NOT used yet: Pau wants Day 16 item 4 kept as the original Sunday/Monday kiss. Gospel is free for a later day (Dec 24/25 fit). Reuse the rest as callbacks, e.g. on Dec 31.

## Still needed from Pau

- Names/nicknames, places, more inside jokes; her name/nickname for the invented language; flat rooms (Dec 23); a meaningful date (Dec 27); a voice recording (Dec 29).
- A cute line per day, 1–2 days ahead.

---

## Day 1 (Dec 16): attachment ambiguity: answer KISS

Rewritten Dec 16 with their own memories (roses, Dune, Neuromancer, The Rehearsal). Item 4 stays the original Sunday/Monday sentence (Pau's choice). Same answer and same `enc`, so nothing she already solved changes.

| # | Sentence | Drawing | Correct structure | Letter | Wrong letter |
| --- | --- | --- | --- | --- | --- |
| 1 | The Spanish lover boy surprised the linguist with roses. | Pau holds out the bouquet | PP on the VP (instrument) | K | G |
| 2 | We have seen the sequel to the film that runs 166 minutes. | Tickets: Dune 155 min seen, Part Two 166 min seen, Part Three not yet | Relative clause attaches high (to *the sequel*) | I | A |
| 3 | The Spanish lover boy and the linguist finished cyberpunk novels and TV shows. | Neuromancer (cyberpunk) + The Rehearsal (not cyberpunk) | *cyberpunk* scopes over *novels* only | S | E |
| 4 | The Spanish lover boy said on Sunday he would kiss her. | Said Monday, kiss Sunday | PP inside the embedded clause | S | R |

Reveal line: "Low attachment, high attachment: I'm attached to you either way. (syntax joke)". Word: **stars**, slot 3.

### Lesson for Pau

**Constituents.** Words group into chunks (phrases) that nest inside bigger chunks. Brackets and trees write the same grouping.

**Attachment.** A modifier (PP, relative clause, adjective) joins the structure at one spot and modifies whatever it attaches to (its sister in the tree). Same words, different attachment, different meaning = structural ambiguity.

- **Item 1:** PP on the VP → *with roses* says how he surprised her (the instrument). PP inside the DP *the linguist* → she is the one holding roses.
- **Item 2:** *that runs 166 minutes* attaches low (to *the film*: then the sequel to a 166-min film = Part Three, not seen yet) or high (to *the sequel to the film*: Part Two, 166 min, seen). The facts force high. English speakers lean low, Spanish speakers lean high. That's a real research topic.
- **Item 3:** Scope. *cyberpunk* combines with *novels* only, or with *novels and TV shows* as a unit. The Rehearsal isn't cyberpunk, so narrow scope.
- **Item 4:** *on Sunday* modifies *said* (high) or sits in the embedded clause (low). Said Monday, kiss on Sunday: low.

**DP vs NP:** the brackets call *the linguist* a DP (determiner heads the phrase, the modern standard). Older textbooks say NP.

**High vs low:** refers to where the attachment point sits in the tree. The bigger chunk is higher up.

---

## Day 2 (Dec 17): The Case of the Missing Glasses: answer HERSELF

Replaces the first Day 2 draft (a plain binding worksheet; too easy and not fun for her). Same reveal and word.

Dune night, seven suspects, one thief. Rule: trust what people say about others; what anyone says about herself or himself proves nothing. Each statement clears one suspect, but only if you resolve the pronoun correctly. Exhibit A (her drawing, glasses on her head) gives the joke away to anyone who looks.

| # | Statement | Binding | Clears | Trap |
| --- | --- | --- | --- | --- |
| 1 | Paul Atreides says that Lady Jessica's daughter filmed herself all evening. | Condition A: *Lady Jessica* is inside the subject, so doesn't c-command; herself = the daughter | Lady Jessica's daughter | Thinking it clears Lady Jessica |
| 2 | From the stairs, Molly heard Lady Jessica talking to herself in the kitchen all evening. | A: small clause *[Lady Jessica talking to herself]*, local subject | Lady Jessica | (robust either way) |
| 3 | Molly says that Chani locked herself on the balcony all evening. | A: local antecedent is Chani | Chani | herself = Molly would be Molly about Molly, proving nothing |
| 4 | She swears that Molly never left the stairs. | Condition C: *she* c-commands *Molly*, so she ≠ Molly; an independent witness | Molly | she = Molly would be self-testimony |
| 5 | He swears that the Spanish lover boy was cooking all evening. | C: he ≠ the lover boy, so he = Paul (only two men) | the Spanish lover boy | |
| 6 | He swears that Paul Atreides was asleep on the sofa all evening. | C: he ≠ Paul, so he = the lover boy | Paul Atreides | |
| 7 | The linguist insists that she never touched the glasses. | Condition B allows she = the linguist, so it may be self-testimony | nobody | Thinking it clears the linguist |

Culprit: the linguist. Verdict sentence: "The linguist can only blame ______." → **herself** (bound by the subject, Condition A).

Don't use "The linguist's glasses were taken by herself": the possessor doesn't c-command, so herself can't be bound there (the same trap as statement 1). She would catch it.

Reveal line: "Condition A says some things must be bound locally. Like me, to you." Word: **doubt**, slot 6.

### Lesson for Pau: Binding Theory

Binding Theory covers **who a pronoun or "herself" can refer to** inside a sentence.

**c-command.** A phrase c-commands everything inside its sister in the tree. In practice the subject c-commands the rest of its clause, but something buried inside the subject (*Lady Jessica* in *Lady Jessica's daughter*) c-commands almost nothing.

**Local domain.** Roughly, the smallest clause containing the word.

- **Condition A, anaphors** (*herself*): must be bound by a c-commanding phrase in the same local domain. *Molly says that Chani locked herself on the balcony*: herself = Chani, never Molly.
- **Condition B, pronouns** (*her, him*): must be free in their local domain, so they point further up or outside the sentence. *The linguist insists that she…*: she can be the linguist, because they are in different clauses.
- **Condition C, names** (*the linguist*): must be free everywhere. Nothing that c-commands a name can corefer with it. *She swears that Molly…*: she ≠ Molly.

**How the case uses it:** each statement is a small binding problem, and getting it right decides who is cleared. Statements 5 and 6 are the prettiest: Condition C says "he" can't be the man named in the same sentence, and with only two men, each "he" must be the other one.

**The ending:** the linguist is the only suspect nobody else vouches for, and the answer is the anaphor itself.

