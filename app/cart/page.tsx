import Link from "next/link";
import { CartView } from "@/components/cart-view";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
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
        <section className="cart-promo">
          <div className="cart-promo-copy">
            <span className="eyebrow">A LITTLE CARE, EVERY DAY</span>
            <h2>
              Care for your wellbeing.
              <br />
              Effortlessly.
            </h2>
            <p>
              Discover the daily essentials that make your routine feel a little
              more like you.
            </p>
            <Link href="/products" className="button">
              Explore products
            </Link>
          </div>
          <div className="cart-promo-image">
            <ProductImage product={products[0]} />
          </div>
        </section>
      </section>
    </div>
  );
}
