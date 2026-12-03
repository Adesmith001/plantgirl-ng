"use client";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  ReactNode,
} from "react";
import { CartItem, reconcile, products, canOrder } from "@/lib/catalogue";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, X } from "lucide-react";
type Action =
  | { type: "load"; items: CartItem[] }
  | { type: "set"; id: string; quantity: number }
  | { type: "clear" };
function reducer(state: CartItem[], a: Action) {
  if (a.type === "load") return a.items;
  if (a.type === "clear") return [];
  return reconcile([
    ...state.filter((x) => x.id !== a.id),
    { id: a.id, quantity: a.quantity },
  ]);
}
const Context = createContext<{
  items: CartItem[];
  ready: boolean;
  notice: string;
  set: (id: string, q: number) => void;
  add: (id: string, q: number) => boolean;
  clear: () => void;
}>({
  items: [],
  ready: false,
  notice: "",
  set: () => {},
  add: () => false,
  clear: () => {},
});
export function CartProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [confirmation, setConfirmation] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    setConfirmation(0);
    setPaused(false);
  }, [pathname]);
  useEffect(() => {
    if (!confirmation || paused) return;
    const timer = setTimeout(() => setConfirmation(0), 8000);
    return () => clearTimeout(timer);
  }, [confirmation, paused]);
  const [items, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false),
    [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("pharmacy-cart") || "[]"),
        clean = reconcile(raw);
      if (JSON.stringify(raw) !== JSON.stringify(clean))
        setNotice("Your selection was updated to match the current catalogue.");
      dispatch({ type: "load", items: clean });
    } catch {
      setNotice(
        "Saved selections could not be restored. You can start a new cart."
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("pharmacy-cart", JSON.stringify(items));
      } catch {
        setNotice(
          "Browser storage is unavailable. Your cart will last for this visit."
        );
      }
  }, [items, ready]);
  return (
    <Context.Provider
      value={{
        items,
        ready,
        notice,
        set: (id, quantity) => dispatch({ type: "set", id, quantity }),
        add: (id, quantity) => {
          const product = products.find((p) => p.id === id);
          const previous = items.find((item) => item.id === id)?.quantity || 0;
          if (
            !ready ||
            !product ||
            !canOrder(product) ||
            previous >= 99 ||
            !Number.isInteger(quantity) ||
            quantity < 1
          )
            return false;
          dispatch({
            type: "set",
            id,
            quantity: Math.min(99, previous + quantity),
          });
          setPaused(false);
          setConfirmation((n) => n + 1);
          return true;
        },
        clear: () => dispatch({ type: "clear" }),
      }}
    >
      {children}
      {confirmation > 0 && (
        <div
          className="cart-confirmation"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
        >
          <span role="status">
            <Check size={17} aria-hidden="true" /> Added to bag
          </span>
          <Link href="/cart" onClick={() => setConfirmation(0)}>
            View cart
          </Link>
          <button
            type="button"
            aria-label="Dismiss cart confirmation"
            onClick={() => setConfirmation(0)}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </Context.Provider>
  );
}
export const useCart = () => useContext(Context);
