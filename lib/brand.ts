export const ranges = [
  {
    name: "Herbal Apothecary",
    productId: "P010",
    description: "Explore the world of botanicals, thoughtfully considered.",
  },
  {
    name: "Skin & Body",
    productId: "P001",
    description: "Botanical care for your daily rituals.",
  },
  {
    name: "Haircare",
    productId: "P007",
    description: "A little attention for every strand.",
  },
  {
    name: "Aromatherapy",
    productId: "P009",
    description: "Bring a botanical note to your space and routine.",
  },
  {
    name: "Supplements",
    productId: "P011",
    description: "Explore with informed, individual guidance.",
  },
  {
    name: "Plants & Gardening",
    productId: "P012",
    description: "Grow a little closer to nature.",
  },
];
export const categoryUrl = (name: string) =>
  "/products?category=" + encodeURIComponent(name);
