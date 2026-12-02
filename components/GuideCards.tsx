import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { engineeringGuides } from "@/app/guides/guides";

type GuideCardsProps = {
  showHeading?: boolean;
};

export default function GuideCards({ showHeading = true }: GuideCardsProps) {
  return (
    <div className="guide-cards-section">
      {showHeading && (
        <div className="guide-section-heading">
          <span className="section-kicker">HANDPICKED RESOURCES</span>
          <h2>Handpicked resources to help you get started.</h2>
        </div>
      )}
      <div className="guide-cards-grid">
        {engineeringGuides.map((guide) => (
          <article className="guide-card" key={guide.slug}>
            <div className="guide-card-meta">
              <span>{guide.category}</span>
              <span>{guide.readingTime}</span>
            </div>
            <h3>{guide.title}</h3>
            <p>{guide.summary}</p>
            <Link
              className="relative z-20 cursor-pointer transition-buttery"
              href={`/guides/${guide.slug}`}
            >
              Read the guide <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
