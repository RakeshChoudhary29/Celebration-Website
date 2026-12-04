/**
 * Registry of every celebration "mode".
 *
 * Each mode is served at a short random slug at the site root (e.g. /7gft6t9t/) so the
 * paths are not guessable and no public page lists them. The admin page and the local
 * dev menu are the only places that read this list.
 *
 * IMPORTANT: never import this file from a client <script>; that would ship every slug
 * to every recipient. Pages pass only their own mode's data to the client.
 */

export type ModeId =
  | 'lucky'
  | 'lucky-propose'
  | 'valentine'
  | 'birthday'
  | 'sorry'
  | 'miss-you'
  | 'anniversary'
  | 'friendship'
  | 'good-luck';

/** Ambient particle layers drawn on the background canvas. */
export type Effect = 'sparkles' | 'hearts' | 'stars' | 'balloons';
/** What a tap anywhere on the page throws out. */
export type BurstKind = 'confetti' | 'hearts' | 'sparkles' | 'clover' | 'stars';

export interface Theme {
  /** Three stops of the background gradient. */
  bg: [string, string, string];
  /** Two colours for the slow-moving aurora blobs. */
  glow: [string, string];
  /** Accent gradient used for the name and highlights. */
  accent: [string, string];
}

export interface Mode {
  id: ModeId;
  slug: string;
  /** Label in admin / dev menu. */
  title: string;
  emoji: string;
  group: 'love' | 'anyone';
  /** One-line description for the admin page. */
  blurb: string;
  /** `{to}` becomes ", Priya" (or "" without a name). */
  headline: string;
  /** Default messages; one is picked at random unless `msg` is given. */
  messages: string[];
  /** Signature prefix: "With love" → "With love, Rakesh". */
  signoff: string;
  effects: Effect[];
  burst: BurstKind;
  theme: Theme;
  /** Extra admin field: the anniversary start date (`since=YYYY-MM-DD`). */
  needsDate?: boolean;
}

export const ADMIN_PATH = 'admin-kw5bzmu2/';

export const modes: Mode[] = [
  {
    id: 'lucky',
    slug: '7gft6t9t',
    title: 'Lucky charm',
    emoji: '🍀',
    group: 'anyone',
    blurb: 'Thank you for being my lucky charm, with gold sparkles and clover bursts.',
    headline: 'Thank you for being my lucky charm{to}',
    messages: [
      'Ever since you walked into my life, good things just keep happening. I don’t think that’s a coincidence.',
      'Some people bring luck. You bring luck, light and the best kind of chaos. Thank you for being you.',
      'Every little win lately has your fingerprints on it. Thank you for being my lucky charm.',
    ],
    signoff: 'Gratefully yours',
    effects: ['sparkles'],
    burst: 'clover',
    theme: { bg: ['#0b1026', '#1a1446', '#0b2a26'], glow: ['#f5c542', '#10b981'], accent: ['#fde68a', '#f5c542'] },
  },
  {
    id: 'lucky-propose',
    slug: '28kfkfnv',
    title: 'Lucky charm → I love you',
    emoji: '💌',
    group: 'love',
    blurb: 'Starts as a thank-you, then reveals “one more thing…”: I love you, will you be mine?',
    headline: 'Thank you for being my lucky charm{to}',
    messages: [
      'Ever since you walked into my life, good things just keep happening. I don’t think that’s a coincidence.',
      'Every little win lately has your fingerprints on it. You make ordinary days feel lucky.',
    ],
    signoff: 'Forever yours',
    effects: ['sparkles'],
    burst: 'clover',
    theme: { bg: ['#0b1026', '#1a1446', '#0b2a26'], glow: ['#f5c542', '#10b981'], accent: ['#fde68a', '#f5c542'] },
  },
  {
    id: 'valentine',
    slug: 'cwjyghvr',
    title: 'Be my Valentine?',
    emoji: '💘',
    group: 'love',
    blurb: 'Asks “Will you be my Valentine?” The No button runs away; Yes sets off a heart explosion.',
    headline: 'Will you be my Valentine{to}?',
    messages: [
      'I knew you’d say yes. You’ve made my heart the happiest it’s ever been. 💖',
      'Best answer ever. Get ready for flowers, chocolates and way too many hugs.',
      'Every day with you already feels like Valentine’s Day. Now it’s official.',
    ],
    signoff: 'All my love',
    effects: ['hearts'],
    burst: 'hearts',
    theme: { bg: ['#1a0611', '#4c0519', '#2e1065'], glow: ['#e11d48', '#c026d3'], accent: ['#fecdd3', '#fb7185'] },
  },
  {
    id: 'birthday',
    slug: 'yutb6zyn',
    title: 'Happy Birthday',
    emoji: '🎂',
    group: 'anyone',
    blurb: 'A cake with candles to blow out by tapping, then confetti and a birthday wish.',
    headline: 'Happy Birthday{to}!',
    messages: [
      'Another trip around the sun and you somehow got even more wonderful. Have the best year yet!',
      'Wishing you a day full of laughter, cake and everyone who loves you. You deserve all of it.',
      'Here’s to you: more adventures, more joy and more cake. Happy birthday!',
    ],
    signoff: 'Lots of love',
    effects: ['sparkles'],
    burst: 'confetti',
    theme: { bg: ['#120b2e', '#3b0764', '#0b1f3a'], glow: ['#f472b6', '#f59e0b'], accent: ['#fde68a', '#f9a8d4'] },
  },
  {
    id: 'sorry',
    slug: '6bne2mr4',
    title: 'I’m sorry',
    emoji: '🥺',
    group: 'love',
    blurb: 'A heartfelt apology with a “Forgive me?” question that won’t take no for an answer.',
    headline: 'I’m sorry{to}',
    messages: [
      'I messed up, and I know it. You mean too much to me to let this sit. Can we start fresh?',
      'I hate it when we’re not okay. I’m truly sorry, and I’ll do better. Promise.',
      'No excuses, just a real sorry from someone who really cares about you.',
    ],
    signoff: 'Truly sorry',
    effects: ['sparkles'],
    burst: 'hearts',
    theme: { bg: ['#0b1730', '#1e1b4b', '#0f172a'], glow: ['#60a5fa', '#a78bfa'], accent: ['#bfdbfe', '#c4b5fd'] },
  },
  {
    id: 'miss-you',
    slug: '8ebnmtfv',
    title: 'I miss you',
    emoji: '🌙',
    group: 'love',
    blurb: 'A calm night sky with the moon and shooting stars. Tap to send a star.',
    headline: 'I miss you{to}',
    messages: [
      'Same moon, same stars, just too many miles in between. Counting down until I see you again.',
      'Every shooting star tonight is a wish with your name on it.',
      'It’s quiet without you. Come back soon, okay?',
    ],
    signoff: 'Missing you',
    effects: ['stars'],
    burst: 'stars',
    theme: { bg: ['#030712', '#0b1240', '#1e1b4b'], glow: ['#6366f1', '#0ea5e9'], accent: ['#e0e7ff', '#a5b4fc'] },
  },
  {
    id: 'anniversary',
    slug: 'uswvxga9',
    title: 'Happy Anniversary',
    emoji: '💞',
    group: 'love',
    blurb: 'Floating hearts and a live counter of your time together (needs a start date).',
    headline: 'Happy Anniversary{to}!',
    messages: [
      'Every single day with you has been my favourite. Here’s to all the ones still to come.',
      'Of all the places I’ve been, beside you is still my favourite.',
      'Thank you for every laugh, every hug and every ordinary day you made extraordinary.',
    ],
    signoff: 'Always yours',
    effects: ['hearts', 'sparkles'],
    burst: 'hearts',
    theme: { bg: ['#1c0a1f', '#4a044e', '#3b0a1a'], glow: ['#f43f5e', '#f59e0b'], accent: ['#fde68a', '#fda4af'] },
    needsDate: true,
  },
  {
    id: 'friendship',
    slug: '3wqutvm8',
    title: 'Thanks, friend',
    emoji: '🫶',
    group: 'anyone',
    blurb: 'A thank-you to a friend, with balloons rising and confetti on tap.',
    headline: 'Thank you for being my friend{to}',
    messages: [
      'For the late-night talks, the bad jokes and always having my back: thank you. You’re one of a kind.',
      'Life is better with you in it. Thanks for being the friend everyone wishes they had.',
      'You make the good days better and the bad days bearable. Grateful for you, always.',
    ],
    signoff: 'Your friend',
    effects: ['balloons', 'sparkles'],
    burst: 'confetti',
    theme: { bg: ['#0b1630', '#134e4a', '#1e1b4b'], glow: ['#14b8a6', '#f472b6'], accent: ['#99f6e4', '#f9a8d4'] },
  },
  {
    id: 'good-luck',
    slug: '4m9vwg7t',
    title: 'Good luck',
    emoji: '⭐',
    group: 'anyone',
    blurb: 'Best of luck for an exam, interview or big day, with gold sparkles.',
    headline: 'Best of luck{to}!',
    messages: [
      'You’ve prepared, you’re ready and you’re brilliant. Go show them what you’ve got!',
      'Deep breath. You’ve got this, and I’ll be cheering for you the whole way.',
      'Whatever happens today, I’m already proud of you. Go get it!',
    ],
    signoff: 'Cheering for you',
    effects: ['sparkles'],
    burst: 'sparkles',
    theme: { bg: ['#071a14', '#064e3b', '#0b1026'], glow: ['#22c55e', '#eab308'], accent: ['#fef08a', '#86efac'] },
  },
];

export const modeBySlug = (slug: string) => modes.find((m) => m.slug === slug);
