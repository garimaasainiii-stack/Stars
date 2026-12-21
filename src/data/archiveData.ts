export type RoutePage = 'catalogue' | 'specimen' | 'research' | 'media' | 'enquiry';

export type SpecimenCategory = 'All Specimens' | 'Planets & Worlds' | 'Deep Space' | 'Missions & Crew';

export interface TelemetryMetric {
  label: string;
  value: string;
  accent?: 'primary' | 'secondary' | 'default';
}

export interface MissionMilestone {
  title: string;
  status: string;
  statusAccent: 'primary' | 'secondary' | 'tertiary';
  description: string;
}

export interface SpecimenItem {
  slug: string;
  catalogCode: string;
  shortName: string;
  title: string;
  category: Exclude<SpecimenCategory, 'All Specimens'>;
  kicker: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  distanceLabel: string;
  keyInstrument: string;
  relatedMonographIndex: number;
  relatedMonographLabel: string;
  telemetry: TelemetryMetric[];
  milestones: MissionMilestone[];
  enquiryHeadline: string;
  enquiryCopy: string;
  referenceUrl: string;
  referenceLabel: string;
}

export interface MonographItem {
  id: string;
  index: number;
  code: string;
  readTime: string;
  kicker: string;
  author: string;
  published: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  shortTitle: string;
  shortSummary: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  primaryTarget: string;
  keyInstrument: string;
  referenceScale: string;
  paragraphs: string[];
  relatedSpecimenSlug: string;
  citationApa: string;
  citationBibtex: string;
  keyFindings: string[];
  referenceUrl: string;
  referenceLabel: string;
}

export interface DocumentaryItem {
  id: string;
  formatLabel: string;
  duration: string;
  durationSeconds: number;
  accent: 'primary' | 'secondary' | 'tertiary';
  title: string;
  summary: string;
  actionLabel: string;
  enquiryTrack: EnquiryTrack;
  image: string;
  imageAlt: string;
  director: string;
  releaseYear: string;
  chapters: { time: string; title: string; note: string }[];
}

export interface PodcastEpisode {
  id: string;
  episodeLabel: string;
  duration: string;
  durationSeconds: number;
  topic: string;
  accent: 'primary' | 'secondary';
  title: string;
  summary: string;
  guest: string;
  actionLabel: string;
  enquiryTrack: EnquiryTrack;
  transcriptSnippet: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { label: string; text: string; correct: boolean }[];
  correctFeedback: string;
  incorrectFeedback: string;
  funFact: string;
}

export type EnquiryTrack =
  | 'Educational Partnerships'
  | 'Research Collaborations'
  | 'Media & Content Partnerships'
  | 'Advertising & Sponsorships'
  | 'Events & Webinars'
  | 'General Enquiries';

export const ASSETS = {
  blackHole: '/src/assets/images/specimen_black_hole_1797828432995.jpg',
  exoplanet: '/src/assets/images/specimen_exoplanet_1797828432961.jpg',
  mars: '/src/assets/images/specimen_mars_1797828432599.jpg',
  andromeda: '/src/assets/images/galaxy_andromeda_1797828433439.jpg',
  astronaut: '/src/assets/images/astronaut_commander_1797828434821.jpg',
  apollo: '/src/assets/images/mission_apollo_launch_1797828435487.jpg',
} as const;

export const SPECIMENS: SpecimenItem[] = [
  {
    slug: 'mars',
    catalogCode: 'SPECIMEN SOL-1340 · MARS',
    shortName: 'Mars',
    title: 'Mars & Jezero Crater',
    category: 'Planets & Worlds',
    kicker: 'TERRESTRIAL PLANET · FOURTH FROM SUN',
    summary: 'Ancient 45 km lacustrine impact basin where rivers carved clay-rich deltas.',
    description:
      'An ancient 45-kilometer lacustrine impact basin where rivers once carved clay-rich deltas—now the primary astrobiology and sample-return site for NASA Perseverance.',
    image: ASSETS.mars,
    imageAlt:
      'High-resolution orbital survey photograph of Mars showing Jezero Crater and its ancient braided river delta ridges in low-angle sunlight',
    distanceLabel: '1.52 AU',
    keyInstrument: 'Perseverance / MOXIE',
    relatedMonographIndex: 2,
    relatedMonographLabel: 'Read Mars Monograph',
    referenceUrl: 'https://science.nasa.gov/mars/',
    referenceLabel: 'NASA Mars Exploration Program',
    telemetry: [
      { label: 'HELIOCENTRIC DISTANCE', value: '1.52 AU', accent: 'primary' },
      { label: 'SURFACE GRAVITY', value: '3.72 m/s²', accent: 'default' },
      { label: 'ORBITAL PERIOD', value: '687 Days', accent: 'default' },
      { label: 'MEAN TEMPERATURE', value: '-63 °C', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'Perseverance Rover',
        status: 'ACTIVE · SOL 1,340',
        statusAccent: 'primary',
        description:
          'Caching 24+ core rock samples from the Neretva Vallis ancient river channel for future Mars Sample Return.',
      },
      {
        title: 'MOXIE Oxygen Experiment',
        status: 'COMPLETED · 122G O₂',
        statusAccent: 'secondary',
        description:
          'Validated in-situ conversion of Martian CO₂ into breathable oxygen and propellant oxidizer.',
      },
    ],
    enquiryHeadline: 'Need Mars Imagery or Educator Briefs?',
    enquiryCopy:
      'Connect directly with our curatorial desk for classroom packs, 3D terrain references, or speaker webinars.',
  },
  {
    slug: 'sagittarius-a',
    catalogCode: 'SPECIMEN EHT-2022 · SGR A*',
    shortName: 'Sagittarius A*',
    title: 'Sagittarius A* Black Hole',
    category: 'Deep Space',
    kicker: 'SUPERMASSIVE BLACK HOLE · GALACTIC CENTER',
    summary: 'Relativistic plasma ring anchoring the gravitational center of the Milky Way.',
    description:
      'Located 26,670 light-years away at the dynamical heart of our galaxy, Sagittarius A* provides the closest direct laboratory for testing general relativity around a supermassive event horizon.',
    image: ASSETS.blackHole,
    imageAlt:
      'Astrophysical visualization of the supermassive black hole Sagittarius A* surrounded by a glowing relativistic plasma accretion disk against deep space',
    distanceLabel: '26,670 ly',
    keyInstrument: 'EHT VLBI Array',
    relatedMonographIndex: 0,
    relatedMonographLabel: 'Read Black Holes Monograph',
    referenceUrl: 'https://eventhorizontelescope.org/',
    referenceLabel: 'Event Horizon Telescope Collaboration',
    telemetry: [
      { label: 'SOLAR MASS SCALE', value: '4.15M M☉', accent: 'primary' },
      { label: 'GALACTIC DISTANCE', value: '26,670 ly', accent: 'default' },
      { label: 'EVENT HORIZON RADIUS', value: '12.0M km', accent: 'default' },
      { label: 'OBSERVATION BAND', value: '230 GHz', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'Polarized Ring Imaging',
        status: 'VERIFIED · EHT 2024',
        statusAccent: 'primary',
        description:
          'Resolved spiraling magnetic field structures threading hot plasma just outside the event horizon shadow.',
      },
      {
        title: 'S2 Stellar Pericenter Pass',
        status: 'CONFIRMED · 2018',
        statusAccent: 'secondary',
        description:
          'Measured gravitational redshift as star S2 swept past at 7,650 km/s, matching Einsteinian predictions.',
      },
    ],
    enquiryHeadline: 'Request VLBI Data & Briefing Kits?',
    enquiryCopy:
      'Our astrophysics desk supplies annotated interferometry overlays and peer-reviewed teaching decks for university courses.',
  },
  {
    slug: 'trappist-1e',
    catalogCode: 'SPECIMEN JWST-407 · TRAPPIST-1E',
    shortName: 'TRAPPIST-1e',
    title: 'TRAPPIST-1e & Ocean Worlds',
    category: 'Planets & Worlds',
    kicker: 'TEMPERATE EXOPLANET · HABITABLE ZONE',
    summary: 'Earth-sized rocky exoplanet paired with Europa subsurface ocean analogues.',
    description:
      'Orbiting within the conservative habitable zone of an ultracool red dwarf 40.7 light-years from Earth, TRAPPIST-1e is a flagship spectroscopic target alongside Solar System ocean moons Europa and Enceladus.',
    image: ASSETS.exoplanet,
    imageAlt:
      'Deep-space render of habitable-zone ocean exoplanet TRAPPIST-1e showing a fractured icy surface and thin luminous cyan atmospheric limb',
    distanceLabel: '40.7 ly',
    keyInstrument: 'JWST NIRSpec',
    relatedMonographIndex: 1,
    relatedMonographLabel: 'Read Astrobiology Monograph',
    referenceUrl: 'https://science.nasa.gov/mission/webb/',
    referenceLabel: 'NASA James Webb Space Telescope',
    telemetry: [
      { label: 'EARTH DISTANCE', value: '40.7 ly', accent: 'primary' },
      { label: 'ORBITAL PERIOD', value: '6.10 Days', accent: 'default' },
      { label: 'PLANETARY RADIUS', value: '0.92 R⊕', accent: 'default' },
      { label: 'EQUILIBRIUM TEMP', value: '-22 °C', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'JWST Transit Spectroscopy',
        status: 'OBSERVING · CYCLE 3',
        statusAccent: 'primary',
        description:
          'Isolating starlight passing through the planetary limb to constrain methane, CO₂, and nitrogen signatures.',
      },
      {
        title: 'Europa Clipper Cruise',
        status: 'EN ROUTE · 5.20 AU',
        statusAccent: 'secondary',
        description:
          'Preparing ice-penetrating radar and dust analyzers to sample plume chemistry above Europa’s global ocean.',
      },
    ],
    enquiryHeadline: 'Need Exoplanet Spectra & Lab Packs?',
    enquiryCopy:
      'Request curated transmission spectrum exercises and astrobiology seminar guides prepared with planetary scientists.',
  },
  {
    slug: 'andromeda',
    catalogCode: 'SPECIMEN M31-LG · ANDROMEDA',
    shortName: 'Andromeda (M31)',
    title: 'Andromeda Galaxy (M31)',
    category: 'Deep Space',
    kicker: 'BARRED SPIRAL GALAXY · LOCAL GROUP',
    summary: 'Largest spiral galaxy in the Local Group, home to roughly one trillion stars.',
    description:
      'Spanning 152,000 light-years across, Andromeda is our nearest major galactic neighbor. Deep-field infrared surveys reveal dusty star-forming rings and tidal streams left behind by ancient satellite mergers.',
    image: ASSETS.andromeda,
    imageAlt:
      'Deep-field observatory astrophotograph of the Andromeda spiral galaxy M31 displaying luminous golden core and dusty outer spiral arms',
    distanceLabel: '2.54M ly',
    keyInstrument: 'Hubble / JWST MIRI',
    relatedMonographIndex: 0,
    relatedMonographLabel: 'Read Astrophysics Monograph',
    referenceUrl: 'https://science.nasa.gov/mission/hubble/',
    referenceLabel: 'NASA Hubble Space Telescope',
    telemetry: [
      { label: 'DISTANCE FROM EARTH', value: '2.54M ly', accent: 'primary' },
      { label: 'DISK DIAMETER', value: '152,000 ly', accent: 'default' },
      { label: 'ESTIMATED STARS', value: '~1.0 Trillion', accent: 'default' },
      { label: 'APPROACH VELOCITY', value: '-110 km/s', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'PHAT Panoramic Survey',
        status: 'ARCHIVED · 117M STARS',
        statusAccent: 'primary',
        description:
          'Resolved over a hundred million individual stars across M31’s northeastern disk in six photometric bands.',
      },
      {
        title: 'Halo Dark Matter Mapping',
        status: 'ONGOING · 2026',
        statusAccent: 'secondary',
        description:
          'Tracking globular cluster kinematics to refine total Local Group mass and future merger trajectories.',
      },
    ],
    enquiryHeadline: 'License Deep-Field M31 Visuals?',
    enquiryCopy:
      'High-bit-depth museum plates and planetarium dome sequences are available for institutional exhibitions and broadcasts.',
  },
  {
    slug: 'orbital-suit',
    catalogCode: 'SPECIMEN EVA-09 · ORBITAL SUIT',
    shortName: 'Orbital EVA Suit',
    title: 'Inside the Orbital EVA Suit',
    category: 'Missions & Crew',
    kicker: 'HUMAN SPACEFLIGHT · MICROGRAVITY OPS',
    summary: 'Self-contained personal spacecraft engineered for vacuum repairs in low Earth orbit.',
    description:
      'Designed to operate in hard vacuum across temperature swings of 250 °C, modern extravehicular mobility units pair closed-loop CO₂ scrubbing with multi-layer micrometeoroid shielding for external station maintenance.',
    image: ASSETS.astronaut,
    imageAlt:
      'Documentary portrait of an astronaut commander wearing a white orbital EVA spacesuit helmet with Earth blue atmospheric horizon reflected in the visor',
    distanceLabel: '408 km LEO',
    keyInstrument: 'EMU / PLSS Backpack',
    relatedMonographIndex: 2,
    relatedMonographLabel: 'Read Habitats Monograph',
    referenceUrl: 'https://www.nasa.gov/international-space-station/',
    referenceLabel: 'NASA International Space Station',
    telemetry: [
      { label: 'OPERATING ALTITUDE', value: '408 km', accent: 'primary' },
      { label: 'CABIN PRESSURE', value: '29.6 kPa', accent: 'default' },
      { label: 'THERMAL RANGE', value: '-120 / +120 °C', accent: 'default' },
      { label: 'OXYGEN ENDURANCE', value: '8.0 Hours', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'Solar Array Upgrade EVAs',
        status: 'COMPLETED · 6.5 HRS',
        statusAccent: 'primary',
        description:
          'Installed rollout solar arrays boosting orbital power reserves while maintaining steady life-support pressure.',
      },
      {
        title: 'Lunar Surface Mobility Trials',
        status: 'TESTING · 2026',
        statusAccent: 'secondary',
        description:
          'Evaluating dust-tolerant wrist bearings and wide-angle optical visors for south-polar crater traverses.',
      },
    ],
    enquiryHeadline: 'Book Commander Briefings?',
    enquiryCopy:
      'Partner with our events team to schedule live Q&A sessions on human factors engineering and orbital operations.',
  },
  {
    slug: 'apollo-11',
    catalogCode: 'SPECIMEN SATURN-V · APOLLO 11',
    shortName: 'Saturn V',
    title: 'Apollo 11 & Saturn V Launch',
    category: 'Missions & Crew',
    kicker: 'HEAVY-LIFT LAUNCH VEHICLE · HISTORIC',
    summary: 'Three-stage super heavy-lift vehicle that delivered the first humans to the Moon.',
    description:
      'Standing 110.6 meters tall on Pad 39A, five F-1 engines burned kerosene and liquid oxygen at 12.9 metric tons per second—propelling humanity out of low Earth orbit and into lunar history.',
    image: ASSETS.apollo,
    imageAlt:
      'Archival low-angle photograph of the Apollo 11 Saturn V heavy-lift rocket lifting off from Pad 39A at dusk illuminated by bright exhaust plumes',
    distanceLabel: '384,400 km',
    keyInstrument: '5 × Rocketdyne F-1',
    relatedMonographIndex: 2,
    relatedMonographLabel: 'Read Exploration Monograph',
    referenceUrl: 'https://www.nasa.gov/mission/apollo-11/',
    referenceLabel: 'NASA Apollo 11 Mission Archive',
    telemetry: [
      { label: 'LIFTOFF THRUST', value: '34.5 MN', accent: 'primary' },
      { label: 'VEHICLE HEIGHT', value: '110.6 m', accent: 'default' },
      { label: 'LUNAR PAYLOAD', value: '48,600 kg', accent: 'default' },
      { label: 'LAUNCH DATE', value: '16 JUL 1969', accent: 'secondary' },
    ],
    milestones: [
      {
        title: 'First Stage Separation',
        status: 'ARCHIVED · T+02:41',
        statusAccent: 'primary',
        description:
          'S-IC accelerated the vehicle to 67 km altitude and 2.38 km/s before clean staging over the Atlantic.',
      },
      {
        title: 'Restored Telemetry Archive',
        status: 'VERIFIED · 2026',
        statusAccent: 'secondary',
        description:
          'Digitized flight director loops and high-speed pad film synchronized to exact mission elapsed timestamps.',
      },
    ],
    enquiryHeadline: 'Access Archival Launch Footage?',
    enquiryCopy:
      'Museums and documentary filmmakers can request restored Apollo 11 telemetry kits and high-resolution screening masters.',
  },
];

export const MONOGRAPHS: MonographItem[] = [
  {
    id: 'black-holes',
    index: 0,
    code: 'MONOGRAPH 01',
    readTime: '18 MIN READ',
    kicker: 'ASTROPHYSICS MONOGRAPH · DR. ELENA VANCE',
    author: 'Dr. Elena Vance',
    published: 'PUBLISHED DEC 2026',
    accent: 'primary',
    shortTitle: 'Mysteries of Black Holes',
    shortSummary: 'Event horizons, Hawking radiation, and interferometric imaging.',
    title: 'Mysteries of Black Holes: Event Horizons & Quantum Information',
    lead: 'Supermassive black holes like Sagittarius A* and M87* represent the most extreme gravitational laboratories in the known universe—regions where general relativity and quantum mechanics collide.',
    image: ASSETS.blackHole,
    imageAlt:
      'Relativistic accretion disk plasma ring curving around the event horizon shadow of supermassive black hole Sagittarius A*',
    primaryTarget: 'Sagittarius A*',
    keyInstrument: 'EHT VLBI Array',
    referenceScale: '4.15M M☉',
    referenceUrl: 'https://eventhorizontelescope.org/',
    referenceLabel: 'Event Horizon Telescope Primary Source',
    paragraphs: [
      'By linking radio observatories across continents into an Earth-sized virtual telescope, astrophysicists resolved the glowing plasma ring orbiting Sagittarius A* at 26,670 light-years away. Polarized light measurements reveal coherent magnetic fields threading the accretion flow, driving relativistic jets outward across thousands of light-years.',
      'At the theoretical boundary—the event horizon—escape velocity exceeds the speed of light. Yet Stephen Hawking demonstrated that quantum vacuum fluctuations near the horizon cause black holes to slowly radiate thermal energy, raising the enduring information paradox now probed through gravitational-wave interferometry.',
      'Next-generation spaceborne VLBI baselines promise to sharpen horizon-scale imaging by an order of magnitude, isolating photon sub-rings that encode exact black hole spin and testing subtle deviations from the Kerr metric.',
    ],
    relatedSpecimenSlug: 'sagittarius-a',
    keyFindings: [
      'Horizon-scale polarized emission confirms ordered helical magnetic fields around Sgr A*.',
      'Stellar orbital tracking and ring diameter agree within 10% of general relativity predictions.',
      'Future multi-band gravitational-wave detections will constrain horizon-area theorems.',
    ],
    citationApa:
      'Vance, E. (2026). Mysteries of Black Holes: Event Horizons & Quantum Information. BEYOND EARTH Original Research Monographs, 01.',
    citationBibtex: `@article{vance2026blackholes,
  title={Mysteries of Black Holes: Event Horizons & Quantum Information},
  author={Vance, Elena},
  journal={BEYOND EARTH Original Research Monographs},
  volume={01},
  year={2026}
}`,
  },
  {
    id: 'extraterrestrial-life',
    index: 1,
    code: 'MONOGRAPH 02',
    readTime: '15 MIN READ',
    kicker: 'ASTROBIOLOGY MONOGRAPH · DR. MARCUS CHEN',
    author: 'Dr. Marcus Chen',
    published: 'PUBLISHED NOV 2026',
    accent: 'secondary',
    shortTitle: 'Possibility of Extraterrestrial Life',
    shortSummary: 'Atmospheric biosignatures on TRAPPIST-1e and Europa.',
    title: 'The Possibility of Extraterrestrial Life: Biosignatures & Ocean Worlds',
    lead: 'With over 5,600 confirmed exoplanets and subsurface oceans confirmed on Europa and Enceladus, the search for life has shifted from speculation to quantitative atmospheric spectroscopy.',
    image: ASSETS.exoplanet,
    imageAlt:
      'Temperate rocky ocean exoplanet TRAPPIST-1e silhouetted against deep space with a cyan atmospheric limb lit by a distant red dwarf star',
    primaryTarget: 'TRAPPIST-1e',
    keyInstrument: 'JWST NIRSpec',
    referenceScale: '40.7 ly',
    referenceUrl: 'https://science.nasa.gov/exoplanets/',
    referenceLabel: 'NASA Exoplanet Exploration Program',
    paragraphs: [
      'Transmission spectroscopy during planetary transits allows astronomers to isolate starlight filtering through distant exoplanet atmospheres. Detecting simultaneous chemical disequilibrium—such as oxygen paired with methane—remains one of the strongest potential indicators of biological metabolism.',
      "Closer to home, tidal heating inside Jupiter's moon Europa maintains a global saltwater ocean beneath kilometers of fractured ice, making plume sampling and ice-penetrating radar key priorities for upcoming astrobiology missions.",
      'Cross-comparing rocky exoplanet atmospheric retention around volatile M-dwarf stars with icy-moon ocean chemistry establishes a dual observational framework for habitability across the coming decade.',
    ],
    relatedSpecimenSlug: 'trappist-1e',
    keyFindings: [
      'Simultaneous O₂/CH₄ disequilibrium provides higher confidence than single-gas detections.',
      'Tidal flexing sustains liquid subsurface oceans well beyond the classical solar snow line.',
      'NIRSpec multi-transit stacking narrows mean molecular weight bounds on TRAPPIST-1e.',
    ],
    citationApa:
      'Chen, M. (2026). The Possibility of Extraterrestrial Life: Biosignatures & Ocean Worlds. BEYOND EARTH Original Research Monographs, 02.',
    citationBibtex: `@article{chen2026astrobiology,
  title={The Possibility of Extraterrestrial Life: Biosignatures & Ocean Worlds},
  author={Chen, Marcus},
  journal={BEYOND EARTH Original Research Monographs},
  volume={02},
  year={2026}
}`,
  },
  {
    id: 'mars-exploration',
    index: 2,
    code: 'MONOGRAPH 03',
    readTime: '14 MIN READ',
    kicker: 'PLANETARY SCIENCE MONOGRAPH · DR. SARA AL-MANSOOR',
    author: 'Dr. Sara Al-Mansoor',
    published: 'PUBLISHED OCT 2026',
    accent: 'tertiary',
    shortTitle: 'Future of Mars Exploration',
    shortSummary: 'In-situ resource utilization, sample return, and habitats.',
    title: 'Future of Mars Exploration: Sample Return & Orbital Habitats',
    lead: "Humanity's next decade on Mars transitions from robotic reconnaissance in Jezero Crater to sample return architecture, oxygen production, and sustainable surface habitats.",
    image: ASSETS.mars,
    imageAlt:
      'Orbital mosaic of Mars Jezero Crater river delta formations showing layered clay and carbonate basins studied by Perseverance',
    primaryTarget: 'Jezero Crater',
    keyInstrument: 'Perseverance & MOXIE',
    referenceScale: '1.52 AU',
    referenceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
    referenceLabel: 'NASA Perseverance Mars 2020 Mission',
    paragraphs: [
      "Core samples cached across Jezero's ancient river delta preserve clay minerals and carbonates formed when liquid water flowed across Mars 3.5 billion years ago. Returning those sealed tubes to terrestrial laboratories will enable isotopic dating and microfossil analysis.",
      'Meanwhile, the MOXIE experiment validated solid-oxide electrolysis of Martian carbon dioxide into breathable oxygen—demonstrating that future crewed missions can manufacture propellant oxidizer directly from the thin Martian atmosphere.',
      'With orbital transfer windows opening every 26 months, upcoming architectures pair nuclear surface power with subsurface ice mining to transition expedition crews from short-stay sorties to permanent research outposts.',
    ],
    relatedSpecimenSlug: 'mars',
    keyFindings: [
      'Jezero delta carbonates preserve high-priority targets for isotopic biosignature dating.',
      'MOXIE generated 122 grams of high-purity oxygen across varied seasonal dust densities.',
      'Closed-loop water recovery and CO₂ reduction cut Earth-launch mass requirements substantially.',
    ],
    citationApa:
      'Al-Mansoor, S. (2026). Future of Mars Exploration: Sample Return & Orbital Habitats. BEYOND EARTH Original Research Monographs, 03.',
    citationBibtex: `@article{almansoor2026mars,
  title={Future of Mars Exploration: Sample Return & Orbital Habitats},
  author={Al-Mansoor, Sara},
  journal={BEYOND EARTH Original Research Monographs},
  volume={03},
  year={2026}
}`,
  },
];

export const DOCUMENTARIES: DocumentaryItem[] = [
  {
    id: 'galaxies-beyond',
    formatLabel: '4K DOCUMENTARY',
    duration: '42 MIN',
    durationSeconds: 2520,
    accent: 'primary',
    title: 'Galaxies Beyond the Milky Way',
    summary: 'Tracing galactic collisions and dark matter halos across the Local Group.',
    actionLabel: 'Request Screening Link',
    enquiryTrack: 'Media & Content Partnerships',
    image: ASSETS.andromeda,
    imageAlt:
      'Deep-field observatory view of Andromeda Galaxy M31 spiral arms and bright galactic core against dark space',
    director: 'Nadia Lindqvist',
    releaseYear: '2026',
    chapters: [
      { time: '00:00', title: 'Mapping the Local Group', note: 'Wide-field surveys linking M31, M33, and dwarf satellites.' },
      { time: '14:20', title: 'Dark Matter Scaffolding', note: 'How rotation curves reveal unseen gravitational wells.' },
      { time: '29:05', title: 'The Four-Billion-Year Merger', note: 'Simulations of stellar orbits during galactic encounters.' },
    ],
  },
  {
    id: 'orbital-suit',
    formatLabel: 'INTERVIEW SERIES',
    duration: '28 MIN',
    durationSeconds: 1680,
    accent: 'secondary',
    title: 'Inside the Orbital Suit',
    summary: 'Commander briefings on extravehicular repairs and microgravity adaptation.',
    actionLabel: 'Book Speaker Session',
    enquiryTrack: 'Events & Webinars',
    image: ASSETS.astronaut,
    imageAlt:
      'Astronaut commander inside an orbital EVA helmet visor reflecting Earth blue horizon glow',
    director: 'David Takahashi',
    releaseYear: '2026',
    chapters: [
      { time: '00:00', title: 'Pre-Breathe Protocol', note: 'Depressurizing from station air into pure oxygen loops.' },
      { time: '10:45', title: 'Airlock Egress', note: 'Thermal contrast management across orbital day and night.' },
      { time: '21:10', title: 'Dexterity Under Pressure', note: 'Glove ergonomics for fine electrical torque procedures.' },
    ],
  },
  {
    id: 'saturn-v',
    formatLabel: 'SHORT FILM',
    duration: '18 MIN',
    durationSeconds: 1080,
    accent: 'tertiary',
    title: 'Ignition: The Saturn V Story',
    summary: 'Restored launch pad telemetry and archival audio from Apollo 11.',
    actionLabel: 'Curriculum Access',
    enquiryTrack: 'Educational Partnerships',
    image: ASSETS.apollo,
    imageAlt:
      'Archival low-angle photograph of the Saturn V rocket lifting off at twilight from Pad 39A',
    director: 'Hannah Brooks',
    releaseYear: '2025',
    chapters: [
      { time: '00:00', title: 'Pad 39A Before Dawn', note: 'Cryogenic fueling sequences and acoustic suppression.' },
      { time: '06:30', title: 'Five F-1 Engines Ignited', note: 'Synchronized hold-down release at 34.5 meganewtons.' },
      { time: '13:15', title: 'Translunar Injection', note: 'Archival Capcom callouts confirming escape trajectory.' },
    ],
  },
];

export const PODCASTS: PodcastEpisode[] = [
  {
    id: 'ep-42',
    episodeLabel: 'EPISODE 42',
    duration: '36 MIN',
    durationSeconds: 2160,
    topic: 'ASTROPHYSICS',
    accent: 'primary',
    title: 'Listening to Gravitational Ripples',
    summary: 'How LIGO and pulsar timing arrays detect colliding supermassive black holes.',
    guest: 'Dr. Elena Vance & Prof. Tomás Herrera',
    actionLabel: 'Syndicate Podcast →',
    enquiryTrack: 'Media & Content Partnerships',
    transcriptSnippet:
      '“When two black holes inspiral billions of light-years away, the strain reaching our interferometers is smaller than a fraction of a proton width—yet the chirp carries their exact mass and spin.”',
  },
  {
    id: 'ep-41',
    episodeLabel: 'EPISODE 41',
    duration: '29 MIN',
    durationSeconds: 1740,
    topic: 'EXOPLANETS',
    accent: 'secondary',
    title: 'Decoding Alien Atmospheres',
    summary: 'Infrared spectroscopy on TRAPPIST-1e and ocean-world habitability.',
    guest: 'Dr. Marcus Chen',
    actionLabel: 'Sponsor Episode →',
    enquiryTrack: 'Advertising & Sponsorships',
    transcriptSnippet:
      '“Every transit gives us a few precious minutes of filtered starlight. By stacking observations across multiple orbits, atmospheric absorption lines finally rise cleanly above stellar noise.”',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt:
      'Which spacecraft is currently operating beyond the heliopause in interstellar space, over 165 AU from Earth?',
    options: [
      { label: 'A', text: 'James Webb Space Telescope', correct: false },
      { label: 'B', text: 'Voyager 1 Interstellar Probe', correct: true },
      { label: 'C', text: 'Perseverance Mars Rover', correct: false },
    ],
    correctFeedback:
      'Verified: Voyager 1 is at 165.4 AU in interstellar space, with a one-way signal lag of 22h 54m.',
    incorrectFeedback:
      'Try again: Voyager 1 is the only probe currently transmitting plasma readings from beyond the heliopause.',
    funFact: '1 AU = 149.6M KM',
  },
  {
    id: 'q2',
    prompt:
      'Which experiment aboard NASA Perseverance demonstrated electrochemical conversion of Martian CO₂ into breathable oxygen?',
    options: [
      { label: 'A', text: 'MOXIE (Mars Oxygen ISRU)', correct: true },
      { label: 'B', text: 'NIRSpec Infrared Array', correct: false },
      { label: 'C', text: 'LIGO Laser Interferometer', correct: false },
    ],
    correctFeedback:
      'Verified: MOXIE produced 122 grams of high-purity oxygen across 16 runs in Jezero Crater.',
    incorrectFeedback:
      'Try again: MOXIE is the Mars Oxygen In-Situ Resource Utilization Experiment aboard Perseverance.',
    funFact: 'MARS ATMOSPHERE = 95% CO₂',
  },
  {
    id: 'q3',
    prompt:
      'How many light-years away is Sagittarius A*, the supermassive black hole at the Milky Way center?',
    options: [
      { label: 'A', text: '40.7 light-years', correct: false },
      { label: 'B', text: '26,670 light-years', correct: true },
      { label: 'C', text: '2.54 million light-years', correct: false },
    ],
    correctFeedback:
      'Verified: Sagittarius A* lies 26,670 light-years from Earth and holds roughly 4.15 million solar masses.',
    incorrectFeedback:
      'Try again: 40.7 ly is TRAPPIST-1e, while 2.54M ly is Andromeda. Sgr A* is 26,670 light-years away.',
    funFact: 'SGR A* MASS = 4.15M M☉',
  },
];

export const ENQUIRY_TRACKS: { id: EnquiryTrack; shortLabel: string; description: string }[] = [
  {
    id: 'Educational Partnerships',
    shortLabel: 'Educational Partnerships',
    description: 'Curriculum kits, classroom quiz packs, and university course access.',
  },
  {
    id: 'Research Collaborations',
    shortLabel: 'Research Collaborations',
    description: 'Telemetry datasets, citation figures, and peer-reviewed briefs.',
  },
  {
    id: 'Media & Content Partnerships',
    shortLabel: 'Media & Content',
    description: 'Documentary screening links, broadcast licensing, and podcast syndication.',
  },
  {
    id: 'Advertising & Sponsorships',
    shortLabel: 'Advertising & Sponsors',
    description: 'Episode underwriting, exhibition support, and editorial sponsorships.',
  },
  {
    id: 'Events & Webinars',
    shortLabel: 'Events & Webinars',
    description: 'Scientist briefings, commander Q&As, and museum talks.',
  },
  {
    id: 'General Enquiries',
    shortLabel: 'General Enquiries',
    description: 'Archive feedback, press contact, and institutional routing.',
  },
];

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
