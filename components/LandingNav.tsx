"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Platform", href: "/#product-suite" },
  { label: "Solutions", href: "/#why-faultplane" },
  { label: "Developers", href: "/#quickstart" },
  { label: "Pricing", href: "/pricing#deployment-options" },
  { label: "Docs", href: "/docs" },
];

export default function LandingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fp-landing-nav-shell">
      <nav className="fp-landing-nav" aria-label="Main navigation">
        <Logo className="fp-landing-brand" />

        <div className="fp-landing-nav-links">
          {links.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="fp-landing-nav-actions">
          <a
            className="fp-landing-sign-in"
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign in
          </a>
          <a
            className="fp-home-cta-primary fp-landing-start"
            href="https://faultplane.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Started Free
          </a>
        </div>

        <button
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="fp-landing-mobile-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          type="button"
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        {mobileOpen && (
          <div className="fp-landing-mobile-panel">
            {links.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://faultplane.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              Sign in
            </a>
            <a
              className="fp-home-cta-primary"
              href="https://faultplane.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              Get Started Free
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
