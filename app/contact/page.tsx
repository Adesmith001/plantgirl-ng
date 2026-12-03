import { site } from "@/lib/site";
import Link from "next/link";
export const metadata = {
  title: "contact",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <section className="section prose">
      <span className="eyebrow">PLANTGIRLNG</span>
      <h1>Let’s start a conversation.</h1>
      <p>
        Verified contact details, address, opening hours and social profiles
        will appear here before launch.
      </p>
      <p>
        Explore the sample collection or see how consultation requests will
        work. Product availability, pricing, collection and delivery
        arrangements are confirmed directly by PLANTGIRLNG.
      </p>
      <dl>
        {site.contact.email && (
          <>
            <dt>Email</dt>
            <dd>
              <a href={"mailto:" + site.contact.email}>{site.contact.email}</a>
            </dd>
          </>
        )}
        {site.contact.phone && (
          <>
            <dt>Phone</dt>
            <dd>
              <a href={"tel:" + site.contact.phone}>{site.contact.phone}</a>
            </dd>
          </>
        )}
        {site.contact.address && (
          <>
            <dt>Visit us</dt>
            <dd>{site.contact.address}</dd>
          </>
        )}
        {site.contact.hours && (
          <>
            <dt>Opening hours</dt>
            <dd>{site.contact.hours}</dd>
          </>
        )}
      </dl>
      <div className="actions">
        <Link href="/consultation" className="button">
          Request a consultation
        </Link>
        <Link href="/products" className="text-link">
          Explore products
        </Link>
      </div>
    </section>
  );
}
