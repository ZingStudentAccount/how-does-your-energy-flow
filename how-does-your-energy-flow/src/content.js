// All site copy lives here so it can be edited without touching animation code.
export const site = {
  title: ['How Does Your', 'Energy', 'Flow?'],
  opening: 'Energy moves through your life in ways you feel every day. Across cultures, spiritual traditions describe its pathways, centers, and fields. Explore how these teachings connect within and around you.',
  passage1: 'In Chinese traditions, qi is the vitality that flows through the body. In Indian yoga, prana is the life force carried through subtle channels.',
  passage2: 'Centers, currents, and surrounding fields form a connected view of spiritual energy. This journey brings traditional teachings together with modern energy practices.',
  credit: 'A Digital Illustration 2 project by Zing Johnson',
};

export const parts = {
  one: { kicker: 'Part One', title: 'Energy within and around you' },
  two: { kicker: 'Part Two', title: 'What Shapes Your Energy?', copy: 'Your thoughts, your words, and your surroundings can change how you feel. Spiritual practices work with attention, breath, and sound to cultivate balance.' },
  three: { kicker: 'Part Three', title: 'Working With Your Energy', copy: 'Attention, breath, and sound offer different ways to work with your inner state.' },
};

export const regions = {
  china: { label: 'China', sub: 'Chinese traditions', lon: 105, lat: 33, pin: [108.9, 34.3] },
  india: { label: 'India', sub: 'Yogic & tantric traditions', lon: 79, lat: 22, pin: [80, 24] },
  kabbalah: { label: 'Provence, Spain & the Land of Israel', sub: 'Jewish Kabbalah', lon: 14, lat: 37, pin: [2, 41] },
  theosophy: { label: 'Theosophical movement', sub: 'Founded in New York, 1875 · contemporary practice', lon: -40, lat: 32, pin: [-74, 40.7] },
  contemporary: { label: 'Contemporary spiritual practice', sub: 'Modern teachings, worldwide', lon: 0, lat: 20, pin: null },
};

export const chapters = {
  meridians: {
    n: 1, title: 'Qi & Meridians', region: 'china',
    intro: 'In Chinese medicine, qi is the vitality that circulates through the body. Meridians form a network connecting its organs and regions. Twelve principal channels work in six yin–yang pairs.',
    listTitle: 'Traditional associations',
    items: {
      lung: ['Lung', 'Draws in qi with each breath and spreads it outward.'],
      largeIntestine: ['Large Intestine', 'Lets go of what is no longer needed so qi can keep moving.'],
      stomach: ['Stomach', 'Receives nourishment, a daily source of qi.'],
      spleen: ['Spleen', 'Transforms nourishment into usable qi.'],
      heart: ['Heart', 'Moves circulation and houses the spirit, or shen.'],
      smallIntestine: ['Small Intestine', 'Separates the clear from the turbid.'],
      bladder: ['Bladder', 'The longest channel, carrying qi down the back.'],
      kidney: ['Kidney', 'Stores essence, the deep reserve of qi for growth.'],
      pericardium: ['Pericardium', 'Protects the heart and its spirit.'],
      tripleEnergizer: ['Triple Energizer', 'Coordinates qi and fluids across three body regions.'],
      gallbladder: ['Gallbladder', 'Associated with decision-making and qi along the sides.'],
      liver: ['Liver', 'Keeps qi flowing smoothly.'],
    },
    outro: 'Together, the twelve channels form one continuous circuit of qi.',
  },
  chakras: {
    n: 2, title: 'Chakras', region: 'india',
    intro: 'Chakras are energy centers in yogic and tantric teachings. Different traditions describe different numbers and arrangements. Here, we follow the familiar seven major centers, each associated in modern practice with aspects of emotional and spiritual life.',
    listTitle: 'Modern chakra associations',
    items: {
      root: ['Root · Muladhara', 'Base of spine · red', 'The root chakra is associated with grounding, survival, and stability, forming the foundation of your sense of safety.'],
      sacral: ['Sacral · Svadhisthana', 'Lower abdomen · orange', 'The sacral chakra is associated with emotion, pleasure, and creativity, connecting you with desire and the ability to adapt.'],
      solar: ['Solar Plexus · Manipura', 'Upper abdomen · yellow', 'The solar plexus chakra is associated with confidence, personal power, and the ability to make choices and take action.'],
      heart: ['Heart · Anahata', 'Center of chest · green', 'The heart chakra is associated with love, compassion, and connection, linking your relationship with yourself to your relationships with others.'],
      throat: ['Throat · Vishuddha', 'Throat · blue', 'The throat chakra is associated with communication, honest expression, and the ability to speak and listen openly.'],
      thirdEye: ['Third Eye · Ajna', 'Between the eyebrows · indigo', 'The third-eye chakra is associated with intuition, insight, and awareness, connecting perception with inner understanding.'],
      crown: ['Crown · Sahasrara', 'Crown of head · violet', 'The crown chakra is associated with spiritual connection and expanded awareness, linking the individual with a greater whole.'],
    },
  },
  kundalini: {
    n: 3, title: 'Kundalini', region: 'india',
    intro: 'Kundalini is described as a dormant spiritual power coiled at the base of the spine. Its awakening and ascent through the central channel are associated with spiritual transformation.',
    labels: {
      sushumna: ['Sushumna', 'The central channel associated with kundalini’s ascent.'],
      ida: ['Ida', 'The lunar channel, traditionally associated with receptive qualities.'],
      pingala: ['Pingala', 'The solar channel, traditionally associated with active qualities.'],
    },
    support: 'Breath, concentration, and meditation are used in kundalini traditions to work with these channels and direct attention along the spine.',
  },
  tree: {
    n: 4, title: 'Tree of Life', region: 'kabbalah',
    intro: 'In Jewish Kabbalah, the Tree of Life connects ten sefirot, divine qualities through which the infinite relates to creation. Some mystical texts also describe these qualities through the human form.',
    items: {
      keter: ['Keter', 'Crown'], chokhmah: ['Chokhmah', 'Wisdom'], binah: ['Binah', 'Understanding'],
      chesed: ['Chesed', 'Lovingkindness'], gevurah: ['Gevurah', 'Strength and discipline'], tiferet: ['Tiferet', 'Beauty and harmony'],
      netzach: ['Netzach', 'Endurance and victory'], hod: ['Hod', 'Splendor'], yesod: ['Yesod', 'Foundation'],
      malkhut: ['Malkhut', 'Kingdom and divine presence in the world'],
    },
    groups: [['keter', 'chokhmah', 'binah'], ['chesed', 'gevurah', 'tiferet'], ['netzach', 'hod', 'yesod'], ['malkhut']],
    groupTitles: ['The upper triad', 'The ethical triad', 'The practical triad', 'Grounded in the world'],
    note: 'Shown here over the chakra axis as a modern comparative interpretation.',
  },
  aura: {
    n: 5, title: 'Aura', region: 'theosophy',
    intro: 'In Theosophical and modern energy teachings, the aura is a subtle field surrounding the body. Its colors are interpreted as expressions of emotional, mental, and spiritual states.',
    listTitle: 'One modern interpretation of aura colors',
    colors: [['Red', '#E2453C', 'Vitality, action, and grounding.'], ['Orange', '#F2802E', 'Creativity and emotional expression.'], ['Yellow', '#F5C542', 'Confidence and mental activity.'], ['Green', '#3DBE7A', 'Compassion and connection.'], ['Blue', '#36CFD6', 'Calm and communication.'], ['Violet', '#A86BE8', 'Spiritual awareness.']],
    caveat: 'An artistic interpretation — meanings vary across teachings.',
    source: 'The Law of One also connects colored energy centers with the whole person, describing violet ray as an indicator of the overall state.',
  },
  torus: {
    n: 6, title: 'Toroidal Field', region: 'contemporary',
    intro: 'A torus is a looping, doughnut-shaped form. Modern spiritual teachings use it to describe a circulating energy field connecting the body’s central axis with the space around it.',
    connect: 'In this combined spiritual model, the aura expresses the surrounding field while the torus describes its circulation.',
    tag: 'A spiritual visualization',
  },
  merkaba: {
    n: 7, title: 'Mer-Ka-Ba', region: 'contemporary',
    intro: 'Modern Mer-Ka-Ba teachings describe a geometric light body surrounding the person. Two interlocking tetrahedra represent a vehicle for spiritual transformation.',
    source: 'Jewish Merkavah mysticism centers on the divine chariot. The star-tetrahedron light body belongs to modern sacred-geometry teachings.',
  },
};

export const shapes = {
  think: { title: 'What you think', a: 'Worry and self-criticism can bring tension into your body, changing your breathing and drawing attention toward possible threats.', b: 'A more supportive thought can shift how you approach the same moment, creating room for a different response.', la: 'Tense', lb: 'More settled' },
  say: { title: 'What you say', intro: 'Your voice begins with vibration. As you speak, your vocal folds move and sound waves travel into the space around you.', a: 'Harsh words can intensify conflict and tension.', b: 'Supportive words can communicate care, reassurance, and connection.', pa: '“You never get anything right.”', pb: '“I’m here. We’ll figure it out.”' },
  surround: { title: 'What surrounds you', intro: 'The sounds, spaces, and interactions around you influence your attention and how settled or overwhelmed you feel.', a: 'Competing demands and constant noise can make it harder to settle.', b: 'A quieter setting and supportive company can make space for rest and connection.' },
};

export const practice = {
  meditation: { title: 'Meditation', copy: 'Meditation gives your attention a place to return. In spiritual practice, that focus may rest on a chakra, a mantra, or the movement of energy through the body.' },
  breathing: { title: 'Breathing', copy: 'Breath is central to many energy practices. In yoga, pranayama works with the breath and prana. Slow, comfortable breathing is also used to help the body relax.', note: 'Specialized techniques such as Breath of Fire are taught by experienced instructors; here, just breathe naturally.', cue: ['Breathe in', 'Breathe out'] },
  sound: { title: 'Sound and vibration', copy: 'Singing bowls produce sustained vibrations and overlapping tones. In sound meditation, the fading sound becomes a focus for attention.', freq: 'Frequency describes how often a vibration repeats. It is measured in hertz, or cycles per second.', slow: 'Lower sound frequency · e.g. 220 Hz', fast: 'Higher sound frequency · e.g. 440 Hz', scaleNote: 'Waves drawn for illustration, not to scale.' },
};

export const synthesis = {
  title: 'Your Energy, Connected',
  kicker: 'A modern spiritual synthesis',
  intro: 'Explore how these teachings come together in a combined spiritual model. Turn layers on and off to see their relationships.',
  layers: [
    { id: 'meridians', name: 'Qi & meridians', origin: 'Chinese traditions', line: 'Meridians picture pathways of circulating qi.' },
    { id: 'chakras', name: 'Chakras', origin: 'Yogic & tantric traditions', line: 'Seven centers line the body’s vertical axis.' },
    { id: 'kundalini', name: 'Kundalini', origin: 'Yogic & tantric traditions', line: 'Kundalini rises through the central channel, flanked by Ida and Pingala.' },
    { id: 'tree', name: 'Tree of Life', origin: 'Jewish Kabbalah', line: 'Ten sefirot connect divine qualities in three columns.' },
    { id: 'aura', name: 'Aura', origin: 'Theosophy & modern practice', line: 'The aura is pictured as a luminous surrounding field.' },
    { id: 'torus', name: 'Torus', origin: 'Contemporary spiritual practice', line: 'The torus pictures that field circulating through the central axis.' },
    { id: 'merkaba', name: 'Mer-Ka-Ba', origin: 'Contemporary sacred geometry', line: 'Two interlocking tetrahedra form a geometric light body.' },
    { id: 'breath', name: 'Breath & vibration', origin: 'Optional · practice', line: 'Breath and sound give attention a rhythm to follow.', optional: true },
  ],
  relations: [
    [['meridians', 'chakras'], 'These layers bring together pathways associated with circulating vitality and centers associated with spiritual practice. Modern energy work often combines the two.'],
    [['chakras', 'kundalini'], 'In kundalini teachings, the ascending current passes through the centers along the central channel.'],
    [['chakras', 'tree'], 'Modern esoteric interpretations compare these vertical arrangements as connections between embodied life and spiritual awareness.'],
    [['aura', 'torus'], 'Here, the aura shows a surrounding presence while the torus adds a pattern of circulation.'],
    [['torus', 'merkaba'], 'Modern sacred-geometry visualizations combine circulating flow with a geometric light body.'],
    [['breath', 'kundalini'], 'Yogic traditions use breath and concentration in practices concerned with prana and the central channel.'],
    [['meridians', 'kundalini'], 'Both picture energy traveling along pathways: a branching network in Chinese teachings, a single vertical current in yogic ones.'],
    [['kundalini', 'tree'], 'Both trace an ascent along the vertical axis, from a grounded foundation to the crown.'],
    [['aura', 'merkaba'], 'The geometric light body is pictured within the surrounding glow of the aura.'],
    [['breath', 'chakras'], 'In meditation, breath and attention are often directed toward a single center.'],
  ],
  empty: 'Select one or more layers to see how they relate.',
  closing: 'Energy practices bring attention to the relationship between body, mind, and surroundings. These connected teachings offer ways to explore that relationship through awareness, breath, and meditation.',
};

export const sources = [
  'National Library of Medicine — Medical Subject Headings: Qi; Meridians',
  'Wellcome Collection — historical charts of the yogic and Chinese body',
  'Arthur Avalon (John Woodroffe), The Serpent Power (1919)',
  'Gershom Scholem, Major Trends in Jewish Mysticism (1941) · My Jewish Learning, “The Sefirot”',
  'Annie Besant & C. W. Leadbeater, Thought-Forms (1901)',
  'Drunvalo Melchizedek, The Ancient Secret of the Flower of Life (1999) · Ra’anan Boustan, From Martyr to Mystic (2005)',
  'OpenStax Physics — Sound, frequency, and hertz',
];
