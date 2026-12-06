import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Engineering Changelog",
  description:
    "A versioned timeline of FaultPlane runtime, Control Plane, and Shield™ engineering updates.",
  alternates: { canonical: "/changelog" },
};

const releases = [
  {
    version: "v1.0.0",
    title: "Control Plane & OAuth",
    tags: ["CONTROL PLANE"],
    summary:
      "A version milestone for Control Plane access and OAuth sign-in, alongside the Apache-2.0 Go runtime.",
    details: [
      "Control Plane access for managing a FaultPlane workspace.",
      "OAuth sign-in for the hosted account experience.",
      "The public Go session runtime remains separately available under Apache-2.0.",
    ],
  },
  {
    version: "v0.9.5",
    title: "Lock-Free Go Ring Buffer",
    tags: ["RUNTIME"],
    summary:
      "Runtime checkpoint tracking uses a lock-free ring-buffer design to keep bounded stream state close to the transport.",
    details: [
      "Tracks stream progress in runtime memory; it is not a durable workflow database.",
      "Recovery boundaries remain dependent on protocol acknowledgements and application semantics.",
    ],
  },
  {
    version: "v0.9.0",
    title: "eBPF/XDP Shield™ Preview",
    tags: ["SECURITY"],
    summary:
      "Preview milestone for the commercial Rust and Linux eBPF/XDP protection layer on supported hosts.",
    details: [
      "Host and kernel requirements apply; validate compatibility before deployment.",
      "Packet-level safeguards complement, rather than replace, application and network security controls.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-[#FAF9F6] text-zinc-950">
        <div className="mx-auto w-full max-w-5xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
          <header className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#1A73E8]">
              FAULTPLANE / RELEASE NOTES
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] sm:text-6xl">
              Built in the open.
              <br />
              <span className="text-[#1A73E8]">Shipped in layers.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600">
              A concise timeline of milestones across the Go runtime, hosted
              Control Plane, and Linux protection layer.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["RUNTIME", "CONTROL PLANE", "SECURITY"].map((tag) => (
                <span
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-zinc-600"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <section className="mt-14" aria-label="Release timeline">
            <ol className="relative space-y-7 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-zinc-200 sm:space-y-9">
              {releases.map((release) => (
                <li
                  className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-4 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-6"
                  key={release.version}
                >
                  <span className="relative z-10 mt-6 flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-[#E8F0FE] text-[#1A73E8]">
                    <span className="h-2 w-2 rounded-full bg-[#1A73E8]" />
                  </span>
                  <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_8px_28px_rgba(20,32,54,0.04)] sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#1A73E8]">
                        {release.version}
                      </span>
                      {release.tags.map((tag) => (
                        <span
                          className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-600"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="mt-4 text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                      {release.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
                      {release.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-zinc-100 pt-5">
                      {release.details.map((detail) => (
                        <li
                          className="flex gap-3 text-sm leading-6 text-zinc-700"
                          key={detail}
                        >
                          <span className="font-mono text-[#137333]">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-6">
            <p className="text-sm leading-6 text-zinc-600">
              Want the implementation details behind a release?
            </p>
            <Link
              className="font-semibold text-[#1A73E8] hover:underline"
              href="/blog"
            >
              Read engineering articles →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
