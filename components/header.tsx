"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ShoppingBag, Menu, X, Leaf } from "lucide-react";
import { useCart } from "./cart-provider";
import { site } from "@/lib/site";
export function Header() {
  const { items } = useCart(),
    [open, setOpen] = useState(false),
    home = usePathname() === "/";
  return (
    <>
      <header className={home ? "site-header home-header" : "site-header"}>
        <Link href="/" className="brand" aria-label="plantgirl home">
          <span className="brand-icon">
            <Leaf size={25} />
          </span>
          <span>{site.wordmark}</span>
        </Link>
        <nav
          id="mobile-navigation"
          aria-label="Main navigation"
          className={open ? "open" : ""}
          onClick={() => setOpen(false)}
        >
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/products">Products</Link>
          <Link href="/consultation">Consultations</Link>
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
            Contact us
          </Link>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
