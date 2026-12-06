import data from "../data/products.json";
export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  group?: string;
  description: string;
  price: number | null;
  size: string;
  images: string[];
  warnings: string;
  featured: boolean;
  published: boolean;
  classification: "retail" | "medicine" | "healthcare";
  whatsappEligible: boolean;
};
export const products = data as Product[];
export const canOrder = (p: Product) =>
  p.published && p.whatsappEligible;
export const money = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
export type CartItem = { id: string; quantity: number };
export function reconcile(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const map = new Map<string, number>();
  for (const x of raw)
    if (
      x &&
      typeof x.id === "string" &&
      Number.isInteger(x.quantity) &&
      x.quantity > 0 &&
      products.some((p) => p.id === x.id && canOrder(p))
    )
      map.set(x.id, Math.min(99, (map.get(x.id) || 0) + x.quantity));
  return [...map].map(([id, quantity]) => ({ id, quantity }));
}
export function totals(items: CartItem[]) {
  let sum = 0,
    complete = true;
  for (const item of items) {
    const p = products.find((p) => p.id === item.id);
    if (p?.price != null) sum += p.price * item.quantity;
    else complete = false;
  }
  return { sum, complete };
}
export function whatsappMessage(items: CartItem[]) {
  const safe = reconcile(items);
  if (!safe.length) throw Error("Your cart is empty.");
  return (
    "Hello, I want to make an order for these products:\n\n" +
    safe
      .map((x, i) => {
        const p = products.find((p) => p.id === x.id)!;
        return (
          i +
          1 +
          ". " +
          p.name +
          (p.size ? " (" + p.size + ")" : "") +
          "\nQuantity: " +
          x.quantity +
          "\nPrice: " +
          (p.price == null ? "To be confirmed" : money(p.price)) +
          "\nSubtotal: " +
          (p.price == null ? "To be confirmed" : money(p.price * x.quantity))
        );
      })
      .join("\n\n") +
    "\n\nTotal: " +
    (totals(safe).complete
      ? money(totals(safe).sum)
      : "To be confirmed; one or more items are unpriced") +
    "\n\nPlease confirm availability and delivery or pickup options. Thank you."
  );
}
