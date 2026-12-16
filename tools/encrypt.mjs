// Encrypts a day's reveal with its answer, in the same format site/app.js decrypts.
// Usage: node tools/encrypt.mjs --answer "kiss" --line "Your cute line" --word "stars" --slot 3
// Prints:  enc:{salt:"…",iv:"…",ct:"…"}   → paste into that day's PUZZLES entry in site/days.js
// Optional: --art file.html adds a drawing (html/svg) that shows under the reveal; it's encrypted too, so nothing shows in the source.
// Slot is 0-based (slot 0 = first word of the hidden sentence). Two words: --word "the sun" --slot 8,9. Needs Node 19+.

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, v, i, a) => (v.startsWith('--') ? [...acc, [v.slice(2), a[i + 1]]] : acc), [])
);
for (const k of ['answer', 'line', 'word', 'slot']) {
  if (args[k] == null) { console.error(`Missing --${k}`); process.exit(1); }
}

// Must match norm() in site/app.js exactly.
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

const { subtle } = globalThis.crypto;
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await subtle.importKey('raw', new TextEncoder().encode(norm(args.answer)), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base,
  { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const sl = String(args.slot).split(',').map(Number);
const rec = { line: args.line, word: args.word, ...(sl.length > 1 ? { slots: sl } : { slot: sl[0] }) };
if (args.art) rec.art = (await import('node:fs')).readFileSync(args.art, 'utf8').replace(/\n/g, '');
const pt = new TextEncoder().encode(JSON.stringify(rec));
const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, key, pt);
const b64 = a => Buffer.from(a).toString('base64');
console.log(`enc:{salt:"${b64(salt)}",iv:"${b64(iv)}",ct:"${b64(ct)}"}`);
