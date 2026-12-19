"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";

const engineeringNotes = [
  {
    category: "CORE RUNTIME",
    tone: "blue",
    accent: "#1A73E8",
    title: "Explore the local runtime API",
    summary:
      'Set the client base_url to "http://localhost:9090/v1" to route OpenAI-compatible requests through FaultPlane. The Go runtime checkpoints acknowledged stream offsets and promotes a configured standby without changing the agent SDK.',
    href: "/quickstart",
    link: "Open the quickstart",
    visualStatus: "ACTIVE LAYER · SOCKET BOUNDARY",
    visualHeadline: "Recover streams at the socket boundary.",
    visualSummary:
      "The Go runtime tracks acknowledged stream offsets without changing the agent SDK. When a worker fails, the session can promote a configured standby and continue from its checkpoint.",
  },
  {
    category: "KERNEL SHIELD",
    tone: "green",
    accent: "#137333",
    title: "Check kernel capabilities before deployment",
    summary:
      "FaultPlane Shield™ adds optional Rust and eBPF/XDP protection on supported Linux hosts. Host kernel capabilities and privileges determine which network controls are available to each deployment.",
    href: "/architecture",
    link: "Explore the architecture",
    visualStatus: "KERNEL GUARD · eBPF/XDP",
    visualHeadline: "Apply network policy at the kernel boundary.",
    visualSummary:
      "On supported Linux hosts, Shield™ applies eBPF/XDP controls before traffic reaches GPU workers. The Go runtime keeps session checkpoints and standby recovery independent from kernel protection.",
  },
  {
    category: "CONTROL PLANE",
    tone: "amber",
    accent: "#B45309",
    title: "Keep recovery operations authenticated",
    summary:
      "Authenticated control-plane operations surface worker health, checkpoint offsets, and recovery events for workspace monitoring. Keep credentials server-side and protect these routes behind deployment access controls.",
    href: "/quickstart",
    link: "Review the local setup",
    visualStatus: "WORKSPACE TELEMETRY",
    visualHeadline: "See the signals behind each handoff.",
    visualSummary:
      "The control plane surfaces worker health, stream offsets, and recovery events across your deployment. Keep operations authenticated and validate route access before exposing integrations.",
  },
  {
    category: "OPEN-SOURCE",
    tone: "rose",
    accent: "#EA4335",
    title: "Build on an Apache-2.0 session runtime",
    summary:
      "The Go session runtime is Apache-2.0 and self-hostable. FaultPlane Shield™ and the hosted Control Plane are separate commercial layers.",
    href: "/guides/stateless-gateways-live-llm-streams",
    link: "Read the architecture guide",
    visualStatus: "APACHE-2.0 CORE",
    visualHeadline: "Open-source continuity for existing agent stacks.",
    visualSummary:
      "The Apache-2.0 Go runtime provides socket-boundary session continuity and checkpointed streams. Adopt it through a compatible base URL while keeping existing agent SDKs in place.",
  },
] as const;

function SessionFlowDiagram({ dark = false }: { dark?: boolean }) {
  const border = dark ? "#475467" : "#cbd5e1";
  const text = dark ? "#f8fafc" : "#1e293b";
  const muted = dark ? "#cbd5e1" : "#475569";
  const panel = dark ? "#1d2939" : "#ffffff";

  return (
    <svg
      aria-hidden="true"
      className="product-flow-diagram w-full max-w-full h-auto"
      fill="none"
      viewBox="0 0 620 250"
    >
      <path d="M146 124h92m142 0h62V68h40m-40 56v57h40" stroke={border} strokeWidth="2" />
      <path d="M146 124h92" stroke="#1a73e8" strokeWidth="2.5" />
      <path d="M380 124h62V181h40" stroke="#34a853" strokeDasharray="5 6" strokeWidth="2" />
      <path
        className="product-flow-data-flow product-flow-data-flow-blue"
        d="M146 124h92"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="3"
      />
      <path
        className="product-flow-data-flow product-flow-data-flow-green"
        d="M380 124h62V181h40"
        fill="none"
        stroke="#6ee7b7"
        strokeWidth="3"
      />
      <rect x="18" y="91" width="128" height="66" rx="14" fill={panel} stroke={border} />
      <rect x="238" y="91" width="142" height="66" rx="14" fill={panel} stroke={border} />
      <rect x="442" y="40" width="158" height="56" rx="14" fill={panel} stroke={border} />
      <rect x="442" y="153" width="158" height="56" rx="14" fill={panel} stroke="#34a853" />
      <circle cx="146" cy="124" r="5" fill="#1a73e8" />
      <circle cx="380" cy="124" r="5" fill="#1a73e8" />
      <circle cx="442" cy="181" r="5" fill="#34a853" />
      <text x="82" y="119" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        CLIENT AGENT
      </text>
      <text x="82" y="137" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        LIVE STREAM
      </text>
      <text x="309" y="119" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        FAULTPLANE
      </text>
      <text x="309" y="137" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        CHECKPOINT BUFFER
      </text>
      <text x="521" y="64" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        WORKER-01
      </text>
      <text x="521" y="80" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        PRIMARY
      </text>
      <text x="521" y="177" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        WORKER-02
      </text>
      <text x="521" y="193" fill="#34a853" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        STANDBY
      </text>
      <text x="310" y="231" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        REFERENCE HANDOFF · SIGNAL → CHECKPOINT → STANDBY
      </text>
    </svg>
  );
}

function ShieldFlowDiagram() {
  return (
    <svg
      aria-hidden="true"
      className="product-flow-diagram w-full max-w-full h-auto"
      fill="none"
      viewBox="0 0 620 250"
    >
      <path d="M148 102h116m0 0h88m0 0h118M148 158h116m0 0h88m0 0h118" stroke="#cbd5e1" strokeDasharray="5 6" strokeWidth="2" />
      <path d="M148 102h116m0 56h116" stroke="#1a73e8" strokeWidth="2.5" />
      <path
        className="product-flow-data-flow product-flow-data-flow-blue"
        d="M148 102h116m0 0h88m0 0h118M148 158h116m0 56h116"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="3"
      />
      <rect x="18" y="78" width="130" height="104" rx="16" fill="#fff" stroke="#cbd5e1" />
      <rect x="264" y="65" width="176" height="130" rx="18" fill="#fff" stroke="#818cf8" strokeWidth="2" />
      <rect x="470" y="78" width="132" height="104" rx="16" fill="#fff" stroke="#cbd5e1" />
      <path d="M352 91 382 103v22c0 21-12 37-30 47-18-10-30-26-30-47v-22l30-12Z" fill="#eef2ff" stroke="#6366f1" strokeWidth="2" />
      <path d="m340 125 8 8 16-18" stroke="#4f46e5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <circle cx="148" cy="102" r="5" fill="#1a73e8" />
      <circle cx="148" cy="158" r="5" fill="#ea4335" />
      <circle cx="440" cy="102" r="5" fill="#34a853" />
      <circle cx="440" cy="158" r="5" fill="#fbbc04" />
      <text x="83" y="122" fill="#1e293b" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        INBOUND
      </text>
      <text x="83" y="140" fill="#475569" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        PACKETS
      </text>
      <text x="352" y="53" fill="#4338ca" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="12" fontWeight="700" textAnchor="middle">
        XDP ADMISSION
      </text>
      <text x="536" y="121" fill="#1e293b" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="13" textAnchor="middle">
        GPU WORKERS
      </text>
      <text x="536" y="139" fill="#475569" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        POLICY GATED
      </text>
      <rect x="245" y="213" width="214" height="25" rx="12.5" fill="#fefce8" stroke="#fde68a" />
      <text x="352" y="230" fill="#78350f" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        CONFIGURED SPEND CAP · $/HR
      </text>
    </svg>
  );
}

export function ProductShowcase() {
  return (
    <section
      aria-labelledby="product-showcase-heading"
      className="section product-showcase-section scroll-mt-24"
      id="product-showcase"
    >
      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">PRODUCT / RUNTIME + PROTECTION</span>
          <h2 id="product-showcase-heading">Two layers. One more resilient agent stack.</h2>
          <p>
            Start with the open-source runtime, then add deployment-specific
            kernel protection where your environment needs it.
          </p>
        </div>

        <div className="product-bento-grid grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <article className="product-bento-card product-bento-core h-full ring-1 ring-white/10">
            <div className="product-bento-visual product-bento-visual-dark">
              <div className="product-bento-visual-top">
                <span className="product-bento-product-name">
                  FaultPlane Core Runtime
                </span>
                <span className="product-bento-visual-label">
                  Go runtime · Linux transport
                </span>
              </div>
              <SessionFlowDiagram dark />
            </div>
            <div className="product-bento-copy">
              <span className="product-bento-eyebrow">Open-Source Runtime</span>
              <h3>Keep AI agent sessions recoverable across server failures.</h3>
              <Link className="fp-home-cta-primary product-bento-cta" href="/quickstart">
                Get started <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          <article className="product-bento-card product-bento-shield h-full ring-1 ring-slate-900/5">
            <div className="product-bento-visual product-bento-visual-light">
              <div className="product-bento-visual-top">
                <span className="product-bento-product-name">
                  FaultPlane Shield™ · eBPF/XDP
                </span>
                <span className="product-bento-visual-label">
                  Kernel packet admission · workload policy
                </span>
              </div>
              <ShieldFlowDiagram />
            </div>
            <div className="product-bento-copy">
              <span className="product-bento-eyebrow">
                Production Kernel Engine
              </span>
              <h3>Protect multi-GPU clusters from floods and runaway loops.</h3>
              <Link
                className="fp-home-cta-primary product-bento-cta"
                href="/pricing#deployment-options"
              >
                Explore Shield™ <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function EngineeringUpdates() {
  const [activeNoteIndex, setActiveNoteIndex] = useState(0);
  const activeNote = engineeringNotes[activeNoteIndex];

  return (
    <section
      aria-labelledby="engineering-updates-heading"
      className="section engineering-updates-section scroll-mt-24"
      id="engineering-updates"
    >
      <div className="container w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="section-heading">
          <span className="section-kicker">ENGINEERING / FIELD NOTES</span>
          <h2 id="engineering-updates-heading">
            Engineering field notes
          </h2>
          <p>
            Practical notes on the public runtime, optional kernel controls,
            and the boundary between workflow and transport recovery.
          </p>
        </div>

        <div className="engineering-updates-grid items-stretch">
          <div className="engineering-update-list" role="group" aria-label="Engineering notes">
            {engineeringNotes.map((note, index) => {
              const isActive = index === activeNoteIndex;
              const triggerId = `engineering-update-trigger-${index}`;
              const panelId = `engineering-update-panel-${index}`;

              return (
                <div
                  className={`engineering-update-item${isActive ? " is-active" : ""}`}
                  key={note.category}
                >
                  <button
                    className="engineering-update-trigger"
                    id={triggerId}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveNoteIndex(index)}
                  >
                    <span className={`engineering-update-tag engineering-update-tag-${note.tone}`}>
                      {note.category}
                    </span>
                    <span className="engineering-update-title">{note.title}</span>
                    <span className="engineering-update-toggle" aria-hidden="true">
                      <span className="engineering-update-plus">+</span>
                      <span className="engineering-update-minus">−</span>
                    </span>
                  </button>
                  <div
                    className="engineering-update-content"
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <div className="engineering-update-content-inner">
                      <p>{note.summary}</p>
                      <Link href={note.href}>
                        {note.link} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside
            className="engineering-diagram-card"
            style={{ "--engineering-accent": activeNote.accent } as CSSProperties}
          >
            <div className="engineering-diagram-heading">
              <span className="engineering-live-pill">
                <span aria-hidden="true" />
                {activeNote.visualStatus}
              </span>
              <h3>{activeNote.visualHeadline}</h3>
              <p>{activeNote.visualSummary}</p>
            </div>
            <svg
              className="engineering-runtime-diagram w-full max-w-full h-auto"
              role="img"
              aria-label="Client Agent connects through the FaultPlane Checkpoint Buffer to worker-01 and worker-02."
              viewBox="0 0 640 220"
              fill="none"
            >
              <defs>
                <linearGradient id="engineering-diagram-wash" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#EFF6FF" />
                  <stop offset="1" stopColor="#ECFDF5" />
                </linearGradient>
                <linearGradient id="engineering-diagram-route" x1="150" y1="100" x2="480" y2="100" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1A73E8" />
                  <stop offset="1" stopColor="#34A853" />
                </linearGradient>
              </defs>
              <rect x="1" y="1" width="638" height="218" rx="20" fill="url(#engineering-diagram-wash)" stroke="#DCE6F3" />
              <path d="M150 110H180M350 110H390M390 110V64H420M390 110V156H420" stroke="#C7D2E2" strokeWidth="2" />
              <path className="engineering-runtime-route" d="M150 110H180M350 110H390V156H420" stroke="url(#engineering-diagram-route)" strokeWidth="3" strokeLinecap="round" />
              <rect x="20" y="78" width="130" height="64" rx="14" fill="#fff" stroke="#CBD5E1" />
              <rect x="180" y="68" width="170" height="84" rx="16" fill="#fff" stroke="var(--engineering-accent)" strokeWidth="2" />
              <rect x="420" y="36" width="190" height="56" rx="14" fill="#fff" stroke="#CBD5E1" />
              <rect x="420" y="128" width="190" height="56" rx="14" fill="#F0FDF4" stroke="#86EFAC" />
              <circle cx="150" cy="110" r="5" fill="#1A73E8" />
              <circle cx="390" cy="156" r="5" fill="#34A853" />
              <text x="85" y="106" fill="#18181B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="12" fontWeight="700" textAnchor="middle">CLIENT AGENT</text>
              <text x="85" y="124" fill="#64748B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">LIVE STREAM</text>
              <text x="265" y="104" fill="#18181B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" textAnchor="middle">FAULTPLANE</text>
              <text x="265" y="124" fill="#475569" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">CHECKPOINT BUFFER</text>
              <text x="515" y="60" fill="#18181B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" textAnchor="middle">worker-01</text>
              <text x="515" y="76" fill="#64748B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">PRIMARY · READY</text>
              <text x="515" y="152" fill="#18181B" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fontWeight="700" textAnchor="middle">worker-02</text>
              <text x="515" y="168" fill="#15803D" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">STANDBY · READY</text>
              <circle className="engineering-runtime-packet" r="4" fill="#34A853">
                <animateMotion dur="2.4s" repeatCount="indefinite" path="M150 110H180 350 390V156H420" />
              </circle>
            </svg>
            <div
              className="engineering-runtime-diagram-mobile"
              role="img"
              aria-label="Client Agent streams through the FaultPlane Checkpoint Buffer to primary worker-01 or standby worker-02."
            >
              <span className="engineering-mobile-node is-client">CLIENT AGENT</span>
              <span className="engineering-mobile-flow" aria-hidden="true">↓ STREAM</span>
              <span className="engineering-mobile-node is-buffer">FAULTPLANE CHECKPOINT BUFFER</span>
              <span className="engineering-mobile-flow" aria-hidden="true">↓ STANDBY ROUTE</span>
              <span className="engineering-mobile-workers">
                <span className="engineering-mobile-node is-primary">
                  <strong>worker-01</strong>
                  <small>PRIMARY · READY</small>
                </span>
                <span className="engineering-mobile-node is-standby">
                  <strong>worker-02</strong>
                  <small>STANDBY · READY</small>
                </span>
              </span>
            </div>
            <div className="engineering-telemetry">
              <span><strong>0B</strong> Tokens Dropped</span>
              <span><strong>Local</strong> Standby Promotion</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
