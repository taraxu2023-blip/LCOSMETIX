// BOBII BALL technology content based on the supplied five-layer material record.
// Material grades, performance and patent scope require project-specific review.
export const technologyStructureCopy = {
  eyebrow: "FIVE LAYERS / ONE STRUCTURE",
  headline: { line1: "Protection.", line2: "Layer by layer." },
  introduction: "The shell combines polyethylene, bonding layers and an EVOH barrier. Final material grades and wall thicknesses are confirmed during project development.",
  imageAlt: "BOBII BALL five-layer shell exploded view",
} as const;

export const technologyPrinciples = [
  {
    title: "A co-extruded shell",
    description: "PE, adhesive and EVOH are combined in a five-layer container wall. The material grades and wall thicknesses are defined for the proposed product.",
  },
  {
    title: "Bonded material interfaces",
    description: "The adhesive layers connect the polyethylene layers to EVOH. EVOH provides the oxygen-barrier layer within the structure.",
  },
  {
    title: "Developed with your formula",
    description: "The container, formula and production process are considered together. Compatibility, stability and manufacturing requirements are agreed for each project.",
  },
] as const;

export const technologyCompatibilityCopy = {
  introduction: "Explore the single-dose format for different beauty formulas. Formula type, ingredients, texture, intended use and target market guide the compatibility evaluation.",
  note: "Final compatibility and performance are confirmed through the evaluation agreed for your formula and container.",
} as const;

export const technologyCompatibilityMedia = {
  "Serums & oils": {
    src: "/assets/formulas/serum-oil.jpg",
    alt: "Golden serum and facial oil texture swatch",
  },
  "Creams & lotions": {
    src: "/assets/formulas/cream-lotion.jpg",
    alt: "White cream texture swatch on a beige surface",
  },
  "Makeup & sun care": {
    src: "/assets/formulas/makeup-sun-care.jpg",
    alt: "Tinted foundation and sunscreen texture swatch",
  },
  "Fragrance & perfumes": {
    src: "/assets/formulas/fragrance-perfume.jpg",
    alt: "Golden fragrance and perfume oil texture swatch",
  },
} as const;

export const technologyPatentCopy = {
  introduction: "Ask our team about patent documentation and the scope relevant to your intended market and product.",
  action: "Discuss patent documentation",
} as const;
