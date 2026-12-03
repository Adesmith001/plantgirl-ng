import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/catalogue";
import { ranges, categoryUrl } from "@/lib/brand";
import { ProductCard } from "@/components/product-card";
import { LearnStrip } from "@/components/learn-strip";
import { site } from "@/lib/site";
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.url,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="reference-hero">
        <Image
          src="/images/plantgirl-botanical-living.webp"
          alt="Two Nigerian women tending herbs in a plant-filled studio"
          fill
          priority
          sizes="100vw"
          className="reference-hero-image"
        />

        <div className="reference-hero-content">
          <h1>
            Plants, care
            <br />
            and everyday life.
          </h1>
          <p>Natural care, gardening and advice, all in one place.</p>
          <Link href="/products" className="button hero-button">
            Shop the collection
          </Link>
        </div>
      </section>
      <section className="section quiet-intro">
        <h2>Welcome to PLANTGIRLNG.</h2>
        <p>
          We bring together plant-based care, gardening and learning, drawing on
          traditional knowledge, research and professional guidance.
        </p>
        <Link href="/about" className="text-link">
          About us
        </Link>
      </section>
      <section className="section range-section">
        <div className="section-heading">
          <h2>Shop by category</h2>
          <Link className="text-link" href="/products">
            View all
          </Link>
        </div>
        <div className="range-list">
          {ranges.map((r) => (
            <Link href={categoryUrl(r.name)} key={r.name}>
              {r.name}
              <span aria-hidden="true">+</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>From the collection</h2>
          <Link href="/products" className="text-link">
            Shop all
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
      <section className="section home-learning">
        <div className="section-heading">
          <h2>Learn & Explore</h2>
          <Link className="text-link" href="/learn">
            All stories
          </Link>
        </div>
        <LearnStrip />
      </section>
      <section className="section consultation-line">
        <div>
          <h2>Have a question?</h2>
          <p>Book a virtual or in-person wellness consultation.</p>
        </div>
        <Link href="/consultation" className="button">
          Request a consultation
        </Link>
      </section>
    </>
  );
}
