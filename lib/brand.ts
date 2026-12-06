export const ranges = [
  { name: "Teas", description: "Herbal blends for your tea routine." },
  { name: "Herbs", description: "Browse the PLANTGIRLNG dried herb range." },
  { name: "Seeds", description: "Explore seeds for botanical preparations." },
  { name: "Essential oils", description: "Scented oils in 10 ml bottles." },
  { name: "Body Scrubs", description: "Scrubs and foot-care products." },
  { name: "Powder", description: "Browse powdered plant products." },
];
export const categoryUrl = (name: string) =>
  "/products?category=" + encodeURIComponent(name);
