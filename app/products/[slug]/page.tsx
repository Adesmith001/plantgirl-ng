import { ArrowLeft } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, money } from "@/lib/catalogue";
import { AddButton, ProductCard } from "@/components/product-card";
export function generateStaticParams() {
  return products.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = products.find((p) => p.slug === slug && p.published);
  return {
    title: p?.name || "Product not found",
    description: p?.description,
    alternates: { canonical: "/products/" + slug },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = products.find((p) => p.slug === slug && p.published);
  if (!p) notFound();
  return (
    <section className="section">
      <div className="product-breadcrumb-row">
        <Link
          href="/products"
          className="back-arrow"
          aria-label="Back to the collection"
        >
          <ArrowLeft size={22} />
        </Link>
        <div className="breadcrumbs">
          <Link href="/">Home</Link> / <Link href="/products">Products</Link> /{" "}
          {p.name}
        </div>
      </div>
      <div className="product-detail">
        <div>
          <ProductImage product={p} priority />
        </div>
        <div>
          <span className="eyebrow">{p.category}</span>
          <h1>{p.name}</h1>
          <p>
            {p.brand} · {p.size}
          </p>
          <h2>{p.price == null ? "Price on enquiry" : money(p.price)}</h2>
          {p.description && <p>{p.description}</p>}
          <div className="actions product-purchase-actions">
            <AddButton product={p} chooseQuantity />
          </div>
          {p.warnings && (
            <>
              <hr />
              <h3>Good to know</h3>
              <p>{p.warnings}</p>
            </>
          )}
        </div>
      </div>
      <h2>You may also like</h2>
      <div className="product-grid">
        {products
          .filter((x) => x.id !== p.id && x.category === p.category)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </section>
  );
}
