import { ProductImage } from "@/components/product-image";
import Link from "next/link";
import Image from "next/image";
import {
  Leaf,
  HeartHandshake,
  ShieldCheck,
  MessageCircle,
  ShoppingBag,
  Video,
  MapPin,
} from "lucide-react";
import { products } from "@/lib/catalogue";
import { ProductCard } from "@/components/product-card";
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
          src="/images/plantgirl-nigerian-care.webp"
          alt="A Nigerian pharmacist and customer discussing everyday care in a welcoming pharmacy"
          fill
          priority
          sizes="100vw"
          className="reference-hero-image"
        />
        <div className="hero-shade" />
        <div className="reference-hero-content">
          <span className="hero-pill">
            <Leaf size={16} /> Rooted in care. Here for you.
          </span>
          <h1>
            Professional pharmacy{" "}
            <br />
            care, with a personal touch.
          </h1>
          <p>
            Your everyday essentials and thoughtful guidance,{" "}
            <br />
            all in one welcoming place.
          </p>
          <Link href="/products" className="button hero-button">
            Explore products
          </Link>
        </div>
      </section>
      <section className="section introduction">
        <div className="intro-copy">
          <h2>
            Your wellbeing.
            <br />
            Our everyday priority.
          </h2>
          <p>
            At plantgirl, we believe feeling cared for starts with being heard.
            Explore your daily essentials, find the products that fit your
            routine, and make space for a conversation about your wellbeing.
          </p>
        </div>
        <div className="care-promises">
          {[
            [ShieldCheck, "Thoughtful care", "A considered approach"],
            [ShoppingBag, "Daily essentials", "Discover your routine"],
            [Video, "Your choice", "Virtual or in person"],
            [MessageCircle, "Personal guidance", "Start a conversation"],
          ].map(([Icon, title, sub]) => {
            const I = Icon as typeof Leaf;
            return (
              <div className="care-promise" key={String(title)}>
                <span>
                  <I size={27} />
                </span>
                <div>
                  <h3>{String(title)}</h3>
                  <p>{String(sub)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="product-section">
        <div className="section">
          <div className="section-heading">
            <h2>
              Everyday favourites,
              <br />
              chosen for you.
            </h2>
            <Link href="/products" className="text-link">
              See all products
            </Link>
          </div>
          <div className="product-grid">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="promotions">
          <Link
            href="/products?category=Skincare"
            className="promotion promotion-main"
          >
            <div>
              <span className="promo-tag">Your daily ritual</span>
              <h2>
                A little more care.
                <br />A little more you.
              </h2>
              <p>Discover skincare essentials</p>
              <span className="text-link">Explore skincare</span>
            </div>
            <div className="promo-bottle">
              <Image
                src="/images/plantgirl-products.webp"
                alt="Sample skincare collection"
                fill
                sizes="400px"
              />
            </div>
          </Link>
          <div className="promotion-stack">
            <Link
              href="/products?category=Personal%20care"
              className="promotion promotion-lilac"
            >
              <span className="promo-tag">The everyday collection</span>
              <h2>
                Small rituals.
                <br />
                Lasting comfort.
              </h2>
              <span className="text-link">Shop personal care</span>
              <Leaf className="promo-decoration" size={110} strokeWidth={1} />
            </Link>
            <Link href="/consultation" className="promotion promotion-cream">
              <span className="promo-tag">Let’s talk</span>
              <h2>
                A conversation
                <br />
                about you.
              </h2>
              <span className="text-link">Request a consultation</span>
              <HeartHandshake
                className="promo-decoration"
                size={110}
                strokeWidth={1}
              />
            </Link>
          </div>
        </div>
      </section>
      <section className="section collection">
        <div className="category-circles">
          {[
            ["All products", "", 0],
            ["Skincare", "Skincare", 1],
            ["Personal care", "Personal care", 2],
            ["Haircare", "Haircare", 6],
            ["Medicines", "Medicines", 9],
            ["Healthcare", "Healthcare", 10],
          ].map(([label, category, index]) => (
            <Link
              key={label}
              href={
                "/products" +
                (category
                  ? "?category=" + encodeURIComponent(String(category))
                  : "")
              }
            >
              <span className="category-circle">
                <ProductImage product={products[Number(index)]} />
              </span>
              <span>{label}</span>
            </Link>
          ))}
        </div>
        <div className="section-heading">
          <h2>Find your kind of care.</h2>
          <Link href="/products" className="text-link">
            Browse the collection
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(4, 12).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="consultation-banner">
        <div>
          <span className="eyebrow">CARE THAT STARTS WITH A CONVERSATION</span>
          <h2>
            Here for your questions.
            <br />
            Here for you.
          </h2>
          <p>
            Choose a virtual or in-person conversation with the pharmacist.
            <br />
            We’ll follow up to confirm a time that works.
          </p>
          <Link href="/consultation" className="button">
            Request a consultation
          </Link>
        </div>
        <div className="consultation-options">
          <span>
            <Video /> Virtual consultations
          </span>
          <span>
            <MapPin /> In-person conversations
          </span>
          <span>
            <HeartHandshake /> Personal attention
          </span>
        </div>
      </section>
      <section className="section faq">
        <div>
          <span className="eyebrow">BEFORE YOU GET STARTED</span>
          <h2>
            A little clarity.
            <br />A lot of care.
          </h2>
          <Link href="/contact" className="text-link">
            Get in touch
          </Link>
        </div>
        <div>
          {[
            [
              "How do I request a product?",
              "Add eligible products to your bag, review your selection, and continue to WhatsApp. The pharmacy confirms pricing, availability and fulfilment. Medicines are display-only.",
            ],
            [
              "Can I pay on this website?",
              "There is no online payment. All arrangements are confirmed directly with the pharmacy.",
            ],
            [
              "How do consultations work?",
              "Choose your preferred date, time and format. The pharmacist will contact you to confirm your request.",
            ],
            [
              "Is this the final product collection?",
              "This preview contains sample products and prices. The pharmacist’s approved catalogue and business information will be added before launch.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      {site.demo && (
        <div className="preview-note">
          You’re exploring a sample plantgirl website. Products, images and
          prices are illustrative.
        </div>
      )}
    </>
  );
}
