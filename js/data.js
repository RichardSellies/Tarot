// ─── Thoth Tarot Card Data ──────────────────────────────────────────────────

const SUITS = {
  wands: {
    id: 'wands',
    name: 'Wands',
    element: 'Fire',
    icon: '🔥',
    desc: 'The suit of Fire — will, creative force, ambition, and spiritual energy.',
  },
  cups: {
    id: 'cups',
    name: 'Cups',
    element: 'Water',
    icon: '🌊',
    desc: 'The suit of Water — emotion, intuition, relationship, and the inner life.',
  },
  swords: {
    id: 'swords',
    name: 'Swords',
    element: 'Air',
    icon: '💨',
    desc: 'The suit of Air — intellect, conflict, truth, and the power of the mind.',
  },
  disks: {
    id: 'disks',
    name: 'Disks',
    element: 'Earth',
    icon: '🌍',
    desc: 'The suit of Earth — material reality, work, the body, and practical life.',
  },
  major: {
    id: 'major',
    name: 'Major Arcana',
    element: 'Spirit',
    icon: '✨',
    desc: 'The 22 trump cards — archetypal forces and the soul\'s journey through existence.',
  },
};

const CARDS = [
  // ── Wands ────────────────────────────────────────────────────────────────
  {
    id: 'ace-of-wands',
    suit: 'wands',
    number: 'Ace',
    name: 'Ace of Wands',
    subtitle: null,
    keywords: ['Pure Will', 'Creative Fire', 'Inception', 'Spiritual Force', 'Initiation', 'Potential'],
    summary: `The Ace of Wands is the pure inception of Fire — the first ignition of creative and spiritual force before it condenses into defined personal will. It is not yet a plan, a desire, or a personality: it is the primordial "Yes" of existence, the divine spark at the very root of all action and becoming.`,
    content: `ACE_OF_WANDS_CONTENT`,
  },
  {
    id: 'two-of-wands',
    suit: 'wands',
    number: 'II',
    name: 'Two of Wands',
    subtitle: 'Dominion',
    keywords: ['Dominion', 'Will', 'Authority', 'Mars in Aries', 'Boldness'],
    summary: `Mars in Aries — the first expression of will as a directed force. Raw fire shaped into command and personal authority.`,
    content: null,
  },
  {
    id: 'three-of-wands',
    suit: 'wands',
    number: 'III',
    name: 'Three of Wands',
    subtitle: 'Virtue',
    keywords: ['Virtue', 'Established Strength', 'Sun in Aries', 'Leadership'],
    summary: `Sun in Aries — will radiating outward with confidence. Established strength built on a foundation of integrity.`,
    content: null,
  },
  {
    id: 'four-of-wands',
    suit: 'wands',
    number: 'IV',
    name: 'Four of Wands',
    subtitle: 'Completion',
    keywords: ['Completion', 'Settlement', 'Venus in Aries', 'Perfected Work'],
    summary: `Venus in Aries — creative fire finding a stable, beautiful form. The satisfaction of completed effort.`,
    content: null,
  },
  {
    id: 'five-of-wands',
    suit: 'wands',
    number: 'V',
    name: 'Five of Wands',
    subtitle: 'Strife',
    keywords: ['Strife', 'Conflict', 'Saturn in Leo', 'Competition', 'Disruption'],
    summary: `Saturn in Leo — Geburah's force through Fire. Conflict of wills, friction, competitive struggle.`,
    content: null,
  },
  {
    id: 'six-of-wands',
    suit: 'wands',
    number: 'VI',
    name: 'Six of Wands',
    subtitle: 'Victory',
    keywords: ['Victory', 'Jupiter in Leo', 'Success', 'Triumph', 'Achievement'],
    summary: `Jupiter in Leo — fire triumphant. Will fulfilled, obstacles overcome, the joy of earned success.`,
    content: null,
  },
  {
    id: 'seven-of-wands',
    suit: 'wands',
    number: 'VII',
    name: 'Seven of Wands',
    subtitle: 'Valour',
    keywords: ['Valour', 'Courage', 'Mars in Leo', 'Defiance', 'Persistence'],
    summary: `Mars in Leo — courage holding ground against opposition. The will to keep fighting despite pressure.`,
    content: null,
  },
  {
    id: 'eight-of-wands',
    suit: 'wands',
    number: 'VIII',
    name: 'Eight of Wands',
    subtitle: 'Swiftness',
    keywords: ['Swiftness', 'Mercury in Sagittarius', 'Speed', 'Direct Action', 'Communication'],
    summary: `Mercury in Sagittarius — fire in swift, unobstructed motion. Rapid movement, messages, and decisive action.`,
    content: null,
  },
  {
    id: 'nine-of-wands',
    suit: 'wands',
    number: 'IX',
    name: 'Nine of Wands',
    subtitle: 'Strength',
    keywords: ['Strength', 'Moon in Sagittarius', 'Resilience', 'Endurance', 'Power in Reserve'],
    summary: `Moon in Sagittarius — fire tempered by endurance. Great reserves of strength held in readiness.`,
    content: null,
  },
  {
    id: 'ten-of-wands',
    suit: 'wands',
    number: 'X',
    name: 'Ten of Wands',
    subtitle: 'Oppression',
    keywords: ['Oppression', 'Saturn in Sagittarius', 'Burden', 'Overextension', 'Cruelty'],
    summary: `Saturn in Sagittarius — fire collapsed under its own weight. Will without wisdom, energy become burden.`,
    content: null,
  },
  {
    id: 'princess-of-wands',
    suit: 'wands',
    number: 'Princess',
    name: 'Princess of Wands',
    subtitle: null,
    keywords: ['Earth of Fire', 'Daring', 'Brilliance', 'Adventurous', 'Impetuous'],
    summary: `Earth of Fire. The Princess of Wands embodies fire made tangible and personal — bold, brilliant, daring to the point of recklessness.`,
    content: null,
  },
  {
    id: 'prince-of-wands',
    suit: 'wands',
    number: 'Prince',
    name: 'Prince of Wands',
    subtitle: null,
    keywords: ['Air of Fire', 'Swift Will', 'Generous', 'Passionate', 'Noble'],
    summary: `Air of Fire. The Prince of Wands acts with swift generosity and passionate nobility — a leader who moves by inspiration.`,
    content: null,
  },
  {
    id: 'queen-of-wands',
    suit: 'wands',
    number: 'Queen',
    name: 'Queen of Wands',
    subtitle: null,
    keywords: ['Water of Fire', 'Adaptable', 'Persistent', 'Generous', 'Calm Power'],
    summary: `Water of Fire. The Queen of Wands holds fire with steady authority — warm, magnetically powerful, commanding without force.`,
    content: null,
  },
  {
    id: 'knight-of-wands',
    suit: 'wands',
    number: 'Knight',
    name: 'Knight of Wands',
    subtitle: null,
    keywords: ['Fire of Fire', 'Pure Will', 'Intensity', 'Volatile', 'Transformative'],
    summary: `Fire of Fire. The purest expression of elemental fire — intensely active, noble, transformative, but volatile without wisdom.`,
    content: null,
  },

  // ── Cups ─────────────────────────────────────────────────────────────────
  {
    id: 'ace-of-cups',
    suit: 'cups',
    number: 'Ace',
    name: 'Ace of Cups',
    subtitle: null,
    keywords: ['Pure Water', 'Love', 'Fertility', 'Receptivity', 'Potential Emotion'],
    summary: `The Ace of Cups is pure elemental Water — the vessel of all emotion, love, and intuition before it takes form. The unmanifest sea of feeling.`,
    content: null,
  },
  {
    id: 'two-of-cups',
    suit: 'cups',
    number: 'II',
    name: 'Two of Cups',
    subtitle: 'Love',
    keywords: ['Love', 'Venus in Cancer', 'Harmony', 'Union', 'Attraction'],
    summary: `Venus in Cancer — the first meeting of heart with heart. Pure mutual love and harmonious union.`,
    content: null,
  },
  {
    id: 'three-of-cups',
    suit: 'cups',
    number: 'III',
    name: 'Three of Cups',
    subtitle: 'Abundance',
    keywords: ['Abundance', 'Mercury in Cancer', 'Joy', 'Plenty', 'Celebration'],
    summary: `Mercury in Cancer — emotion overflowing into abundance. Joy shared, love multiplied, life at full tide.`,
    content: null,
  },
  {
    id: 'four-of-cups',
    suit: 'cups',
    number: 'IV',
    name: 'Four of Cups',
    subtitle: 'Luxury',
    keywords: ['Luxury', 'Moon in Cancer', 'Bliss', 'Ease', 'Stagnation'],
    summary: `Moon in Cancer — pleasure deepened into luxurious ease. The risk of excess and inertia from too much satisfaction.`,
    content: null,
  },
  {
    id: 'five-of-cups',
    suit: 'cups',
    number: 'V',
    name: 'Five of Cups',
    subtitle: 'Disappointment',
    keywords: ['Disappointment', 'Mars in Scorpio', 'Grief', 'Loss', 'Disillusionment'],
    summary: `Mars in Scorpio — Geburah through Water. Emotional disappointment, the pain of unmet expectations and loss.`,
    content: null,
  },
  {
    id: 'six-of-cups',
    suit: 'cups',
    number: 'VI',
    name: 'Six of Cups',
    subtitle: 'Pleasure',
    keywords: ['Pleasure', 'Sun in Scorpio', 'Beauty', 'Harmony', 'Nostalgia'],
    summary: `Sun in Scorpio — beauty arising from depth. Emotional harmony, sensuous pleasure, the joy of remembrance.`,
    content: null,
  },
  {
    id: 'seven-of-cups',
    suit: 'cups',
    number: 'VII',
    name: 'Seven of Cups',
    subtitle: 'Debauch',
    keywords: ['Debauch', 'Venus in Scorpio', 'Corruption', 'Illusion', 'Excess'],
    summary: `Venus in Scorpio — pleasure descending into debauchery. Emotional intoxication, self-delusion, addictive patterns.`,
    content: null,
  },
  {
    id: 'eight-of-cups',
    suit: 'cups',
    number: 'VIII',
    name: 'Eight of Cups',
    subtitle: 'Indolence',
    keywords: ['Indolence', 'Saturn in Pisces', 'Abandonment', 'Withdrawal', 'Stagnation'],
    summary: `Saturn in Pisces — emotional energy grown stagnant. The card of leaving behind what no longer nourishes.`,
    content: null,
  },
  {
    id: 'nine-of-cups',
    suit: 'cups',
    number: 'IX',
    name: 'Nine of Cups',
    subtitle: 'Happiness',
    keywords: ['Happiness', 'Jupiter in Pisces', 'Contentment', 'Fulfilment', 'Wish Granted'],
    summary: `Jupiter in Pisces — the wish fulfilled. Deep emotional satisfaction, joy complete, the heart at rest.`,
    content: null,
  },
  {
    id: 'ten-of-cups',
    suit: 'cups',
    number: 'X',
    name: 'Ten of Cups',
    subtitle: 'Satiety',
    keywords: ['Satiety', 'Mars in Pisces', 'Surfeit', 'Completion', 'Boredom of Bliss'],
    summary: `Mars in Pisces — fullness tipping into satiety. Happiness complete to the point of emptiness; the cup too full.`,
    content: null,
  },
  {
    id: 'princess-of-cups',
    suit: 'cups',
    number: 'Princess',
    name: 'Princess of Cups',
    subtitle: null,
    keywords: ['Earth of Water', 'Gentle', 'Dreamy', 'Imaginative', 'Romantic'],
    summary: `Earth of Water. The Princess of Cups is dreamy, tender, and imaginative — water crystallised into beauty and gentle feeling.`,
    content: null,
  },
  {
    id: 'prince-of-cups',
    suit: 'cups',
    number: 'Prince',
    name: 'Prince of Cups',
    subtitle: null,
    keywords: ['Air of Water', 'Subtle', 'Artistic', 'Secretive', 'Romantic'],
    summary: `Air of Water. Subtle intelligence riding feeling — romantic, artistic, capable of deep passion beneath a calm surface.`,
    content: null,
  },
  {
    id: 'queen-of-cups',
    suit: 'cups',
    number: 'Queen',
    name: 'Queen of Cups',
    subtitle: null,
    keywords: ['Water of Water', 'Intuitive', 'Pure Feeling', 'Reflective', 'Psychic'],
    summary: `Water of Water. The deepest feeling — pure intuition, receptivity, psychic sensitivity, and profound empathy.`,
    content: null,
  },
  {
    id: 'knight-of-cups',
    suit: 'cups',
    number: 'Knight',
    name: 'Knight of Cups',
    subtitle: null,
    keywords: ['Fire of Water', 'Graceful', 'Poetic', 'Devoted', 'Idle'],
    summary: `Fire of Water. Passionate feeling in motion — the romantic knight, graceful and devoted, but prone to idleness.`,
    content: null,
  },

  // ── Swords ───────────────────────────────────────────────────────────────
  {
    id: 'ace-of-swords',
    suit: 'swords',
    number: 'Ace',
    name: 'Ace of Swords',
    subtitle: null,
    keywords: ['Pure Air', 'Clarity', 'Truth', 'Invoked Force', 'Double Edge'],
    summary: `The Ace of Swords is pure elemental Air — the mind at its most absolute. The sword cuts through illusion with the double edge of truth and destruction.`,
    content: null,
  },
  {
    id: 'two-of-swords',
    suit: 'swords',
    number: 'II',
    name: 'Two of Swords',
    subtitle: 'Peace',
    keywords: ['Peace', 'Moon in Libra', 'Truce', 'Balance', 'Stalemate'],
    summary: `Moon in Libra — conflicting forces held in temporary equilibrium. Uneasy peace, a truce rather than resolution.`,
    content: null,
  },
  {
    id: 'three-of-swords',
    suit: 'swords',
    number: 'III',
    name: 'Three of Swords',
    subtitle: 'Sorrow',
    keywords: ['Sorrow', 'Saturn in Libra', 'Grief', 'Heartbreak', 'Understanding Through Pain'],
    summary: `Saturn in Libra — the mind confronting loss. Sorrow as a path to deeper understanding and necessary truth.`,
    content: null,
  },
  {
    id: 'four-of-swords',
    suit: 'swords',
    number: 'IV',
    name: 'Four of Swords',
    subtitle: 'Truce',
    keywords: ['Truce', 'Jupiter in Libra', 'Rest', 'Recovery', 'Withdrawal'],
    summary: `Jupiter in Libra — rest after conflict. The mind at peace for a time; withdrawal and recovery before the next challenge.`,
    content: null,
  },
  {
    id: 'five-of-swords',
    suit: 'swords',
    number: 'V',
    name: 'Five of Swords',
    subtitle: 'Defeat',
    keywords: ['Defeat', 'Venus in Aquarius', 'Loss', 'Failure', 'Intellectual Defeat'],
    summary: `Venus in Aquarius — Geburah through Air. Mental defeat, the failure of reason, ideas cut down.`,
    content: null,
  },
  {
    id: 'six-of-swords',
    suit: 'swords',
    number: 'VI',
    name: 'Six of Swords',
    subtitle: 'Science',
    keywords: ['Science', 'Mercury in Aquarius', 'System', 'Earned Knowledge', 'Logic'],
    summary: `Mercury in Aquarius — mind at its most ordered and earned. Knowledge, system, and the clarity of scientific understanding.`,
    content: null,
  },
  {
    id: 'seven-of-swords',
    suit: 'swords',
    number: 'VII',
    name: 'Seven of Swords',
    subtitle: 'Futility',
    keywords: ['Futility', 'Moon in Aquarius', 'Unstable Effort', 'Evasion', 'Cleverness'],
    summary: `Moon in Aquarius — effort that cannot fully succeed. Clever tactics without substance; plans that dissolve.`,
    content: null,
  },
  {
    id: 'eight-of-swords',
    suit: 'swords',
    number: 'VIII',
    name: 'Eight of Swords',
    subtitle: 'Interference',
    keywords: ['Interference', 'Jupiter in Gemini', 'Restriction', 'Confusion', 'Mental Block'],
    summary: `Jupiter in Gemini — too many thoughts obstructing clear action. Mental confusion, over-analysis, self-created restriction.`,
    content: null,
  },
  {
    id: 'nine-of-swords',
    suit: 'swords',
    number: 'IX',
    name: 'Nine of Swords',
    subtitle: 'Cruelty',
    keywords: ['Cruelty', 'Mars in Gemini', 'Nightmare', 'Despair', 'Mental Anguish'],
    summary: `Mars in Gemini — the mind turned against itself. Cruel thoughts, nightmares, mental anguish and despair.`,
    content: null,
  },
  {
    id: 'ten-of-swords',
    suit: 'swords',
    number: 'X',
    name: 'Ten of Swords',
    subtitle: 'Ruin',
    keywords: ['Ruin', 'Sun in Gemini', 'Total Collapse', 'End', 'Transformation Through Destruction'],
    summary: `Sun in Gemini — the mind destroyed by its own excess. Total ruin, but in the Thoth tradition, also the seed of renewal.`,
    content: null,
  },
  {
    id: 'princess-of-swords',
    suit: 'swords',
    number: 'Princess',
    name: 'Princess of Swords',
    subtitle: null,
    keywords: ['Earth of Air', 'Stern', 'Practical Intellect', 'Cutting', 'Vengeful'],
    summary: `Earth of Air. Sharp, practical, and direct — the Princess of Swords cuts through pretence with ruthless clarity.`,
    content: null,
  },
  {
    id: 'prince-of-swords',
    suit: 'swords',
    number: 'Prince',
    name: 'Prince of Swords',
    subtitle: null,
    keywords: ['Air of Air', 'Volatile Mind', 'Clever', 'Unstable', 'Idealistic'],
    summary: `Air of Air. Brilliant but unstable — the Prince of Swords thinks at lightning speed, but lacks grounding.`,
    content: null,
  },
  {
    id: 'queen-of-swords',
    suit: 'swords',
    number: 'Queen',
    name: 'Queen of Swords',
    subtitle: null,
    keywords: ['Water of Air', 'Perceptive', 'Independent', 'Clear Mind', 'Stern'],
    summary: `Water of Air. Razor-sharp perception with deep feeling beneath. Independent, clear-eyed, and impartially just.`,
    content: null,
  },
  {
    id: 'knight-of-swords',
    suit: 'swords',
    number: 'Knight',
    name: 'Knight of Swords',
    subtitle: null,
    keywords: ['Fire of Air', 'Swift Mind', 'Fierce', 'Courageous', 'Impetuous'],
    summary: `Fire of Air. Fierce intellectual force in motion — the Knight of Swords charges at obstacles without hesitation.`,
    content: null,
  },

  // ── Disks ────────────────────────────────────────────────────────────────
  {
    id: 'ace-of-disks',
    suit: 'disks',
    number: 'Ace',
    name: 'Ace of Disks',
    subtitle: null,
    keywords: ['Pure Earth', 'Material Force', 'Manifestation', 'Body', 'Practical Potential'],
    summary: `The Ace of Disks is pure elemental Earth — the capacity for manifestation itself. All that can be made real, held in potential.`,
    content: null,
  },
  {
    id: 'two-of-disks',
    suit: 'disks',
    number: 'II',
    name: 'Two of Disks',
    subtitle: 'Change',
    keywords: ['Change', 'Jupiter in Capricorn', 'Flux', 'Balance in Motion', 'Adaptation'],
    summary: `Jupiter in Capricorn — the material world in constant flux. Change as the fundamental principle of practical life.`,
    content: null,
  },
  {
    id: 'three-of-disks',
    suit: 'disks',
    number: 'III',
    name: 'Three of Disks',
    subtitle: 'Works',
    keywords: ['Works', 'Mars in Capricorn', 'Construction', 'Craft', 'Material Mastery'],
    summary: `Mars in Capricorn — work mastered and materialised. The joy of skilled craft and the building of lasting structures.`,
    content: null,
  },
  {
    id: 'four-of-disks',
    suit: 'disks',
    number: 'IV',
    name: 'Four of Disks',
    subtitle: 'Power',
    keywords: ['Power', 'Sun in Capricorn', 'Stability', 'Possession', 'Consolidation'],
    summary: `Sun in Capricorn — material power consolidated. Stability earned, possessions secured, the fortress of practical achievement.`,
    content: null,
  },
  {
    id: 'five-of-disks',
    suit: 'disks',
    number: 'V',
    name: 'Five of Disks',
    subtitle: 'Worry',
    keywords: ['Worry', 'Mercury in Taurus', 'Hardship', 'Anxiety', 'Material Insecurity'],
    summary: `Mercury in Taurus — Geburah through Earth. Material hardship, financial anxiety, and the weight of practical insecurity.`,
    content: null,
  },
  {
    id: 'six-of-disks',
    suit: 'disks',
    number: 'VI',
    name: 'Six of Disks',
    subtitle: 'Success',
    keywords: ['Success', 'Moon in Taurus', 'Achievement', 'Generosity', 'Material Harmony'],
    summary: `Moon in Taurus — material success at its most beautiful. Practical achievement, the pleasure of sharing what one has.`,
    content: null,
  },
  {
    id: 'seven-of-disks',
    suit: 'disks',
    number: 'VII',
    name: 'Seven of Disks',
    subtitle: 'Failure',
    keywords: ['Failure', 'Saturn in Taurus', 'Stagnation', 'Blight', 'Unfulfilled Promise'],
    summary: `Saturn in Taurus — effort that yields no harvest. Promising beginnings that stagnate; the blight of unlucky labour.`,
    content: null,
  },
  {
    id: 'eight-of-disks',
    suit: 'disks',
    number: 'VIII',
    name: 'Eight of Disks',
    subtitle: 'Prudence',
    keywords: ['Prudence', 'Sun in Virgo', 'Skill', 'Careful Work', 'Mastery'],
    summary: `Sun in Virgo — patient skill and careful attention to craft. The reward of diligent, methodical practical work.`,
    content: null,
  },
  {
    id: 'nine-of-disks',
    suit: 'disks',
    number: 'IX',
    name: 'Nine of Disks',
    subtitle: 'Gain',
    keywords: ['Gain', 'Venus in Virgo', 'Material Increase', 'Abundance', 'Good Fortune'],
    summary: `Venus in Virgo — material gain earned through careful work. Abundance and the satisfaction of practical achievement.`,
    content: null,
  },
  {
    id: 'ten-of-disks',
    suit: 'disks',
    number: 'X',
    name: 'Ten of Disks',
    subtitle: 'Wealth',
    keywords: ['Wealth', 'Mercury in Virgo', 'Completion', 'Legacy', 'Material Fulfilment'],
    summary: `Mercury in Virgo — material life brought to its fullest expression. Wealth accumulated, legacy secured, the Earth complete.`,
    content: null,
  },
  {
    id: 'princess-of-disks',
    suit: 'disks',
    number: 'Princess',
    name: 'Princess of Disks',
    subtitle: null,
    keywords: ['Earth of Earth', 'Fertile', 'Grounded', 'Strong', 'Practical'],
    summary: `Earth of Earth. The most grounded of all court cards — fertile, patient, and deeply connected to the physical world.`,
    content: null,
  },
  {
    id: 'prince-of-disks',
    suit: 'disks',
    number: 'Prince',
    name: 'Prince of Disks',
    subtitle: null,
    keywords: ['Air of Earth', 'Steady', 'Methodical', 'Patient', 'Reliable'],
    summary: `Air of Earth. Methodical intelligence applied to practical matters. Steady, reliable, and patient in all endeavours.`,
    content: null,
  },
  {
    id: 'queen-of-disks',
    suit: 'disks',
    number: 'Queen',
    name: 'Queen of Disks',
    subtitle: null,
    keywords: ['Water of Earth', 'Nurturing', 'Abundant', 'Sensible', 'Generous'],
    summary: `Water of Earth. Warmth made practical — the Queen of Disks nurtures growth in the material world with quiet generosity.`,
    content: null,
  },
  {
    id: 'knight-of-disks',
    suit: 'disks',
    number: 'Knight',
    name: 'Knight of Disks',
    subtitle: null,
    keywords: ['Fire of Earth', 'Laborious', 'Persistent', 'Dull but Reliable', 'Enduring'],
    summary: `Fire of Earth. Determined and persistent, the Knight of Disks accomplishes through endurance what others achieve through speed.`,
    content: null,
  },

  // ── Major Arcana ─────────────────────────────────────────────────────────
  {
    id: 'the-fool',
    suit: 'major',
    number: '0',
    name: 'The Fool',
    subtitle: null,
    keywords: ['Zero', 'Infinite Potential', 'Air', 'Uranus', 'The Leap of Faith'],
    summary: `The Fool is the spirit of the Aether — the zero that contains all numbers. Pure potential before it becomes experience, the divine child stepping into the abyss.`,
    content: null,
  },
  {
    id: 'the-magus',
    suit: 'major',
    number: 'I',
    name: 'The Magus',
    subtitle: null,
    keywords: ['Mercury', 'Will in Action', 'Skill', 'Communication', 'Trickster'],
    summary: `Mercury — the divine will translated into skill and communication. The Magus wields all tools, standing between worlds as messenger and creator.`,
    content: null,
  },
  {
    id: 'the-priestess',
    suit: 'major',
    number: 'II',
    name: 'The Priestess',
    subtitle: null,
    keywords: ['Moon', 'Mystery', 'Inner Knowledge', 'Silver', 'Veil'],
    summary: `The Moon — the keeper of hidden knowledge. The High Priestess sits between the seen and unseen, guarding the mysteries of the inner world.`,
    content: null,
  },
  {
    id: 'the-empress',
    suit: 'major',
    number: 'III',
    name: 'The Empress',
    subtitle: null,
    keywords: ['Venus', 'Fertility', 'Nature', 'Love', 'Creative Abundance'],
    summary: `Venus — the force of love and fertile creation. The Empress embodies the abundant, generative power of nature in all its forms.`,
    content: null,
  },
  {
    id: 'the-emperor',
    suit: 'major',
    number: 'IV',
    name: 'The Emperor',
    subtitle: null,
    keywords: ['Aries', 'Authority', 'Structure', 'Father', 'Dominion'],
    summary: `Aries — archetypal authority and worldly power. The Emperor establishes order and structure through will and law.`,
    content: null,
  },
  {
    id: 'the-hierophant',
    suit: 'major',
    number: 'V',
    name: 'The Hierophant',
    subtitle: null,
    keywords: ['Taurus', 'Tradition', 'Inner Teaching', 'Wisdom', 'Initiation'],
    summary: `Taurus — the bridge between earthly and divine wisdom. The Hierophant transmits sacred knowledge through tradition and initiation.`,
    content: null,
  },
  {
    id: 'the-lovers',
    suit: 'major',
    number: 'VI',
    name: 'The Lovers',
    subtitle: null,
    keywords: ['Gemini', 'Union of Opposites', 'Choice', 'Duality', 'Analysis'],
    summary: `Gemini — the sacred marriage of opposites. In the Thoth deck, the Lovers represent the alchemical union that transcends mere romance.`,
    content: null,
  },
  {
    id: 'the-chariot',
    suit: 'major',
    number: 'VII',
    name: 'The Chariot',
    subtitle: null,
    keywords: ['Cancer', 'Victory', 'Will in Motion', 'Control', 'Grail'],
    summary: `Cancer — the triumphant charioteer holding opposing forces in balance. Victory achieved through mastery of the inner self.`,
    content: null,
  },
  {
    id: 'adjustment',
    suit: 'major',
    number: 'VIII',
    name: 'Adjustment',
    subtitle: '(Justice)',
    keywords: ['Libra', 'Balance', 'Karma', 'Truth', 'Cosmic Law'],
    summary: `Libra — the absolute balance of the universe. Adjustment (Justice) is Crowley's name for the cosmic principle of perfect equilibrium.`,
    content: null,
  },
  {
    id: 'the-hermit',
    suit: 'major',
    number: 'IX',
    name: 'The Hermit',
    subtitle: null,
    keywords: ['Virgo', 'Solitude', 'Inner Light', 'Wisdom', 'The Path'],
    summary: `Virgo — the wise one walking alone by inner light. The Hermit withdraws from the world to find the deeper truth within.`,
    content: null,
  },
  {
    id: 'fortune',
    suit: 'major',
    number: 'X',
    name: 'Fortune',
    subtitle: '(Wheel of Fortune)',
    keywords: ['Jupiter', 'Cycles', 'Fate', 'Change', 'The Sphinx'],
    summary: `Jupiter — the eternal wheel of manifestation. Fortune shows the constant cycling of existence: rise, fall, and return.`,
    content: null,
  },
  {
    id: 'lust',
    suit: 'major',
    number: 'XI',
    name: 'Lust',
    subtitle: '(Strength)',
    keywords: ['Leo', 'Sacred Ecstasy', 'Strength', 'Babalon', 'Union of Beast and Star'],
    summary: `Leo — the ecstatic union of instinct and spirit. Crowley's Lust (Strength) depicts Babalon riding the Beast: not suppression, but sacred integration.`,
    content: null,
  },
  {
    id: 'the-hanged-man',
    suit: 'major',
    number: 'XII',
    name: 'The Hanged Man',
    subtitle: null,
    keywords: ['Water', 'Neptune', 'Sacrifice', 'Suspension', 'New Perspective'],
    summary: `Neptune/Water — willing sacrifice and suspension. The Hanged Man gives up lower will to receive higher wisdom through surrender.`,
    content: null,
  },
  {
    id: 'death',
    suit: 'major',
    number: 'XIII',
    name: 'Death',
    subtitle: null,
    keywords: ['Scorpio', 'Transformation', 'Ending', 'The Scythe', 'Rebirth'],
    summary: `Scorpio — the great transformer. Death does not end but utterly transforms; the scythe clears the field for new life.`,
    content: null,
  },
  {
    id: 'art',
    suit: 'major',
    number: 'XIV',
    name: 'Art',
    subtitle: '(Temperance)',
    keywords: ['Sagittarius', 'Alchemy', 'Integration', 'Transformation', 'The Great Work'],
    summary: `Sagittarius — the alchemical marriage. Crowley's Art (Temperance) shows the integration of opposites into a higher synthesis: the Great Work in progress.`,
    content: null,
  },
  {
    id: 'the-devil',
    suit: 'major',
    number: 'XV',
    name: 'The Devil',
    subtitle: null,
    keywords: ['Capricorn', 'Pan', 'Matter', 'Creative Energy', 'The All'],
    summary: `Capricorn — the creative force of matter. In Thoth, the Devil is Pan, the universal life-force: not evil but the raw creative energy of the material world.`,
    content: null,
  },
  {
    id: 'the-tower',
    suit: 'major',
    number: 'XVI',
    name: 'The Tower',
    subtitle: null,
    keywords: ['Mars', 'Destruction', 'Liberation', 'The Lightning Flash', 'Breakthrough'],
    summary: `Mars — the lightning flash that shatters false structures. The Tower destroys what is built on illusion to make way for truth.`,
    content: null,
  },
  {
    id: 'the-star',
    suit: 'major',
    number: 'XVII',
    name: 'The Star',
    subtitle: null,
    keywords: ['Aquarius', 'Hope', 'Nuit', 'Infinite Stars', 'Revelation'],
    summary: `Aquarius — the infinite canopy of Nuit. The Star pours out the waters of life beneath a sky of infinite possibility and hope.`,
    content: null,
  },
  {
    id: 'the-moon',
    suit: 'major',
    number: 'XVIII',
    name: 'The Moon',
    subtitle: null,
    keywords: ['Pisces', 'Illusion', 'The Abyss', 'Flux', 'Subconscious'],
    summary: `Pisces — the flux of the deep subconscious mind. The Moon illuminates the shadowy path through illusion toward inner truth.`,
    content: null,
  },
  {
    id: 'the-sun',
    suit: 'major',
    number: 'XIX',
    name: 'The Sun',
    subtitle: null,
    keywords: ['Sun', 'Consciousness', 'Joy', 'Light', 'The Lord'],
    summary: `The Sun — pure solar consciousness radiating joy and clarity. The light of the spirit fully revealed, warmth without shadow.`,
    content: null,
  },
  {
    id: 'the-aeon',
    suit: 'major',
    number: 'XX',
    name: 'The Aeon',
    subtitle: '(Judgement)',
    keywords: ['Fire', 'Horus', 'New Age', 'Awakening', 'Thelema'],
    summary: `Fire/Horus — Crowley's replacement for Judgement. The Aeon announces the new age: not the last trumpet but the dawn of the Age of Horus and individual sovereignty.`,
    content: null,
  },
  {
    id: 'the-universe',
    suit: 'major',
    number: 'XXI',
    name: 'The Universe',
    subtitle: '(The World)',
    keywords: ['Saturn', 'Completion', 'The Great Work Fulfilled', 'Manifestation', 'Dancer'],
    summary: `Saturn — the totality of manifestation. The Universe is the Great Work completed: the dancer at the centre of creation, all elements in perfect balance.`,
    content: null,
  },
];

// ─── Ace of Wands Full Content ──────────────────────────────────────────────

const ACE_OF_WANDS_CONTENT = `
<h2>What is the Ace of Wands Fundamental Energy Field?</h2>
<p>This is the energy of the card which lies behind the symbolism visible in its public face. The Ace of Wands is the pure inception of Fire — the first ignition of creative and spiritual force before it condenses into defined personal will. It is not a plan, a desire, or a personality: it is the primordial "Yes" of existence.</p>

<h2>Numerology</h2>
<ul>
  <li><strong>Unity</strong> — the undivided source</li>
  <li><strong>Origin</strong> — the beginning of all sequences</li>
  <li><strong>Will</strong> — the impulse to exist and act</li>
  <li><strong>Initiation</strong> — the first movement out of stillness</li>
  <li><strong>Potential</strong> — everything is contained, nothing yet differentiated</li>
</ul>

<h2>Astrology</h2>
<p>The Ace of Wands is not a fire sign — it is <strong>Fire itself</strong>.</p>
<p>In the Thoth Tarot, the Ace represents <em>Kether in Atziluth (Fire)</em>. This is undifferentiated elemental Fire. It exists before it becomes Aries, Leo, or Sagittarius.</p>

<h2>The Tree of Life</h2>

<h3>(i) The Supernal Triangle</h3>
<p>The Ace of Wands is the expression of the entire Supernal Triangle within the element of Fire. It is not just Kether alone — it is the unified force of <strong>Kether–Chokmah–Binah before differentiation</strong>.</p>

<h3>(ii) The Four Worlds — Kether in Atziluth</h3>
<p>Kether is the point of origin — prior to direction, strategy, or personality. The Ace of Wands signifies:</p>
<ul>
  <li><strong>Pure Will</strong> (not desire, not ego, not force)</li>
  <li><strong>Unconditioned vitality</strong> (life-power before it becomes emotion, thought, or action)</li>
  <li><strong>The first "Yes"</strong> (the creative impulse)</li>
</ul>

<h2>Book of Thoth — Text Interpretation</h2>

<h3>The Essence of the Ace of Wands</h3>
<p>The pure essence of Fire at the moment it begins. A "seed-state" of vitality, ignition, and creative surge — before it becomes a defined plan.</p>

<h3>What does "a solar-phallic outburst of flame" mean?</h3>
<ul>
  <li><strong>Solar:</strong> radiant, life-giving, central creative power.</li>
  <li><strong>Phallic:</strong> the initiating / generative principle that projects force into manifestation.</li>
  <li><strong>Outburst:</strong> a sudden ignition rather than a steady burn.</li>
</ul>

<h3>Why "lightnings in every direction"?</h3>
<p>The force radiates outward at first — high voltage, branching, expansive. It is inspiration and activation that hasn't yet been channelled into one aim.</p>

<h3>What are the "flames" and why call them Yods?</h3>
<p>The flame shapes are <strong>Yod-sparks</strong>: tiny "seed points" of creative energy. They signify Fire as a primordial spark — the first dot of manifestation. The Yod (י) is the first letter of the Tetragrammaton, the primal fire-seed.</p>

<h3>Why are the Yods arranged like the Tree of Life?</h3>
<p>The sparks are placed to echo the 10 Sephiroth pattern. This shows Fire distributing through levels of existence, from source to form — the divine energy flowing through all planes.</p>

<h3>What does "the Divine manifesting in Matter" mean here?</h3>
<p>A primordial Divine energy is entering the realm of form. It's so early in its descent that it hasn't yet become clearly formulated as personal Will. The divine spark precedes all personality.</p>

<h2>The Minor Arcana as Forces</h2>

<h3>Are the "small cards" the Sephiroth or divine beings?</h3>
<p>No: they are <em>sympathetic</em> with Sephirotic origins, but not identical to the Sephiroth. They are not "Divine Persons," but tarot expressions of forces.</p>

<h3>How are the small cards sympathetic but not identical?</h3>
<p>Each minor is a sympathetic image of a Sephirah, but always qualified by suit and manifestation. Take <strong>5 = Geburah</strong> as the shared Sephirothic idea: severity, force, pressure, disruption. But that same 5 becomes a different manifested force in each suit:</p>
<ul>
  <li><strong>5 of Wands (Strife)</strong> — Geburah through Fire: conflict of wills, friction, competition</li>
  <li><strong>5 of Cups (Disappointment)</strong> — Geburah through Water: emotional pain, loss, grief</li>
  <li><strong>5 of Swords (Defeat)</strong> — Geburah through Air: mental conflict, destructive intellect</li>
  <li><strong>5 of Disks (Worry)</strong> — Geburah through Earth: material hardship, insecurity</li>
</ul>

<h3>What are "sub-Elements" and "Blind Forces"?</h3>
<p>The minors and courts mainly represent elemental mixtures (Fire/Water/Air/Earth dynamics). <em>"Blind Forces"</em> means impersonal powers: they operate like nature-laws — powerful, even intelligent, but not spiritually self-aware.</p>

<h3>Demiourgos and Tetragrammaton</h3>
<p>These forces operate within the constructed order of manifestation. The <strong>Demiurge</strong> is the world-building intelligence. The <strong>Tetragrammaton (YHVH)</strong> is the formula by which manifestation is structured.</p>

<h3>What are the Schemhamphorasch?</h3>
<p>In Golden Dawn / Crowley / Thoth contexts, the Shemhamphorash refers to the <strong>72 three-letter divine names / angels</strong> assigned through the zodiacal decans and often linked to the Minor Arcana.</p>

<h3>How are the Major Arcana (Atu) different from the minors?</h3>
<p>The Atu are treated as closer to <strong>Spirit-level archetypes</strong>. Each Atu is like a complete "inner universe" — a full archetypal world, analogous to how each person has an inner world. They are not "blind forces" but self-aware archetypal intelligences.</p>

<h3>Why does Crowley give examples like Delphi, Manu, cathedrals, standing armies?</h3>
<p>To show how small cards can indicate forces crystallising into institutions and structures:</p>
<ul>
  <li><strong>3 of Disks:</strong> establishing an enduring institution (e.g., an oracle like Delphi)</li>
  <li><strong>8s / Adjustment:</strong> the first formulation of a code or law (the Laws of Manu)</li>
  <li><strong>5s:</strong> a major religious structure (e.g., a cathedral)</li>
  <li><strong>16 / The Tower:</strong> organised force (e.g., a standing army)</li>
</ul>

<h3>His main point overall</h3>
<p>However exalted they seem, elemental forces remain <em>"blind"</em>: they build, surge, organise, and compel — but they are not the same as spiritual divinity or awakened consciousness.</p>

<h2>Ace of Wands — Celtic Cross Positions</h2>
<p>When the Ace of Wands appears in a Celtic Cross spread, consider its position carefully. As the pure seed of Fire, it asks: <em>where is new energy wanting to ignite in your situation?</em></p>

<h2>Ace of Wands: A Card for the Day</h2>
<blockquote style="font-style:italic; border-left:3px solid #c9a84c; padding-left:20px; margin:16px 0; color:#e8dfc8;">
  "A real spark is here today. Protect it, choose one channel, and act."
</blockquote>

<h3>Main Message</h3>
<ul>
  <li>A new impulse, opening, or surge of will is present.</li>
  <li>Today favours initiation rather than hesitation.</li>
  <li>Something wants to start through you: an action, conversation, creative move, decision, or renewed effort.</li>
</ul>

<h3>Shadow Warning</h3>
<ul>
  <li>Don't scatter your energy into too many directions.</li>
  <li>Don't mistake excitement for clarity.</li>
  <li>Don't burn hot and then fizzle out.</li>
</ul>
`;

// Inject content into the ace-of-wands card


// ─── Helpers ────────────────────────────────────────────────────────────────

function getCardsBySuit(suitId) {
  return CARDS.filter(c => c.suit === suitId);
}

function getCardById(cardId) {
  return CARDS.find(c => c.id === cardId) || null;
}

function getAdjacentCards(cardId) {
  const suitCards = getCardsBySuit(CARDS.find(c => c.id === cardId)?.suit);
  const idx = suitCards.findIndex(c => c.id === cardId);
  return {
    prev: idx > 0 ? suitCards[idx - 1] : null,
    next: idx < suitCards.length - 1 ? suitCards[idx + 1] : null,
  };
}

// ─── ACE_OF_WANDS_CONTENT ────────────────────────────────────────

        const ACE_OF_WANDS_CONTENT = `
        <p>This post explores the <strong>Thoth Tarot Ace of Wands</strong> as the pure inception of Fire: the first ignition of creative and spiritual force before it condenses into defined personal will. The aim is to unpack Crowley’s language, clarify the card’s key symbols (the central wand, Yod-flames, and radiating “lightnings”), and relate them to the Tree of Life and the idea of divine energy prior to entering manifestation. You’ll come away with a practical, contemplative way to read this Ace with a fully comprtehensive description of its spirituality and role in divination.</p>
<img src="img/ace-of-wands/IMG_6908-1.jpeg" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;">
<h2>What is the Ace of Wands Fundamental Energy Field ?</h2>
<ul>
<li>This is the enrgy of the card which lies behind the symbolism which is visible in its public face.</li>
</ul>
<p><img src="img/ace-of-wands/ace_of_wands_energy_numbered_key-e1774547904572.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></p>
<h2>How is the Ace of Wands related to Numerology ?</h2>
<ul>
<li><strong>Unity</strong> — the undivided source</li>
<li><strong>Origin</strong> — the beginning of all sequences</li>
<li><strong>Will</strong> — the impulse to exist and act</li>
<li><strong>Initiation</strong> — the first movement out of stillness</li>
<li><strong>Potential</strong> — everything is contained, nothing yet differentiated</li>
</ul>
<h2>How is the Ace of Wands related to Astrology ?</h2>
<p>The Ace of Wands is not a fire sign—it is <strong>Fire itself </strong></p>
<p>Ace of Wands = <strong>Pure Fire (Pre-Zodiacal)</strong></p>
<ul>
<li>In the Thoth Tarot:
<ul>
<li>The Ace represents Kether in Atziluth (Fire)</li>
<li>This is <strong>undifferentiated elemental Fire</strong></li>
<li>It exists <strong>before it becomes Aries, Leo, or Sagittarius</strong>.</li>
</ul>
</li>
</ul>
<h2>How is the Ace of Wands represented on the Tree of Life ?</h2>
<h3>(i)<strong> Ace of Wands and the Supernal Triangle</strong></h3>
<p><strong>The Ace of Wands is the expression of the entire Supernal Triangle within the element of Fire.</strong></p>
<ul>
<li>It is not just Kether alone</li>
<li>It is the <strong>unified force of Kether–Chokmah–Binah before differentiation</strong></li>
</ul>
<h3>(ii) <strong>Ace of Wands and the Four Worlds</strong></h3>
<h4>Kether in Atziluth</h4>
<p>Kether is the point of origin—<em>prior to direction, strategy, or personality</em>. The Ace of Wands signifies:</p>
<ul>
<li>
<p><strong>Pure Will</strong> (not desire, not ego, not force)</p>
</li>
<li>
<p><strong>Unconditioned vitality</strong> (life-power before it becomes emotion/thought/action)</p>
</li>
<li>
<p><strong>The first “Yes”</strong> (creative impulse)</p>
</li>
</ul>
<h3>
<img src="img/ace-of-wands/IMG_6899.png" alt="4worlds_treeoflife_aceofwandsthoth" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></h3>
<h2>Ace Of Wands Book of Thoth Text Interpretation</h2>
<img src="img/ace-of-wands/ThothAceofWandsText_1.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;">
<h3>What is the Essence of the Ace of Wands?</h3>
<ul>
<li>
<p>The <strong>pure essence of Fire at the moment it begins</strong>.</p>
</li>
<li>
<p>A “seed-state” of <strong>vitality, ignition, creative surge</strong>, before it becomes a defined plan.</p>
</li>
</ul>
<h3>What does “a solar-phallic outburst of flame” mean?</h3>
<ul>
<li>
<p><strong>Solar</strong>: radiant, life-giving, central <strong>creative power</strong>.</p>
</li>
<li>
<p><strong>Phallic</strong>: the <strong>initiating / generative</strong> principle that projects force into manifestation.</p>
</li>
<li>
<p><strong>Outburst</strong>: a <strong>sudden ignition</strong> rather than a steady burn.</p>
</li>
</ul>
<h3>Why does he say, “lightnings in every direction”?</h3>
<ul>
<li>
<p>The force <strong>radiates outward</strong> at first—high voltage, branching, expansive.</p>
</li>
<li>
<p>It’s <strong>inspiration/activation</strong> that hasn’t yet been channelled into one aim.</p>
</li>
</ul>
<p><img src="img/ace-of-wands/ThothAceofWandsText_2-1.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></p>
<h3>What are the “flames” and why call them Yods?</h3>
<ul>
<li>
<p>The flame shapes are <strong>Yod-sparks</strong>: tiny “seed points” of creative energy.</p>
</li>
<li>
<p>They signify <strong>Fire as a primordial spark</strong>, the first dot of manifestation.</p>
</li>
</ul>
<h3>What does it mean that the Yods are arranged like the Tree of Life?</h3>
<ul>
<li>
<p>The sparks are placed to echo the <strong>10 Sephiroth pattern</strong>.</p>
</li>
<li>
<p>This shows Fire <strong>distributing through levels of existence</strong>, from source to form.</p>
</li>
</ul>
<p><strong><em><img src="img/ace-of-wands/ThothAceofWandsText_3.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></em></strong></p>
<h3>What does “the Divine manifesting in Matter” mean here?</h3>
<ul>
<li>
<p>A <strong>primordial Divine energy </strong>is entering the realm of form.</p>
</li>
<li>
<p>It’s so early in its descent that it hasn’t yet become <strong>clearly formulated as personal Will</strong>.</p>
</li>
</ul>
<p><img src="img/ace-of-wands/BookofThothAceofWands4.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></p>
<h3>Are the “small cards” the Sephiroth or divine beings?</h3>
<ul>
<li>
<p>No: they’re <strong>sympathetic with</strong> Sephirotic origins, but <strong>not identical </strong>to the Sephiroth.</p>
</li>
<li>
<p>They are not “Divine Persons,” but <strong>tarot expressions of forces</strong>.</p>
</li>
</ul>
<h3>How are the small cards sympathetic but not Identical ?</h3>
<ul>
<li>Each minor is a <strong>sympathetic image</strong> of a Sephirah but always <strong>qualified</strong> by suit and manifestation. That qualification is exactly why the cards can differ so much in tone while still sharing the same Sephiroth number.</li>
</ul>
<p>Take <strong>5 = Geburah</strong> as the shared Sephirothic idea: severity, force, pressure, disruption.</p>
<p>But that same <strong>5</strong> becomes a different <strong>manifested force</strong> in each suit:</p>
<p>The <strong>Sephirah behind them is the same</strong>, but the force it becomes <strong>changes</strong> according to the <strong>suit.</strong></p>
<ul>
<li><strong>5 of Wands (Strife)</strong>
<ul>
<li>Geburah expressed through <strong>Fire</strong></li>
<li>It appears as <strong>conflict of wills, friction, competition, heat</strong></li>
</ul>
</li>
<li><strong>5 of Cups (Disappointment)</strong>
<ul>
<li>Geburah expressed through <strong>Water</strong></li>
<li>It appears as <strong>emotional pain, loss, grief, disappointment</strong></li>
</ul>
</li>
<li><strong>5 of Swords (Defeat)</strong>
<ul>
<li>Geburah expressed through <strong>Air</strong></li>
<li>It appears as <strong>mental conflict, defeat, harsh thought, destructive intellect</strong></li>
</ul>
</li>
<li><strong>5 of Disks (Worry)</strong>
<ul>
<li>Geburah expressed through <strong>Earth</strong></li>
<li>It appears as <strong>material hardship, insecurity, pressure in practical life</strong></li>
</ul>
</li>
</ul>
<h3>What are “sub-Elements” and “Blind Forces” in his terms?</h3>
<ul>
<li>
<p>The minors and courts mainly represent <strong>elemental mixtures </strong>(Fire/Water/Air/Earth dynamics).</p>
</li>
<li>
<p>“Blind Forces” means <strong>impersonal powers</strong>: they operate like nature-laws—powerful, even intelligent, but not spiritually self-aware.</p>
</li>
</ul>
<h3>What does he mean by Demiourgos and Tetragrammaton in this context?</h3>
<ul>
<li>
<p>These forces operate within the <strong>constructed order of manifestation</strong>.</p>
</li>
<li>
<p><strong>Demiurge =</strong> the world-building intelligence.</p>
</li>
<li>
<p><strong>Tetragrammaton (YHVH)</strong> = the formula by which manifestation is structured.</p>
</li>
</ul>
<p><img src="img/ace-of-wands/thothaceofwands5.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></p>
<h3>Who or what “rules” these elemental forces?</h3>
<ul>
<li>
<p>Their governors are <strong>Yetziratic Intelligences</strong>(formative/angelic level).</p>
</li>
<li>
<p>These correspond to names used in Hermetic Qabalah (the <strong>Shem ha-Mephorash</strong>), but Crowley insists this is still <strong>not ultimate Divinity</strong>.</p>
</li>
</ul>
<h3>What Are the Schemhamphorasch ?</h3>
<ul>
<li>In <strong>Golden Dawn / Crowley / Thoth</strong> contexts, when you see “the Shemhamphorash,” it usually means the <strong>72 three-letter divine names / angels</strong> assigned through the zodiacal decans and often linked to the <strong>Minor Arcana.</strong></li>
</ul>
<h3>How are the Major Arcana (Atu) different from the minors?</h3>
<ul>
<li>
<p>The Atu are treated as closer to <strong>Spirit-level archetypes</strong>.</p>
</li>
<li>
<p>Each Atu is like a <strong>complete “inner universe”</strong>—a full archetypal world, analogous to how each person has an inner world.</p>
</li>
</ul>
<p><img src="img/ace-of-wands/IMG_6913.jpeg" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;"></p>
<h3>Why does he give examples like Delphi, Manu, cathedrals, standing armies?</h3>
<ul>
<li>
<p>To show how small cards can indicate <strong>forces crystallising into institutions and structures</strong>:</p>
<ul>
<li>
<p><strong>3 of Disks</strong>: establishing an enduring institution (e.g., an oracle). The 3 of Disks relates to Delphi because Crowley uses it as a symbol of concrete establishment: not the inspiration of the prophecy itself, but the building and structuring of an oracle into an actual institution.</p>
</li>
<li>
<p><strong>8s</strong>: first formulation of a <strong>code/law. </strong>Crowley’s reference to ‘VIII’s’ and Manu points most naturally to Atu VIII, Adjustment: the principle of law, balance, and formal order, exemplified historically by the Laws of Manu. The Laws of Manu are focussed around Hindus combined moral, social, religious, and legal framework. Manu resembles Noah in the flood tradition, but his role is wider: he is also a primordial ancestor and lawgiver.</p>
</li>
</ul>
</li>
</ul>
<ul>
<li>
<ul>
<li>
<p><strong>5s</strong>: a major religious structure (e.g., a cathedral)</p>
</li>
<li>
<p><strong>16s</strong>: organised force (e.g., a standing army) This refers to Atu 16 The Tower, Ruled by Mars, the Warrior Planet.</p>
</li>
</ul>
</li>
</ul>
<h3>What is his main point overall?</h3>
<ul>
<li>
<p>However exalted they seem, he asserts <strong>elemental forces remain “blind”</strong>: they build, surge, organise, and compel—but they are <strong>not the same as spiritual divinity or awakened consciousness</strong>.</p>
</li>
</ul>
<h2>Ace of Wands Celtic Cross Positions</h2>
<img src="img/ace-of-wands/AceofWands_CelticCrossSummaryTable.png" alt="" style="max-width:100%;height:auto;display:block;margin:28px auto;border-radius:4px;">
<h2>Ace Of Wands: A Card for the Day</h2>
<blockquote>
<p><em>“A real spark is here today. Protect it, choose one channel, and act.”</em></p>
</blockquote>
<h3>Main Message</h3>
<ul>
<li>A new <strong>impulse, opening, or surge of will</strong> is present.</li>
<li>Today favours <strong>initiation</strong> rather than hesitation.</li>
<li>Something wants to <strong>start through you</strong>: an action, conversation, creative move, decision, or renewed effort.</li>
</ul>
<h3>Shadow Warning</h3>
<p>The card can also warn:</p>
<ul>
<li>don’t scatter your energy into too many directions</li>
<li>don’t mistake excitement for clarity</li>
<li>don’t burn hot and then fizzle out</li>
</ul>
        `;

        CARDS.find(c => c.id === 'ace-of-wands').content = ACE_OF_WANDS_CONTENT;
