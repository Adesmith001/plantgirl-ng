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
    default: "plantgirl | Care for your everyday",
    template: "%s | plantgirl",
  },
  description: "Thoughtful care for your everyday wellbeing.",
  robots: site.demo
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: site.name,
    description: "Thoughtful care for your everyday wellbeing.",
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
                <span>PHARMACY & WELLNESS</span>
              </Link>
              <p>Thoughtful care. Everyday wellbeing.</p>
              <small>
                A sample pharmacy website. Final business details coming before
                launch.
              </small>
            </div>
            <div>
              <h3>Explore</h3>
              <Link href="/products">Our products</Link>
              <Link href="/about">Our story</Link>
              <Link href="/consultation">Consultations</Link>
            </div>
            <div>
              <h3>Here to help</h3>
              <Link href="/contact">Contact us</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/terms">Terms & conditions</Link>
            </div>
            <div className="footer-note">
              Your wellbeing,
              <br />a little more personal.
            </div>
            <div className="copyright">
              © {new Date().getFullYear()} plantgirl · Demonstration website
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
