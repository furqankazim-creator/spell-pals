/**
 * Splits a word into the sounds a child hears, written so device text-to-speech says them sensibly.
 * Returns null when simple phonics rules would teach the wrong sound, so Sound Out skips the word.
 */
const IRREGULAR = new Set(`
wolf gold lion zebra koala banana grapes pizza swan music kiwi spider potato tomato guitar mirror island anchor penguin volcano
present piano donut avocado coconut diamond ladybug worm calf bush taxi chair closet gloves canyon walrus falcon flute meteor
galaxy harbor desert driver jaguar crystal tsunami evening tornado
`.trim().split(/\s+/));

const CONSONANT: Record<string, string> = {
  b: 'buh', c: 'kuh', d: 'duh', f: 'fff', g: 'guh', h: 'huh', j: 'juh', k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn',
  p: 'puh', r: 'rrr', s: 'sss', t: 'tuh', v: 'vvv', w: 'wuh', x: 'ks', y: 'yuh', z: 'zzz',
};
const DIGRAPH: Record<string, string> = { sh: 'shh', ch: 'chuh', th: 'thh', ck: 'kuh', ng: 'ng', ph: 'fff', qu: 'kwuh', wh: 'wuh' };
const SHORT: Record<string, string> = { a: 'ah', e: 'eh', i: 'ih', o: 'aw', u: 'uh' };
const LONG: Record<string, string> = { a: 'ay', e: 'ee', i: 'eye', o: 'oh', u: 'you' };
const TEAM: Record<string, string> = { ee: 'ee', ai: 'ay', ay: 'ay', oa: 'oh', ar: 'ar', or: 'or' };

export function phonemes(word: string): string[] | null {
  if (IRREGULAR.has(word)) return null;
  // letter patterns with more than one common sound, or silent letters
  if (/igh|ough|ea|oo|ou|ow|ew|aw|au|oi|oy|ie|ei|ue|ey|oe|^kn|^wr|gh|mb$|tion|le$|[aeiou]r[aeiouy]|c[eiy]|g[eiy]|al[lk]|[aeiou]y[aeiou]/.test(word)) return null;

  // "magic e": cake, kite, rose
  const magic = /[aeiou][b-df-hj-np-tvz]e$/.test(word) && word.length > 2;
  const body = magic ? word.slice(0, -1) : word;
  const out: string[] = [];
  for (let i = 0; i < body.length; i++) {
    const two = body.slice(i, i + 2);
    const c = body[i];
    if (DIGRAPH[two]) { out.push(DIGRAPH[two]); i++; }
    else if (TEAM[two]) { out.push(TEAM[two]); i++; }
    else if (/[eiu]r/.test(two)) { out.push('er'); i++; }
    else if (c === 'y' && i === body.length - 1 && i > 0) out.push(/[aeiou]/.test(body) ? 'ee' : 'eye');
    else if (SHORT[c]) out.push(magic && i === body.length - 2 ? LONG[c] : SHORT[c]);
    else if (c === body[i + 1]) continue; // double letter, one sound
    else if (CONSONANT[c]) out.push(CONSONANT[c]);
    else return null;
  }
  return out;
}
