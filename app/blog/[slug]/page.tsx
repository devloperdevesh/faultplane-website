import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import {
  comparisonArticles,
  type ComparisonArticle,
} from "@/app/blog/articles";
import ArticleOutline from "@/components/ArticleOutline";

export function generateStaticParams() {
  return comparisonArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = comparisonArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/blog/${article.slug}` },
  };
}

const tableOfContents = [
  { id: "tldr", label: "TL;DR" },
  { id: "decision", label: "When to Choose Each Tool" },
  { id: "at-a-glance", label: "At a Glance" },
  { id: "architecture", label: "Architecture & Failure Boundary" },
  { id: "open-source", label: "Open-Source & Self-Hosting" },
  { id: "transport-boundary", label: "Transport Boundary & State Recovery" },
  { id: "architecture-diagram", label: "Architecture Comparison Diagram" },
  { id: "runtime-controls", label: "Runtime & Spend Controls" },
  { id: "pricing", label: "Pricing & Open-Core Model" },
];

export default async function ComparisonArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = comparisonArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-[#FAF9F6] text-zinc-950">
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto max-w-5xl">
            <Link
              className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 transition hover:text-[#1A73E8]"
              href="/blog"
            >
              ← Back to the journal
            </Link>
            <header className="mt-9">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                <span className="rounded-full bg-[#E8F0FE] px-3 py-1.5 text-[#1A73E8]">
                  GUIDES · COMPARISON
                </span>
                <span className="text-zinc-400">{article.readingTime}</span>
              </div>
              <h1 className="mt-6 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600">
                {article.summary}
              </p>
              <p className="mt-6 font-mono text-xs text-zinc-500">
                By Devesh Chauhan · Founder, FaultPlane · {article.readingTime}
              </p>
            </header>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <ArticleOutline items={tableOfContents} />

            <article className="min-w-0">
              <section
                className="scroll-mt-28 rounded-2xl border border-zinc-200 border-l-4 border-l-[#1A73E8] bg-white p-6 shadow-[0_8px_28px_rgba(20,32,54,0.04)] sm:p-8"
                id="tldr"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1A73E8]">
                  TL;DR
                </p>
                <ul className="mt-5 space-y-4">
                  {article.tldr.map((point) => (
                    <li
                      className="flex gap-3 text-sm leading-7 text-zinc-700"
                      key={point}
                    >
                      <span className="mt-1 font-mono text-[#137333]">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="scroll-mt-28 pt-12" id="decision">
                <SectionHeading
                  eyebrow="A PRACTICAL DECISION"
                  title="Choose the failure boundary you need."
                />
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <DecisionCard
                    title="Choose FaultPlane if..."
                    tone="green"
                    points={article.chooseFaultPlane}
                  />
                  <DecisionCard
                    title={`Choose ${article.competitor} if...`}
                    tone="slate"
                    points={article.chooseAlternative}
                  />
                </div>
              </section>

              <section className="scroll-mt-28 pt-12" id="at-a-glance">
                <SectionHeading eyebrow="SIDE BY SIDE" title="At a Glance" />
                <ComparisonTable
                  rows={article.comparisonRows}
                  competitor={article.competitor}
                />
                <p className="mt-3 text-xs leading-6 text-zinc-500">
                  A comparison of product focus, not a guarantee of
                  workload-specific behavior. Validate integrations, current
                  licensing, and pricing with each vendor.
                </p>
              </section>

              <section className="scroll-mt-28 pt-12" id="architecture">
                <SectionHeading
                  eyebrow="SYSTEM DESIGN"
                  title="How the Failure Boundaries Differ"
                />
                <div className="mt-7 space-y-9">
                  {article.architecture.map((section) => (
                    <div key={section.heading}>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-zinc-950">
                        {section.heading}
                      </h3>
                      <div className="mt-3 space-y-4 text-sm leading-7 text-zinc-700 sm:text-base">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      {section.points && (
                        <ul className="mt-4 space-y-2">
                          {section.points.map((point) => (
                            <li
                              className="flex gap-3 text-sm leading-6 text-zinc-700"
                              key={point}
                            >
                              <span className="font-mono text-[#137333]">✓</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="scroll-mt-28 pt-12" id="open-source">
                <SectionHeading
                  eyebrow="DEPLOYMENT & LICENSE"
                  title="Open-Source & Self-Hosting"
                />
                <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-700 sm:text-base">
                  {article.selfHosting.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ComparisonTable
                  rows={article.sectionTables.openSource}
                  competitor={article.competitor}
                />
              </section>

              <section className="scroll-mt-28 pt-12" id="transport-boundary">
                <SectionHeading
                  eyebrow="LIVE STREAM CONTINUITY"
                  title="Transport Boundary & State Recovery"
                />
                <p className="mt-5 text-sm leading-7 text-zinc-700 sm:text-base">
                  The products operate at different boundaries. This matrix
                  compares their responsibilities without treating a request
                  retry as an equivalent to restoring an acknowledged session.
                </p>
                <ComparisonTable
                  rows={article.sectionTables.liveStream}
                  competitor={article.competitor}
                />
              </section>

              <section
                className="scroll-mt-28 pt-12"
                id="architecture-diagram"
              >
                <SectionHeading
                  eyebrow="RECOVERY PATH"
                  title="Architecture Comparison Diagram"
                />
                <ArchitectureComparisonDiagram
                  competitor={article.competitor}
                />
              </section>

              <section className="scroll-mt-28 pt-12" id="runtime-controls">
                <SectionHeading
                  eyebrow="RUNTIME & POLICY"
                  title="Kernel & Spend Protection"
                />
                <p className="mt-5 text-sm leading-7 text-zinc-700 sm:text-base">
                  Kernel packet controls and spend policies cover different
                  signals. Validate the supported host, accounting source, and
                  enforcement action for your plan and workload.
                </p>
                <ComparisonTable
                  rows={article.sectionTables.runtimeControls}
                  competitor={article.competitor}
                />
              </section>

              <section className="scroll-mt-28 pt-12" id="pricing">
                <SectionHeading
                  eyebrow="COMMERCIAL MODEL"
                  title="Pricing & Open-Core Model"
                />
                <div className="mt-5 space-y-4 text-sm leading-7 text-zinc-700 sm:text-base">
                  {article.pricing.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ComparisonTable
                  rows={article.sectionTables.pricing}
                  competitor={article.competitor}
                />
              </section>

              <div className="mt-14 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A73E8]">
                  KEEP EXPLORING
                </p>
                <h2 className="mt-3 text-xl font-bold tracking-[-0.02em]">
                  Validate the recovery path against your own workload.
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    className="rounded-lg bg-[#1A73E8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    href="/quickstart"
                  >
                    Run the quickstart
                  </Link>
                  <Link
                    className="rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-zinc-400"
                    href="/failure-lab"
                  >
                    Open Failure Lab
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ComparisonTable({
  rows,
  competitor,
}: {
  rows: ComparisonArticle["comparisonRows"];
  competitor: string;
}) {
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-zinc-50/80">
              <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                Dimension
              </th>
              <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-700">
                {competitor}
              </th>
              <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-700">
                FaultPlane
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                className="border-b border-zinc-100 last:border-0"
                key={row.label}
              >
                <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-zinc-800">
                  {row.label}
                </th>
                <td className="px-5 py-4 font-mono text-xs leading-6 text-zinc-600">
                  {row.alternative}
                </td>
                <td className="px-5 py-4 font-mono text-xs leading-6 text-zinc-700">
                  <span className="flex items-start gap-2">
                    {row.faultplaneCheck && (
                      <span
                        className="font-sans text-sm font-bold text-[#137333]"
                        aria-label="FaultPlane capability"
                      >
                        ✓
                      </span>
                    )}
                    {row.faultplane}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArchitectureComparisonDiagram({
  competitor,
}: {
  competitor: string;
}) {
  return (
    <figure className="mt-6 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-3 sm:p-5">
      <svg
        className="h-auto w-full"
        viewBox="0 0 920 470"
        role="img"
        aria-label={`${competitor} request boundary and FaultPlane socket recovery paths`}
        aria-describedby="architecture-diagram-description"
      >
        <desc id="architecture-diagram-description">
          The alternative path retries an HTTP request but does not inherently
          restore the previous stream. FaultPlane tracks a socket signal through
          a bounded ring buffer toward a configured standby worker.
        </desc>
        <rect x="1" y="1" width="918" height="468" rx="22" fill="#FAF9F6" />
        <text
          x="34"
          y="46"
          fill="#667085"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="12"
          fontWeight="600"
          letterSpacing="1.5"
        >
          APPLICATION / HTTP REQUEST BOUNDARY
        </text>
        <rect x="34" y="68" width="852" height="130" rx="16" fill="#FFFFFF" stroke="#E5E7EB" />
        <rect x="58" y="105" width="200" height="58" rx="12" fill="#F8FAFC" stroke="#D8DEE8" />
        <text x="158" y="130" textAnchor="middle" fill="#18181B" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          {competitor} / request
        </text>
        <text x="158" y="150" textAnchor="middle" fill="#667085" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          ROUTE OR RETRY
        </text>
        <path d="M258 134h102" stroke="#98A2B3" strokeWidth="2" />
        <path d="m350 127 10 7-10 7" fill="none" stroke="#98A2B3" strokeWidth="2" />
        <rect x="362" y="105" width="200" height="58" rx="12" fill="#F8FAFC" stroke="#D8DEE8" />
        <text x="462" y="130" textAnchor="middle" fill="#18181B" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          New HTTP attempt
        </text>
        <text x="462" y="150" textAnchor="middle" fill="#667085" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          NEW REQUEST CONTEXT
        </text>
        <path d="M562 134h102" stroke="#98A2B3" strokeWidth="2" />
        <path d="m654 127 10 7-10 7" fill="none" stroke="#98A2B3" strokeWidth="2" />
        <rect x="666" y="105" width="194" height="58" rx="12" fill="#FFF7F5" stroke="#F2C7C2" />
        <text x="763" y="130" textAnchor="middle" fill="#B42318" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          Prior stream state
        </text>
        <text x="763" y="150" textAnchor="middle" fill="#B42318" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          NOT AUTOMATICALLY RESTORED
        </text>

        <text
          x="34"
          y="242"
          fill="#1A73E8"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="12"
          fontWeight="600"
          letterSpacing="1.5"
        >
          OS SOCKET &amp; TRANSPORT BOUNDARY
        </text>
        <rect x="34" y="264" width="852" height="150" rx="16" fill="#FFFFFF" stroke="#E5E7EB" />
        <rect x="58" y="309" width="176" height="62" rx="12" fill="#E8F0FE" stroke="#B6D1FB" />
        <text x="146" y="335" textAnchor="middle" fill="#1A73E8" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          Socket signal
        </text>
        <text x="146" y="355" textAnchor="middle" fill="#476A9F" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          WORKER / CONNECTION
        </text>
        <path d="M234 340h54" stroke="#1A73E8" strokeWidth="2" />
        <path d="m278 333 10 7-10 7" fill="none" stroke="#1A73E8" strokeWidth="2" />
        <rect x="290" y="309" width="176" height="62" rx="12" fill="#F3F8FF" stroke="#B6D1FB" />
        <text x="378" y="335" textAnchor="middle" fill="#1A73E8" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          Ring buffer
        </text>
        <text x="378" y="355" textAnchor="middle" fill="#476A9F" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          BOUNDED STREAM STATE
        </text>
        <path d="M466 340h54" stroke="#1A73E8" strokeWidth="2" />
        <path d="m510 333 10 7-10 7" fill="none" stroke="#1A73E8" strokeWidth="2" />
        <rect x="522" y="309" width="176" height="62" rx="12" fill="#EFF8F1" stroke="#B7D9BF" />
        <text x="610" y="335" textAnchor="middle" fill="#137333" fontFamily="var(--font-plus-jakarta), sans-serif" fontSize="14" fontWeight="700">
          Standby promotion
        </text>
        <text x="610" y="355" textAnchor="middle" fill="#42764C" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10">
          CONFIGURED RECOVERY
        </text>
        <path d="M698 340h54" stroke="#137333" strokeWidth="2" />
        <path d="m742 333 10 7-10 7" fill="none" stroke="#137333" strokeWidth="2" />
        <rect x="754" y="309" width="106" height="62" rx="12" fill="#EAF5EC" stroke="#A8D0B2" />
        <text x="807" y="336" textAnchor="middle" fill="#137333" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="15" fontWeight="700">
          9.4 ms*
        </text>
        <text x="807" y="355" textAnchor="middle" fill="#42764C" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9">
          REPORTED
        </text>
        <text
          x="34"
          y="447"
          fill="#667085"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="10"
        >
          *PUBLISHED PRODUCT FIGURE; VALIDATE RECOVERY TIME AND STREAM SEMANTICS IN YOUR DEPLOYMENT.
        </text>
      </svg>
      <figcaption className="px-2 pt-3 text-xs leading-6 text-zinc-500">
        A conceptual comparison of failure boundaries, not a guarantee of
        uninterrupted generation. The ring buffer is bounded runtime state;
        recovery depends on protocol acknowledgements and application behavior.
      </figcaption>
    </figure>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <>
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A73E8]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-3xl">
        {title}
      </h2>
    </>
  );
}

function DecisionCard({
  title,
  tone,
  points,
}: {
  title: string;
  tone: "green" | "slate";
  points: string[];
}) {
  return (
    <section
      className={`rounded-2xl border bg-white p-6 ${
        tone === "green"
          ? "border-emerald-200 border-t-4 border-t-[#137333]"
          : "border-zinc-200 border-t-4 border-t-slate-400"
      }`}
    >
      <h3 className="text-base font-bold tracking-[-0.02em] text-zinc-950">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li
            className="flex gap-2.5 text-sm leading-6 text-zinc-700"
            key={point}
          >
            <span
              className={`mt-0.5 font-mono ${
                tone === "green" ? "text-[#137333]" : "text-slate-500"
              }`}
              aria-hidden="true"
            >
              {tone === "green" ? "✓" : "→"}
            </span>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
