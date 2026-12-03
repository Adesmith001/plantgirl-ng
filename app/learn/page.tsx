import { LearnStrip } from "@/components/learn-strip";
export const metadata = {
  title: "Learn & Explore",
  description: "Read about plants, herbs and gardening.",
  alternates: { canonical: "/learn" },
};
export default function Page() {
  return (
    <section className="section learn-page">
      <div className="page-intro">
        <h1>Learn & Explore</h1>
        <p>Notes on plants, herbs and growing things.</p>
      </div>
      <LearnStrip grid />
    </section>
  );
}
