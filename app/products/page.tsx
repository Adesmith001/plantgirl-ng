import { Suspense } from "react";
import { Catalogue } from "@/components/catalogue";
export const metadata = {
  title: "Shop",
  description:
    "Explore herbal apothecary, skin and body, haircare, aromatherapy, supplements and gardening.",
  alternates: { canonical: "/products" },
};
export default function Page() {
  return (
    <section className="section">
      <div className="page-intro">
        <h1>Shop</h1>
        <p>Browse plant-based care, herbs and gardening supplies.</p>
      </div>
      <Suspense fallback={<p>Loading collection…</p>}>
        <Catalogue />
      </Suspense>
    </section>
  );
}
