export type SecondaryPackagingVisual = {
  id: string;
  label: string;
  alt: string;
  width: number;
  height: number;
};

export type SecondaryPackagingCategory = {
  id: string;
  title: string;
  value: string;
  visuals: SecondaryPackagingVisual[];
};

const visual = (id: string, label: string, alt: string, width: number, height: number): SecondaryPackagingVisual => ({ id, label, alt, width, height });

export const secondaryPackagingCategories: SecondaryPackagingCategory[] = [
  {
    id: "daily-ritual",
    title: "Daily Ritual Packaging",
    value: "Daily use and brand presence",
    visuals: [
      visual("daily-routine-tray", "Routine tray", "Colour-coded daily routine tray for single-dose capsules", 1400, 990),
      visual("daily-routine-card", "Daily selection", "Single-dose capsule tray with an information card", 1400, 990),
      visual("daily-display-jar", "Display jar", "Clear lidded jar displaying colourful single-dose capsules", 1050, 1400),
    ],
  },
  {
    id: "interactive",
    title: "Interactive Packaging",
    value: "A playful point of interaction",
    visuals: [
      visual("interactive-gashapon", "Gashapon machine", "Pink gashapon machine filled with colourful single-dose capsules", 1792, 1344),
      visual("interactive-gashapon-alt", "Gashapon detail", "Gashapon machine concept filled with colourful capsules", 1707, 1280),
      visual("interactive-gashapon-alt-2", "Gashapon display", "Alternative gashapon machine display concept for single-dose capsules", 1707, 1280),
    ],
  },
  {
    id: "collectible",
    title: "Collectible Packaging",
    value: "Designed for series and special editions",
    visuals: [
      visual("collectible-sculptural-jar", "Sculptural jar", "Decorative collectible jar with colourful single-dose capsules", 1050, 1400),
      visual("collectible-pink-jar", "Soft-touch jar", "Pink collectible capsule jar concept with a premium presentation", 1050, 1400),
      visual("collectible-pastel-jar", "Pastel collection", "Pastel collectible jar concept for a capsule beauty collection", 1050, 1400),
      visual("collectible-gold-jar", "Metallic edition", "Gold-accented collectible jar filled with colourful capsules", 1050, 1400),
    ],
  },
  {
    id: "lifestyle",
    title: "Lifestyle Accessories",
    value: "Carry, display and share",
    visuals: [
      visual("lifestyle-pop-card", "Pop format", "Colourful pop-shaped single-dose display card", 949, 810),
      visual("lifestyle-hanging-strip", "Hanging strip", "Colourful hanging strip format with individual capsules", 1400, 838),
      visual("lifestyle-pop-shapes", "Series shapes", "Series of colourful shaped single-dose display cards", 1400, 749),
    ],
  },
  {
    id: "refillable",
    title: "Refillable Packaging",
    value: "Keep the format in circulation",
    visuals: [
      visual("refillable-pink-jar", "Open-and-repeat", "Open pink jar concept holding colourful single-dose capsules", 1050, 1400),
      visual("refillable-hand-jar", "Handheld format", "Handheld capsule jar concept for repeat use", 1050, 1400),
      visual("refillable-blue-jar", "Colour edition", "Blue capsule jar concept with a removable lid", 1050, 1400),
    ],
  },
  {
    id: "sampling",
    title: "Sampling Packaging",
    value: "Trial-size discovery, placed last",
    visuals: [
      visual("sampling-hanging-selection", "Trial selection", "Small single-dose capsule selection on a branded hanging strip", 1400, 699),
      visual("sampling-hanging-collection", "Visible samples", "Colour-coded single-dose sample strips for retail discovery", 1400, 701),
      visual("sampling-folding-card", "Folding sample card", "Printed folding sample card with capsule cut-outs", 1400, 990),
      visual("sampling-pocket-card", "Pocket card", "Compact printed sample card with single-dose capsules", 1400, 990),
    ],
  },
];
