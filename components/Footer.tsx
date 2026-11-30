import Link from "next/link";
import Logo from "./Logo";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Architecture", href: "/architecture" },
      { label: "Failure Lab", href: "/failure-lab" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Quickstart", href: "/quickstart" },
      { label: "Feedback", href: "/feedback" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Framework compatibility", href: "/#integrations" },
      { label: "Apache-2.0 License", href: "https://www.apache.org/licenses/LICENSE-2.0", external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Commercial", href: "/commercial" },
      { label: "Workspace login", href: "https://faultplane.vercel.app/login", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer" aria-label="FaultPlane site footer">
      <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 footer-main">
        <div className="footer-brand-block">
          <Logo className="footer-brand" />
          <p>
            OS-level session continuity and kernel runtime protection for
            autonomous AI agents.
          </p>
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
                    rel="noreferrer"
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

      <div className="container w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 footer-bottom">
        <span>© 2026 FaultPlane. All rights reserved.</span>
        <nav className="footer-legal-links" aria-label="Legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/security">Security</Link>
        </nav>
      </div>
    </footer>
  );
}
