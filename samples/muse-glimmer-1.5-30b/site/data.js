/* Codename word pools. Fictional generator data only — not real NSA programs. */
window.CODENAME_DATA = {
  types: [
    { id: "PROGRAM",   label: "Program",   hint: "A large, long-running collection effort" },
    { id: "OPERATION", label: "Operation", hint: "A discrete, time-bound mission" },
    { id: "DEVICE",    label: "Device",    hint: "Hardware, implant, or collection platform" },
    { id: "PERSONA",   label: "Persona",   hint: "A cover identity or online alias" },
    { id: "PROJECT",   label: "Project",   hint: "A research or development effort" },
    { id: "FACILITY",  label: "Facility",  hint: "A site, station, or compound" },
    { id: "ANY",       label: "Any",       hint: "Random type" }
  ],
  domains: [
    "SIGINT", "CYBER OPERATIONS", "HUMINT", "GEOINT",
    "MASINT", "IMINT", "ECHELON-LIKE COLLECTION", "TARGETING", "ANALYSIS"
  ],
  classifications: [
    "TOP SECRET // SCI", "TOP SECRET // NOFORN", "SECRET // NOFORN",
    "TOP SECRET // SI", "SECRET", "UNCLASSIFIED // FOUO"
  ],
  statuses: ["ACTIVE", "DORMANT", "DECOMMISSIONED", "UNDER REVIEW", "STATUS CLASSIFIED", "LEGACY"],

  animals: ["FALCON","WOLF","PANTHER","COBRA","VIPER","RAVEN","HAWK","OWL","LYNX","JAGUAR",
    "PUMA","BEAR","BISON","STALLION","EAGLE","CONDOR","VULTURE","SHARK","ORCA","LEOPARD",
    "TIGER","LION","CHEETAH","GORILLA","HYENA","JACKAL","SCORPION","MANTIS","TARANTULA",
    "CHAMELEON","COUGAR","OCELOT","SERVAL","GAZELLE","MOOSE","BISON","HORNET","WASP",
    "LOCUST","CICADA","QUETZAL","KESTREL","OSPREY","KESTREL","PEREGRINE","HOUND","MASTIFF",
    "DOBERMAN","RAPTOR","WYVERN","BASILISK","CHIMERA","HYDRA","PEGASUS","UNICORN","DRAGON",
    "PHOENIX","GRYPHON","MINOTAUR","SHEEPDOG","SQUID","OCTOPUS","KRAKEN","MAMMOTH","TIGER",
    "TAPIR","QUOKKA","PLATYPUS","ANTEATER","PORCUPINE","BADGER","OTTER","BEAVER","RACCOON"],

  myth: ["ARES","ATHENA","ZEUS","HADES","ODIN","THOR","FREYA","LOKI","APOLLO","ARTEMIS",
    "HERCULES","ORION","SATURN","MARS","VENUS","NEPTUNE","PLUTO","JANUS","MORPHEUS","NYX",
    "ECHO","PANDORA","TALOS","CERBERUS","ARGUS","ATLAS","PROMETHEUS","IAPETUS","THESEUS",
    "PERSEUS","MEDUSA","ARGUS","SORCERER","AEGIR","SKADI","SIGYN","BRUNHILD","FENRIR","JORMUNGAND",
    "HEL","BALDR","VISHNU","SHIVA","KALI","ANUBIS","ISIS","OSIRIS","RA","HORUS","THOTH",
    "ZEUS","APOLLO","ARTEMIS","PERSEPHONE","DEMETER","HEPHAESTUS","ARES","POSEIDON"],

  celestial: ["NOVA","COMET","ECLIPSE","ORBIT","LUNAR","SOLAR","STELLAR","AURORA","ZENITH",
    "NEBULA","QUASAR","PULSAR","COSMOS","ECLIPSE","PERIHELION","APOGEE","ZENITH","NADIR",
    "SOLSTICE","EQUINOX","TWILIGHT","DAYBREAK","STARLIGHT","MOONLIGHT","SUNRISE","MIDNIGHT",
    "DUSK","DAWN","HALO","CORONA","APEX","VELOCITY","MASS","GRAVITY","INERTIA","IMPULSE"],

  minerals: ["IRON","STEEL","TITANIUM","OBSIDIAN","OSMIUM","PLATINUM","COPPER","LEAD","SILICON",
    "CARBON","DIAMOND","RUBY","SAPPHIRE","EMERALD","TOPAZ","JADE","ONYX","QUARTZ","MAGNET",
    "CHROME","NICKEL","ALLOY","BRASS","BRONZE","COBALT","URANIUM","THORIUM","PLUTONIUM",
    "GRAPHITE","BERYLLIUM","ZIRCONIUM","MONAZITE","VANADIUM","TUNGSTEN","MOLYBDENUM","PALLADIUM"],

  nature: ["THUNDER","LIGHTNING","STORM","TEMPEST","MONSOON","CYCLONE","HURRICANE","TSUNAMI",
    "AVALANCHE","BLIZZARD","TUNDRA","DESERT","SAVANNA","JUNGLE","TEMPEST","FLOOD","ERUPTION",
    "QUAKE","EMBER","PYRE","FROST","RIME","HAZE","MIST","FOG","SHADOW","ECHO","RIVER","OCEAN",
    "ABYSS","DELTA","CANYON","SUMMIT","PEAK","VALLEY","MEADOW","FOREST","MARSH","TIDE","CURRENT"],

  tech: ["SPEAR","SWORD","DAGGER","BOLT","ARROW","MISSILE","ROCKET","LASER","RADAR","SENSOR",
    "DRONE","SATELLITE","CIPHER","CODE","SIGNAL","SPECTRUM","FREQUENCY","PROTOCOL","FIREWALL",
    "ENCRYPT","DECRYPT","PULSE","WAVE","BEACON","RELAY","NODE","ARRAY","GRID","VECTOR","CIPHER",
    "KEY","LOCK","VAULT","CHIP","CIRCUIT","TERMINAL","SERVER","PROXY","SHARD","TOKEN"],

  adjectives: ["SILENT","IRON","DARK","CRIMSON","GHOST","SHADOW","STEEL","GLASS","MIDNIGHT",
    "SILVER","GOLDEN","BLACK","WHITE","HIDDEN","SECRET","INVISIBLE","ETERNAL","INFINITE",
    "QUANTUM","DIGITAL","ELECTRIC","SOLAR","LUNAR","HOLLOW","BROKEN","BURNING","FROZEN",
    "VEILED","MASKED","UNSEEN","UNHEARD","REMOTELY","DEEP","HIGH","LONG","FIRST","LAST",
    "FIFTY","NINTH","TENTH","ZERO","ALPHA","OMEGA","BETA","GAMMA","DELTA","ZETA"],

  nouns: ["HARBOR","GATE","BRIDGE","LANTERN","ANCHOR","BEACON","FORTRESS","CITADEL","VAULT",
    "ARCHIVE","LEDGER","THRESHOLD","CROSSROADS","FRONTIER","SANCTUARY","REFUGE","HARROW",
    "KEYSTONE","BULWARK","SENTINEL","WARDEN","KEEPER","WATCHTOWER","LIGHTHOUSE","OBSERVER",
    "HARROW","CIPHER","SPECTER","WIDOW","MARSHAL","CURATOR","AUDITOR","HERMIT","ORACLE",
    "PROPHET","SAGE","WANDERER","TRAVELER","PILGRIM","SCOUT","RECONNAISSANCE","SENTINEL"],

  prefixes: ["X","Y","Z","AERO","CYBER","CRYPTO","DATA","DEEP","DARK","IRON","QUANTUM","NIGHT",
    "SILENT","SIGNAL","SPECTRAL","ULTRA","SUPER","HYPER","NANO","MICRO","RETRO","NEO","PROTO",
    "STAR","MOON","SOLAR","LUNAR","DEAD","WILD","FREE","HARD","SOFT","TRUE","FALSE","ZERO"],

  suffixes: ["DUKE","SEAT","BIRD","RAY","WAVE","FIST","CROWN","GUARD","WATCH","WALL","LINE",
    "FIELD","WORKS","HEAD","HOUND","FANG","CLAW","EYE","EAR","MOUTH","FIRE","STORM","SHIELD",
    "HELM","CRATE","BOX","NET","TRAP","TRAP","TRAP","LOCK","KEY","CODE","SIGNAL","SCOPE","SONDE","PROBE"],

  programCores: ["PRISM","MUSCLE","PINWHEEL","TURMOIL","TEMPORA","QUANTUM","IRON","MILLION",
    "SHADOW","GLASS","SPECTRUM","VECTOR","ENIGMA","CIPHER","SIGNAL","SPECTER","HARBOR","LANTERN",
    "TEMPEST","ORBIT","NOVA","ECLIPSE","AURORA","MAGNET","QUARTZ","OSMIUM","TITANIUM","OBSIDIAN"],

  verbs: ["WATCH","LISTEN","FOLLOW","TRACK","HUNT","STRIKE","BREAK","OPEN","READ","HEAR",
    "SEE","FIND","TAKE","HOLD","GUARD","HIDE","SEEK","PROTECT","OBSERVE","MONITOR","INTERCEPT"],

  places: ["HARBOR","HILL","RIDGE","CLIFF","VALLEY","DELTA","SOUND","STRAIT","BAY","SHOAL",
    "HOLLOW","MEADOW","FOREST","MARSH","TUNDRA","DESERT","OASIS","POCKET","CANYON","SUMMIT",
    "ABYSS","HARBOR","LANTERN","BEACON","OUTPOST","STATION","DEPOT","QUARTERS","ANNEX","ANNEX"],

  greekLetters: ["ALPHA","BETA","GAMMA","DELTA","EPSILON","ZETA","ETA","THETA","IOTA","KAPPA",
    "LAMBDA","MU","NU","XI","OMEGA","PSI","PHI","CHI","RHO","SIGMA","TAU","UPSILON"],

  facilityNames: ["LANTERN","HARBOR","CITADEL","VAULT","ARCHIVE","LIGHTHOUSE","WATCHTOWER",
    "THRESHOLD","SANCTUARY","BULWARK","KEYSTONE","FORTRESS","KEEP","OUTPOST","DEPOT","ANNEX",
    "OBSERVATORY","LABORATORY","TERMINAL","STATION","COMPOUND","RESIDENCE","DEPOT","STORAGE"],

  // Real-world-style naming fragments used only as inspiration, kept generic
  signatureWords: ["PRISM","MUSCULAR","XKEYSCORE","TURMOIL","TEMPORA","QUANTUM","IRONDUKE",
    "JUMPSEAT","STINGRAY","HUMMINGBIRD","PINWHEEL","ENIGMA","SPECTRUM","VECTOR","AEGIS",
    "SHIELD","AEGIS","TEMPEST","ORBITAL","SIGNAL","CIPHER","DEEP","NIGHT","SPECTER","GLASS"],

  descriptions: {
    PROGRAM: [
      "A long-running collection program tasked with intercepting, indexing, and analyzing {signal} traffic from {source}. Access is limited to personnel holding {clearance} and above.",
      "Established in {year}, {name} aggregates metadata and content from partner networks before it is routed for bulk analysis. Internal reviews describe the program as \"unremarkable\" — a word that appears frequently in its charter.",
      "Codename assigned to a distributed collection architecture spanning {count} relay sites. Analysts refer to it internally as \"the thing that never sleeps,\" though no official document uses that phrase."
    ],
    OPERATION: [
      "A time-bound operation targeting {target} communications infrastructure. {name} ran from {year} to {year2}, with assets activated only during scheduled collection windows.",
      "Authorized under emergency protocols in {year}, {name} was designed to map the communications of a foreign intelligence service. The operation was stood down after {count} collection cycles.",
      "A deniable, short-duration action against {target} signals. Declassified summaries describe {name} only as \"a series of technical measures\" — the full tasking order remains sealed."
    ],
    DEVICE: [
      "A concealable collection device fielded by {domain} teams between {year} and {year2}. {name} was designed to be indistinguishable from {cover} hardware and to transmit only when a specific signal pattern was detected.",
      "Microfabricated sensor platform codenamed {name}. Units were issued in batches of {count}, each serialized and tracked through a separate, compartmented logistics chain.",
      "A covert sensor disguised as {cover} equipment. {name} units were recovered from {count} separate locations before the program was formally retired in {year2}."
    ],
    PERSONA: [
      "{name} is a cover identity maintained by {domain} personnel for access to {target} forums and networks. The persona has been active since {year} and is not to be used in any other context.",
      "An online alias operated under {clearance} authority. {name} was created in {year} to monitor {target} chatter and to test the reliability of informants within {count} closed groups.",
      "A synthetic identity with a fabricated biography, employment history, and digital footprint. {name} exists solely for {domain} collection and must never be linked to any real person."
    ],
    PROJECT: [
      "{name} is a {domain} research project investigating whether {signal} traffic can be classified automatically before human review. Initial trials in {year} produced promising but disputed results.",
      "A development effort to build a next-generation {cover} system for {domain} analysts. {name} consumed {count} engineer-years and remains in pre-operational testing.",
      "A classified R&D initiative chartered in {year} to explore {signal} exploitation at scale. Success criteria were never published; the project office reports only \"milestones met.\""
    ],
    FACILITY: [
      "{name} is a secure {domain} facility first occupied in {year}. It is not marked on public maps and is described in official records only as a \"logistics annex.\"",
      "A compartmented site housing {count} workstations and a dedicated {signal} intercept suite. Access requires two-person integrity and continuous escort by on-site security.",
      "Established in {year}, {name} serves as a liaison and analysis hub for {domain} operations. Photographs of the interior have never been released outside the agency."
    ],
    ANY: [
      "A fictional {type} codename generated for training and entertainment. No real-world program, operation, or facility is implied."
    ]
  }
};
