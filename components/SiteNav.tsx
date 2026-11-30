"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const navigationLinks = [
  { label: "Platform", href: "/#platform" },
  { label: "Shield™", href: "/#shield" },
  { label: "Why FaultPlane", href: "/#compare" },
  { label: "Docs", href: "/quickstart" },
  { label: "Pricing", href: "/#pricing" },
];

export default function SiteNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <div aria-hidden="true" className="nav-spectrum-bar" />
      <div className="nav-shell w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="nav-links hidden md:flex">
          {navigationLinks.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions hidden md:flex">
          <a
            href="https://faultplane.vercel.app/login"
            className="h-9 px-4 inline-flex items-center text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            Sign in
          </a>
          <a
            href="https://faultplane.vercel.app/login"
            className="h-9 px-4 rounded-lg inline-flex items-center justify-center bg-[#1A73E8] hover:bg-[#1557B0] text-white text-sm font-medium shadow-sm"
          >
            Get Started Free
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="nav-menu-toggle md:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className="nav-mobile-panel"
        hidden={!mobileMenuOpen}
      >
        <div className="nav-mobile-links">
          {navigationLinks.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-mobile-actions">
          <a
            href="https://faultplane.vercel.app/login"
            onClick={() => setMobileMenuOpen(false)}
          >
            Sign in
          </a>
          <a
            className="nav-mobile-primary"
            href="https://faultplane.vercel.app/login"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started Free <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}

