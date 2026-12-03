import { Suspense } from "react";
import { Catalogue } from "@/components/catalogue";
export const metadata = {
  title: "Our products",
  alternates: { canonical: "/products" },
};
export default function Page() {
  return (
    <section className="section">
      <div className="page-intro">
        <span className="eyebrow">THE EVERYDAY COLLECTION</span>
        <h1>Care for your daily rituals.</h1>
        <p>
          Explore our sample catalogue. Find your essentials, then ask us about
          the details.
        </p>
      </div>
      <Suspense fallback={<p>Loading catalogue…</p>}>
        <Catalogue />
      </Suspense>
    </section>
  );
}
