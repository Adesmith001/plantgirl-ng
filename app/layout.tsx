import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
const heading = Manrope({ subsets: ["latin"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "PLANTGIRLNG | Botanical wellness & living",
    template: "%s | PLANTGIRLNG",
  },
  description:
    "Shop natural care and gardening supplies, learn about plants, and book a wellness consultation.",
  robots: site.demo
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: site.name,
    description:
      "Shop natural care and gardening supplies, learn about plants, and book a wellness consultation.",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={heading.variable + " " + body.variable}>
        <CartProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <footer>
            <div>
              <Link href="/" className="footer-brand">
                {site.wordmark}
                <span>{site.tagline}</span>
              </Link>
              <p>Plants, care and everyday life.</p>
              <small>Product photos will be added soon.</small>
            </div>
            <div>
              <h3>Explore</h3>
              <Link href="/products">Shop the collection</Link>
              <Link href="/about">About Us</Link>
              <Link href="/learn">Learn & Explore</Link>
              <Link href="/consultation">Wellness Consultations</Link>
            </div>
            <div>
              <h3>Here to help</h3>
              <a
                href={"https://wa.me/" + site.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                {site.contact.phone}
              </a>
              <a href={"mailto:" + site.contact.email}>{site.contact.email}</a>
              <Link href="/contact">Contact us</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/terms">Terms & conditions</Link>
            </div>
            <div className="footer-note">
              PLANTGIRLNG
              <br />
            </div>
            <div className="copyright">
              © {new Date().getFullYear()} {site.name}
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
