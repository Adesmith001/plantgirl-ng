import { CartView } from "@/components/cart-view";
export const metadata = {
  title: "checkout",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <section className="section">
      <div className="page-intro">
        <span className="eyebrow">YOUR EVERYDAY ESSENTIALS</span>
        <h1>One last look.</h1>
      </div>
      <CartView checkout={true} />
    </section>
  );
}
