import wordsJson from '../../content/words.json';
import { phonemes } from '../lib/phonics';

export interface Word { word: string; emoji: string; imageUri?: string; level: 1 | 2 | 3 | 4 | 5; sounds: string[] }

export const WORDS: Word[] = (wordsJson as Word[]).map((w) => ({ ...w, sounds: phonemes(w.word) ?? [] }));

/** Words whose picture does not clearly show them (or repeats another word's picture). Kept for rhymes and stories, never used as picture clues. */
const UNCLEAR = new Set(`
tan day fit rug tap dot lap mud rib rip gym kid mix nod
sleep pop pot sit sip drink wag tin pad peg wax bay lake pond
stream waterfall tsunami wave pup zap hot campfire big vet win zoo lab joy
smile grin glad dew raindrop den snap plum belt pocket glue fresh glass toad
calf twig bush forest bark wood seed spring peak gust glow dish saucer dinner
card tag harbor safe cord rope raft jeep driver convertible step sunny cloudy stormy
thunderstorm rainstorm pillow closet tablet screen sneaker meadow canyon valley glacier meadows wilderness marshland
avalanche breeze sunrise morning horizon evening badger ferret porcupine pigeon falcon sparrow seagull woodpecker
hummingbird blackbird flute instrument bakery toast meteor constellation harp cinema snack lunch feast treat
gum blueberry jungle rainforest puppy kitten noodles sky atmosphere potion fossil cavern pebble stone
boulder orchard cyclone jaguar baboon pelican sailor dance king knight blossom grasshopper dragonfly airplane
starfish electricity discovery invention lamp magnetism experiment laboratory chimpanzee snowmobile hovercraft steamboat submarine
wheelbarrow skateboarder chalkboard highlighter marker dictionary encyclopedia binoculars
six man cub jet sand mat farm present muffin garden hamburger melon snow bicycle
brush pasta jam gem crystal fin sub cab bug centipede moth fawn lime market
barn desk stair button walrus palace winter tundra geyser earthquake pet top spaceship locomotive
tambourine gingerbread greenhouse lighthouse banner picnic badge
`.trim().split(/\s+/));

export const PICTURE_WORDS: Word[] = WORDS.filter((w) => !UNCLEAR.has(w.word));

export function hasClearPicture(name: string): boolean {
  return !UNCLEAR.has(name);
}

export const VOWELS = ['a', 'e', 'i', 'o', 'u'] as const;

export const WORDS_BY_LEVEL = {
  1: PICTURE_WORDS.filter((w) => w.level === 1),
  2: PICTURE_WORDS.filter((w) => w.level === 2),
  3: PICTURE_WORDS.filter((w) => w.level === 3),
  4: PICTURE_WORDS.filter((w) => w.level === 4),
  5: PICTURE_WORDS.filter((w) => w.level === 5),
} as const;

export function wordByName(name: string): Word | undefined {
  return WORDS.find((w) => w.word === name);
}
