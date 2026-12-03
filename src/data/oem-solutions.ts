// Content: supplied bilingual website plan (2026-11-20), sections A2, C and F;
// BOBII BALL Chinese presentation (2026-11-11), pp. 8, 11 and 15.
// Facility ownership follows the website plan; photographs do not establish ownership or certification.
export const oemCollaboration = [
  {
    name: "OEM",
    title: "Bring your formula.",
    description: "Start with your existing formulation or product specification. We align packaging, sample work and the manufacturing route with your technical and commercial requirements.",
    scope: ["Formula & process review", "Packaging integration", "Production coordination"],
  },
  {
    name: "ODM",
    title: "Build a new product.",
    description: "Start with a brand brief or product concept. We connect product strategy, formulation development, BOBII BALL integration and sampling to shape a distinctive product for your brand.",
    scope: ["Concept development", "Formulation & packaging", "Prototypes & samples"],
  },
] as const;

export const oemCapabilityRoles = [
  { location: "Guangzhou", title: "In-house R&D & manufacturing", description: "Directly operated capabilities connect formulation research, product engineering and production development." },
  { location: "Nanjing & Singapore", title: "Independent manufacturing partners", description: "A partner network supports manufacturing routes selected for the product and project scope." },
  { location: "Singapore", title: "Global business operations", description: "International customer communication, project management and cross-border commercial coordination." },
] as const;

export const oemQualityChecks = [
  { title: "Formula & packaging", description: "Agree the compatibility, stability and performance checks for your formula, container and intended market." },
  { title: "Samples & production process", description: "Review appearance, filling, opening and dispensing through the prototype and sample work agreed for your project." },
  { title: "Specifications & handover", description: "Confirm materials, specifications, quality criteria and production responsibilities before moving into manufacturing." },
] as const;

// Standard explanation: https://www.iso.org/standard/36437.html
// User-supplied graphic; no certificate number, issuer or facility scope was provided.
export const oemGmp = {
  title: "ISO 22716",
  subtitle: "Cosmetic Good Manufacturing Practices",
  description: "ISO 22716 sets out Good Manufacturing Practices (GMP) for cosmetics, with guidance on manufacturing, quality control, storage and shipment.",
  explanation: "The guidelines focus on product quality throughout the manufacturing workflow, providing a common reference for quality planning and process coordination.",
  topics: ["Production processes", "Quality controls", "Storage & shipment"],
  image: { src: "/assets/iso-22716.webp", width: 640, height: 618, alt: "ISO 22716 cosmetic GMP graphic supplied by L COSMETIX" },
} as const;

export const oemMedia = {
  factory: { src: "/assets/bobii-manufacturing-base.webp", srcSet: "/assets/bobii-manufacturing-base-mobile.webp 640w, /assets/bobii-manufacturing-base.webp 1280w", width: 1280, height: 1790, alt: "Exterior of the Ruilai BOBII BALL manufacturing base", caption: "Ruilai · BOBII BALL manufacturing base" },
  production: { src: "/assets/oem-factory-exterior.webp", srcSet: "/assets/oem-factory-exterior-mobile.webp 700w, /assets/oem-factory-exterior.webp 1600w", width: 1600, height: 1067, alt: "OEM manufacturing facility exterior with BOBII BALL signage", caption: "BOBII BALL · OEM manufacturing facility" },
  team: { src: "/assets/bobii-production-team.webp", srcSet: "/assets/bobii-production-team-mobile.webp 700w, /assets/bobii-production-team.webp 1400w", width: 1400, height: 1050, alt: "Production team beside equipment processing colored BOBII BALL capsules", caption: "Production team and equipment on the manufacturing floor" },
} as const;
