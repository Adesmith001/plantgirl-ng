"use client";
import Link from "next/link";
import { ProductImage } from "./product-image";
import { useState } from "react";
import { ShoppingCart, Check, MessageCircle } from "lucide-react";
import { Product, money, canOrder } from "@/lib/catalogue";
import { useCart } from "./cart-provider";
export function AddButton({
  product: p,
  chooseQuantity = false,
  iconOnly = false,
}: {
  product: Product;
  chooseQuantity?: boolean;
  iconOnly?: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const { add, ready } = useCart(),
    [added, setAdded] = useState(false);
  if (!canOrder(p))
    return (
      <Link
        className={iconOnly ? "guidance-icon" : "text-link"}
        href="/contact"
        aria-label={"Ask for guidance about " + p.name}
      >
        {iconOnly ? <MessageCircle size={20} /> : "Ask for guidance"}
      </Link>
    );
  return (
    <>
      {chooseQuantity && (
        <div className="product-quantity" role="group" aria-label="Quantity">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <output aria-live="polite" aria-label="Selected quantity">
            {quantity}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= 99}
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
          >
            +
          </button>
        </div>
      )}
      <button
        className={
          chooseQuantity
            ? "button"
            : iconOnly
            ? "add-button icon-only"
            : "add-button"
        }
        disabled={!ready}
        aria-label={"Add " + p.name + " to cart"}
        onClick={() => {
          if (!add(p.id, quantity)) return;
          setAdded(true);
          setTimeout(() => setAdded(false), 1500);
        }}
      >
        {added ? <Check size={18} /> : <ShoppingCart size={16} />}
        <span className="button-label">
          {added ? " Added" : chooseQuantity ? " Add to bag" : " Add to cart"}
        </span>
      </button>
    </>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <Link href={"/products/" + p.slug} className="product-photo-link">
          <ProductImage product={p} />
        </Link>
        <span className="product-category">{p.category}</span>
        <span className="sample-tag">Sample</span>
        <div className="product-card-action">
          <AddButton product={p} iconOnly />
        </div>
      </div>
      <div className="product-info">
        <span className="product-size">{p.size}</span>
        <div className="product-title-price">
          <h3>
            <Link href={"/products/" + p.slug}>{p.name}</Link>
          </h3>
          <span className="product-price">
            {p.price == null ? "Price on enquiry" : money(p.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
