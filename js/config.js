// Zynem store settings. Change these values, nothing else is needed.
const CONFIG = {
  storeName: "Zynem",
  // WhatsApp number with country code, numbers only (Bahrain = 973). Example: "97333123456"
  whatsappNumber: "97300000000",
  // Instagram username without the @
  instagram: "zynem_bh",
  // Commercial registration shown in the footer
  cr: "130086-4",
  currency: { en: "BHD", ar: "د.ب" },
  // Show a small "sample products" line until you add your real products. Set to false after.
  showSampleNote: true,
  // Online payment (Phase 8). Keep false until card / BenefitPay checkout is ready.
  onlinePayment: false,
  defaultLanguage: "ar",
  // Your own photos for the big frames. Put them in the images folder and write the path.
  // Leave "" to show the built-in diamond drawings.
  images: {
    heroMain: "",    // big hero photo, tall (4:5), e.g. "images/hero.jpg"  (empty = moving diamond)
    heroSmall: "",   // small hero photo, tall (3:4)
    bridal: "",      // bridal section photo, tall (4:5)
    instagram: []    // up to 6 square photos, e.g. ["images/insta-1.jpg", "images/insta-2.jpg"]
  }
};
