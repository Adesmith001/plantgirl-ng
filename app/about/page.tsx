import Link from "next/link";
export const metadata = { title: "about", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <section className="section prose">
      <span className="eyebrow">PLANTGIRL</span>
      <h1>Care with a human touch.</h1>
      <p>
        plantgirl is a temporary identity for this demonstration. This
        space will introduce the pharmacist, her background, verified
        qualifications and approach to care before launch.
      </p>
      <p>
        Our intention is simple: make everyday essentials easy to explore and
        create a welcoming place to ask for professional guidance. No
        credentials or licence details have been invented for this preview.
      </p>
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
