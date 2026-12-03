import Link from "next/link";
import { CartView } from "@/components/cart-view";
import { ProductCard } from "@/components/product-card";

import { products } from "@/lib/catalogue";
export const metadata = {
  title: "Shopping cart",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <div className="cart-page">
      <section className="section cart-shell">
        <h1>Shopping cart</h1>
        <CartView />
        <section
          className="cart-recommendations"
          aria-labelledby="cart-recommendations-title"
        >
          <div className="section-heading">
            <h2 id="cart-recommendations-title">You may also like</h2>
            <Link href="/products" className="text-link">
              See all
            </Link>
          </div>
          <div className="product-grid">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </section>
      </section>
    </div>
  );
}
