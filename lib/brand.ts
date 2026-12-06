export const ranges = [
  {
    name: "Herbal Apothecary",
    description: "Explore the world of botanicals, thoughtfully considered.",
  },
  {
    name: "Skin & Body",
    description: "Botanical care for your daily rituals.",
  },
  {
    name: "Haircare",
    description: "A little attention for every strand.",
  },
  {
    name: "Aromatherapy",
    description: "Bring a botanical note to your space and routine.",
  },
  {
    name: "Supplements",
    description: "Explore with informed, individual guidance.",
  },
  {
    name: "Plants & Gardening",
    description: "Grow a little closer to nature.",
  },
];
export const categoryUrl = (name: string) =>
  "/products?category=" + encodeURIComponent(name);
