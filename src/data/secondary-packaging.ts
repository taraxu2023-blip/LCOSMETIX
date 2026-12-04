// Images selected from the user's 次抛包装方式图片 folder.
// Descriptions explain the visible format, rather than certified performance.
export const secondaryPackaging = [
  {
    id: "carton-tray", title: "Carton & fitted tray", use: "For a coordinated skincare set",
    description: "Bring a complete routine into one retail pack. A fitted tray gives each capsule its own place, while the outer carton creates a clear canvas for your brand and product information.",
    advantages: ["Organized capsule layout", "Easy-to-count presentation", "Room for routine instructions"],
    bestFor: "Multi-step routines, retail collections and discovery sets.",
    alt: "White and yellow BOBII BALL carton with a slide-out tray of capsules", width: 1400, height: 990, smallWidth: 700,
    source: "次抛包装款式6.jpg",
  },
  {
    id: "hanging-strip", title: "Hanging strip pack", use: "For visible, space-conscious retail",
    description: "Arrange a small capsule selection vertically on a branded hanging strip. The narrow shape works with peg displays, keeping the capsule colors visible without taking up a broad shelf footprint.",
    advantages: ["Peg-display format", "Visible capsule selection", "Narrow presentation"],
    bestFor: "Travel selections, trial-size ranges and point-of-sale displays.",
    alt: "Five colorful narrow hanging strip packs with capsules arranged vertically", width: 1400, height: 838, smallWidth: 700,
    source: "次抛包装款式12.png",
  },
  {
    id: "routine-tray", title: "Seven-day routine tray", use: "For a clearly arranged daily routine",
    description: "Turn a capsule collection into an easy-to-follow schedule. Seven day-labelled rows each hold five colour-coded capsule positions. Individual slide-out strips bring one day's selection forward, while a separate information panel keeps the routine and product notes together.",
    advantages: ["Day-by-day organization", "Colour-coded routine positions", "Individual slide-out strips"],
    bestFor: "Seven-day discovery sets, multi-step skincare routines and guided product introductions.",
    alt: "Seven-day white and yellow routine tray with five coloured capsules on each daily strip and an information card on the left", width: 1400, height: 990, smallWidth: 700,
    source: "次抛包装款式19.jpg",
    layout: [
      { title: "Information panel", position: "Left side", description: "Space for product identification, routine instructions and customer notes keeps the reference information beside the capsules." },
      { title: "Day labels", position: "Yellow strips · Day 1–Day 7", description: "A day marker at the start of each row gives the user a clear place to begin and a sequence to follow." },
      { title: "Colour-coded positions", position: "Five capsule positions per row", description: "Distinct colours can identify different products or steps when paired with a printed key. The final sequence follows the brand's routine." },
      { title: "Pull-out selection", position: "Front edge of each daily strip", description: "A projecting strip end allows one day's group to slide forward for selection, as shown by the extended front row." },
      { title: "Separate tray channels", position: "Between the daily rows", description: "Parallel channels keep the strips in defined positions, supporting an orderly display and straightforward visual counting." },
    ],
  },
  {
    id: "boxed-blister", title: "Boxed blister set", use: "For a considered unboxing and individual selection",
    description: "Pair a presentation box with neatly arranged blister sheets. Each capsule sits in its own cavity beneath a printed lid, giving the brand space to identify each unit. The white textured lid and coordinated purple interior turn a multi-dose collection into a cohesive gift or discovery set.",
    advantages: ["Individual capsule presentation", "Product details on each lid", "Coordinated gift-box finish"],
    bestFor: "Premium discovery sets, day-and-night collections, gifting and product launches.",
    alt: "White textured presentation boxes with a purple interior, printed blister sheets and an opened individual cavity holding a purple capsule", width: 1400, height: 875, smallWidth: 700,
    source: "次抛包装款式31.jpg",
    layout: [
      { title: "Presentation box", position: "White lid and purple base", description: "The textured lid, central brand label and matching interior create a consistent identity from the closed pack to the opened set." },
      { title: "Blister sheet", position: "Inside the box and in the foreground", description: "Rows of separate cavities give each capsule a defined position and make the selection easy to view and count. Printed lids can distinguish product variants." },
      { title: "Individual opening", position: "Opened cavity at the lower front", description: "The example shows one lid removed to reveal a single capsule, illustrating how the selected unit can be accessed while neighbouring units remain covered." },
    ],
  },
  {
    id: "folding-sample-card", title: "Folding sample card", use: "For product discovery with a story",
    description: "Pair a few trial capsules with a printed brand message. A folded card provides space for imagery and instructions, while capsule cut-outs bring the product directly into the presentation.",
    advantages: ["Small trial selection", "Space for a product story", "Folded display structure"],
    bestFor: "Sampling campaigns, launch introductions and product demonstrations.",
    alt: "Printed folding sample cards with capsule cut-outs and a standing display configuration", width: 1400, height: 990, smallWidth: 700,
    source: "次抛包装款式14.jpg",
  },
  {
    id: "display-jar", title: "Capsule display jar", use: "For a daily ritual with shelf presence",
    description: "Collect individual capsules in a lidded display jar. The visible colors become part of the presentation, while the wide opening makes it convenient to select a capsule for an everyday skincare routine.",
    advantages: ["Visible capsule colors", "Convenient daily selection", "Decorative countertop presence"],
    bestFor: "Vanity displays, daily-use collections and gift presentations.",
    alt: "Gold-accented clear display jar filled with individual colorful skincare capsules", width: 1050, height: 1400, smallWidth: 525,
    source: "次抛包装款式25.jpg",
  },
] as const;
