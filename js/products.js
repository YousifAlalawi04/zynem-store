// Zynem products. To add a product, copy one block, change the values, and keep the commas.
// image: put the photo in the images folder and write its path, e.g. "images/dana-ring.jpg".
// Leave image as "" to show the built-in drawing until you have a photo.
// category: rings, necklaces, earrings, bracelets
// tag: "new", "best", or ""
const PRODUCTS = [
  {
    id: "dana-ring",
    category: "rings",
    name: { en: "Dana pearl ring", ar: "خاتم دانة" },
    material: { en: "18k gold plated, freshwater pearl", ar: "مطلي ذهب عيار 18، لؤلؤ مياه عذبة" },
    price: 24.5,
    sizes: ["5", "6", "7", "8"],
    image: "",
    tag: "new"
  },
  {
    id: "hayrat-necklace",
    category: "necklaces",
    name: { en: "Hayrat necklace", ar: "قلادة هيرات" },
    material: { en: "Gold plated chain, three pearls", ar: "سلسلة مطلية بالذهب، ثلاث لؤلؤات" },
    price: 38.0,
    sizes: [],
    image: "",
    tag: "best"
  },
  {
    id: "lulu-earrings",
    category: "earrings",
    name: { en: "Lulu drop earrings", ar: "حلق لولو" },
    material: { en: "Sterling silver 925, pearl drop", ar: "فضة 925، لؤلؤة متدلية" },
    price: 19.75,
    sizes: [],
    image: "",
    tag: "best"
  },
  {
    id: "nahma-bracelet",
    category: "bracelets",
    name: { en: "Nahma bracelet", ar: "سوار نهمة" },
    material: { en: "18k gold plated, adjustable", ar: "مطلي ذهب عيار 18، قابل للتعديل" },
    price: 27.0,
    sizes: ["S", "M", "L"],
    image: "",
    tag: ""
  },
  {
    id: "sitra-ring",
    category: "rings",
    name: { en: "Sitra twist ring", ar: "خاتم سترة" },
    material: { en: "Gold plated silver 925", ar: "فضة 925 مطلية بالذهب" },
    price: 15.5,
    sizes: ["5", "6", "7", "8"],
    image: "",
    tag: ""
  },
  {
    id: "muharraq-necklace",
    category: "necklaces",
    name: { en: "Muharraq pendant", ar: "قلادة المحرق" },
    material: { en: "18k gold plated, single pearl", ar: "مطلي ذهب عيار 18، لؤلؤة واحدة" },
    price: 29.0,
    sizes: [],
    image: "",
    tag: "new"
  },
  {
    id: "qamar-earrings",
    category: "earrings",
    name: { en: "Qamar hoops", ar: "حلق قمر" },
    material: { en: "Gold plated, small pearls", ar: "مطلي بالذهب، لؤلؤ صغير" },
    price: 22.0,
    sizes: [],
    image: "",
    tag: "new"
  },
  {
    id: "bahar-bracelet",
    category: "bracelets",
    name: { en: "Bahar pearl bracelet", ar: "سوار بحر" },
    material: { en: "Freshwater pearls, gold clasp", ar: "لؤلؤ مياه عذبة، قفل ذهبي" },
    price: 33.5,
    sizes: ["S", "M", "L"],
    image: "",
    tag: ""
  }
];
