import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import CopyCommand from "@/components/CopyCommand";
import EditorialPageHero from "@/components/EditorialPageHero";
import { engineeringGuides } from "../guides";

function highlightGuideTerms(text: string) {
  const parts = text.split(
    /(FaultPlane Shield™|EPOLLRDHUP|TCP_INFO|eBPF\/XDP|SSE|standby|checkpoint|idempotency|acknowledged)/gi,
  );

  return parts.map((part, index) => {
    if (index % 2 === 0) return part;
    const isSuccessTerm = /^(SSE|standby|checkpoint|idempotency|acknowledged)$/i.test(
      part,
    );

    return (
      <strong
        className={
          isSuccessTerm ? "guide-highlight-success" : "guide-highlight-primary"
        }
        key={`${part}-${index}`}
      >
        {part}
      </strong>
    );
  });
}

function renderGuideTitle(
  title: string,
  accent: string,
  tone: "blue" | "red" | "yellow" | "green",
) {
  const accentStart = title.indexOf(accent);

  if (accentStart === -1) return title;

  return (
    <>
      {title.slice(0, accentStart)}
      <span className={`editorial-accent editorial-accent-${tone}`}>
        {accent}
      </span>
      {title.slice(accentStart + accent.length)}
    </>
  );
}

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return engineeringGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = engineeringGuides.find((item) => item.slug === slug);

  if (!guide) {
    return { title: "Engineering Guide | FaultPlane" };
  }

  return {
    title: `${guide.title} | FaultPlane`,
    description: guide.summary,
    authors: [{ name: "Devesh Chauhan" }],
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = engineeringGuides.find((item) => item.slug === slug);

  if (!guide) {
    notFound();
  }

  const sectionIds = guide.sections.map((section) =>
    section.heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  );

  return (
    <>
      <SiteNav />
      <main className="w-full max-w-[100vw] overflow-x-clip guide-article-page editorial-page">
        <article className="guide-article">
          <Link className="guide-back-link" href="/">
            ← Back to FaultPlane
          </Link>
          <EditorialPageHero
            inset
            eyebrow={`ENGINEERING GUIDE · ${guide.category}`}
            title={renderGuideTitle(
              guide.title,
              guide.titleAccent,
              guide.titleAccentTone,
            )}
            description={guide.summary}
            visual="guides"
            meta={
              <>
                <span>{guide.readingTime}</span>
                <span>Devesh Chauhan · Founder, FaultPlane</span>
              </>
            }
            primaryAction={{ href: "/quickstart", label: "Try the runtime" }}
            secondaryAction={{ href: "/guides", label: "All engineering guides" }}
          />
          <div className="guide-article-layout">
            <nav className="guide-table-of-contents" aria-label="Table of contents">
              <strong>ON THIS PAGE</strong>
              {guide.sections.map((section, index) => (
                <a href={`#${sectionIds[index]}`} key={section.heading}>
                  {section.heading}
                </a>
              ))}
              <a href="#implementation-example">Implementation example</a>
            </nav>
            <div className="guide-article-content">
              <div
                className="guide-flow-diagram"
                role="img"
                aria-label="Illustrative sequence from failure signal to checkpoint review and deployment validation"
              >
                <span>Failure signal</span>
                <i aria-hidden="true">→</i>
                <span>Checkpoint review</span>
                <i aria-hidden="true">→</i>
                <span>Deployment validation</span>
              </div>
              {guide.sections.map((section, index) => (
                <section id={sectionIds[index]} key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{highlightGuideTerms(paragraph)}</p>
                  ))}
                  {section.points && (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <section id="implementation-example">
                <h2>{guide.code.title}</h2>
                <CopyCommand
                  language={guide.code.language}
                  command={guide.code.command}
                />
                <p className="guide-code-note">{guide.code.note}</p>
              </section>
              <p className="guide-article-byline">
                Written by Devesh Chauhan · Founder, FaultPlane
              </p>
            </div>
          </div>
          <aside className="guide-article-cta">
            <div>
              <span className="docs-eyebrow">KEEP BUILDING</span>
              <h2>Test the runtime in your environment.</h2>
            </div>
            <div>
              <a
                href="https://faultplane.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started Free →
              </a>
              <Link href="/quickstart">Quickstart CLI →</Link>
              <a
                href="https://github.com/devloperdevesh/FaultPlane"
                target="_blank"
                rel="noopener noreferrer"
              >
                Inspect Source →
              </a>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
