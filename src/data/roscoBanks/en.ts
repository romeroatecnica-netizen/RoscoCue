import type { LetterBankEntry, TopicId } from '../../types/rosco';

export const EN_BANK: Record<TopicId, LetterBankEntry[]> = {
  general: [
    {
      letter: 'A',
      starts: {
        answer: 'Anchor',
        clue: 'Heavy metal device dropped from a ship to keep it in place.',
        distractors: ['Astrolabe', 'Aftdeck', 'Armature', 'Alidade'],
      },
      contains: {
        answer: 'Compass',
        clue: 'Navigation instrument with a magnetized needle pointing north.',
        distractors: ['Astrolabe', 'Sextant', 'Quadrant', 'Barometer'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Beacon',
        clue: 'Guiding light or signal tower placed on a coast or hill.',
        distractors: ['Bastion', 'Belfry', 'Buoy', 'Bulwark'],
      },
      contains: {
        answer: 'Library',
        clue: 'Building or room holding a curated collection of books.',
        distractors: ['Bookshop', 'Cabinet', 'Bookstore', 'Bureau'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Chronicle',
        clue: 'Factual written account of important historical events in order.',
        distractors: ['Codex', 'Compendium', 'Charter', 'Critique'],
      },
      contains: {
        answer: 'Architect',
        clue: 'Professional who designs buildings and oversees their construction.',
        distractors: ['Contractor', 'Sculptor', 'Mechanic', 'Carpenter'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Dilemma',
        clue: 'Difficult situation forcing a choice between two equal options.',
        distractors: ['Dispute', 'Deadlock', 'Debate', 'Doctrine'],
      },
      contains: {
        answer: 'Meadow',
        clue: 'Open field of grass and wildflowers.',
        distractors: ['Woodland', 'Orchard', 'Paddock', 'Hedgerow'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Echo',
        clue: 'Sound heard again after bouncing off a distant surface.',
        distractors: ['Encore', 'Elegy', 'Emblem', 'Effect'],
      },
      contains: {
        answer: 'Lantern',
        clue: 'Portable lamp enclosed in a protective glass frame.',
        distractors: ['Candle', 'Sconce', 'Chandelier', 'Flare'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fable',
        clue: 'Short moral story, often featuring talking animals.',
        distractors: ['Folklore', 'Fiction', 'Fantasy', 'Farce'],
      },
      contains: {
        answer: 'Saffron',
        clue: 'Crimson spice harvested from crocus flowers, prized in cooking.',
        distractors: ['Fennel', 'Fenugreek', 'Safflower', 'Sassafras'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Gazette',
        clue: 'Official journal or newspaper publishing public notices.',
        distractors: ['Glossary', 'Guidebook', 'Grafitti', 'Gallery'],
      },
      contains: {
        answer: 'Origami',
        clue: 'Japanese art of folding paper into decorative shapes.',
        distractors: ['Calligraphy', 'Engraving', 'Filigree', 'Glasswork'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Harbor',
        clue: 'Sheltered stretch of water where ships dock safely.',
        distractors: ['Haven', 'Headland', 'Helm', 'Hull'],
      },
      contains: {
        answer: 'Rhythm',
        clue: 'Repeated pattern of beats or movement in music and poetry.',
        distractors: ['Harmony', 'Chorus', 'Chord', 'Phrase'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Idiom',
        clue: 'Common expression whose figurative meaning differs from its literal words.',
        distractors: ['Irony', 'Index', 'Inference', 'Inscription'],
      },
      contains: {
        answer: 'Mosaic',
        clue: 'Picture or pattern made by arranging small colored tiles or glass.',
        distractors: ['Stained', 'Painting', 'Miniature', 'Relief'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Jigsaw',
        clue: 'Interlocking puzzle cut into irregularly shaped pieces.',
        distractors: ['Jumble', 'Journal', 'Joust', 'Junction'],
      },
      contains: {
        answer: 'Trajectory',
        clue: 'Curved path followed by an object moving through space.',
        distractors: ['Journey', 'Project', 'Junction', 'Projection'],
      },
    },
    {
      letter: 'K',
      starts: {
        answer: 'Keystone',
        clue: 'Central wedge-shaped stone locking an arch together.',
        distractors: ['Keep', 'Kernel', 'Kiln', 'Knoll'],
      },
      contains: {
        answer: 'Bookmark',
        clue: 'Strip of card or ribbon placed between pages to save a spot.',
        distractors: ['Notebook', 'Sketchbook', 'Marker', 'Pocket'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Labyrinth',
        clue: 'Intricate network of winding passages and blind alleys.',
        distractors: ['Lattice', 'Ledge', 'Loft', 'Landing'],
      },
      contains: {
        answer: 'Sculpture',
        clue: 'Three-dimensional artwork carved in stone, wood, or cast in metal.',
        distractors: ['Gallery', 'Collage', 'Modeling', 'Relief'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Manuscript',
        clue: 'Book or document written by hand before printing.',
        distractors: ['Manual', 'Memoir', 'Missive', 'Monograph'],
      },
      contains: {
        answer: 'Pendulum',
        clue: 'Suspended weight swinging freely back and forth under gravity.',
        distractors: ['Metronome', 'Mechanism', 'Compass', 'Hammer'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Nomad',
        clue: 'Member of a community moving seasonally without a fixed home.',
        distractors: ['Native', 'Novice', 'Notary', 'Navigator'],
      },
      contains: {
        answer: 'Sonnet',
        clue: 'Fourteen-line poem with a formal rhyme scheme.',
        distractors: ['Stanza', 'Anthem', 'Refrain', 'Quatrain'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Orchard',
        clue: 'Enclosed piece of land planted with fruit or nut trees.',
        distractors: ['Outpost', 'Oasis', 'Overlook', 'Outcrop'],
      },
      contains: {
        answer: 'Symphony',
        clue: 'Extended musical composition for a full orchestra.',
        distractors: ['Concerto', 'Sonata', 'Oratorio', 'Overture'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Paradox',
        clue: 'Statement that appears self-contradictory yet reveals a deeper truth.',
        distractors: ['Parable', 'Premise', 'Postulate', 'Proverb'],
      },
      contains: {
        answer: 'Tapestry',
        clue: 'Heavy handwoven textile depicting scenes, hung on walls.',
        distractors: ['Painting', 'Drapery', 'Carpet', 'Parchment'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quarry',
        clue: 'Open excavation site where stone or slate is extracted.',
        distractors: ['Quay', 'Quadrant', 'Quagmire', 'Quarter'],
      },
      contains: {
        answer: 'Bouquet',
        clue: 'Attractively arranged bunch of cut flowers.',
        distractors: ['Plaque', 'Antiques', 'Boutique', 'Banquet'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Riddle',
        clue: 'Cleverly phrased question posed as a guessing game.',
        distractors: ['Rhetoric', 'Recital', 'Rebus', 'Report'],
      },
      contains: {
        answer: 'Umbrella',
        clue: 'Folding canopy carried to shield against rain or sun.',
        distractors: ['Parasol', 'Raincoat', 'Overcoat', 'Tarpaulin'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Sundial',
        clue: 'Timekeeping device using a shadow cast by sunlight.',
        distractors: ['Sextant', 'Stopwatch', 'Sandglass', 'Spyglass'],
      },
      contains: {
        answer: 'Whistle',
        clue: 'Small wind instrument producing a sharp, clear tone.',
        distractors: ['Bassoon', 'Saxophone', 'Castanets', 'Sousaphone'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Treasure',
        clue: 'Collection of gold, jewels, or highly valued objects.',
        distractors: ['Tribute', 'Trophy', 'Trinket', 'Token'],
      },
      contains: {
        answer: 'Palette',
        clue: 'Thin board on which a painter mixes colors.',
        distractors: ['Spatula', 'Tablet', 'Sketchpad', 'Paintbrush'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Utopia',
        clue: 'Imagined society possessing near-perfect laws and harmony.',
        distractors: ['Union', 'Usage', 'Utterance', 'Unity'],
      },
      contains: {
        answer: 'Silhouette',
        clue: 'Dark outline of a person or object against a bright background.',
        distractors: ['Contour', 'Sculpture', 'Figure', 'Caricature'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Vanguard',
        clue: 'Foremost group leading new ideas or movements.',
        distractors: ['Venture', 'Verdict', 'Virtue', 'Vocation'],
      },
      contains: {
        answer: 'Festival',
        clue: 'Organized series of cultural events, music, or celebrations.',
        distractors: ['Carnival', 'Revival', 'Event', 'Vaudeville'],
      },
    },
    {
      letter: 'W',
      starts: {
        answer: 'Warden',
        clue: 'Official responsible for supervising a park, college, or facility.',
        distractors: ['Watchman', 'Warrant', 'Wayfarer', 'Weaver'],
      },
      contains: {
        answer: 'Typewriter',
        clue: 'Mechanical machine with keys for printing characters on paper.',
        distractors: ['Wordbook', 'Software', 'Paperwork', 'Stopwatch'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xylophone',
        clue: 'Percussion instrument with tuned wooden bars struck by mallets.',
        distractors: ['Xylograph', 'Xenolith', 'Xerox', 'Xylem'],
      },
      contains: {
        answer: 'Syntax',
        clue: 'Rules governing how words combine to form sentences.',
        distractors: ['Lexicon', 'Context', 'Text', 'Index'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yacht',
        clue: 'Medium-sized sailing or motor vessel used for cruising or racing.',
        distractors: ['Yawl', 'Yardarm', 'Yeoman', 'Yoke'],
      },
      contains: {
        answer: 'Mystery',
        clue: 'Something difficult to explain, or a detective story.',
        distractors: ['Fantasy', 'Allegory', 'Mythology', 'Parody'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zenith',
        clue: 'Point in the sky directly overhead, or peak of success.',
        distractors: ['Zodiac', 'Zephyr', 'Zone', 'Zigzag'],
      },
      contains: {
        answer: 'Horizon',
        clue: 'Apparent line where the earth or sea meets the sky.',
        distractors: ['Zenith', 'Azimuth', 'Breeze', 'Haze'],
      },
    },
  ],
  science: [
    {
      letter: 'A',
      starts: {
        answer: 'Atom',
        clue: 'Smallest unit of a chemical element retaining its properties.',
        distractors: ['Anion', 'Allotrope', 'Ampere', 'Aerosol'],
      },
      contains: {
        answer: 'Catalyst',
        clue: 'Substance that speeds up a chemical reaction without being consumed.',
        distractors: ['Reactant', 'Substrate', 'Alkaloid', 'Stabilizer'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Barometer',
        clue: 'Instrument used to measure atmospheric pressure.',
        distractors: ['Balance', 'Bolometer', 'Burette', 'Bathymeter'],
      },
      contains: {
        answer: 'Nebula',
        clue: 'Giant interstellar cloud of dust and glowing gas.',
        distractors: ['Orbit', 'Binary', 'Observatory', 'Lobe'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Chlorophyll',
        clue: 'Green pigment allowing plants to absorb light for photosynthesis.',
        distractors: ['Cellulose', 'Cytoplasm', 'Chromosome', 'Cuticle'],
      },
      contains: {
        answer: 'Electron',
        clue: 'Negatively charged subatomic particle orbiting a nucleus.',
        distractors: ['Nucleus', 'Particle', 'Charge', 'Nucleon'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Density',
        clue: 'Mass per unit volume of a substance.',
        distractors: ['Diffusion', 'Dilation', 'Ductility', 'Dispersion'],
      },
      contains: {
        answer: 'Hydrogen',
        clue: 'Lightest and most abundant chemical element in the universe.',
        distractors: ['Sodium', 'Iodine', 'Dioxide', 'Palladium'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Entropy',
        clue: 'Thermodynamic measure of disorder or randomness in a system.',
        distractors: ['Enthalpy', 'Energy', 'Elasticity', 'Emission'],
      },
      contains: {
        answer: 'Genome',
        clue: 'Complete set of genetic material present in an organism.',
        distractors: ['Allele', 'Gene', 'Enzyme', 'Protein'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fossil',
        clue: 'Preserved trace or remains of an ancient organism in rock.',
        distractors: ['Feldspar', 'Fault', 'Fissure', 'Fragment'],
      },
      contains: {
        answer: 'Refraction',
        clue: 'Bending of light waves when passing between different media.',
        distractors: ['Reflection', 'Diffraction', 'Interference', 'Fluorescence'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Gravity',
        clue: 'Fundamental force attracting objects with mass toward one another.',
        distractors: ['Gradient', 'Gyroscope', 'Galvanism', 'Graviton'],
      },
      contains: {
        answer: 'Magnet',
        clue: 'Object producing a field that attracts iron and steel.',
        distractors: ['Generator', 'Galvanometer', 'Charge', 'Voltage'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Helium',
        clue: 'Light noble gas used in balloons and cooling MRI magnets.',
        distractors: ['Hydrogen', 'Hafnium', 'Holmium', 'Halogen'],
      },
      contains: {
        answer: 'Photosynthesis',
        clue: 'Process by which plants convert sunlight into chemical energy.',
        distractors: ['Chemosynthesis', 'Chlorophyll', 'Hydration', 'Phosphorus'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Isotope',
        clue: 'Variant of an element with a different number of neutrons.',
        distractors: ['Isomer', 'Ion', 'Inertia', 'Isotherm'],
      },
      contains: {
        answer: 'Kinetic',
        clue: 'Type of energy possessed by an object due to its motion.',
        distractors: ['Potential', 'Electric', 'Elastic', 'Magnetic'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Joule',
        clue: 'SI unit of energy or mechanical work.',
        distractors: ['Jet', 'Junction', 'Jolt', 'Javelin'],
      },
      contains: {
        answer: 'Jupiter',
        clue: 'Largest planet in our Solar System, famed for its Great Red Spot.',
        distractors: ['Trajectory', 'Conjunction', 'Object', 'Major'],
      },
    },
    {
      letter: 'K',
      starts: {
        answer: 'Kelvin',
        clue: 'Absolute temperature scale starting at zero thermal energy.',
        distractors: ['Kilogram', 'Krypton', 'Kinematics', 'Ketone'],
      },
      contains: {
        answer: 'Spark',
        clue: 'Brief electrical discharge jumping across an air gap.',
        distractors: ['Shock', 'Streak', 'Kinetic', 'Work'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Laser',
        clue: 'Device emitting a narrow, coherent beam of focused light.',
        distractors: ['Lens', 'Lumen', 'Lattice', 'Lithium'],
      },
      contains: {
        answer: 'Molecule',
        clue: 'Group of two or more atoms chemically bonded together.',
        distractors: ['Particle', 'Polymer', 'Cell', 'Nucleus'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Mitosis',
        clue: 'Cell division producing two genetically identical daughter cells.',
        distractors: ['Meiosis', 'Mutation', 'Metabolism', 'Morphology'],
      },
      contains: {
        answer: 'Thermometer',
        clue: 'Instrument calibrated to measure temperature.',
        distractors: ['Barometer', 'Manometer', 'Hygrometer', 'Calorimeter'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Neutron',
        clue: 'Uncharged particle located inside an atomic nucleus.',
        distractors: ['Nucleus', 'Nucleotide', 'Neon', 'Nebula'],
      },
      contains: {
        answer: 'Synapse',
        clue: 'Microscopic junction across which two neurons transmit signals.',
        distractors: ['Neuron', 'Axon', 'Myelin', 'Dendrite'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Osmosis',
        clue: 'Movement of water across a semipermeable membrane.',
        distractors: ['Oxidation', 'Orbit', 'Oscillation', 'Ozone'],
      },
      contains: {
        answer: 'Photon',
        clue: 'Elementary particle representing a quantum of light.',
        distractors: ['Proton', 'Electron', 'Neutron', 'Boson'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Plasma',
        clue: 'Ionized fourth state of matter found in stars and lightning.',
        distractors: ['Polymer', 'Proton', 'Potential', 'Pressure'],
      },
      contains: {
        answer: 'Spectrum',
        clue: 'Band of colors produced when white light separates through a prism.',
        distractors: ['Prism', 'Dispersion', 'Optics', 'Amplitude'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quasar',
        clue: 'Extremely luminous active galactic core powered by a black hole.',
        distractors: ['Quark', 'Quantum', 'Quartz', 'Quenching'],
      },
      contains: {
        answer: 'Frequency',
        clue: 'Number of wave cycles passing a point per second.',
        distractors: ['Torque', 'Quantum', 'Equilibrium', 'Quantity'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Radiation',
        clue: 'Emission of energy as electromagnetic waves or moving particles.',
        distractors: ['Refraction', 'Resonance', 'Reaction', 'Reflection'],
      },
      contains: {
        answer: 'Orbit',
        clue: 'Curved gravitational path of a planet or satellite around another body.',
        distractors: ['Rotation', 'Gravity', 'Trajectory', 'Perigee'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Solstice',
        clue: 'Biannual astronomical event with the longest or shortest day.',
        distractors: ['Synapse', 'Sublimation', 'Supernova', 'Spectrum'],
      },
      contains: {
        answer: 'Telescope',
        clue: 'Optical instrument designed to observe distant celestial objects.',
        distractors: ['Microscope', 'Spectrometer', 'Periscope', 'Sextant'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Turbine',
        clue: 'Rotary engine extracting energy from a flowing fluid or gas.',
        distractors: ['Transistor', 'Transformer', 'Thermostat', 'Torque'],
      },
      contains: {
        answer: 'Battery',
        clue: 'Electrochemical cell storing energy for electrical devices.',
        distractors: ['Cathode', 'Capacitor', 'Alternator', 'Resistor'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Uranium',
        clue: 'Dense radioactive element used as fuel in nuclear reactors.',
        distractors: ['Uranus', 'Urea', 'Ultraviolet', 'Umbra'],
      },
      contains: {
        answer: 'Vacuum',
        clue: 'Space entirely devoid of matter and air pressure.',
        distractors: ['Fluid', 'Medium', 'Volume', 'Nucleus'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Velocity',
        clue: 'Speed of an object measured together with its direction.',
        distractors: ['Viscosity', 'Voltage', 'Variance', 'Vector'],
      },
      contains: {
        answer: 'Evolution',
        clue: 'Gradual biological change in species over successive generations.',
        distractors: ['Variation', 'Survival', 'Division', 'Conservation'],
      },
    },
    {
      letter: 'W',
      starts: {
        answer: 'Wavelength',
        clue: 'Distance between two consecutive crests of a wave.',
        distractors: ['Wattage', 'Weight', 'Work', 'Wavefront'],
      },
      contains: {
        answer: 'Newton',
        clue: 'SI unit of force named after the author of Principia.',
        distractors: ['Watt', 'Power', 'Kilowatt', 'Weber'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xenon',
        clue: 'Heavy noble gas used in ion thrusters and bright camera flashes.',
        distractors: ['Xylem', 'Xylose', 'Xerophyte', 'Xanthophyll'],
      },
      contains: {
        answer: 'Oxygen',
        clue: 'Essential gas making up about 21 percent of Earth’s atmosphere.',
        distractors: ['Oxide', 'Hexane', 'Dioxide', 'Xenon'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yeast',
        clue: 'Single-celled fungus used in fermentation and baking.',
        distractors: ['Yttrium', 'Yield', 'Yolk', 'Yew'],
      },
      contains: {
        answer: 'Polymer',
        clue: 'Large molecule built from repeating structural units.',
        distractors: ['Catalyst', 'Enzyme', 'Crystal', 'Alloy'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zygote',
        clue: 'Initial cell formed when two gametes unite.',
        distractors: ['Zinc', 'Zircon', 'Zone', 'Zoology'],
      },
      contains: {
        answer: 'Ozone',
        clue: 'Three-atom oxygen molecule shielding Earth from UV rays.',
        distractors: ['Benzene', 'Quartz', 'Ionize', 'Enzyme'],
      },
    },
  ],
  geography: [
    {
      letter: 'A',
      starts: {
        answer: 'Archipelago',
        clue: 'Chain or cluster of islands grouped together in a sea.',
        distractors: ['Atoll', 'Alluvium', 'Altiplano', 'Aquifer'],
      },
      contains: {
        answer: 'Sahara',
        clue: 'Largest hot desert on Earth, spanning North Africa.',
        distractors: ['Atacama', 'Kalahari', 'Arabia', 'Patagonia'],
      },
    },
    {
      letter: 'B',
      starts: {
        answer: 'Basin',
        clue: 'Low-lying area drained by a river and its tributaries.',
        distractors: ['Bay', 'Bluff', 'Butte', 'Biome'],
      },
      contains: {
        answer: 'Istanbul',
        clue: 'Transcontinental city straddling the Bosphorus strait.',
        distractors: ['Beirut', 'Baku', 'Baghdad', 'Bern'],
      },
    },
    {
      letter: 'C',
      starts: {
        answer: 'Canyon',
        clue: 'Deep gorge with steep rocky walls carved by a river.',
        distractors: ['Cape', 'Caldera', 'Chasm', 'Coastline'],
      },
      contains: {
        answer: 'Tropic',
        clue: 'Parallel of latitude marking the northern or southern limit of overhead sun.',
        distractors: ['Arctic', 'Circle', 'Antarctic', 'Ocean'],
      },
    },
    {
      letter: 'D',
      starts: {
        answer: 'Delta',
        clue: 'Triangular landform deposited by sediment at a river’s mouth.',
        distractors: ['Dune', 'Divide', 'Depression', 'Drift'],
      },
      contains: {
        answer: 'Andes',
        clue: 'Longest continental mountain range, running along South America.',
        distractors: ['Cascades', 'Adirondacks', 'Dolomites', 'Sudetes'],
      },
    },
    {
      letter: 'E',
      starts: {
        answer: 'Estuary',
        clue: 'Tidal mouth of a large river where fresh water meets the sea.',
        distractors: ['Escarpment', 'Elevation', 'Enclave', 'Equinox'],
      },
      contains: {
        answer: 'Mediterranean',
        clue: 'Sea bounded by southern Europe, North Africa, and western Asia.',
        distractors: ['Aegean', 'Red Sea', 'Caribbean', 'Bering'],
      },
    },
    {
      letter: 'F',
      starts: {
        answer: 'Fjord',
        clue: 'Long, narrow sea inlet flanked by steep cliffs carved by glaciers.',
        distractors: ['Floodplain', 'Foothill', 'Fault', 'Firth'],
      },
      contains: {
        answer: 'Pacific',
        clue: 'Largest and deepest ocean on Earth.',
        distractors: ['Gulf', 'Reef', 'Fjord', 'Shelf'],
      },
    },
    {
      letter: 'G',
      starts: {
        answer: 'Glacier',
        clue: 'Slow-moving river of dense, centuries-old compressed ice.',
        distractors: ['Geyser', 'Gorge', 'Gulf', 'Grassland'],
      },
      contains: {
        answer: 'Maghreb',
        clue: 'Region of northwestern Africa including Morocco, Algeria, and Tunisia.',
        distractors: ['Congo', 'Guinea', 'Angola', 'Senegal'],
      },
    },
    {
      letter: 'H',
      starts: {
        answer: 'Hemisphere',
        clue: 'Half of the terrestrial globe divided by the Equator or Prime Meridian.',
        distractors: ['Highland', 'Headland', 'Horizon', 'Habitat'],
      },
      contains: {
        answer: 'Himalayas',
        clue: 'Asian mountain range containing Mount Everest.',
        distractors: ['Appalachians', 'Carpathians', 'Hindu Kush', 'Tian Shan'],
      },
    },
    {
      letter: 'I',
      starts: {
        answer: 'Isthmus',
        clue: 'Narrow strip of land connecting two larger landmasses across water.',
        distractors: ['Island', 'Inlet', 'Iceberg', 'Islet'],
      },
      contains: {
        answer: 'Peninsula',
        clue: 'Landmass surrounded by water on three sides.',
        distractors: ['Island', 'Archipelago', 'Mainland', 'Coastline'],
      },
    },
    {
      letter: 'J',
      starts: {
        answer: 'Jungle',
        clue: 'Dense tropical forest tangled with lush vegetation.',
        distractors: ['Jetstream', 'Juncture', 'Jetty', 'Jurassic'],
      },
      contains: {
        answer: 'Kilimanjaro',
        clue: 'Highest mountain peak in Africa, located in Tanzania.',
        distractors: ['Fuji', 'Jura', 'Tajumulco', 'Jabal'],
      },
    },
    {
      letter: 'K',
      starts: {
        answer: 'Karst',
        clue: 'Limestone landscape marked by caves, sinkholes, and underground streams.',
        distractors: ['Knoll', 'Kettle', 'Kingdom', 'Key'],
      },
      contains: {
        answer: 'Reykjavik',
        clue: 'World’s northernmost capital of a sovereign state, in Iceland.',
        distractors: ['Helsinki', 'Stockholm', 'Minsk', 'Kiev'],
      },
    },
    {
      letter: 'L',
      starts: {
        answer: 'Lagoon',
        clue: 'Shallow body of coastal water separated from the sea by a reef or bar.',
        distractors: ['Lowland', 'Latitude', 'Littoral', 'Landmass'],
      },
      contains: {
        answer: 'Atlas',
        clue: 'Mountain range stretching across Morocco, Algeria, and Tunisia, or a book of maps.',
        distractors: ['Alps', 'Urals', 'Balkans', 'Appalachian'],
      },
    },
    {
      letter: 'M',
      starts: {
        answer: 'Meridian',
        clue: 'Line of longitude running from the North Pole to the South Pole.',
        distractors: ['Meander', 'Mesa', 'Moraine', 'Monsoon'],
      },
      contains: {
        answer: 'Amazon',
        clue: 'South American river carrying the greatest volume of water on Earth.',
        distractors: ['Mississippi', 'Mekong', 'Missouri', 'Murray'],
      },
    },
    {
      letter: 'N',
      starts: {
        answer: 'Nile',
        clue: 'Historic African river flowing northward into the Mediterranean.',
        distractors: ['Niger', 'Narrows', 'Neck', 'Node'],
      },
      contains: {
        answer: 'Savanna',
        clue: 'Grassy tropical plain dotted with scattered trees.',
        distractors: ['Tundra', 'Canyon', 'Wetland', 'Basin'],
      },
    },
    {
      letter: 'O',
      starts: {
        answer: 'Oasis',
        clue: 'Fertile green spot in a desert fed by an underground spring.',
        distractors: ['Ocean', 'Outcrop', 'Outwash', 'Orient'],
      },
      contains: {
        answer: 'Volcano',
        clue: 'Rupture in Earth’s crust through which lava and ash erupt.',
        distractors: ['Canyon', 'Fjord', 'Outcrop', 'Atoll'],
      },
    },
    {
      letter: 'P',
      starts: {
        answer: 'Plateau',
        clue: 'Elevated area of relatively flat terrain.',
        distractors: ['Plain', 'Peninsula', 'Prairie', 'Piedmont'],
      },
      contains: {
        answer: 'Steppe',
        clue: 'Vast, treeless temperate grassland stretching across Eurasia.',
        distractors: ['Pampas', 'Prairie', 'Plateau', 'Slope'],
      },
    },
    {
      letter: 'Q',
      starts: {
        answer: 'Quito',
        clue: 'High-altitude Andean capital city of Ecuador.',
        distractors: ['Quebec', 'Queretaro', 'Qingdao', 'Queenstown'],
      },
      contains: {
        answer: 'Equator',
        clue: 'Imaginary line at zero degrees latitude dividing Earth into two hemispheres.',
        distractors: ['Albuquerque', 'Mozambique', 'Iraq', 'Arequipa'],
      },
    },
    {
      letter: 'R',
      starts: {
        answer: 'Rift',
        clue: 'Large geological valley formed where tectonic plates pull apart.',
        distractors: ['Ridge', 'Reef', 'Ravine', 'Riverbed'],
      },
      contains: {
        answer: 'Tundra',
        clue: 'Cold treeless biome with permanently frozen subsoil.',
        distractors: ['Prairie', 'Desert', 'Rainforest', 'Grassland'],
      },
    },
    {
      letter: 'S',
      starts: {
        answer: 'Strait',
        clue: 'Narrow navigable waterway connecting two larger seas.',
        distractors: ['Sound', 'Shoal', 'Savanna', 'Steppe'],
      },
      contains: {
        answer: 'Monsoon',
        clue: 'Seasonal prevailing wind bringing heavy rains to South Asia.',
        distractors: ['Tradewinds', 'Sirocco', 'Mistral', 'Cyclones'],
      },
    },
    {
      letter: 'T',
      starts: {
        answer: 'Taiga',
        clue: 'Subarctic coniferous forest biome spanning northern Eurasia and Canada.',
        distractors: ['Tundra', 'Tributary', 'Tropic', 'Trench'],
      },
      contains: {
        answer: 'Atoll',
        clue: 'Ring-shaped coral island enclosing a central lagoon.',
        distractors: ['Islet', 'Estuary', 'Delta', 'Strait'],
      },
    },
    {
      letter: 'U',
      starts: {
        answer: 'Urals',
        clue: 'Mountain chain forming the traditional boundary between Europe and Asia.',
        distractors: ['Upland', 'Uruguay', 'Ukraine', 'Ushuaia'],
      },
      contains: {
        answer: 'Danube',
        clue: 'European river flowing through ten countries from Germany to the Black Sea.',
        distractors: ['Euphrates', 'Missouri', 'Columbia', 'Hudson'],
      },
    },
    {
      letter: 'V',
      starts: {
        answer: 'Valley',
        clue: 'Low area nestled between hills or mountains, often with a river.',
        distractors: ['Vale', 'Volcano', 'Veld', 'Verge'],
      },
      contains: {
        answer: 'Everest',
        clue: 'Earth’s highest mountain above sea level.',
        distractors: ['Vesuvius', 'Cervino', 'Vinson', 'Volcano'],
      },
    },
    {
      letter: 'W',
      starts: {
        answer: 'Watershed',
        clue: 'Area of land draining all rainfall into a common river or bay.',
        distractors: ['Wetland', 'Waterfall', 'Waterway', 'Wilderness'],
      },
      contains: {
        answer: 'Norway',
        clue: 'Nordic country famous for its deep Atlantic fjords.',
        distractors: ['Sweden', 'Switzerland', 'Taiwan', 'New Zealand'],
      },
    },
    {
      letter: 'X',
      starts: {
        answer: 'Xingu',
        clue: 'Major Brazilian tributary flowing northward into the Amazon River.',
        distractors: ['Xiamen', 'Xalapa', 'Xanthi', 'Xochimilco'],
      },
      contains: {
        answer: 'Mexico',
        clue: 'North American nation home to Tenochtitlan and Chichen Itza.',
        distractors: ['Texas', 'Luxembourg', 'Alexandria', 'Oaxaca'],
      },
    },
    {
      letter: 'Y',
      starts: {
        answer: 'Yukon',
        clue: 'Major northwestern North American river and Canadian territory.',
        distractors: ['Yucatan', 'Yangtze', 'Yemen', 'Yellowstone'],
      },
      contains: {
        answer: 'Pyrenees',
        clue: 'Mountain range forming the natural border between Spain and France.',
        distractors: ['Himalayas', 'Rocky', 'Allegheny', 'Uruguay'],
      },
    },
    {
      letter: 'Z',
      starts: {
        answer: 'Zambezi',
        clue: 'Southern African river famous for Victoria Falls.',
        distractors: ['Zaire', 'Zurich', 'Zanzibar', 'Zagros'],
      },
      contains: {
        answer: 'Brazil',
        clue: 'Largest country in South America by area and population.',
        distractors: ['Venezuela', 'Belize', 'Zambia', 'Kazakhstan'],
      },
    },
  ],
};
