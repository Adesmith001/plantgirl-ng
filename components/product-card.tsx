"use client";
import Link from "next/link";
import { ProductImage } from "./product-image";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Product, money, canOrder } from "@/lib/catalogue";
import { useCart } from "./cart-provider";
export function AddButton({
  product: p,
  chooseQuantity = false,
}: {
  product: Product;
  chooseQuantity?: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const { items, set, ready } = useCart(),
    [added, setAdded] = useState(false);
  if (!canOrder(p))
    return (
      <Link className="text-link" href="/contact">
        Contact pharmacy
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
        className={chooseQuantity ? "button" : "add-button"}
        disabled={!ready}
        aria-label={"Add " + p.name + " to cart"}
        onClick={() => {
          set(
            p.id,
            (items.find((x) => x.id === p.id)?.quantity || 0) + quantity
          );
          setAdded(true);
          setTimeout(() => setAdded(false), 1500);
        }}
      >
        {added ? <Check size={18} /> : <ShoppingCart size={16} />}
        {added ? " Added" : chooseQuantity ? " Add to bag" : " Add to cart"}
      </button>
    </>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={"/products/" + p.slug} className="product-image">
        <ProductImage product={p} />
        <span className="sample-tag">Sample product</span>
      </Link>
      <div className="product-info">
        <div className="product-meta">
          <span>{p.category}</span>
          <span>{p.price == null ? "Price on enquiry" : money(p.price)}</span>
        </div>
        <h3>
          <Link href={"/products/" + p.slug}>{p.name}</Link>
        </h3>
        <div className="product-bottom">
          <AddButton product={p} />
        </div>
      </div>
    </article>
  );
}
