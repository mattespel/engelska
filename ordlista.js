// Kapitel 1: Trädkojan i skogen
export const kapitel1Tradkojan = [
  { sv: "skogsstig", en: "forest path", difficulty: 0.25 },
  { sv: "repstege", en: "rope ladder", difficulty: 0.35 },
  { sv: "kikare", en: "binoculars", difficulty: 0.45 },
  { sv: "ficklampa", en: "flashlight", difficulty: 0.3 },
  { sv: "kotte", en: "pinecone", difficulty: 0.4 },
  { sv: "bark", en: "tree bark", difficulty: 0.5 },
  { sv: "gömställe", en: "hiding spot", difficulty: 0.35 },
  { sv: "visselpipa", en: "whistle", difficulty: 0.4 }
];

// Kapitel 2: Uppfinningarnas verkstad
export const kapitel2Uppfinningar = [
  { sv: "kugghjul", en: "gear", difficulty: 0.6 },
  { sv: "batteri", en: "battery", difficulty: 0.25 },
  { sv: "magnet", en: "magnet", difficulty: 0.2 },
  { sv: "skruvmejsel", en: "screwdriver", difficulty: 0.5 },
  { sv: "ritning", en: "blueprint", difficulty: 0.75 },
  { sv: "metallfjäder", en: "spring", difficulty: 0.65 },
  { sv: "knapp", en: "button", difficulty: 0.15 },
  { sv: "strömbrytare", en: "switch", difficulty: 0.6 }
];

// Kapitel 3: Havets hemliga stad
export const kapitel3Havsstaden = [
  { sv: "korallrev", en: "coral reef", difficulty: 0.45 },
  { sv: "ubåt", en: "submarine", difficulty: 0.4 },
  { sv: "ankare", en: "anchor", difficulty: 0.5 },
  { sv: "manet", en: "jellyfish", difficulty: 0.35 },
  { sv: "djuphav", en: "deep sea", difficulty: 0.55 },
  { sv: "skattkista", en: "treasure chest", difficulty: 0.3 },
  { sv: "kompass", en: "compass", difficulty: 0.4 },
  { sv: "strömvirvel", en: "whirlpool", difficulty: 0.75 }
];

// Kapitel 4: Tidsresan till medeltiden
export const kapitel4Medeltiden = [
  { sv: "riddare", en: "knight", difficulty: 0.3 },
  { sv: "sköld", en: "shield", difficulty: 0.35 },
  { sv: "marknadstorg", en: "marketplace", difficulty: 0.5 },
  { sv: "fackla", en: "torch", difficulty: 0.45 },
  { sv: "pergament", en: "parchment", difficulty: 0.8 },
  { sv: "fana", en: "banner", difficulty: 0.7 },
  { sv: "smedja", en: "smithy", difficulty: 0.85 }
];

// Valfritt: samla kapitlen i en struktur om du vill loopa över dem i ett glosprogram
export const ordlistaKapitel = [
  { kapitel: 1, titel: "Trädkojan i skogen", ord: kapitel1Tradkojan },
  { kapitel: 2, titel: "Uppfinningarnas verkstad", ord: kapitel2Uppfinningar },
  { kapitel: 3, titel: "Havets hemliga stad", ord: kapitel3Havsstaden },
  { kapitel: 4, titel: "Tidsresan till medeltiden", ord: kapitel4Medeltiden }
];
