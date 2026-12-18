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
| Fri Dec 18 | | Decipherment | Doubt | 0 | **Live** |
| Sat Dec 19 | Weekend | Headlines (garden paths) | thou | 1 | **Live** |
| Sun Dec 20 | Weekend | Pub quiz (Southampton + York) | fire; | 5 | **Live** |
| Mon Dec 21 | Solstice | Ellipsis | the sun | 8–9 | **Live** |
| Tue Dec 22 | | Islands | liar; | 17 | **Live** |
| Wed Dec 23 | | The mobile (Merge, linearization) | are | 4 | **Live** |
| Thu Dec 24 | Heiligabend | Syntax tree (Christmas tree) | doth move; | 10–11 | **Live** |
| Fri Dec 25 | Christmas | The present (3D, phonetics) | truth | 13 | **Live** |
| Sat Dec 26 | St. Stephen's | Little words (Spanish diminutives) | that | 7 | To write |
| Sun Dec 27 | Weekend | Sets (Venn of Us) | to be | 14–15 | To write |
| Mon Dec 28 | Inocentes | Hard mode (El Oráculo) | a | 16 | **Live** |
| Tue Dec 29 | | Oscillogram | the | 2 | To write |
| Wed Dec 30 | | Merge | doubt | 12 | To write |
| Thu Dec 31 | Silvester | 12 grapes finale | but never doubt I love | 18–22 | To write |

Two-word days and the finale: put the words in one `word` string and pass all slots, e.g. `--word "the sun" --slot 8,9` or `--word "but never doubt I love" --slot 18,19,20,21,22`.

## Fun rules (apply to every day)

Day 1's worksheet-style draft of Day 2 felt like homework; *The Case of the Missing Glasses* didn't. The difference:

1. **Story first, linguistics as the tool.** Every day has a frame (a mystery, a message, a map, a hunt). She uses her knowledge to *do* something, never to pass a test.
2. **One aha per day.** A twist where the obvious reading is wrong, or a reveal that recontextualizes everything. No item lists for their own sake; max ~7 steps.
3. **A real payoff where possible:** an invitation, his voice, a promise for when they meet. **Everything must be digital: Pau is away and they won't see each other until next year (said Dec 16). No hidden gifts, nothing on the kitchen table, nothing she has to find in the flat.** A drawing can go in the reveal with `tools/encrypt.mjs --art file.html` (see the Dec 19 rose).
4. **Personal callbacks:** roses, The Great Gatsby, sci-fi, Neuromancer, The Rehearsal, the gospel concert, glasses on her head, the Spanish lover boy, Leipzig and Spain.
5. **Robust judgments only.** Never make a contested judgment (promise-control, wh-islands, logophors) a key step. She'd argue with the key instead of enjoying it.
6. **Short.** Weekdays 10–15 min, weekends up to 25, holidays (24, 25, 31) 5–10 because she'll be busy and it should feel like a treat.
7. **Tap over type** on a phone where possible; one typed answer at the end.
8. **Labels mustn't spoil.** Tile labels show once a day opens (e.g. Dec 28 is "Hard mode", never "Prank").

## Day-by-day plan (Dec 18–31)

The invented language **Sandish** (desert-language flavour, nod to Dune; our own invention, not the films' Chakobsa) is reused on Dec 18 and Dec 30 (and can appear on Dec 26), so it grows with her: morphology first, syntax at the end.

| Date | Frame | Linguistics | Aha / payoff | Answer idea | Needs from Pau | Build effort |
| --- | --- | --- | --- | --- | --- | --- |
| **Fri 18** · Decipherment | Dune: Part Three opens. A message from Chani in Sandish, with five glossed lines found "in a sietch". | Morphology (Olympiad Rosetta Stone): affixes, agreement, word order | The decoded message is a **real invitation**: Dune: Part Three, a place and time | **january** | done: Pau wants a future invitation for January (Dune: Part Three together) | Medium |
| **Sat 19** · Headlines | Front page of *The Leipzig Ambiguous Times*: 5 headlines about them ("Linguist Finds Glasses On Head", "Spanish Lover Boy Cooks Dinner Guests Love") | Garden paths and crash blossoms | Funny double readings; she taps where each parse breaks | letters at the break points | Optional: a couple of funny real events | Low |
| **Sun 20** · Un poco de español | Sunday break, no syntax: six easy questions, each answered with a Spanish word (multiple choice) | none on purpose: a breather | First letters spell his pet name for her | **goblin** | done | Low |
| **Mon 21** · Solstice | The shortest day gets the shortest puzzle: one sentence. | VP ellipsis, strict vs sloppy | "I love my girl more than Gatsby does." The sloppy reading (Gatsby loves *his* girl) gives the answer; "the sun returns tomorrow" | **daisy** (also daisy buchanan, daisy fay) | done | Built |
| **Tue 22** · Islands | Shipwrecked on a map of four syntactic islands; two boats (questions) leave each one | Islands: complex NP, adjunct (*because*), coordinate structure (with an across-the-board twist), subject | Only grammatical questions sail; the route spells where the boats go | **home** | done | Built |
| **Wed 23** · The mobile | A 3D hanging mobile of words on rods; tap a { } knob to flip a rod (and everything under it), drag to turn it | Merge builds unordered sets; word order (linearization) only at spell-out; head-direction as mirror image | When it reads as English it auto-solves, then turns round: from behind it reads in **Sandish word order** (Dec 18). Sandish was English seen from behind | **I will watch the third story with you** (auto) | done | Built |
| **Thu 24** · Heiligabend | Decorate the tree: a fir drawn as a real syntax tree (star = TP), baubles = word slots | Phrase structure, T selecting a bare verb, Condition B | Two ornaments stay in the box; the finished tree reads as a promise for when they meet | **I will kiss you under the mistletoe** (auto-checked) | done | Built |
| **Fri 25** · The present | A 3D wrapped gift box; each side has one word in phonetic transcription, in Pau's Spanish accent | Phonetic transcription (IPA), L1-Spanish features | Type the English and the lid flies off, a heart rises, and inside is a voucher: "Valid for one kiss (or many), January 9th" | **I wish I was with you** (also accepts *were*) | done | Built |
| **Sat 26** · St. Stephen's | "Proto-Us": a family tree of three daughter languages (Leipzig-ish, Spanish-ish, Sandish) | Comparative method: regular sound correspondences | The reconstructed proto-word is **their private word / inside joke** | the proto-word | An inside word or phrase | Medium |
| **Sun 27** · Semantics | A recipe card of denotations; compose step by step | Lambda calculus, type-driven composition | ⟦our first date⟧ evaluates to the date. Joke: ⟦to be⟧ = λP.P, so Hamlet worried for nothing (today reveals "to be") | the date | **The date that matters** | Medium |
| **Mon 28** · Hard mode | **El Oráculo de Leipzig**: three absurd "expert trials" (all accepted), then the oracle asks *Dime lo que quieres de verdad* | Her favourite saying; tautology, Grice's maxim of quantity, snowclones | The oracle echoes her own wish back (*Te diré lo que quieres de verdad: «…»*), then ¡INOCENTE! | **inocente** | done | Built |
| **Tue 29** · Oscillogram | The **waveform** of his voice saying a short phrase (she prefers oscillograms to spectrograms) | Reading a waveform: amplitude peaks = syllables, flat silence = stop closures, sharp spikes = bursts, fuzzy noise = fricatives like *s*, *f*, *ch* | She matches the waveform to one of four phrases by its shape; when she picks right, **his voice plays** | the phrase | **A voice memo of one of the four phrases** (I make the oscillogram) | Low once recorded |
| **Wed 30** · A letter | A letter from Chani entirely in Sandish, now with V2, ergative case and wh-in-situ | Syntax typology, the whole language | Translating it reveals a question for her; she answers in Sandish | her answer, in Sandish | **The question** (e.g. New Year's plans; Pau decides how big) | Medium |
| **Thu 31** · Silvester | Twelve grapes (Spanish New Year), one per chime: 30-second callbacks to earlier days; each grape gives one letter → **HAPPYNEWYEAR** (12 letters) | Everything | Grapes during the day; at midnight the fireworks run, but the last five words stay dark: "The last words are his to say. Call him." On the call (a bit after midnight) Pau says a **secret key phrase**; she types it and **his video** unlocks: he says *but never doubt I love*, the subtitles fill the last slots, and the sentence completes in his voice | **happynewyear** | **A short selfie video from Pau** (30–60 s, ends with "but never doubt I love") | High |

### Spare design (was Dec 20): rule ordering in Sandish

Pau made Dec 20 a simple Spanish day instead. This design is unused; it could become a Dec 31 grape or a Dec 26 step (the answer would need to change, since "goblin" is now used).

Two Sandish sound changes:

- **Voicing:** p t k → b d g between vowels.
- **Syncope:** the second vowel drops when it stands between two single consonants (CVCVCVC → CVCCVC). Words where that vowel touches a double consonant or cluster keep it (so modern *sariddum*-type words are fine).

Data she gets (Old → Modern), about 6 words: voicing alone (*mata → mada*, *sika → siga*), syncope alone (*salamin → salmin*, *noramek → normek*), and the key one, *lupasir → lubsir*. Its [b] sits in a cluster, where voicing could never apply, so voicing must have applied **before** syncope removed the vowel (counterbleeding, i.e. opacity; phonologists love this).

Question: Old Sandish *gopalin*, "small fierce desert creature (affectionate)". What is it in Modern Sandish?

- Right order: gopalin → gobalin → **goblin**
- Wrong order: gopalin → goplin → goplin (stays voiceless)

Aha: the rule order is invisible in most words and decides everything in one, and the answer is his pet name for her.

### Dec 29 design: oscillogram (she prefers them to spectrograms)

Words can't be read off a waveform the way they can off a spectrogram, so it's a matching puzzle: four candidate phrases, one waveform, and she uses the cues to pick the one that fits. The four phrases have clearly different shapes:

| Phrase | Syllables | Waveform cues |
| --- | --- | --- |
| Te echo de menos | 6 | affricate noise (*ch*) mid-phrase, *s* noise at the end |
| Te quiero, goblin | 5 | four stop closures (silent gaps + bursts: t, k, g, b), no fricative noise |
| Feliz año nuevo | 6 | *f* noise at the start, *z* (θ) noise in the middle |
| Ven a casa | 4 | one *k* closure, *s* noise near the end |

Pau records whichever phrase is his real message (a phone voice memo is fine). Claude makes the oscillogram from it (and checks the cues are visible). When she picks right, the recording plays.

### Proposed (waiting for Pau's OK): Minimalism, for her

**Dec 24 in Minimalist dress** (preview: `notes/dec24-minimalist-preview.svg`). Same interaction (five slots, *kissed* and *me* stay in the box). The tree changes to:

[TP I [T will [vP [vP ⟨I⟩ [v kiss [VP ⟨kiss⟩ you]]] [PP under [DP the mistletoe]]]]]

- Bare phrase structure: no bar levels (the intermediate node is labelled T, not T′).
- vP shell: the subject starts in vP and moves to TP. The verb moves from V to v. Both leave **silent copies**, drawn as dashed ghost baubles with dotted gold arrows.
- Interaction bonus: when she hangs the verb, its ghost copy appears where it started (copy theory, made visible). ⟨I⟩ is there from the start, since *I* is pre-hung.
- *kissed* stays in the box because its tense can't be checked under *will*: the derivation crashes. "Doesn't converge" is already the wrong-answer message.
- Cost: 9 baubles instead of 7; checked readable at phone width.

**Dec 30 becomes "Merge"** (replaces the Sandish letter; the Sandish arc ends on Dec 18, or one grape on Dec 31 can return to it).

- Cards with features, e.g. *call* [V, uD], *me* [D], *will* [T, uV, uD], *you* [D], C [Q, uT\*], *at midnight* (adjunct), plus one distractor that can't converge (e.g. *calls*).
- Tap two items to Merge them. It's only allowed if one carries a u-feature matching the other's category. The feature gets struck through, and the new object takes the selector's label. The tree grows on screen.
- Last step: C's [uT\*] makes *will* move to the front (internal Merge). It flies up and leaves a ghost copy (callback to Dec 24).
- The finished structure is **Pau's question to her**. Default proposal: "Will you call me after the fireworks?" (they call a bit after midnight, and the Dec 31 finale ends with "Call him"). Auto-checked like Dec 24, so no solution is stored in the code.
- Needs from Pau: the question (a short yes/no question with *will/would/can*).

### Dec 31 design: the finale (proposed Dec 17)

- **Grapes:** twelve 30-second callbacks, one per chime, each giving one letter of HAPPYNEWYEAR. Typing it is the day's answer.
- **Midnight:** before 00:00 Jan 1 (Berlin), solving shows a live countdown. At midnight (or straight away if later) the fireworks run, but the last five slots stay dark.
- **The call (they won't be on the phone at 00:00, Pau said Dec 17):** the screen says "The last words are his to say. Call him." On the call Pau tells her a **secret key phrase** (his choice); typing it decrypts the video. The key is never stored, only used to encrypt the video.
- **Fireworks:** canvas night sky over the plum header. Each firework bursts into one word of the Hamlet line; words she collected light up in place first, then the last five arrive as the biggest bursts. Reduced-motion users get a calm fade instead.
- **The video:** Pau's selfie video plays last, with subtitles built word by word. Ideally he ends with *"but never doubt I love"*, so the sentence completes in his voice.
- **Privacy:** the video file is **encrypted with the answer** (AES-GCM, same key derivation as `enc`) and stored as an opaque `.bin` in `site/`. It only becomes playable in her browser after she solves the day, so nothing is visible by guessing a URL. Target under about 15 MB (720p H.264); Claude compresses it.
- **Needs from Pau:** the video (vertical selfie, quiet room, 30–60 s) and the key phrase he will say on the call, by Dec 29.

**Inputs from Pau, in deadline order:** rooms + hidden gift (Dec 22) · Christmas Eve message (Dec 23) · inside word (Dec 25) · the date (Dec 26) · voice memo of one of the four Dec 29 phrases (Dec 28) · the Dec 30 question (Dec 29) · finale selfie video, 30–60 s (Dec 29) · a cute line per day, a day ahead.

Answers stay word/number/short-string; wrong options never spell a word.

## Personal details from Pau (use these in puzzles)

- **Too much Dune (Pau, Dec 17).** Dune stays only on Dec 16 (one item), Dec 17 (Dune night), Dec 18 (the Part Three invitation) and Dec 23 (spells that invitation). **No Dune, Chani, Fremen or Sandish on any other day**, including Dec 26 (pick a different third daughter language) and the Dec 31 grapes (no Dune callbacks). Make days **romantic** instead.
- **She has read 24 books this year, or 25 "depending how you count it"** (Pau, Dec 18). Perfect for a counting/ambiguity joke (what counts as one book? a re-read? a two-volume novel? an unfinished one?), e.g. a callback on Dec 24/25 or one of the Dec 31 grapes.
- **Southampton is her hometown; she studied in York for a while** (Pau, Dec 18). Dec 20 is now a pub quiz on both.
- **She really likes *The Great Gatsby*** (Dec 21 uses it: green light, Daisy). **She likes sci-fi** in general, so other sci-fi (not Dune) is welcome.
- On the page Pau is called **the Spanish lover boy**, not Pau (his request, Dec 16; done on Day 16: sentences, options, figure label). Use it on new days too unless he says otherwise.
- They watched both Dune films together (Dune 2021, 155 min; Dune: Part Two 2024, 166 min). Part Three comes out around Dec 18, 2026.
- They went to church for a Christmas gospel service/concert together.
- They watched *The Rehearsal* (Nathan Fielder's HBO show) together.
- They both read *Neuromancer* (William Gibson).
- She loves it when Pau gives her roses (`roses:true` works on both figures now).
- Pau calls her **goblin** sometimes (used on Dec 20).
- Her favourite saying: *"Dime lo que quieres de verdad, te diré lo que quieres de verdad"* (used on Dec 28).
- She **prefers oscillograms to spectrograms** (Dec 29 is now an oscillogram).
- She likes **Minimalism** (the Minimalist Program in syntax, per Pau Dec 17). Lean on Merge, features and Agree where a day uses syntax, and don't call it outdated in jokes.
- Pau's topic wishes (Dec 17): a **morphology** day, a **simple semantics** day, something with **set theory**. Proposed: Dec 26 Spanish diminutives (*-ito / -cito / -ecito*, answer *solecito*), Dec 27 "Venn of Us" (quantifiers as set relations; items dragged into 3 circles; her in the centre; fake-rose privative-adjective clue). Waiting for Pau's OK and the date that matters to them.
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

---

## Day 3 (Dec 18): Decipherment: answer JANUARY

A Sandish "Rosetta Stone": six glossed lines plus one untranslated message signed *habbar* (the lover boy). The message is **an invitation for January: Dune: Part Three, together.** Pau must follow through!

| Sandish | English |
| --- | --- |
| Chani kissa ra ulnaz. | Chani watched the story. |
| Habbar ramal ra sanaz. | The lover boy will see the desert. |
| Chani dum ramal ra ulnazr. | You saw the desert with Chani. |
| Selm thalin fi, sarid wahm kissa ra ulnaz. | In the third moon, the word-keeper watched one story. |
| Selm isnin fi, thal kissa ra ulnazm. | In the second moon, I watched three stories. |
| Sarid habbar ra sanaz. | The word-keeper will see the lover boy. |
| **Selm wahmin fi, sarid dum kissa thalin ra sanazm.** | **In the first moon, I will watch the third story with the word-keeper.** |

First moon = **January**; the third story = Dune: Part Three; *sarid* (word-keeper) = her.

Reveal line (Pau's, Dec 16): "Ahmed as my witness, on the first moon I will see the conclusion of the story with the word-keeper." Word: **Doubt**, slot 0.

### Sandish grammar so far (keep consistent on Dec 20, 26, 30)

- **Order:** time phrase first, then Subject, Object, Verb. Pro-drop (no pronoun needed).
- **ra** follows the object (object marker). **dum** follows a noun: "with X". **fi** follows a time phrase: "in".
- **Verb:** tense prefix *ul-* past, *sa-* future; person suffix *-m* I, *-r* you, nothing for he/she. Root *naz* = see/watch.
- **Numbers** before the noun: *wahm* 1, *isn* 2, *thal* 3; no plural after numbers. **Ordinals** = number + *-in*, after the noun: *selm thalin* "third moon".
- **Words:** *kissa* story, *ramal* desert, *selm* moon/month, *habbar* lover boy, *sarid* word-keeper (her), *Chani*.
- **Phonology (matches Dec 20):** modern Sandish has no p/t/k between vowels (they became b/d/g), and no CVCVCVC words with the middle vowel between single consonants (syncope). Check new words against both.

### Lesson for Pau: morphology and decipherment

**Morphology** studies how words are built from smaller meaningful pieces called **morphemes**. *ul-naz-m* = PAST-watch-I, "I watched". Linguistics Olympiad puzzles work like this: compare sentences, find which piece of form lines up with which piece of meaning, then use the pieces on new data.

**How she solves it:** *Chani* appears in lines 1 and 3, so the rest is the verb and object. *ulnaz* vs *sanaz* (watched vs will see) isolates the tense prefixes. *ulnaz* vs *ulnazm* vs *ulnazr* isolates the person endings. *wahm kissa* (one story) vs *selm thalin* (third moon) shows that numbers go before the noun but "-th" words go after.

**The aha:** the message isn't decoration. Once decoded it's an actual invitation.

---

## Day 4 (Dec 19): The Leipzig Ambiguous Times: answer ROSES

A newspaper front page ("Price: one kiss"). Five garden-path sentences; she taps the word where she had to start over. A worked example sits under the instructions (Pau found it confusing, Dec 18): *The horse raced past the barn fell* → tap *fell* (Bever 1970).

| # | Sentence | Break word | Letter | Wrong |
| --- | --- | --- | --- | --- |
| 1 | While the lover boy cooked the paella burned. | burned | R | K, Y |
| 2 | The linguist sent the roses blushed. | blushed | O | Y, H |
| 3 | The lover boy who cooks ducks out of the washing-up. | out | S | Z, H |
| 4 | The Spanish train the Germans to queue. | the Germans | E | W, P |
| 5 | Since the linguist always reads a novel lasts a day. | lasts | S | J, Z |

No other combination spells a word (checked, plurals included). Reveal: "Some sentences make you go back and read them again. You're my favourite one. Here's a rose until I can bring you real ones." plus a drawn, blooming rose (tools/art/rose.html, encrypted with the reveal via `--art`). Word: **thou**, slot 1.

(Changed Dec 16: no real roses, Pau is away. The rose is digital, in the reveal.)

### Lesson for Pau: garden paths

Your brain doesn't wait for the end of a sentence. It builds the structure word by word and bets on the most likely reading. A **garden-path sentence** makes that bet fail: everything fits until one word doesn't, and you have to go back and reparse.

- **1** (*While … cooked the paella burned*): you take *the paella* as the thing he cooked. *burned* needs a subject, so *the paella* has to start a new clause: "While he cooked, the paella burned."
- **2** (*The linguist sent the roses blushed*): you read *sent* as the main verb. It's really a shortened relative clause: "The linguist [who was] sent the roses blushed." This is the famous "The horse raced past the barn fell" type.
- **3** (*cooks ducks out*): *ducks* looks like a noun (the birds). It's the verb *duck out* (avoid).
- **4** (*The Spanish train*): *the Spanish train* looks like a train. *train* is the verb: the Spanish (people) train the Germans.
- **5** (*reads a novel lasts*): *a novel* looks like what she reads. It's the subject of *lasts*: "Since she always reads, a novel lasts a day."

Psycholinguists use exactly these sentences (with eye-tracking) to study how people process language in real time.

---

## Day 5 (Dec 20): Sunday pub quiz, Southampton + York: answer BOOKWORM

Replaced the Spanish quiz (GOBLIN) on Dec 18: Pau found it too weak and asked for Southampton (her hometown) and York (where she studied) trivia. Eight questions, three options each, letters spell **BOOKWORM** (callback to her 24-or-25 books). Linguistic thread: *-wic* (Latin *vicus*) appears in both Hamwic and Eoforwic, and York's *gate* is Old Norse *gata* "street".

| # | Question | Answer | Letter | Wrong options |
| --- | --- | --- | --- | --- |
| 1 | Saxon Southampton was Hamwic. Where does -wic come from? | Latin *vicus*, settlement | B | via (Q), Old Norse vík (Z) |
| 2 | Why is Hampshire abbreviated Hants? | Domesday Book wrote it *Hantescire* | O | Hampton Saints (X), a tribe (J) |
| 3 | Plane designed in Woolston, first flew from today's Southampton Airport? | the Spitfire (1936, Eastleigh) | O | Concorde (Z), Hurricane (V) |
| 4 | What's odd about Southampton's tides? | a double high tide | K | no tides (Q), highest in Europe (X) |
| 5 | Old English York was Eoforwic; *eofor* meant… | wild boar | W | river (J), king (Z) |
| 6 | The Vikings made Eoforwic into… | Jórvík | O | Valhöll (V), Kattegat (Q) |
| 7 | In York, a *gate* is… and a *bar* is… | a gate is a street, a bar is a gate | R | (X), (J) |
| 8 | York's shortest street with the longest name? | Whip-Ma-Whop-Ma-Gate | M | The Shambles (Z), Coppergate (V) |

Wrong letters are all Q/X/Z/J/V, so no wrong mix spells a word. Reveal (Claude's pick, Pau can swap): "24 books this year, or 25, depending on how you count. However you count it, you're my favourite bookworm, from Southampton to York to wherever we end up next." Word: **fire;**, slot 5 (unchanged).

### Lesson for Pau: place names are fossils

Place names keep old words long after the language moved on. *-wic* was borrowed from Latin *vicus* (settlement) into Old English: Hamwic, Eoforwic, Ipswich, Norwich. *Eoforwic* was itself a reinterpretation: the Celtic name *Eburākon* ("yew-tree place") sounded like Old English *eofor* "boar" + *wic*, so speakers made it mean "boar town" (this is **folk etymology**). The Vikings then reshaped it as *Jórvík*, which wore down to *York*. And York's streets are *-gate* because Old Norse *gata* means "street", while the actual gates are called *bars*.

(Spare: the old Spanish quiz with answer GOBLIN is in git history, commit before Dec 18.)
---

## Day 13 (Dec 28): El Oráculo (Hard mode): answer INOCENTE

Built early (Dec 16) around her favourite saying, *"Dime lo que quieres de verdad, te diré lo que quieres de verdad."*

Flow, about 2 minutes: an "expert mode" warning, then the oracle (plum chat box) asks three absurd trials (an OT ranking for every Romance language, the year the lover boy voluntarily does the washing-up, The Great Gatsby in Klingon, keeping the rhythm; was Fremen words for sand until Dec 17). Anything she types is accepted with grave praise. Then: **"Dime lo que quieres de verdad."** She types her wish; the oracle "thinks", then answers **"Te diré lo que quieres de verdad: «her exact words»."** Then a big **¡INOCENTE!** banner, and only then does the answer box appear. Typing *inocente* collects the word.

- Her wish is only echoed on screen. It isn't saved or sent anywhere.
- The banner text is base64 in the code (`atob`), so "inocente" isn't readable in the source.
- Uses the new engine hook `onShow(viewEl, alreadySolved)` in app.js for days with their own script. When solved, revisiting shows "The oracle rests."
- Reveal (Claude's pick, Pau can swap): "Te diré lo que quiero yo de verdad: a ti. ¡Feliz Día de los Inocentes!" Word: **a**, slot 16.

### Lesson for Pau: why the saying is funny (pragmatics)

- **The template:** it's a twist on the proverb *"Dime con quién andas y te diré quién eres."* Linguists call a reusable joke frame like *"Dime X y te diré Y"* a **snowclone**. You expect Y to be new information.
- **The punchline is a tautology:** Y just repeats X. Literally it says nothing.
- **Grice's maxims:** the philosopher Paul Grice said conversation runs on cooperative rules, one being *Quantity*: say as much as is informative. A tautology flagrantly breaks it, so listeners look for a hidden meaning (like "boys will be boys"). Here the hidden meaning is the joke: the wise-sounding oracle has nothing to offer except you.
- **The oracle acts it out:** it promises insight and just echoes her, which is the saying performed literally.

---

## Day 9 (Dec 24): the Christmas tree: answer I WILL KISS YOU UNDER THE MISTLETOE

A fir drawn as a correct syntax tree. The star is TP, gold garlands are the branches, node tags hang on the tiers, and baubles along the bottom are the word slots, each with its category (D T V D P D N). *I* and *the* are pre-hung in gold. She taps an ornament, then a bauble. When all slots are full the site checks the arrangement by trying it as the encrypted answer, so no solution is stored in the code. Wrong: "This tree doesn't converge. Two ornaments belong in the box." Right: the tree twinkles.

Tree: [TP [DP I] [T′ [T will] [VP [VP [V kiss] [DP you]] [PP [P under] [DP [D the] [NP mistletoe]]]]]]

Ornaments: kissed, you, under, will, me, mistletoe, kiss. Five slots, so two stay in the box:

- **kissed**: *will* (T) selects a bare verb, so *will kissed* is out.
- **me**: *I will kiss me* breaks Condition B (Day 2 callback): a pronoun can't be bound in its own clause.

The categories make every other slot unique, so exactly one tree converges. The finished tree is a promise for when they meet (fits the digital-only rule). The reveal also stores the arrangement (`tree` field inside the encrypted reveal), so revisiting shows the decorated tree with *kissed* and *me* left in the box.

Reveal (Claude's pick, Pau can swap): "Feliz Nochebuena, goblin. That one's a promise: the first mistletoe of the year is ours." Word: **doth move;**, slots 10–11.

### Lesson for Pau: phrase structure

- **A syntax tree** groups words into phrases. Each phrase is named after its most important word, its **head**: *under the mistletoe* is a PP because *under* (a preposition) is the head.
- **TP** (Tense Phrase) is the whole clause. Its head T holds tense and modals like *will*. The subject (*I*) sits at the top-left, above everything else.
- **Selection:** heads are picky about what follows them. *will* demands the bare verb (*kiss*, not *kissed*), which is why *kissed* stays in the box.
- **Adjuncts:** *under the mistletoe* is optional extra information, so it attaches beside the VP (VP → VP + PP) instead of inside it.
- **Condition B again:** *me* can't be the object of *I will kiss ___* because a pronoun can't refer to the subject of its own clause. That's where *myself* would go.

---

## Day 6 (Dec 21): the shortest puzzle: answer DAISY

Solstice. Two short sentences, under a drawing of the two of them by the water at sunset, with a green light at the end of a dock across the bay. (Was Paul Atreides / CHANI until Dec 17; Pau asked for less Dune. She loves *The Great Gatsby*.)

> I love my girl more than Gatsby does.

Warm-up first (Pau asked for a second happy/unhappy sentence, Dec 17): "The linguist thinks she's beautiful, and so does the Spanish lover boy." Strict = he thinks *she* is beautiful (happy); sloppy = he thinks *he* is beautiful (vain). The two readings are behind a tap-to-open "Check here", no answer needed.

Warm-up 2 (Pau asked for a small de re / de dicto item, Dec 17): "The linguist wants to kiss a Spanish guy." De re = one particular Spanish guy (him) → happy; de dicto = any Spanish guy would do → not so happy. Same tap-to-open format.

Then the puzzle. Two readings: in one they're rivals, in the other everyone is happy. Question: in the happy reading, who does Gatsby love? → **Daisy**. Hint 2: "Look across the bay: a green light at the end of her dock."

- **Strict reading:** Gatsby loves *my* girl (her) → rivals.
- **Sloppy reading:** Gatsby loves *his* girl → Daisy → happy.

`enc` is an array: *daisy*, *daisy buchanan* and *daisy fay* all work (same reveal). "Daisy" appears nowhere in site/ in plain text.

Reveal (Claude's pick, Pau can swap): "Shortest day of the year, and I love you more than Gatsby loves Daisy. Forget the green light: the sun comes back tomorrow." Word: **the sun**, slots 8–9 (the solstice gets the sun).

### Lesson for Pau: ellipsis

**Ellipsis** means leaving out words the listener can rebuild. In *…more than Gatsby does*, the word *does* stands for a missing verb phrase, *love my girl*. (This is **VP ellipsis**.)

When the missing phrase contains a pronoun like *my* or *his*, it can be rebuilt two ways:

- **Strict:** copy it exactly, pointing to the same person: Gatsby loves *my* girl.
- **Sloppy:** let the pronoun re-point to the new subject: Gatsby loves *his own* girl.

Linguists have argued for decades about how the silent part is represented (deleted syntax, or rebuilt meaning), and strict vs sloppy readings are the classic evidence.


### Lesson for Pau: de re vs de dicto (warm-up 2)

Verbs like *want*, *believe* or *look for* create a little "mental world". An indefinite like *a Spanish guy* can be read **outside** it (*de re*, "about the thing"): there's a real, specific guy, and she wants to kiss him. Or **inside** it (*de dicto*, "about the description"): what she wants is a kiss from someone fitting the description *Spanish guy*, whoever that is. Classic example: *John wants to marry a Norwegian* (Quine; Montague).
---

## Day 7 (Dec 22): shipwrecked on syntactic islands: answer HOME

A map: four sand islands in a chain, a shipwreck at the first, a little house with a heart on the mainland. From each island two boats leave, each carrying a question. A grammatical question sails, and an island violation sinks. No labels say "home" (the answer); the house is only drawn.

| # | Island | Sails (correct) | Sinks | Letter | Wrong |
| --- | --- | --- | --- | --- | --- |
| 1 | Complex NP | What did the linguist claim that the lover boy cooked __? | What did the linguist believe the claim that the lover boy cooked __? | H | B |
| 2 | Adjunct | Which film did she say he spoiled __? | Which film did she cry because he spoiled __? | O | C |
| 3 | Coordinate | What did the lover boy cook __ and eat __? | What did the lover boy cook paella and __? | M | Z |
| 4 | Subject | Who did she send a picture of __? | Who did a picture of __ make her laugh? | E | Q |

Only robust judgments are used (no wh-islands, no -ing adjuncts, which many speakers accept). The aha is island 3: extracting from **both** halves of *and* at once ("across the board") is fine, though it looks like a violation. No other letter combination spells a word.

Reveal (Claude's pick, Pau can swap): "Islands everywhere, and every grammatical route still leads home. Home is you." Word: **liar;**, slot 17.

### Lesson for Pau: islands

In a question, the *wh*-word (*what, which film, who*) moves to the front from where it "belongs" (the __ gap). It can travel far: *What did she claim that he cooked __?* But some phrases are **islands**: nothing can move out of them.

- **Complex NP:** a clause inside a noun (*the claim that he cooked X*). X can't escape.
- **Adjunct:** an optional extra clause, like a *because* clause.
- **Coordinate structure:** you can't take something out of just one half of an *and*. You can take the same thing out of both halves at once ("across the board"), which is island 3's trick.
- **Subject:** a subject phrase (*a picture of X* as subject) won't let X out, though the same phrase as an object will.

The term comes from John Robert Ross's 1967 dissertation. Why islands exist (syntax, processing limits, or meaning) is still a hot debate, which is why the puzzle only uses the uncontroversial ones.

---

## Day 8 (Dec 23): The mobile: answer I WILL WATCH THE THIRD STORY WITH YOU

A 3D mobile (CSS 3D, no libraries) on a plum night background, gently swaying. Words hang from gold rods; each rod has a mint **{ }** knob (Merge makes sets, so the knobs are set braces). Tapping a knob flips that rod 180°, which mirrors everything under it. Dragging turns the whole mobile. A "Reads:" line shows the current front view.

- Starting reading: *I watch story third the you with will.*
- The tree is stored in this scrambled orientation; the solution isn't stored. Flipping four rods (N1 *will*-level, N2 VP+adjunct, N4 *the*-level, N5 *with you*) gives **I will watch the third story with you**: the Dec 18 invitation, in English. 128 states, exactly one per target orientation.
- Each flip is checked quietly against the encrypted answer (`quietCheck` in days.js). No wrong-answer shakes while she experiments; when it reads right, it auto-submits.
- **The aha:** it then turns round by itself. From behind every rod is mirrored and it reads *you with story third the watch will I*, which is **exactly Sandish word order** (*sarid dum · kissa thalin ra · sanazm*). Sandish was English seen from behind.
- The solved orientation is stored inside the encrypted reveal (`flips`), so revisiting shows it solved.

**Bonus in the reveal (Pau's idea, Dec 18):** the invitation in IPA "as a Sandish speaker says it in English": [aj wil was da θard isˈturi wid ju]. Sandish has 3 vowels (a i u), no /tʃ/ or /ð/, no word-initial clusters → *watch* = *was*, *story* = *istory*, like a Spaniard's *estory*. Stored as `art` inside the encrypted reveal (source: tools/art/sandish-accent.html), because it spells the answer.

Reveal (Claude's pick, Pau can swap): "Every rod can turn and every word can move. What I feel for you stays exactly where it is." Word: **are**, slot 4.

### Lesson for Pau: Merge and word order

- **Merge** is the one operation Minimalism uses to build sentences: take two things and make a set, {watch, {the, story}}. A set has no order: {a, b} = {b, a}.
- So where does word order come from? From **linearization**, the step where the structure is turned into a sequence of sounds. Languages differ in how they do it.
- **Head direction:** English puts heads first (*watch* before its object, *with* before *you*). Japanese, Turkish and Sandish put heads last (*you with*, *story watch*). Flipping every rod of the mobile turns one into the other: same structure, mirror-image order. That's why the back of the mobile reads in Sandish order.

---

## Day 10 (Dec 25): The present: answer I WISH I WAS WITH YOU

A 3D gift box (CSS 3D): rose wrapping paper, a mint ribbon, a yellow number on each side. Drag or use the arrow buttons to turn it. Each side shows one word in phonetic transcription, in the Spanish lover boy's accent:

| Side | IPA | Word |
| --- | --- | --- |
| 1 | [ai] | I |
| 2 | [wis] | wish |
| 3 | [ai] | I |
| 4 | [was] | was |
| 5 (lid) | [wiθ] | with |
| 6 | [ʝu] | you |

Both "I wish I was with you" and "I wish I were with you" are accepted (`enc` is an array; app.js tries each). On success the lid flies off, a heart rises out of the box, and the reveal shows a **voucher**: "VALE · Valid for one kiss (or many) · Redeemable January 9th · Issued by the Spanish lover boy". The voucher is in the encrypted `art`, so it can't be peeked at.

Reveal: "Feliz Navidad, goblin. I wish I was with you, so here's something for when I am." Word: **truth**, slot 13.

### Lesson for Pau: phonetic transcription and accents

- Square brackets mean **phonetic transcription**: how something is actually pronounced, one symbol per sound (the IPA alphabet).
- Typical Spanish-speaker English, which the box plays with: no short *i* vs long *ee* contrast (*wish* → [wis] with the *ee*-like [i]); *sh* often becomes [s]; final *z* devoices (*was* → [was]); Spaniards from Spain use their own *θ* in *with* ([wiθ]); and English *y* becomes the stronger Spanish [ʝ] (*you* → [ʝu], the famous "jou").
- She'll read it instantly, and she'll hear your voice in it.

