import Link from "next/link";
export const metadata = { title: "terms", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <section className="section prose">
      <span className="eyebrow">PLANTGIRLNG</span>
      <h1>A few things to know.</h1>
      <p>
        This sample catalogue uses illustrative products, images and prices.
        Nothing here constitutes medical advice. Consult our wellness
        professional and read manufacturer information for suitability and
        precautions.
      </p>
      <p>
        A cart selection is not a purchase, stock reservation or confirmed
        order. Our wellness professional confirms final pricing, availability
        and fulfilment. Consultation times are preferences. Medicines and
        restricted healthcare products cannot be sent through WhatsApp checkout.
        Production business details and terms must be approved before launch.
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
