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
  | 'good-luck'
  | 'winter'
  | 'santa-dance'
  | 'stockings';

/** Ambient particle layers drawn on the background canvas. */
export type Effect = 'sparkles' | 'hearts' | 'stars' | 'balloons' | 'snow';
/** What a tap anywhere on the page throws out. */
export type BurstKind = 'confetti' | 'hearts' | 'sparkles' | 'clover' | 'stars' | 'snow';

export interface Theme {
  /** Background: [edge, centre spotlight, deep corner]. Keep all three in ONE colour family. */
  bg: [string, string, string];
  /** Two soft glows (same family as bg, one slightly warmer/brighter). */
  glow: [string, string];
  /** Accent gradient used for the name, buttons and the card's glowing border. */
  accent: [string, string];
  /** Confetti colours for this page (harmonised with the theme). */
  confetti: string[];
}

export interface Mode {
  id: ModeId;
  slug: string;
  /** Label in admin / dev menu. */
  title: string;
  emoji: string;
  group: 'love' | 'anyone' | 'festive';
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
  /** Pages with one stocking per person: default notes, used in order (params w1, w2… override them). */
  notes?: string[];
  /** Emoji that float gently around the card. */
  decor: string[];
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
    theme: { bg: ['#021d18', '#065f46', '#011410'], glow: ['#10b981', '#34d399'], accent: ['#fef3c7', '#fbbf24'], confetti: ['#fbbf24', '#fde68a', '#34d399', '#6ee7b7', '#ffffff'] },
    decor: ['🍀', '✨', '⭐', '🍀', '✨', '🌟'],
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
    theme: { bg: ['#021d18', '#065f46', '#011410'], glow: ['#10b981', '#34d399'], accent: ['#fef3c7', '#fbbf24'], confetti: ['#fbbf24', '#fde68a', '#34d399', '#6ee7b7', '#ffffff'] },
    decor: ['🍀', '✨', '⭐', '🍀', '✨', '🌟'],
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
    theme: { bg: ['#2a0510', '#9f1239', '#1f030b'], glow: ['#f43f5e', '#fb7185'], accent: ['#ffe4e6', '#fb7185'], confetti: ['#fb7185', '#f43f5e', '#fda4af', '#ffe4e6', '#ffffff'] },
    decor: ['💖', '💕', '🌹', '💘', '💗', '💞'],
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
    theme: { bg: ['#1e0b3a', '#6d28d9', '#14072b'], glow: ['#a855f7', '#f472b6'], accent: ['#fef08a', '#f9a8d4'], confetti: ['#facc15', '#f472b6', '#a78bfa', '#38bdf8', '#ffffff'] },
    decor: ['🎈', '🎉', '🎁', '🎈', '✨', '🎊'],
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
    theme: { bg: ['#071430', '#1e40af', '#030a1a'], glow: ['#60a5fa', '#a5b4fc'], accent: ['#dbeafe', '#93c5fd'], confetti: ['#93c5fd', '#bfdbfe', '#a5b4fc', '#fbcfe8', '#ffffff'] },
    decor: ['💙', '🌸', '🤍', '💜', '🌷', '✨'],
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
    theme: { bg: ['#04020d', '#312e81', '#020108'], glow: ['#6366f1', '#a78bfa'], accent: ['#ede9fe', '#a5b4fc'], confetti: ['#ffffff', '#e0e7ff', '#c4b5fd', '#fef9c3'] },
    decor: ['⭐', '✨', '💫', '🌟', '✨', '💙'],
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
    theme: { bg: ['#2a0716', '#9d174d', '#1a040d'], glow: ['#ec4899', '#fb7185'], accent: ['#fde68a', '#fda4af'], confetti: ['#fda4af', '#f472b6', '#fde68a', '#fbbf24', '#ffffff'] },
    decor: ['💞', '🥂', '🌹', '💍', '💖', '✨'],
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
    theme: { bg: ['#03211f', '#0f766e', '#021715'], glow: ['#14b8a6', '#38bdf8'], accent: ['#ccfbf1', '#7dd3fc'], confetti: ['#2dd4bf', '#7dd3fc', '#fde68a', '#f9a8d4', '#ffffff'] },
    decor: ['🎈', '🫶', '🌼', '🎈', '✨', '😄'],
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
    theme: { bg: ['#1a0b02', '#c2410c', '#0d0501'], glow: ['#f97316', '#facc15'], accent: ['#fef3c7', '#fbbf24'], confetti: ['#facc15', '#fb923c', '#fde68a', '#fef3c7', '#ffffff'] },
    decor: ['🍀', '⭐', '💪', '✨', '🌟', '🎯'],
  },
  {
    id: 'winter',
    slug: 'hq7x3mzd',
    title: 'Merry Christmas',
    emoji: '🎄',
    group: 'festive',
    blurb: 'Santa’s sleigh drops gifts to open, a tree to light up and a snowman to poke.',
    headline: 'Merry Christmas{to}!',
    messages: [
      'Merry Christmas! Wishing you lots of joy, love and cake.',
    ],
    signoff: 'With love',
    effects: ['snow'],
    burst: 'snow',
    theme: { bg: ['#06182b', '#1d5c8c', '#030b16'], glow: ['#38bdf8', '#bae6fd'], accent: ['#f0f9ff', '#7dd3fc'], confetti: ['#ffffff', '#e0f2fe', '#bae6fd', '#7dd3fc'] },
    decor: ['❄️', '🎄', '🔔', '🍬', '✨', '🎁'],
  },
  {
    id: 'santa-dance',
    slug: 'nk4t8wqs',
    title: 'Dancing Santa',
    emoji: '🎅',
    group: 'festive',
    blurb: 'A dancing Santa with snow. Tap him to make him dance faster. Great with your own message.',
    headline: 'Merry Christmas{to}!',
    messages: ['Santa is dancing because it’s Christmas! Wishing you a joyful one.'],
    signoff: 'With love',
    effects: ['snow'],
    burst: 'snow',
    theme: { bg: ['#2a0509', '#a3152a', '#190306'], glow: ['#f43f5e', '#fb7185'], accent: ['#fef3c7', '#fcd34d'], confetti: ['#ffffff', '#fde68a', '#f87171', '#4ade80'] },
    decor: ['❄️', '🎄', '🔔', '🍬', '✨', '🎁'],
  },
  {
    id: 'stockings',
    slug: '3t3d8dhv',
    title: 'Christmas stockings',
    emoji: '🧦',
    group: 'festive',
    blurb: 'A stocking by the fire for each person (1 to 6), with their name on it and a note inside.',
    headline: 'Merry Christmas',
    messages: ['Wishing you a warm house, a full plate and a slow, happy day.'],
    signoff: 'Warm wishes',
    notes: [
      'I hope today brings you something you’ve been quietly wishing for.',
      'Thank you for all the laughs this year. Here’s to many more.',
      'May the new year be kind to you. You’ve earned a good one.',
    ],
    effects: ['sparkles'],
    burst: 'sparkles',
    theme: { bg: ['#260a14', '#561a29', '#12040a'], glow: ['#9f2b3c', '#b8452f'], accent: ['#fff3d9', '#ffc969'], confetti: ['#ffc969', '#fff3d9', '#ff9d7a', '#ffffff'] },
    decor: [],
  },
];

export const modeBySlug = (slug: string) => modes.find((m) => m.slug === slug);
