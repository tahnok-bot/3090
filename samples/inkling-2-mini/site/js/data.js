/* ============================================================
   NSA-STYLE CODE NAME GENERATOR — word pools & format templates
   All words are generic / fictional. No real classified material.
   ============================================================ */

const WORD_POOLS = {
  adjectives: [
    "CRIMSON", "SILENT", "HOLLOW", "BURNING", "MIDNIGHT", "FROZEN",
    "EMBER", "DARK", "STEEL", "IRON", "GHOST", "SHADOW", "BLACK",
    "WHITE", "VIPER", "NIGHT", "WILDER", "ASHFALL", "DUSK",
    "TEMPEST", "STORM", "FROST", "WOLF", "COBRA", "THORN",
    "RAVEN", "VIOLET", "ONYX", "ASH", "PALE",
    "BLIND", "QUIET", "LOUD", "WARM", "COLD",
    "BURN", "SEALED", "HIDDEN", "BARE", "ECLIPSE"
  ],
  nouns: [
    "FALCON", "VIPER", "WOLF", "LANCE", "SWORD", "ECHO",
    "HARVEST", "VEIL", "RISK", "GATHER", "STRIKE", "PULSE",
    "TEMPEST", "SPECTER", "BANSHEE", "VESPER", "LANE",
    "SHIELD", "VAULT", "MIRROR", "HYDRA", "OWL", "LYNX",
    "WILDCAT", "SCAR", "PILLAR", "HARROW", "FORGE", "CRATE",
    "HALO", "HAVEN", "SABLE", "MIRAGE", "JACKAL",
    "HERON", "RIAL", "BISHOP", "BASTION", "OMEN", "GRAVE"
  ],
  animalNouns: [
    "FALCON", "VIPER", "COBRA", "OWL", "WOLF", "FALKE",
    "LYNX", "RAVEN", "HYDRA", "WILDCAT", "JACKAL", "HERON",
    "FALKE", "SPECTER", "HERD", "SPECTRE"
  ],
  singleCodewords: [
    "AEGIS", "HALCYON", "JACKAL", "ORBITAL", "VELVET", "TREAD",
    "KINETIC", "MIRRORED", "DUNE", "KESTREL", "LUCENT",
    "SPECTRE", "GRAVITY", "EMBER", "DOVER",
    "PALOMA", "ORACLE", "FALLOW", "SLATE", "SIGIL", "WRAITH",
    "LANTERN", "NIMBLE", "GREY", "SIRE",
    "MARROW", "FABLE", "DYER", "SABLE", "VESPER", "BANSHEE"
  ],
  actionNouns: [
    "STRIKE", "WATCH", "HARVEST", "SHADOW", "PURGE", "BLAZE",
    "SPIRE", "REAPER", "SURVEY", "SILENCE", "ARCH", "HORIZON",
    "GATEWAY", "ANCHOR", "VEIL", "GRAVITY", "CUT", "MARK"
  ]
};

/* Format templates. Each receives { adjective, noun, noun2, codeword, index, number }
   and returns the final string. */
const FORMATS = [
  {
    id: "operation",
    label: "OPERATION",
    blurb: "OPERATION ADJECTIVE NOUN",
    make: ({ adjective, noun }) => `OPERATION ${adjective} ${noun}`
  },
  {
    id: "project",
    label: "PROJECT",
    blurb: "PROJECT ADJECTIVE NOUN",
    make: ({ adjective, noun }) => `PROJECT ${adjective} ${noun}`
  },
  {
    id: "taskforce",
    label: "TASK FORCE",
    blurb: "TASK FORCE NOUN NOUN",
    make: ({ noun, noun2 }) => `TASK FORCE ${noun} ${noun2}`
  },
  {
    id: "operation-number",
    label: "OPERATION-NUM",
    blurb: "OPERATION NOUN-###",
    make: ({ noun, number }) => `OPERATION ${noun}-${number}`
  },
  {
    id: "codeword",
    label: "CODEWORD",
    blurb: "A SINGLE CODEWORD",
    make: ({ codeword }) => codeword
  },
  {
    id: "silent",
    label: "SILENT",
    blurb: "SILENT NOUN",
    make: ({ noun }) => `SILENT ${noun}`
  },
  {
    id: "double",
    label: "DOUBLE",
    blurb: "NOUN // NOUN",
    make: ({ noun, noun2 }) => `${noun} // ${noun2}`
  },
  {
    id: "action",
    label: "ACTION",
    blurb: "VERB NOUN — e.g. BLACK STRIKE",
    make: ({ adjective, actionNoun }) => `${adjective} ${actionNoun}`
  }
];

const CLASSIFICATIONS = [
  { id: "unclassified", label: "UNCLASSIFIED", banner: "UNCLASSIFIED // FOR OFFICIAL USE ONLY", color: "#3d5a45" },
  { id: "confidential", label: "CONFIDENTIAL", banner: "CONFIDENTIAL // NOFORN", color: "#7a6a2f" },
  { id: "secret", label: "SECRET", banner: "SECRET // NOFORN", color: "#8a4b22" },
  { id: "topsecret", label: "TOP SECRET", banner: "TOP SECRET // SCI", color: "#8b2a2a" }
];

const BARE_NOUNS = [
  "FALCON", "VIPER", "WOLF", "LANCE", "SWORD", "ECHO",
  "VEIL", "RISK", "STRIKE", "PULSE", "TEMPEST", "SPECTER",
  "SHIELD", "VAULT", "MIRROR", "HYDRA", "OWL", "LYNX"
];

window.WORD_POOLS = WORD_POOLS;
window.FORMATS = FORMATS;
window.CLASSIFICATIONS = CLASSIFICATIONS;
window.BARE_NOUNS = BARE_NOUNS;
