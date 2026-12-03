"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ShoppingBag, Menu, X, Leaf } from "lucide-react";
import { useCart } from "./cart-provider";
import { site } from "@/lib/site";
import { ranges, categoryUrl } from "@/lib/brand";
export function Header() {
  const { items } = useCart(),
    [open, setOpen] = useState(false),
    home = usePathname() === "/";
  return (
    <header className={home ? "site-header home-header" : "site-header"}>
      <Link href="/" className="brand" aria-label="PLANTGIRLNG home">
        <span className="brand-icon">
          <Leaf size={25} />
        </span>
        <span>{site.wordmark}</span>
      </Link>
      <nav
        id="mobile-navigation"
        aria-label="Main navigation"
        className={open ? "open" : ""}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <Link href="/">Home</Link>
        <details className="shop-menu">
          <summary>Shop</summary>
          <div className="shop-dropdown">
            <Link href="/products">Shop all</Link>
            {ranges.map((r) => (
              <Link href={categoryUrl(r.name)} key={r.name}>
                {r.name}
              </Link>
            ))}
          </div>
        </details>
        <Link href="/consultation">Wellness Consultations</Link>
        <Link href="/learn">Learn & Explore</Link>
        <Link href="/about">About Us</Link>
        <Link href="/contact" className="mobile-contact-link">
          Contact Us
        </Link>
      </nav>
      <div className="header-actions">
        <Link
          href="/cart"
          className="bag"
          aria-label={
            "Shopping bag, " +
            items.reduce((n, x) => n + x.quantity, 0) +
            " items"
          }
        >
          <ShoppingBag size={21} />
          <span>{items.reduce((n, x) => n + x.quantity, 0)}</span>
        </Link>
        <Link className="button small" href="/contact">
          Contact Us
        </Link>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
