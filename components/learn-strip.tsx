import Link from "next/link";
import Image from "next/image";
import { stories } from "@/lib/learn";
export function LearnStrip({ grid = false }: { grid?: boolean }) {
  return (
    <>
      {!grid && (
        <p className="scroll-hint">Scroll across to browse the stories.</p>
      )}
      <div
        className={grid ? "story-strip story-grid" : "story-strip"}
        role="region"
        aria-label="Learn and Explore stories"
        tabIndex={grid ? undefined : 0}
      >
        {stories.map((story) => (
          <Link
            href={"/learn/" + story.slug}
            className="story-preview"
            key={story.slug}
          >
            <div className="story-preview-text">
              <span className="eyebrow">{story.category}</span>
              <h2>{story.title}</h2>
              <p>{story.intro}</p>
              <span className="text-link">Read story</span>
            </div>
            <Image
              src={story.image}
              alt={story.imageAlt}
              width={800}
              height={600}
              sizes="(max-width:760px) 45vw,40vw"
            />
          </Link>
        ))}
      </div>
    </>
  );
}
