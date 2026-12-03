"use client";
import Link from "next/link";
import { ShieldCheck, Trash2 } from "lucide-react";
import { useCart } from "./cart-provider";
import { ProductImage } from "./product-image";
import { products, money, totals, whatsappMessage } from "@/lib/catalogue";
import { site } from "@/lib/site";
export function CartView({ checkout = false }: { checkout?: boolean }) {
  const { items, ready, notice, set, clear } = useCart();
  if (!ready) return <p role="status">Restoring your bag…</p>;
  const t = totals(items);
  return (
    <>
      {!checkout && (
        <p className="cart-item-count">
          {items.length === 1
            ? "There is 1 product"
            : `There are ${items.length} products`}{" "}
          in your cart
        </p>
      )}
      {notice && <p role="status">{notice}</p>}
      {!items.length ? (
        <div className="empty cart-empty">
          <h2>Your bag is waiting for a little care.</h2>
          <p>Explore the collection and add your everyday essentials.</p>
          <Link className="button" href="/products">
            Explore products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-panel">
            {items.map((item) => {
              const p = products.find((p) => p.id === item.id)!;
              return (
                <article className="cart-row" key={p.id}>
                  <Link
                    className="cart-product-photo"
                    href={"/products/" + p.slug}
                    aria-label={p.name}
                  >
                    <ProductImage product={p} />
                  </Link>
                  <div className="cart-product-content">
                    <h3>
                      <Link href={"/products/" + p.slug}>{p.name}</Link>
                    </h3>
                    <p className="cart-product-size">{p.size}</p>
                    <strong className="cart-line-price">
                      {p.price == null
                        ? "Price on enquiry"
                        : money(p.price * item.quantity)}
                    </strong>
                    {checkout ? (
                      <p className="cart-review-quantity">
                        Quantity: {item.quantity}
                      </p>
                    ) : (
                      <div className="quantity">
                        <button
                          aria-label={"Decrease " + p.name}
                          disabled={item.quantity <= 1}
                          onClick={() => set(p.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          disabled={item.quantity >= 99}
                          aria-label={"Increase " + p.name}
                          onClick={() => set(p.id, item.quantity + 1)}
                        >
                          +
                        </button>
                        <button
                          className="cart-remove"
                          aria-label={"Remove " + p.name}
                          onClick={() => set(p.id, 0)}
                        >
                          <Trash2 size={16} /> Remove
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
            <div className="cart-list-actions">
              <Link href="/products" className="text-link">
                Continue shopping
              </Link>
              {checkout ? (
                <Link href="/cart" className="text-link">
                  Edit bag
                </Link>
              ) : (
                <button className="text-link" onClick={clear}>
                  Clear bag
                </button>
              )}
            </div>
          </div>
          <div className="cart-sidebar">
            <aside className="cart-reassurance">
              <h2>A little care at every step</h2>
              <div>
                <ShieldCheck size={25} />
                <p>
                  The pharmacy confirms availability, final prices and
                  fulfilment with you before any purchase.
                </p>
              </div>
            </aside>
            <aside className="order-summary">
              <h2>Order summary</h2>
              <dl className="cart-summary-lines">
                <div>
                  <dt>
                    {t.complete ? "Estimated subtotal" : "Known subtotal"}
                  </dt>
                  <dd>{money(t.sum)}</dd>
                </div>
                <div>
                  <dt>Delivery or pickup</dt>
                  <dd>To be confirmed</dd>
                </div>
              </dl>
              {!t.complete && (
                <p className="cart-unpriced-note">
                  Some products are unpriced. The total excludes those products
                  until their prices are confirmed.
                </p>
              )}
              <div className="cart-summary-total">
                <span>{t.complete ? "Estimated total" : "Known total"}</span>
                <strong>{money(t.sum)}</strong>
              </div>
              {checkout ? (
                site.whatsapp && /^\d{8,15}$/.test(site.whatsapp) ? (
                  <a
                    className="button"
                    href={
                      "https://wa.me/" +
                      site.whatsapp +
                      "?text=" +
                      encodeURIComponent(whatsappMessage(items, site.url))
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Continue to WhatsApp
                  </a>
                ) : (
                  <p className="alert">
                    WhatsApp ordering will be available when the pharmacy’s
                    number is configured.
                  </p>
                )
              ) : (
                <Link href="/checkout" className="button">
                  Go to checkout
                </Link>
              )}
              <p className="fine">
                Your selection is an order request, not a confirmed purchase. No
                payment is collected on this website.
              </p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
