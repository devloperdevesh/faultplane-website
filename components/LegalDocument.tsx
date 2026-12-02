import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import InnerPageCTA from "@/components/InnerPageCTA";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

type LegalDocumentProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalDocument({
  title,
  intro,
  sections,
}: LegalDocumentProps) {
  return (
    <>
      <SiteNav />
      <main className="legal-page editorial-page">
        <article className="legal-document">
          <span className="docs-eyebrow">FAULTPLANE · LEGAL &amp; TRUST</span>
          <h1>
            <span className="editorial-accent editorial-accent-blue">
              FaultPlane
            </span>{" "}
            {title}
          </h1>
          <p className="legal-document-date">
            Effective December 2, 2026 · Last updated December 2, 2026
          </p>
          <p className="legal-document-intro">{intro}</p>
          {sections.map((section) => (
            <section className="legal-document-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="legal-document-contact">
            Questions? Contact{" "}
            <a href="mailto:deveshchauhan00001@gmail.com">
              deveshchauhan00001@gmail.com
            </a>
            .
          </p>
          <Link className="legal-document-home" href="/">
            Return to FaultPlane
          </Link>
        </article>
        <InnerPageCTA
          title="Explore the runtime behind this policy."
          description="Review the public source or start with the local quickstart before choosing a deployment."
        />
      </main>
      <Footer />
    </>
  );
}
