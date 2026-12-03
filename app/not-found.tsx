import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section empty">
      <h1>We couldn’t find that page.</h1>
      <p>Explore the collection to find your everyday essentials.</p>
      <Link className="button" href="/products">
        Browse products
      </Link>
    </section>
  );
}
