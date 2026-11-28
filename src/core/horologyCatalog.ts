export type MaisonTheme = "obsidian" | "alabaster";

export type ChapterId = "showcase" | "calibre" | "materials" | "atelier";

export type WatchFinishId = "obsidian-titanium" | "rose-gold-18k" | "midnight-sapphire";

export interface ChapterDefinition {
  id: ChapterId;
  index: string;
  label: string;
  title: string;
  theme: MaisonTheme;
  backdropText: string;
  backdropSub: string;
}

export interface ShowcaseHotspot {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  spec: string;
  anchorClass: string;
  layerTargetId: string;
}

export interface CalibreLayer {
  id: string;
  index: string;
  name: string;
  shortName: string;
  frenchTerm: string;
  thickness: string;
  caption: string;
  axialOffset: number;
}

export interface MaterialStudy {
  id: string;
  index: string;
  title: string;
  italicWord: string;
  description: string;
  metrics: ReadonlyArray<{ label: string; value: string }>;
}

export interface AtelierSpecBlock {
  id: string;
  label: string;
  value: string;
  side: "left" | "right";
}

export interface WatchFinishOption {
  id: WatchFinishId;
  name: string;
  code: string;
  caseMaterial: string;
  swatchHex: string;
  accentHex: string;
  caseColorHex: string;
  rimColorHex: string;
}

export const CHAPTERS: ReadonlyArray<ChapterDefinition> = [
  {
    id: "showcase",
    index: "01",
    label: "Showcase",
    title: "Calibre V-01 Tourbillon",
    theme: "obsidian",
    backdropText: "CALIBRE V-01",
    backdropSub: "GENÈVE · TOURBILLON",
  },
  {
    id: "calibre",
    index: "02",
    label: "Calibre",
    title: "Calibre Architecture",
    theme: "obsidian",
    backdropText: "MVT · 01",
    backdropSub: "312 COMPONENTS",
  },
  {
    id: "materials",
    index: "03",
    label: "Materials",
    title: "Metallurgy & Crystal",
    theme: "alabaster",
    backdropText: "MATIÈRE",
    backdropSub: "TI-5 · AU750 · Al₂O₃",
  },
  {
    id: "atelier",
    index: "04",
    label: "Atelier",
    title: "360° Atelier & Specs",
    theme: "obsidian",
    backdropText: "ATELIER",
    backdropSub: "41.5 MM · 72H",
  },
];

export const SHOWCASE_METRICS: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Diameter", value: "41.5 MM" },
  { label: "Oscillation", value: "28,800 VPH" },
  { label: "Reserve", value: "72H" },
];

export const SHOWCASE_HOTSPOTS: ReadonlyArray<ShowcaseHotspot> = [
  {
    id: "sunray-dial",
    index: "01",
    title: "Sunray Chronograph",
    subtitle: "Tri-Compax Dial Architecture",
    detail: "Faceted metallic hands sweeping above an anisotropic midnight-blue dial.",
    spec: "28,800 VPH",
    anchorClass: "lg:top-[18%] lg:right-[3%]",
    layerTargetId: "dial",
  },
  {
    id: "sapphire-dome",
    index: "02",
    title: "Sapphire Crystal",
    subtitle: "Anti-Reflective Corundum",
    detail: "Optically pure curved sapphire engineered for crisp distortion-free depth.",
    spec: "1,800 HV",
    anchorClass: "lg:top-[44%] lg:right-[3%]",
    layerTargetId: "crystal",
  },
  {
    id: "monobloc-case",
    index: "03",
    title: "Monobloc Case",
    subtitle: "Integrated Pushers & Crown",
    detail: "Precision-machined flanks pairing twin pump pushers with a fluted crown.",
    spec: "41.5 MM · 72H",
    anchorClass: "lg:bottom-[17%] lg:right-[3%]",
    layerTargetId: "case",
  },
];

export const CALIBRE_LAYERS: ReadonlyArray<CalibreLayer> = [
  {
    id: "strap",
    index: "01",
    name: "Leather Strap & Clasp",
    shortName: "Strap & Clasp",
    frenchTerm: "Bracelet Cuir",
    thickness: "3.20 MM",
    caption: "Hand-stitched textured leather integrated with a solid metal pin buckle.",
    axialOffset: -2.1,
  },
  {
    id: "caseback",
    index: "02",
    name: "Brushed Caseback",
    shortName: "Caseback",
    frenchTerm: "Fond Brossé",
    thickness: "1.65 MM",
    caption: "Circularly grained rear case cover sealed with precision perimeter tolerances.",
    axialOffset: -1.24,
  },
  {
    id: "case",
    index: "03",
    name: "Case & Crown",
    shortName: "Case & Crown",
    frenchTerm: "Boîtier Central",
    thickness: "6.40 MM",
    caption: "Monobloc watch case housing twin chronograph pushers and fluted crown.",
    axialOffset: -0.33,
  },
  {
    id: "date",
    index: "04",
    name: "Date Aperture Disc",
    shortName: "Date Disc",
    frenchTerm: "Disque Quantième",
    thickness: "0.45 MM",
    caption: "Printed rotating numeral calendar ring seated beneath the primary dial.",
    axialOffset: 0.44,
  },
  {
    id: "dial",
    index: "05",
    name: "Dial & Hand Train",
    shortName: "Dial & Hands",
    frenchTerm: "Cadran & Aiguilles",
    thickness: "1.35 MM",
    caption: "Anisotropic sunray dial with nine sculpted main and subdial hands.",
    axialOffset: 1.22,
  },
  {
    id: "crystal",
    index: "06",
    name: "Sapphire Crystal",
    shortName: "Crystal",
    frenchTerm: "Glace Saphir",
    thickness: "1.95 MM",
    caption: "Domed transparent corundum crystal sealing the upper bezel bezel-seat.",
    axialOffset: 2.05,
  },
];

export const MATERIAL_STUDIES: ReadonlyArray<MaterialStudy> = [
  {
    id: "titanium",
    index: "01",
    title: "Grade-5",
    italicWord: "Titanium",
    description: "Half the mass of steel with razor-sharp, hand-burnished case flanks.",
    metrics: [
      { label: "Case Mass", value: "38.4 G" },
      { label: "Hardness", value: "349 HV" },
    ],
  },
  {
    id: "rose-gold",
    index: "02",
    title: "18K Rose",
    italicWord: "Gold",
    description: "Openworked 5N rose-gold bridges finished with twelve hand-drawn bevels.",
    metrics: [
      { label: "Purity", value: "750 AU" },
      { label: "Anglage", value: "42 HRS" },
    ],
  },
  {
    id: "sapphire",
    index: "03",
    title: "Domed",
    italicWord: "Sapphire",
    description: "Monocrystalline corundum lapped for optical depth and cobalt rim glint.",
    metrics: [
      { label: "Index", value: "1.77 ND" },
      { label: "Clarity", value: "99.4 %" },
    ],
  },
];

export const ATELIER_SPECS: ReadonlyArray<AtelierSpecBlock> = [
  {
    id: "material",
    label: "MATERIAL",
    value: "Satin Black DLC & 18K 5N Gold",
    side: "left",
  },
  {
    id: "movement",
    label: "MOVEMENT",
    value: "Calibre V-01 Chronograph",
    side: "left",
  },
  {
    id: "dimensions",
    label: "DIMENSIONS",
    value: "41.5 MM × 10.3 MM",
    side: "right",
  },
  {
    id: "sapphire",
    label: "SAPPHIRE CRYSTAL",
    value: "Box-Domed AR Corundum",
    side: "right",
  },
  {
    id: "power-reserve",
    label: "POWER RESERVE",
    value: "72H Twin Coaxial Barrels",
    side: "right",
  },
];

export const WATCH_FINISHES: ReadonlyArray<WatchFinishOption> = [
  {
    id: "obsidian-titanium",
    name: "Obsidian Black DLC",
    code: "REF. V01-DLC",
    caseMaterial: "Satin Black DLC & 18K 5N Gold",
    swatchHex: "#1B1E24",
    accentHex: "#D6A072",
    caseColorHex: "#1B1E24",
    rimColorHex: "#D6A072",
  },
  {
    id: "rose-gold-18k",
    name: "18K Rose Gold",
    code: "REF. V01-AU",
    caseMaterial: "Brushed 18K 5N Rose Gold",
    swatchHex: "#D8A070",
    accentHex: "#EBCAA4",
    caseColorHex: "#D8A070",
    rimColorHex: "#F2CCA6",
  },
  {
    id: "midnight-sapphire",
    name: "Sapphire Midnight",
    code: "REF. V01-SP",
    caseMaterial: "Anodized Cobalt PVD Titanium",
    swatchHex: "#364D78",
    accentHex: "#CAD6EA",
    caseColorHex: "#364D78",
    rimColorHex: "#82A8EE",
  },
];

export const getChapterById = (chapterId: ChapterId): ChapterDefinition => {
  const matched = CHAPTERS.find((chapter) => chapter.id === chapterId);
  return matched ?? CHAPTERS[0]!;
};

export const getFinishById = (finishId: WatchFinishId): WatchFinishOption => {
  const matched = WATCH_FINISHES.find((finish) => finish.id === finishId);
  return matched ?? WATCH_FINISHES[0]!;
};
