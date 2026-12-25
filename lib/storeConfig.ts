export const STORE_INFO = {
  name: "Princess Anabia",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://princessanabia.com").replace(/\/+$/, ""),
  tagline: "Wholesale & Retail Electronics & Home Appliances",
  description:
    "Shop mixer grinders, ceiling & table fans, gas stoves, induction cooktops, electric irons, electric kettles, hair dryers, trimmers, toasters, and everyday home appliances at wholesale and retail prices from Princess Anabia in Mumbra, Thane.",
  keywords: [
    "Princess Anabia",
    "Princess Anabia Mumbra",
    "electronics store Mumbra",
    "home appliances Mumbra Thane",
    "wholesale electronics Mumbra",
    "mixer grinder Mumbra",
    "gas stove Mumbra",
    "ceiling fan table fan",
    "hair dryer trimmer iron kettle",
    "kitchen appliances wholesale retail",
  ] as string[],
  gstin: "27COWPC5045P1Z6",
  email: "zaidchunawala123@gmail.com",
  whatsapp: "+91 9870804080",
  instagram: "https://www.instagram.com/__princess__anabia__/",
  instagramHandle: "@__princess__anabia__",
  address: "Shop No. 8, Elite B Wing, MM Valley Road, Mumbra, Thane, Maharashtra 400612",
  structuredAddress: {
    streetAddress: "Shop No. 8, Elite B Wing, MM Valley Road, Mumbra",
    addressLocality: "Thane",
    addressRegion: "Maharashtra",
    postalCode: "400612",
    addressCountry: "IN",
  },
  geo: {
    latitude: 19.1753656,
    longitude: 73.030112,
  },
  openingHours: {
    regular: "Sat – Thu: 11:30 AM – 10:30 PM",
    friday: "Friday: 3:30 PM – 10:30 PM",
  },
  mapsLink: "https://maps.app.goo.gl/npxQsEkAFpho8C3m6",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.4539424341324!2d73.02753707520803!3d19.175365582049672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bf00270b56b1%3A0xb6ec310ec3598bb5!2sPrincess%20Anabia!5e0!3m2!1sen!2sin!4v1797603494011!5m2!1sen!2sin",
} as const;

/**
 * Returns true when an image URL is a known placeholder/dummy template asset
 * that should not be indexed in SEO Open Graph tags or JSON-LD schema.
 */
export function isDummyImageUrl(url?: string | null): boolean {
  if (!url) return true;
  return url.includes("lh3.googleusercontent.com/aida-public");
}
