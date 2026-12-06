import { site } from "@/lib/site";
import Link from "next/link";
export const metadata = {
  title: "Contact Us",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <section className="section prose">
      <h1>Contact us</h1>
      <p>Ask about a product, your order or a consultation.</p>
      <dl className="contact-details">
        <dt>WhatsApp</dt>
        <dd>
          <a
            href={"https://wa.me/" + site.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            {site.contact.phone}
          </a>
        </dd>
        <dt>Phone</dt>
        <dd>
          <a href={"tel:" + site.contact.phoneInternational}>
            {site.contact.phone}
          </a>
        </dd>
        <dt>Email</dt>
        <dd>
          <a href={"mailto:" + site.contact.email}>{site.contact.email}</a>
        </dd>
      </dl>
      <div className="actions">
        <Link href="/consultation" className="button">
          Request a consultation
        </Link>
        <Link href="/products" className="text-link">
          Shop
        </Link>
      </div>
    </section>
  );
}
