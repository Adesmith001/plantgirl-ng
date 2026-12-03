import Link from "next/link";
export const metadata = {
  title: "privacy",
  alternates: { canonical: "/privacy" },
};
export default function Page() {
  return (
    <section className="section prose">
      <span className="eyebrow">PLANTGIRLNG</span>
      <h1>Your privacy matters.</h1>
      <p>
        This sample site stores product IDs and quantities in your browser to
        remember your bag. Remove these using Clear bag or browser storage
        settings. No account, payment information or clinical records are
        collected.
      </p>
      <p>
        When configured, consultation requests send your name, email, phone
        number, preferred appointment time and format to our wellness
        professional through Resend. Cloudflare Turnstile handles spam
        verification and Vercel hosts the service. No application database
        stores requests. The production policy must identify PLANTGIRLNG,
        privacy contact, provider arrangements, retention periods and applicable
        rights before launch.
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
