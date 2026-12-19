// Zynem products. These are SAMPLE products. Replace them with your real pieces.
// To add a product: use add-product.html, or copy one block { ... }, change the values.
// Every block ends with "}," and new blocks go just before the last line "];"
//
// category: engagement, rings, necklaces, earrings, bracelets, sets
// shape:    round, oval, pear, marquise, radiant, emerald, princess, cushion
// metal:    white, yellow, rose   (18k gold)
// carat:    diamond weight, e.g. 1 or 1.5 (for earrings / bracelets write the total)
// color:    diamond color, e.g. "E"        clarity: e.g. "VVS2"
// price:    a number in BHD, e.g. 1250  — or null to show "Price on request"
// image:    "images/your-photo.jpg"       — or "" to show the built-in drawing
// tag:      "new", "bridal", or ""
const PRODUCTS = [
  {
    id: "marquise-solitaire",
    category: "engagement",
    name: { en: "Marquise solitaire", ar: "خاتم ماركيز سوليتير" },
    shape: "marquise", carat: 1, color: "E", clarity: "VVS2", metal: "rose",
    price: null, image: "", tag: "bridal"
  },
  {
    id: "oval-hidden-halo",
    category: "engagement",
    name: { en: "Oval hidden halo", ar: "خاتم بيضاوي بهالة مخفية" },
    shape: "oval", carat: 1.5, color: "F", clarity: "VS1", metal: "white",
    price: null, image: "", tag: "new"
  },
  {
    id: "radiant-ring",
    category: "rings",
    name: { en: "Radiant cut ring", ar: "خاتم راديانت" },
    shape: "radiant", carat: 2, color: "F", clarity: "VS1", metal: "white",
    price: null, image: "", tag: ""
  },
  {
    id: "emerald-ring",
    category: "rings",
    name: { en: "Emerald cut ring", ar: "خاتم قصة الزمرد" },
    shape: "emerald", carat: 1.2, color: "E", clarity: "VVS1", metal: "yellow",
    price: 2850, image: "", tag: "new"
  },
  {
    id: "pear-pendant",
    category: "necklaces",
    name: { en: "Pear drop pendant", ar: "قلادة الكمثرى" },
    shape: "pear", carat: 0.7, color: "G", clarity: "VS2", metal: "yellow",
    price: 1250, image: "", tag: ""
  },
  {
    id: "round-studs",
    category: "earrings",
    name: { en: "Round diamond studs", ar: "حلق ألماس دائري" },
    shape: "round", carat: 1, color: "G", clarity: "VS2", metal: "white",
    price: 890, image: "", tag: ""
  },
  {
    id: "tennis-bracelet",
    category: "bracelets",
    name: { en: "Tennis bracelet", ar: "سوار تنس" },
    shape: "round", carat: 3, color: "G", clarity: "VS", metal: "white",
    price: 2400, image: "", tag: ""
  },
  {
    id: "bridal-set",
    category: "sets",
    name: { en: "Bridal pear set", ar: "طقم عروس الكمثرى" },
    shape: "pear", carat: 4.5, color: "F", clarity: "VS1", metal: "white",
    price: null, image: "", tag: "bridal"
  },
];
