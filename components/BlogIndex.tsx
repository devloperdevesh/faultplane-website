"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { editorialPosts } from "@/app/blog/articles";

const filters = ["All posts", "Comparisons", "Architecture", "Guides"] as const;
type Filter = (typeof filters)[number];

export default function BlogIndex() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All posts");
  const [query, setQuery] = useState("");

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return editorialPosts.filter((post) => {
      const matchesFilter =
        activeFilter === "All posts" || post.category === activeFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${post.title} ${post.summary} ${post.category} ${post.label}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
      <header className="max-w-4xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1A73E8]">
          FAULTPLANE / FIELD NOTES
        </p>
        <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-zinc-950 sm:text-6xl">
          Engineering for the{" "}
          <span className="text-[#1A73E8]">failure boundary.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Deep technical comparisons and practical notes on live agent streams,
          durable execution, and resilient GPU infrastructure.
        </p>
      </header>

      <section
        className="mt-14 border-y border-zinc-200 py-5"
        aria-label="Filter articles"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Article categories"
          >
            {filters.map((filter) => (
              <button
                className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                  activeFilter === filter
                    ? "border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8]"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                }`}
                type="button"
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-zinc-500 focus-within:border-[#1A73E8] focus-within:ring-2 focus-within:ring-blue-100 lg:max-w-sm">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
              type="search"
              placeholder="Search the journal..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
      </section>

      <div className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
        <span>Latest writing</span>
        <span>{visiblePosts.length.toString().padStart(2, "0")} ARTICLES</span>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="mt-3 divide-y divide-zinc-200 border-y border-zinc-200">
          {visiblePosts.map((post, index) => (
            <article
              className="group grid gap-5 py-7 transition-colors sm:grid-cols-[72px_minmax(0,1fr)_auto] sm:items-start sm:gap-8 sm:py-9"
              key={post.slug}
            >
              <span className="font-mono text-xs text-zinc-400">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                  <span className="rounded-full bg-[#E8F0FE] px-2.5 py-1 text-[#1A73E8]">
                    {post.category}
                  </span>
                  <span className="text-zinc-400">{post.label}</span>
                  <span className="text-zinc-400">{post.readingTime}</span>
                </div>
                <h2 className="mt-4 max-w-4xl text-xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-2xl">
                  <Link
                    className="decoration-[#1A73E8] decoration-2 underline-offset-4 group-hover:underline"
                    href={post.href}
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600 sm:text-base">
                  {post.summary}
                </p>
              </div>
              <span className="hidden pt-1 font-mono text-xs text-zinc-400 sm:block">
                READ →
              </span>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-8 text-center text-sm text-zinc-600">
          No articles match that search. Try another term or select a different
          category.
        </p>
      )}
    </div>
  );
}
