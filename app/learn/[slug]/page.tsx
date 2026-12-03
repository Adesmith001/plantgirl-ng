import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { stories } from "@/lib/learn";
export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  return {
    title: story?.title || "Story not found",
    description: story?.intro,
    alternates: { canonical: "/learn/" + slug },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();
  return (
    <article className="section learn-article">
      <Link
        href="/learn"
        className="back-arrow article-back"
        aria-label="Back to Learn & Explore"
      >
        <ArrowLeft size={22} />
      </Link>
      <Image
        className="article-image"
        src={story.image}
        alt={story.imageAlt}
        width={1200}
        height={675}
        priority
        sizes="(max-width:1100px) 90vw,1000px"
      />

      <div className="article-heading">
        <span className="eyebrow">{story.category}</span>
        <h1>{story.title}</h1>
        <p className="story-lead">{story.intro}</p>
      </div>
      {story.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <div className="actions">
        <Link className="button" href="/products">
          Shop
        </Link>
        <Link className="text-link" href="/consultation">
          Wellness Consultations
        </Link>
      </div>
    </article>
  );
}
