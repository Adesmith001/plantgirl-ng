"use client";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  ReactNode,
} from "react";
import { CartItem, reconcile } from "@/lib/catalogue";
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
  clear: () => void;
}>({ items: [], ready: false, notice: "", set: () => {}, clear: () => {} });
export function CartProvider({ children }: { children: ReactNode }) {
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
        clear: () => dispatch({ type: "clear" }),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useCart = () => useContext(Context);
