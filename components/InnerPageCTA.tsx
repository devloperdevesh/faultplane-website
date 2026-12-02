import Link from "next/link";

type InnerPageCTAProps = {
  title: string;
  description: string;
  additionalLink?: {
    href: string;
    label: string;
  };
};

export default function InnerPageCTA({
  title,
  description,
  additionalLink,
}: InnerPageCTAProps) {
  return (
    <section className="inner-page-cta" aria-labelledby="inner-page-cta-title">
      <div className="inner-page-cta-copy">
        <span className="docs-eyebrow">KEEP BUILDING</span>
        <h2 id="inner-page-cta-title">{title}</h2>
        <p>{description}</p>
      </div>
      <div className="inner-page-cta-actions">
        <a
          className="inner-page-cta-primary"
          href="https://faultplane.vercel.app/signup"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Started Free <span aria-hidden="true">→</span>
        </a>
        <a
          className="inner-page-cta-secondary"
          href="https://github.com/devloperdevesh/FaultPlane"
          target="_blank"
          rel="noopener noreferrer"
        >
          Inspect Source <span aria-hidden="true">→</span>
        </a>
        {additionalLink && (
          <Link className="inner-page-cta-secondary" href={additionalLink.href}>
            {additionalLink.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </section>
  );
}
