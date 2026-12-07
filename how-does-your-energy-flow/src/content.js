// ALL SITE COPY LIVES HERE. Edit freely; the animation code reads from this file.
// Rule of thumb: max 3 lines per text block, energy-first, plain English.

export const nw = (s) => (typeof s === 'string' ? s.replace(/ (\S+)$/, ' $1') : s);

export const site = {
  title: ['How Does Your', 'Energy Flow?'],
  lede: 'Energy moves through your life in ways you feel every day. Across cultures, people have mapped where it gathers, how it flows, and the fields it forms.',
  author: 'Zing Johnson',
  credit: 'Digital Illustration 2 · Broward College, 2026',
};

// Palette: the seven chakra colors + white, plus frequency blue and practice teal.
export const COLORS = {
  root: '#FF4D4D', sacral: '#FF8A2A', solar: '#FFD43B', heart: '#4CD46A', throat: '#3EC8F0', thirdEye: '#6378FF', crown: '#C266E8',
  frequency: '#7FE3FF', practice: '#36D6B4', white: '#F4F1EA',
};
export const CHAPTER_COLORS = {
  chakras: COLORS.sacral, tree: COLORS.solar, meridians: '#FF6B5E', kundalini: COLORS.heart,
  aura: COLORS.crown, torus: '#8FA0FF', merkaba: '#DCE4FF',
  think: COLORS.frequency, say: COLORS.frequency, surround: COLORS.frequency,
  mindfulness: COLORS.practice, movement: COLORS.practice, sound: COLORS.practice,
};
export const GROUP_COLORS = {
  centers: [COLORS.sacral, COLORS.solar], flows: ['#FF6B5E', COLORS.heart], fields: [COLORS.crown, '#8FA0FF'],
  think: [COLORS.frequency], say: [COLORS.frequency], surround: [COLORS.frequency],
  mindfulness: [COLORS.practice], movement: [COLORS.practice], sound: [COLORS.practice],
};

// Globe stops. `spin: true` keeps the globe turning (worldwide teachings).
export const regions = {
  china: { label: 'China', sub: 'Traditional Chinese medicine', lon: 105, lat: 33, pin: [108.9, 34.3], color: '#FF6B5E' },
  india: { label: 'India', sub: 'Yogic & tantric traditions', lon: 79, lat: 22, pin: [80, 24], color: COLORS.sacral },
  spain: { label: 'Spain, 13th century', sub: 'Jewish Kabbalah, from the Zohar', lon: 2, lat: 38, pin: [-3.2, 40.6], color: COLORS.solar },
  newyork: { label: 'New York, 1875', sub: 'Theosophical aura teachings', lon: -60, lat: 34, pin: [-74, 40.7], color: COLORS.crown },
  worldwide: { label: 'Worldwide', sub: 'Modern energy teachings', lon: 0, lat: 20, pin: null, spin: true, color: '#8FA0FF' },
  usa: { label: 'United States, 1990s', sub: 'Modern sacred geometry', lon: -98, lat: 36, pin: [-98, 38], color: '#DCE4FF' },
  himalaya: { label: 'Himalayan region', sub: 'Metal singing bowls', lon: 86, lat: 28, pin: [85.3, 27.7], color: COLORS.practice },
};

export const intro = {
  energy: { title: 'Everything is energy', lead: 'Energy can’t be created or destroyed. It only changes form.', sub: 'Sunlight becomes food. Food becomes movement. Breath becomes your voice.' },
  vibration: { title: 'Everything vibrates', lead: 'Every atom is always in motion. Anything that vibrates has a frequency: how many times it repeats each second.', sub: 'Your heart and brain give off rhythms that instruments can measure.' },
  lifeforce: {
    title: 'Many names, one idea', lead: 'Many cultures describe a life force moving through the body.',
    names: [['Qi', 'China', 'breath, vital energy'], ['Prana', 'India', 'breath, life force'], ['Ki', 'Japan', 'spirit, energy'], ['Pneuma', 'Ancient Greece', 'breath of life'], ['Ruach', 'Hebrew', 'breath, spirit, wind'], ['Mana', 'Polynesia', 'spiritual power']],
  },
  three: { title: 'Three ways to map it', lead: 'Across traditions, energy gathers in centers, moves in flows, and surrounds you in fields.' },
};

export const groups = {
  centers: { name: 'Centers', line: 'Your energy gathers in centers.', tag: 'Where energy gathers', chapters: ['chakras', 'tree'] },
  flows: { name: 'Flows', line: 'Your energy moves in flows.', tag: 'How energy moves', chapters: ['meridians', 'kundalini'] },
  fields: { name: 'Fields', line: 'Your energy surrounds you in fields.', tag: 'The energy around you', chapters: ['aura', 'torus', 'merkaba'] },
};

// The overview screens right after the Part Two and Part Three titles (mirroring "Three ways to map it").
export const ways = {
  two: {
    title: 'Three everyday influences', lead: 'Your energy is shaped by what you think, what you say, and what surrounds you.',
    items: [['think', 'Thoughts', 'The inner voice that steadies or stirs you'], ['say', 'Words', 'The vibration you send out and hear back'], ['surround', 'Surroundings', 'The spaces and people around you']],
  },
  three: {
    title: 'Three ways to work with it', lead: 'You can tend your energy through stillness, through motion, and through sound.',
    items: [['mindfulness', 'Mindfulness', 'Breath and attention that settle you'], ['movement', 'Movement', 'Slow motion that keeps energy moving'], ['sound', 'Frequency', 'Tones that tune body and mind']],
  },
};

export const parts = {
  one: { kicker: 'Part One', title: 'Energy Within and Around You', short: 'Your Energy' },
  two: { kicker: 'Part Two', title: 'What Shapes Your Energy', short: 'What Shapes You' },
  three: { kicker: 'Part Three', title: 'Working With Your Energy', short: 'Working With It' },
  four: { kicker: 'Part Four', title: 'Your Energy, Connected', short: 'Connected' },
};

export const chapters = {
  chakras: {
    title: 'Chakras', region: 'india', group: 'centers',
    lead: 'Chakras are wheels of energy where prana, the yogic word for life force, gathers along the spine. Each one is linked to a part of your life.',
    explore: ['Here we follow the familiar seven', 'From survival at the base of the spine to connection at the crown.'],
    items: {
      root: ['Root Chakra', 'Muladhara', 'Base of the spine', 'Survival and safety. Feeling grounded starts here.'],
      sacral: ['Sacral Chakra', 'Svadhisthana', 'Lower belly', 'Creativity and pleasure. Emotion that flows and adapts.'],
      solar: ['Solar Plexus', 'Manipura', 'Upper belly', 'Confidence and willpower. Energy turned into action.'],
      heart: ['Heart Chakra', 'Anahata', 'Center of the chest', 'Love and connection, bridging the lower and upper centers.'],
      throat: ['Throat Chakra', 'Vishuddha', 'Throat', 'Expression. Speaking and listening honestly.'],
      thirdEye: ['Third Eye', 'Ajna', 'Between the eyebrows', 'Intuition and insight. Seeing clearly inward.'],
      crown: ['Crown Chakra', 'Sahasrara', 'Top of the head', 'Connection to something greater than yourself.'],
    },
    balance: ['In balance', 'Teachings picture energy rising from the earth through your feet and entering through the crown. Your thoughts and emotions are said to move these centers, too.'],
    closer: 'Seven centers, one current from root to crown.',
  },
  tree: {
    title: 'Tree of Life', region: 'spain', group: 'centers',
    lead: 'In Jewish Kabbalah, divine energy called shefa flows from the infinite into the world through ten sefirot.',
    explore: ['Ten stops for one flow', 'Read top to bottom: each sefirah receives the flow, shapes it, and passes it on.'],
    groups: [
      { title: 'Where the flow begins', items: [['keter', 'Keter', 'Crown', 'The first spark of will, before any thought.'], ['chokhmah', 'Chokhmah', 'Wisdom', 'A flash of insight, a brand-new idea.'], ['binah', 'Binah', 'Understanding', 'Working that idea out in detail.']] },
      { title: 'Where it balances', items: [['chesed', 'Chesed', 'Lovingkindness', 'The urge to give freely.'], ['gevurah', 'Gevurah', 'Strength', 'Boundaries that keep giving healthy.'], ['tiferet', 'Tiferet', 'Harmony', 'The balance between giving and holding back.']] },
      { title: 'Where it becomes action', items: [['netzach', 'Netzach', 'Endurance', 'Persistence, the energy to keep going.'], ['hod', 'Hod', 'Splendor', 'Humility and gratitude, knowing when to yield.'], ['yesod', 'Yesod', 'Foundation', 'Where everything connects before it becomes real.']] },
      { title: 'Where it arrives', items: [['malkhut', 'Malkhut', 'Kingdom', 'The physical world, where energy shows up in your life.']] },
    ],
    closer: 'Each sefirah passes the flow to the next, from the infinite into everyday life.',
  },
  meridians: {
    title: 'Qi & Meridians', region: 'china', group: 'flows',
    lead: 'Qi is life force energy. In Chinese medicine it circulates through **12** principal meridians, channels that work in six yin–yang pairs.',
    explore: ['Six pairs', 'Each yin channel has a yang partner. Tap a line on the body or use the arrows.'],
    pairs: [
      { view: 'front', yang: ['largeIntestine', 'Large Intestine', 'Lets go of what qi no longer needs.'], yin: ['lung', 'Lung', 'Draws in fresh qi with every breath.'] },
      { view: 'front', yang: ['stomach', 'Stomach', 'Receives nourishment, a daily source of qi.'], yin: ['spleen', 'Spleen', 'Turns food into usable qi.'] },
      { view: 'back', yang: ['smallIntestine', 'Small Intestine', 'Sorts what’s useful from what isn’t.'], yin: ['heart', 'Heart', 'Moves qi and blood, and houses the spirit, or shen.'] },
      { view: 'back', yang: ['bladder', 'Bladder', 'The longest channel, carrying qi down the back.'], yin: ['kidney', 'Kidney', 'Stores your deepest reserve of qi.'] },
      { view: 'back', yang: ['tripleEnergizer', 'Triple Energizer', 'Moves qi and fluids through three body regions.'], yin: ['pericardium', 'Pericardium', 'Protects the heart’s energy.'] },
      { view: 'front', yang: ['gallbladder', 'Gallbladder', 'Linked with decisiveness, running along your sides.'], yin: ['liver', 'Liver', 'Keeps qi flowing smoothly.'] },
    ],
    closer: 'Together, the twelve channels form one continuous circuit of qi.',
  },
  kundalini: {
    title: 'Kundalini', region: 'india', group: 'flows',
    lead: 'Kundalini is a dormant form of prana, pictured as a serpent coiled at the base of the spine.',
    explore: ['One serpent, three channels', 'When awakened, it’s said to rise up the spine along three channels.'],
    rise: ['The serpent rises', 'Breath, focus, and meditation are said to wake it. It spirals up the spine, energizing each chakra. Traditional texts caution against forcing it.'],
    channels: {
      sushumna: ['Sushumna', 'The central channel', 'Kundalini’s path straight up the spine.'],
      ida: ['Ida', 'The left channel', 'Cooling, calming, lunar energy.'],
      pingala: ['Pingala', 'The right channel', 'Warming, active, solar energy.'],
    },
    closer: 'Balance Ida and Pingala, and energy can rise through the center.',
  },
  aura: {
    title: 'Aura', region: 'newyork', group: 'fields',
    lead: 'The aura is pictured as a glowing field around your body, a layer of energy that reflects how you feel inside.',
    explore: ['Color meanings', 'Modern teachings link each color to a state of mind and to a chakra.'],
    colors: [
      ['Red', COLORS.root, 'Energy, passion, and drive.', 'Root chakra'],
      ['Orange', COLORS.sacral, 'Creativity and emotional warmth.', 'Sacral chakra'],
      ['Yellow', COLORS.solar, 'Optimism and a busy, curious mind.', 'Solar plexus'],
      ['Green', COLORS.heart, 'Compassion, growth, and healing.', 'Heart chakra'],
      ['Blue', COLORS.throat, 'Calm, honest communication.', 'Throat chakra'],
      ['Indigo', COLORS.thirdEye, 'Intuition and deep focus.', 'Third eye'],
      ['Violet', COLORS.crown, 'Spiritual awareness.', 'Crown chakra'],
    ],
    closer: 'Science does measure fields around your body, from your heart and brain. The colors are belief. The fields are real.',
  },
  torus: {
    title: 'Toroidal Field', region: 'worldwide', group: 'fields',
    lead: 'A torus is a doughnut-shaped flow. Modern teachings picture your energy field this way, circulating through your center and around your body.',
    explore: ['How it works', 'Follow the flow, then see what science actually measures.'],
    beats: [
      ['How it moves', 'Energy is pictured rising up your center, fountaining out of the crown, curving around you, and returning through your feet.'],
      ['What science measures', 'Your heart makes your body’s strongest electromagnetic field. Its magnetic field can be detected about three feet away.'],
      ['How it’s practiced', 'In meditation, people breathe energy up the center and picture their field expanding around them, calm and protective.'],
    ],
    closer: 'The aura is the glow. The torus is the motion.',
  },
  merkaba: {
    title: 'Mer-Ka-Ba', region: 'usa', group: 'fields',
    lead: 'The Mer-Ka-Ba is a shape from sacred geometry, described as a light body of two interlocking prisms surrounding you.',
    explore: ['Two prisms, one field', 'Take it apart to see what each half stands for.'],
    beats: [
      ['The sun prism', 'Points up toward the sky. Active, outward energy, often called masculine.'],
      ['The earth prism', 'Points down toward the ground. Receptive, inward energy, often called feminine.'],
      ['Together', 'Locked together, the two tetrahedra (four-sided pyramids) form a star around your body.'],
      ['Set in motion', 'In a breathing meditation, the two are pictured spinning in opposite directions, spreading into a disc of light.'],
    ],
    note: 'The name borrows the Hebrew word merkavah, “chariot.” This light-body teaching was popularized by Drunvalo Melchizedek in the 1990s.',
    closer: 'Two opposite energies, balanced, spinning as one field around you.',
  },
};

export const shapes = {
  think: {
    title: 'What You Think', lead: 'Thoughts are energy in motion. Your brain’s electrical rhythms shift with your thoughts and mood.',
    neg: ['Negative thoughts', 'Worry and self-criticism put your body on alert: shallow breath, tight muscles, racing mind.', ['What if it all goes wrong?', 'I’m not good enough.', 'I can’t stop replaying it.']],
    pos: ['Supportive thoughts', 'Calm, kind thoughts help your body settle, so your energy can steady.', ['I can take this one step at a time.', 'I’m allowed to learn.', 'Right now, I’m okay.']],
  },
  say: {
    title: 'What You Say', lead: 'Your voice is vibration. Every word travels out as sound waves, and you hear it too.',
    everyday: ['Everyday talk', 'Most of what we say passes without notice. The words we repeat about ourselves add up.'],
    neg: ['Negative self-talk', 'Harsh words about yourself keep your body braced, as if it’s under threat.'],
    pos: ['Positive self-talk', 'Kind words signal safety, so your energy can settle and flow.'],
    tryit: ['Try it', 'Pick a phrase and watch how it moves.'],
    spectrum: [['I always mess everything up.', -2], ['I’m so behind.', -1], ['I’m learning, and that’s okay.', 1], ['I’m proud of how far I’ve come.', 2]],
  },
  surround: {
    title: 'What Surrounds You', lead: 'Your space speaks to your energy all day: sound, light, clutter, and the moods of the people around you.',
    clutter: ['Noise and clutter', 'Chaos you can see and hear keeps your system on alert. Research links cluttered homes with higher stress.'],
    people: ['Tense company', 'Anger is contagious. Being around conflict can switch on your own stress response.'],
    calm: ['A space to reset', 'Clear space, a closed door, a view of nature. Even 20 minutes outdoors can lower stress hormones.'],
  },
};

export const practice = {
  mindfulness: {
    title: 'Mindfulness', lead: 'Meditation and breath give your energy a place to return.',
    meditation: ['Meditation', 'Choose a focus and let your attention rest there.', [['spine', 'Rising energy'], ['center', 'One center'], ['mantra', 'A repeated sound']]],
    breath: ['Breath', 'Hold the button to breathe in. Let go to breathe out. Slow breathing calms your nervous system.'],
  },
  movement: {
    title: 'Moving Meditation', lead: 'Yoga, tai chi, and qigong pair slow movement with breath to circulate energy.',
    poses: [
      ['tree', 'Yoga', 'Tree Pose', 'Yoga links posture with slow, steady breath. Holding a pose calms the nervous system, and yogic teaching says it moves prana through the body.', 'India', COLORS.sacral],
      ['clouds', 'Tai Chi', 'Wave Hands Like Clouds', 'Slow, flowing movements shift your weight in time with your breath. Practitioners say it keeps qi circulating; studies show it improves balance and eases stress.', 'China', '#FF6B5E'],
      ['sky', 'Qigong', 'Lifting the Sky', 'Qigong means “cultivating qi.” Gentle, repeated movements with deep breathing are used to gather energy and build calm and stamina.', 'China', COLORS.practice],
    ],
  },
  sound: {
    title: 'Sound & Vibration', region: 'himalaya', lead: 'Sound is vibration you can hear. Singing bowls ring with long, layered tones that can shift your focus and calm.',
    hint: 'Click the bowl',
    frequency: ['Frequency', 'How many times a wave repeats each second, measured in hertz. Low notes vibrate slowly; high notes vibrate fast.'],
    study: ['What studies found', 'After singing bowl meditation, people reported less tension and anxiety, and a better mood.'],
  },
};

export const synthesis = {
  title: 'Your Energy, Connected',
  intro: 'Turn layers on and off to see how these teachings relate.',
  layers: [
    { id: 'chakras', name: 'Chakras', origin: 'Centers · India' },
    { id: 'tree', name: 'Tree of Life', origin: 'Centers · Kabbalah' },
    { id: 'meridians', name: 'Qi & Meridians', origin: 'Flows · China' },
    { id: 'kundalini', name: 'Kundalini', origin: 'Flows · India' },
    { id: 'aura', name: 'Aura', origin: 'Fields · Theosophy' },
    { id: 'torus', name: 'Torus', origin: 'Fields · modern' },
    { id: 'merkaba', name: 'Mer-Ka-Ba', origin: 'Fields · modern' },
    { id: 'breath', name: 'Breath & Vibration', origin: 'Practice' },
  ],
  lines: {
    chakras: 'Seven centers line the body’s vertical axis.', tree: 'Ten sefirot channel the flow of shefa.', meridians: 'Meridians carry circulating qi.',
    kundalini: 'Kundalini rises through the central channel.', aura: 'The aura glows around the body.', torus: 'The torus pictures that field in motion.',
    merkaba: 'Two prisms form a geometric light body.', breath: 'Breath and sound give energy a rhythm.',
  },
  relations: [
    [['chakras', 'kundalini'], 'Kundalini’s rising current passes through each chakra along the central channel.'],
    [['chakras', 'tree'], 'Two vertical maps of centers, one from India and one from Kabbalah, both running from ground to crown.'],
    [['meridians', 'chakras'], 'Pathways where qi flows meet centers where prana gathers.'],
    [['aura', 'torus'], 'The aura is the glow; the torus adds how it moves.'],
    [['torus', 'merkaba'], 'Circulating flow meets a geometric light body.'],
    [['breath', 'kundalini'], 'Breath and focus are used to guide prana up the spine.'],
    [['breath', 'chakras'], 'In meditation, breath and attention often rest on one center.'],
    [['meridians', 'kundalini'], 'Both picture energy traveling pathways: a branching network, or one rising current.'],
  ],
  empty: 'Select one or more layers to see how they relate.',
  all: [
    '**Everything together.** Qi flows through the meridians, a branching network that reaches every part of the body. Down the center, the chakras gather prana in seven centers, and kundalini rises through each one like a current through a channel. The Tree of Life maps that same path from ground to crown in another tradition.',
    '**It all feeds your field.** The aura is the glow around you, and its colors are read as your mood and health. The torus shows that field in motion: up through your center, out over the crown, and back in at your feet. The Mer-Ka-Ba frames the whole field as a spinning, geometric light body.',
    '**Breath and vibration are how you work with it.** Slow breathing, chanting and sound are said to steady the flow, open the centers, and brighten the field. That is why every tradition here pairs its map with a practice.',
  ],
  closing: 'Notice your energy. Then choose how it flows.',
};

export const nav = [
  { key: 'intro', label: 'Intro' },
  { key: 'one', label: 'Your Energy', subs: [['centers', 'Centers', [['chakras', 'Chakras'], ['tree', 'Tree of Life']]], ['flows', 'Flows', [['meridians', 'Meridians'], ['kundalini', 'Kundalini']]], ['fields', 'Fields', [['aura', 'Aura'], ['torus', 'Torus'], ['merkaba', 'Mer-Ka-Ba']]]] },
  { key: 'two', label: 'What Shapes You', subs: [['think', 'Thoughts'], ['say', 'Words'], ['surround', 'Surroundings']] },
  { key: 'three', label: 'Working With It', subs: [['mindfulness', 'Mindfulness'], ['movement', 'Movement'], ['sound', 'Frequency']] },
  { key: 'four', label: 'Energy, Connected' },
];

export const sources = [
  ['Energy (esotericism) and life-force concepts', 'Wikipedia', 'https://en.wikipedia.org/wiki/Energy_(esotericism)'],
  ['Prana', 'Wikipedia', 'https://en.wikipedia.org/wiki/Prana'],
  ['Qi', 'Wikipedia', 'https://en.wikipedia.org/wiki/Qi'],
  ['Meridian (Chinese medicine)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Meridian_(Chinese_medicine)'],
  ['Chakra', 'Wikipedia', 'https://en.wikipedia.org/wiki/Chakra'],
  ['Kundalini', 'Wikipedia', 'https://en.wikipedia.org/wiki/Kundalini'],
  ['Nadi (yoga): Ida, Pingala, and Sushumna', 'Wikipedia', 'https://en.wikipedia.org/wiki/Nadi_(yoga)'],
  ['What Are the Sefirot?', 'My Jewish Learning', 'https://www.myjewishlearning.com/article/sefirot/'],
  ['Zohar', 'Wikipedia', 'https://en.wikipedia.org/wiki/Zohar'],
  ['Theosophical Society (founded New York, 1875)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Theosophical_Society'],
  ['Thought-Forms (Besant & Leadbeater, 1901)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Thought-Forms'],
  ['The Energetic Heart (McCraty, 2003)', 'HeartMath Institute', 'https://www.heartmath.org/assets/uploads/2015/01/energetic-heart.pdf'],
  ['Merkaba: etymology and modern usage', 'Satyori', 'https://satyori.com/glossary/merkaba/'],
  ['Merkabah mysticism', 'Wikipedia', 'https://en.wikipedia.org/wiki/Merkabah_mysticism'],
  ['Tai Chi and Qi Gong: In Depth', 'NIH NCCIH', 'https://www.nccih.nih.gov/health/tai-chi-and-qi-gong-in-depth'],
  ['Yoga: Effectiveness and Safety', 'NIH NCCIH', 'https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety'],
  ['Meditation and Mindfulness: What You Need To Know', 'NIH NCCIH', 'https://www.nccih.nih.gov/health/meditation-and-mindfulness-what-you-need-to-know'],
  ['Effects of Singing Bowl Sound Meditation (Goldsby et al., 2017)', 'PubMed', 'https://pubmed.ncbi.nlm.nih.gov/27694559/'],
  ['Urban Nature Experiences Reduce Stress (Hunter et al., 2019)', 'Frontiers in Psychology', 'https://www.frontiersin.org/articles/10.3389/fpsyg.2019.00722/full'],
  ['No Place Like Home: cluttered homes and cortisol (Saxbe & Repetti, 2010)', 'SAGE Journals', 'https://journals.sagepub.com/doi/10.1177/0146167209352864'],
  ['Frequency and hertz', 'OpenStax', 'https://openstax.org/books/contemporary-mathematics/pages/13-4-math-and-music'],
  ['Further watching: Torus, Chakras, Kundalini, Kabbalah, and Light Body videos', 'Spirit Science (YouTube)', 'https://www.youtube.com/@SpiritScience'],
];
