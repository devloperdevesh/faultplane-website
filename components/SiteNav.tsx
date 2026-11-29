"use client";

import Link from "next/link";
import Logo from "./Logo";

export default function SiteNav() {
  return (
    <nav className="site-nav">
      <div aria-hidden="true" className="nav-spectrum-bar" />
      <div className="nav-shell max-w-[1160px] mx-auto px-6">

        <Logo />

        <div className="nav-links">
          <Link href="/architecture">Architecture</Link>
          <Link href="/#evidence">Benchmarks</Link>
          <Link href="/#comparison">Compare</Link>
          <a
            href="https://github.com/devloperdevesh/FaultPlane"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="nav-actions">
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
          </a>
        </div>

      </div>
    </nav>
  );
}

