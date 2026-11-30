// All site copy lives here. Edit text freely; animation code reads from this file.

export const site = {
  title: ['How Does Your', 'Energy Flow?'],
  opening: 'Energy moves through your life in ways you feel every day. Across cultures, spiritual traditions map its pathways, centers, and fields.',
  p1: 'In Chinese traditions, qi is the vitality that flows through the body.',
  p2: 'In Indian yoga, prana is the life force carried through subtle channels.',
  author: 'Zing Johnson',
};

export const nav = [
  ['intro', 'Intro'], ['meridians', 'Qi & Meridians'], ['chakras', 'Chakras'], ['kundalini', 'Kundalini'], ['tree', 'Tree of Life'],
  ['aura', 'Aura'], ['torus', 'Torus'], ['merkaba', 'Mer-Ka-Ba'], ['shapes', 'What Shapes You'], ['practice', 'Working With Energy'], ['synthesis', 'Connected'],
];

export const parts = {
  one: { kicker: 'Part One', title: 'Energy Within and Around You' },
  two: { kicker: 'Part Two', title: 'What Shapes Your Energy?' },
  three: { kicker: 'Part Three', title: 'Working With Your Energy' },
};

// Globe stops. Each region has its own color.
export const regions = {
  china: { label: 'China', sub: 'Chinese traditions', lon: 105, lat: 33, pin: [108.9, 34.3], color: '#FF6B5E' },
  india: { label: 'India', sub: 'Yogic & tantric traditions', lon: 79, lat: 22, pin: [80, 24], color: '#F2802E' },
  kabbalah: { label: 'Spain & the Land of Israel', sub: 'Jewish Kabbalah', lon: 14, lat: 37, pin: [-3.7, 40.4], color: '#F5C542' },
  theosophy: { label: 'New York, 1875', sub: 'The Theosophical movement', lon: -45, lat: 34, pin: [-74, 40.7], color: '#B98BF5' },
  contemporary: { label: 'Contemporary practice', sub: 'Modern teachings, worldwide', lon: -20, lat: 25, pin: null, color: '#8FA0FF' },
};

export const chapters = {
  meridians: {
    title: 'Qi & Meridians', region: 'china',
    intro: 'In Chinese medicine, qi circulates through twelve principal meridians, channels that work in six yin–yang pairs.',
    kicker: 'Traditional associations',
    pairs: [
      { view: 'front', yin: ['lung', 'Lung', 'Draws in fresh qi with every breath.'], yang: ['largeIntestine', 'Large Intestine', 'Releases what qi no longer needs.'] },
      { view: 'front', yin: ['spleen', 'Spleen', 'Transforms food into usable qi.'], yang: ['stomach', 'Stomach', 'Receives nourishment, a daily source of qi.'] },
      { view: 'back', yin: ['heart', 'Heart', 'Moves qi and blood, and houses the spirit, or shen.'], yang: ['smallIntestine', 'Small Intestine', 'Sorts the clear from the cloudy.'] },
      { view: 'back', yin: ['kidney', 'Kidney', 'Stores essence, your deepest reserve of qi.'], yang: ['bladder', 'Bladder', 'The longest channel, carrying qi down the back.'] },
      { view: 'back', yin: ['pericardium', 'Pericardium', 'Shields the heart’s energy.'], yang: ['tripleEnergizer', 'Triple Energizer', 'Moves qi and fluids through three body regions.'] },
      { view: 'front', yin: ['liver', 'Liver', 'Keeps qi flowing smoothly.'], yang: ['gallbladder', 'Gallbladder', 'Linked with decisiveness, along the sides.'] },
    ],
    outro: 'Together, the twelve channels form one continuous circuit of qi.',
  },
  chakras: {
    title: 'Chakras', region: 'india',
    intro: 'In yogic and tantric teachings, chakras are wheels of energy where prana gathers along the spine. Here we follow the familiar seven.',
    kicker: 'Modern chakra associations',
    items: {
      root: ['Root', 'Muladhara', 'Base of spine', 'Grounding and stability, the foundation your energy builds on.'],
      sacral: ['Sacral', 'Svadhisthana', 'Lower abdomen', 'Emotion, pleasure, and creativity, energy that flows and adapts.'],
      solar: ['Solar Plexus', 'Manipura', 'Upper abdomen', 'Confidence and personal power, energy turned into action.'],
      heart: ['Heart', 'Anahata', 'Center of chest', 'Love and connection, linking the lower and upper centers.'],
      throat: ['Throat', 'Vishuddha', 'Throat', 'Expression and listening, energy moving outward as voice.'],
      thirdEye: ['Third Eye', 'Ajna', 'Between the eyebrows', 'Intuition and insight, energy turned inward as awareness.'],
      crown: ['Crown', 'Sahasrara', 'Crown of head', 'Connection with something greater, energy opening beyond the self.'],
    },
    outro: 'When the seven centers are balanced, teachings say prana moves freely from root to crown.',
  },
  kundalini: {
    title: 'Kundalini', region: 'india',
    intro: 'In yogic teachings, kundalini is a concentrated form of prana, resting coiled at the base of the spine.',
    rise: 'When awakened, it uncoils and rises through the spine, energizing each chakra on its way to the crown.',
    kicker: 'The three channels',
    labels: {
      sushumna: ['Sushumna', 'The central channel, kundalini’s path up the spine.'],
      ida: ['Ida', 'The lunar channel, carrying cooling, receptive energy.'],
      pingala: ['Pingala', 'The solar channel, carrying warming, active energy.'],
    },
    outro: 'Breath, concentration, and meditation balance Ida and Pingala so energy can rise through Sushumna.',
  },
  tree: {
    title: 'Tree of Life', region: 'kabbalah',
    intro: 'In Jewish Kabbalah, divine energy called shefa flows from the infinite into the world through ten sefirot.',
    groups: [
      { title: 'Where the flow begins', items: [['keter', 'Keter', 'Crown'], ['chokhmah', 'Chokhmah', 'Wisdom'], ['binah', 'Binah', 'Understanding']] },
      { title: 'Where energy expands and balances', items: [['chesed', 'Chesed', 'Lovingkindness'], ['gevurah', 'Gevurah', 'Strength'], ['tiferet', 'Tiferet', 'Harmony']] },
      { title: 'Where energy becomes action', items: [['netzach', 'Netzach', 'Endurance'], ['hod', 'Hod', 'Splendor'], ['yesod', 'Yesod', 'Foundation']] },
      { title: 'Where the flow arrives in the world', items: [['malkhut', 'Malkhut', 'Kingdom']] },
    ],
    outro: 'Each sefirah passes the flow to the next, like water moving through channels.',
  },
  aura: {
    title: 'Aura', region: 'theosophy',
    intro: 'In Theosophical and modern energy teachings, the aura is a luminous field around the body whose colors reflect your inner state.',
    kicker: 'One modern interpretation',
    colors: [['Red', '#FF6B5E', 'Vitality, action, and grounding.'], ['Orange', '#F2802E', 'Creativity and emotional expression.'], ['Yellow', '#F5C542', 'Confidence and mental activity.'], ['Green', '#3DBE7A', 'Compassion and connection.'], ['Blue', '#36CFD6', 'Calm and communication.'], ['Violet', '#B98BF5', 'Spiritual awareness.']],
  },
  torus: {
    title: 'Toroidal Field', region: 'contemporary',
    intro: 'A torus is a doughnut-shaped flow. Modern teachings picture your energy field this way, circulating through your center and around your body.',
    beats: [
      ['How it moves', 'Energy is pictured rising up your central axis, fountaining out of the crown, and returning through your feet.'],
      ['What science measures', 'Your heart produces your body’s strongest electromagnetic field, which instruments can detect several feet away.'],
      ['How it’s practiced', 'In meditation, practitioners breathe energy up the central axis and picture their field expanding, calm and protective.'],
    ],
    outro: 'If the aura is the glow of your field, the torus is how it moves.',
  },
  merkaba: {
    title: 'Mer-Ka-Ba', region: 'contemporary',
    intro: 'Modern Mer-Ka-Ba teachings describe a light body of two interlocking tetrahedra surrounding the person.',
    beats: [
      ['Two fields', 'One points up toward the sky and one down toward the earth, balancing active and receptive energy.'],
      ['Set in motion', 'Through a meditation of 17 breaths, practitioners picture the two fields spinning in opposite directions.'],
      ['The light body', 'As they spin, the field is said to expand into a wide disc of light around the body.'],
    ],
    outro: 'The name echoes Merkavah, the divine chariot of early Jewish mysticism. The star-shaped light body comes from modern sacred geometry.',
  },
};

export const shapes = {
  think: {
    title: 'What You Think',
    a: { lead: 'Negative thoughts can tighten your body and quicken your breath.', list: ['Worry', 'Self-criticism', 'Replaying mistakes'] },
    b: { lead: 'Supportive thoughts loosen that grip, leaving room for a calmer response.', list: ['Patience', 'Self-compassion', 'Letting go'] },
  },
  say: {
    title: 'What You Say',
    intro: 'Your voice is vibration. Every word travels out as sound waves, and back into you.',
    a: { phrase: '“I always mess everything up.”', text: 'Harsh self-talk keeps your body braced for conflict.' },
    b: { phrase: '“I’m learning, and that’s okay.”', text: 'Kind self-talk signals safety, so your energy can settle.' },
  },
  surround: {
    title: 'What Surrounds You',
    intro: 'Your surroundings send a steady stream of sound, light, and emotion that your energy has to process.',
    a: 'Noise, clutter, and tense company keep your system on alert.',
    b: 'Quiet, order, and supportive people give your energy room to rest and recharge.',
  },
};

export const practice = {
  meditation: { title: 'Meditation', lead: 'Meditation gives your energy a place to return.', follow: ['Focus may rest on a single chakra,', 'on a repeated mantra,', 'or on energy moving up the spine.'] },
  breathing: { title: 'Breathing', lead: 'Breath is central to many energy practices.', follow: ['In yoga, pranayama uses the breath to guide prana.', 'Slow, comfortable breaths help the body relax.'], cue: ['Breathe in', 'Breathe out'] },
  movement: { title: 'Moving Meditation', lead: 'Yoga, tai chi, and qigong pair slow movement with breath to circulate energy.', follow: ['Qigong means “cultivating qi.”'] },
  sound: { title: 'Sound & Vibration', lead: 'Singing bowls produce sustained, overlapping tones. The fading sound becomes a focus for attention.', freq: 'Frequency is how often a vibration repeats, measured in hertz, or cycles per second.', slow: 'Lower sound frequency, 220 Hz', fast: 'Higher sound frequency, 440 Hz' },
};

export const synthesis = {
  title: 'Your Energy, Connected',
  kicker: 'Part Four · A modern spiritual synthesis',
  intro: 'Turn layers on and off to see how these teachings relate.',
  layers: [
    { id: 'meridians', name: 'Qi & Meridians', origin: 'Chinese traditions', line: 'Meridians picture pathways of circulating qi.' },
    { id: 'chakras', name: 'Chakras', origin: 'Yogic & tantric traditions', line: 'Seven centers line the body’s vertical axis.' },
    { id: 'kundalini', name: 'Kundalini', origin: 'Yogic & tantric traditions', line: 'Kundalini rises through the central channel.' },
    { id: 'tree', name: 'Tree of Life', origin: 'Jewish Kabbalah', line: 'Ten sefirot channel the flow of shefa.' },
    { id: 'aura', name: 'Aura', origin: 'Theosophy & modern practice', line: 'The aura is pictured as a luminous field.' },
    { id: 'torus', name: 'Torus', origin: 'Contemporary practice', line: 'The torus pictures that field circulating.' },
    { id: 'merkaba', name: 'Mer-Ka-Ba', origin: 'Contemporary sacred geometry', line: 'Two tetrahedra form a geometric light body.' },
    { id: 'breath', name: 'Breath & Vibration', origin: 'Practice', line: 'Breath and sound give attention a rhythm.' },
  ],
  relations: [
    [['meridians', 'chakras'], 'Pathways of circulating qi meet centers where prana gathers. Modern energy work often combines the two.'],
    [['chakras', 'kundalini'], 'Kundalini’s rising current passes through each center along the central channel.'],
    [['chakras', 'tree'], 'Modern esoteric readings compare these vertical maps, linking grounded life with spiritual awareness.'],
    [['aura', 'torus'], 'The aura shows the surrounding glow; the torus adds its pattern of circulation.'],
    [['torus', 'merkaba'], 'Sacred-geometry visualizations combine circulating flow with a geometric light body.'],
    [['breath', 'kundalini'], 'Yogic traditions use breath and concentration to guide prana into the central channel.'],
    [['meridians', 'kundalini'], 'Both picture energy traveling along pathways: a branching network, or a single rising current.'],
    [['kundalini', 'tree'], 'Both trace an ascent along the body’s vertical axis, from foundation to crown.'],
    [['aura', 'merkaba'], 'The geometric light body is pictured inside the aura’s surrounding glow.'],
    [['breath', 'chakras'], 'In meditation, breath and attention are often directed toward a single center.'],
  ],
  empty: 'Select one or more layers to see how they relate.',
  closing: 'These teachings invite you to notice the energy moving through your body, mind, and surroundings.',
};

export const sources = [
  ['Qigong', 'Wikipedia', 'https://en.wikipedia.org/wiki/Qigong'],
  ['Meridian (Chinese medicine)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Meridian_(Chinese_medicine)'],
  ['Tai Chi and Qi Gong: In Depth', 'NIH National Center for Complementary and Integrative Health', 'https://www.nccih.nih.gov/health/tai-chi-and-qi-gong-in-depth'],
  ['Chakra', 'Wikipedia', 'https://en.wikipedia.org/wiki/Chakra'],
  ['Kundalini', 'Wikipedia', 'https://en.wikipedia.org/wiki/Kundalini'],
  ['Nadi (yoga): Ida, Pingala, and Sushumna', 'Wikipedia', 'https://en.wikipedia.org/wiki/Nadi_(yoga)'],
  ['What Are the Sefirot?', 'My Jewish Learning', 'https://www.myjewishlearning.com/article/sefirot/'],
  ['Kabbalah topics: shefa', 'Sefaria', 'https://www.sefaria.org/topics/category/kabbalah'],
  ['Thought-Forms (Besant & Leadbeater, 1901)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Thought-Forms'],
  ['The Energetic Heart (McCraty, 2003)', 'HeartMath Institute', 'https://www.heartmath.org/assets/uploads/2015/01/energetic-heart.pdf'],
  ['Merkabah mysticism', 'Wikipedia', 'https://en.wikipedia.org/wiki/Merkabah_mysticism'],
  ['Effects of Singing Bowl Sound Meditation (Goldsby et al., 2017)', 'PubMed', 'https://pubmed.ncbi.nlm.nih.gov/27694559/'],
  ['Math and Music: frequency and hertz', 'OpenStax', 'https://openstax.org/books/contemporary-mathematics/pages/13-4-math-and-music'],
];

// Prevent widows: join the last two words of short copy with a non-breaking space.
export const nw = (s) => (typeof s === 'string' ? s.replace(/ (\S+)$/, ' $1') : s);
