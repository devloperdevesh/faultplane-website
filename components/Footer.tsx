import Link from "next/link";
import Logo from "./Logo";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Session Continuity Runtime", href: "/#product" },
      { label: "FaultPlane Shield™ (eBPF/XDP)", href: "/#shield" },
      { label: "Runaway Token Guard", href: "/#shield" },
      { label: "Interactive Failure Lab", href: "/failure-lab" },
      {
        label: "Control Plane Login",
        href: "https://faultplane.vercel.app/login",
        external: true,
      },
    ],
  },
  {
    title: "Comparisons",
    links: [
      { label: "FaultPlane vs. LiteLLM & Gateways", href: "/#comparison" },
      { label: "FaultPlane vs. Temporal & Restate", href: "/#comparison" },
      { label: "Why FaultPlane", href: "/#why" },
    ],
  },
  {
    title: "Developers & Resources",
    links: [
      { label: "Quickstart CLI", href: "/quickstart" },
      { label: "Documentation", href: "/docs" },
      { label: "Architecture", href: "/architecture" },
      { label: "Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
      {
        label: "GitHub Repository",
        href: "https://github.com/devloperdevesh/FaultPlane",
        external: true,
      },
      {
        label: "Apache-2.0 License",
        href: "https://www.apache.org/licenses/LICENSE-2.0",
        external: true,
      },
    ],
  },
  {
    title: "Legal & Trust",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Master Subscription Agreement", href: "/msa" },
      { label: "Security & GDPR", href: "/security" },
    ],
  },
];

export default function Footer() {
  return (
    <>
      <section
        className="footer-updates-section relative z-20"
        aria-labelledby="footer-updates-heading"
      >
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="footer-updates-card">
            <div className="footer-updates-copy">
              <span className="footer-updates-eyebrow">STAY UP-TO-DATE</span>
              <h2 id="footer-updates-heading">
                Runtime releases &amp; kernel notes delivered to your inbox
              </h2>
              <p>Get product updates through your FaultPlane workspace.</p>
            </div>
            <a
              className="footer-updates-cta"
              href="https://faultplane.vercel.app/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Updates <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer relative z-20" aria-label="FaultPlane site footer">
        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 footer-main">
          <div className="footer-brand-block">
            <Logo className="footer-brand" />
            <p>
              OS-level session continuity and kernel runtime protection for
              autonomous AI agents.
            </p>
            <nav className="footer-social-links" aria-label="FaultPlane social links">
              <a
                href="https://www.linkedin.com/company/faultplane/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FaultPlane on LinkedIn"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1-.004-4.124 2.062 2.062 0 0 1 .004 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://github.com/devloperdevesh/FaultPlane"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FaultPlane on GitHub"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.58.1.8-.25.8-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.12-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.18 3.2-1.18.64 1.59.24 2.76.12 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
            </nav>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {footerSections.map((section) => (
              <div className="footer-link-column" key={section.title}>
                <h2>{section.title}</h2>
                {section.links.map((link) =>
                  "external" in link && link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href}>
                      {link.label}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="container w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 footer-bottom">
          <span>© 2026 FaultPlane. All rights reserved.</span>
          <a href="mailto:deveshchauhan00001@gmail.com">Contact FaultPlane</a>
        </div>
      </footer>
    </>
  );
}
