import Link from "next/link";
export const metadata = {
  title: "About Us",
  description: "Plants, personal care, gardening and learning at PLANTGIRLNG.",
  alternates: { canonical: "/about" },
};
export default function Page() {
  return (
    <section className="section prose">
      <h1>About PLANTGIRLNG</h1>
      <p>
        PLANTGIRLNG brings together natural wellbeing, skin and body care,
        haircare, herbs, aromatherapy, supplements and gardening.
      </p>
      <p>
        We want to make it easier to find products, learn about plants and ask
        questions. Our approach draws on traditional botanical knowledge
        alongside modern research and professional guidance.
      </p>
      <p>
        You can browse the shop, read our stories or request a wellness
        consultation. Whether you are choosing a product or growing your first
        plant, there is room to start small.
      </p>
      <div className="actions">
        <Link className="button" href="/products">
          Shop
        </Link>
        <Link className="text-link" href="/learn">
          Learn & Explore
        </Link>
      </div>
    </section>
  );
}
