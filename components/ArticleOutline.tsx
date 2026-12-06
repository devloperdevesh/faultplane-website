"use client";

import { useEffect, useState } from "react";

export type OutlineItem = {
  id: string;
  label: string;
};

export default function ArticleOutline({ items }: { items: OutlineItem[] }) {
  const [activeSection, setActiveSection] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              Math.abs(left.boundingClientRect.top - window.innerHeight * 0.2) -
              Math.abs(right.boundingClientRect.top - window.innerHeight * 0.2),
          );
        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="self-start lg:sticky lg:top-28">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
        TABLE OF CONTENTS
      </p>
      <nav
        className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible"
        aria-label="Article sections"
      >
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              className={`shrink-0 rounded-lg border-l-2 px-3 py-2 text-xs transition lg:shrink ${
                isActive
                  ? "border-[#1A73E8] bg-[#E8F0FE] font-semibold text-[#1A73E8]"
                  : "border-transparent text-zinc-600 hover:bg-white hover:text-zinc-950"
              }`}
              href={`#${item.id}`}
              key={item.id}
              aria-current={isActive ? "location" : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
