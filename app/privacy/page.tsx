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
        This site stores product IDs and quantities in your browser to remember
        your bag. Remove these using Clear bag or browser storage settings. No
        account, payment information or clinical records are collected.
      </p>
      <p>
        The consultation form prepares an email containing your name, email
        address, phone number, preferred date, time and consultation format. The
        email opens in your own mail app. Nothing is sent until you click Send
        there. The website does not save these form details or send them to an
        email service. Your email provider handles the email when you send it.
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
