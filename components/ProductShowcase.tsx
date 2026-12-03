import Link from "next/link";

const engineeringNotes = [
  {
    category: "CORE RUNTIME",
    tone: "blue",
    title: "Explore the local runtime API",
    summary:
      "The public Go daemon defaults to port 8080 and publishes local health, worker, and telemetry routes. OpenAI-compatible provider traffic uses a gateway configured for the /v1 API.",
    href: "/quickstart",
    link: "Open the quickstart",
  },
  {
    category: "KERNEL SHIELD",
    tone: "green",
    title: "Check kernel capabilities before deployment",
    summary:
      "Kernel status, event, and hook routes appear when the kernel monitor is configured. Linux support and host privileges determine the controls available to each deployment.",
    href: "/architecture",
    link: "Explore the architecture",
  },
  {
    category: "CONTROL PLANE",
    tone: "amber",
    title: "Keep recovery operations authenticated",
    summary:
      "Workflow, checkpoint, and recovery operations require authentication. Keep those credentials server-side and confirm route access in the API reference before exposing an integration.",
    href: "/quickstart",
    link: "Review the local setup",
  },
  {
    category: "OPEN-SOURCE",
    tone: "rose",
    title: "Separate workflow recovery from transport recovery",
    summary:
      "The Go simulator demonstrates restoring a workflow checkpoint after a simulated agent crash, illustrating application-level recovery.",
    href: "/guides/stateless-gateways-live-llm-streams",
    link: "Read the architecture guide",
  },
] as const;

function SessionFlowDiagram({ dark = false }: { dark?: boolean }) {
  const border = dark ? "#475467" : "#cbd5e1";
  const text = dark ? "#f8fafc" : "#344054";
  const muted = dark ? "#98a2b3" : "#667085";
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
      <rect x="18" y="91" width="128" height="66" rx="14" fill={panel} stroke={border} />
      <rect x="238" y="91" width="142" height="66" rx="14" fill={panel} stroke={border} />
      <rect x="442" y="40" width="158" height="56" rx="14" fill={panel} stroke={border} />
      <rect x="442" y="153" width="158" height="56" rx="14" fill={panel} stroke="#34a853" />
      <circle cx="146" cy="124" r="5" fill="#1a73e8" />
      <circle cx="380" cy="124" r="5" fill="#1a73e8" />
      <circle cx="442" cy="181" r="5" fill="#34a853" />
      <text x="82" y="119" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" textAnchor="middle">
        CLIENT AGENT
      </text>
      <text x="82" y="137" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        LIVE STREAM
      </text>
      <text x="309" y="119" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        FAULTPLANE
      </text>
      <text x="309" y="137" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        CHECKPOINT BUFFER
      </text>
      <text x="521" y="64" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        WORKER-01
      </text>
      <text x="521" y="80" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        PRIMARY
      </text>
      <text x="521" y="177" fill={text} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        WORKER-02
      </text>
      <text x="521" y="193" fill="#34a853" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        STANDBY
      </text>
      <text x="310" y="231" fill={muted} fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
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
      <rect x="18" y="78" width="130" height="104" rx="16" fill="#fff" stroke="#cbd5e1" />
      <rect x="264" y="65" width="176" height="130" rx="18" fill="#fff" stroke="#818cf8" strokeWidth="2" />
      <rect x="470" y="78" width="132" height="104" rx="16" fill="#fff" stroke="#cbd5e1" />
      <path d="M352 91 382 103v22c0 21-12 37-30 47-18-10-30-26-30-47v-22l30-12Z" fill="#eef2ff" stroke="#6366f1" strokeWidth="2" />
      <path d="m340 125 8 8 16-18" stroke="#4f46e5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <circle cx="148" cy="102" r="5" fill="#1a73e8" />
      <circle cx="148" cy="158" r="5" fill="#ea4335" />
      <circle cx="440" cy="102" r="5" fill="#34a853" />
      <circle cx="440" cy="158" r="5" fill="#fbbc04" />
      <text x="83" y="122" fill="#344054" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        INBOUND
      </text>
      <text x="83" y="140" fill="#667085" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        PACKETS
      </text>
      <text x="352" y="53" fill="#4f46e5" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" fontWeight="700" textAnchor="middle">
        XDP ADMISSION
      </text>
      <text x="536" y="121" fill="#344054" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="10" textAnchor="middle">
        GPU WORKERS
      </text>
      <text x="536" y="139" fill="#667085" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
        POLICY GATED
      </text>
      <rect x="245" y="213" width="214" height="25" rx="12.5" fill="#fefce8" stroke="#fde68a" />
      <text x="352" y="230" fill="#854d0e" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" textAnchor="middle">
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
          <article className="product-bento-card product-bento-core h-full">
            <div className="product-bento-visual product-bento-visual-dark">
              <div className="product-bento-visual-top">
                <span className="product-bento-product-name">
                  FAULTPLANE CORE RUNTIME
                </span>
                <span className="product-bento-visual-label">
                  AVAILABLE ON GO + LINUX TRANSPORT
                </span>
              </div>
              <SessionFlowDiagram dark />
            </div>
            <div className="product-bento-copy">
              <span className="product-bento-eyebrow">OPEN-SOURCE RUNTIME</span>
              <h3>Keep AI agent sessions recoverable across server failures.</h3>
              <Link className="product-bento-cta" href="/quickstart">
                Get started <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          <article className="product-bento-card product-bento-shield h-full">
            <div className="product-bento-visual product-bento-visual-light">
              <div className="product-bento-visual-top">
                <span className="product-bento-product-name">
                  FAULTPLANE SHIELD™ · eBPF/XDP
                </span>
                <span className="product-bento-visual-label">
                  KERNEL PACKET ADMISSION · WORKLOAD POLICY
                </span>
              </div>
              <ShieldFlowDiagram />
            </div>
            <div className="product-bento-copy">
              <span className="product-bento-eyebrow">PRODUCTION KERNEL ENGINE</span>
              <h3>Protect multi-GPU clusters from floods and runaway loops.</h3>
              <Link className="product-bento-cta" href="/#pricing">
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
            Engineering Releases &amp; Architecture Notes
          </h2>
          <p>
            Practical notes on the public runtime, optional kernel controls,
            and the boundary between workflow and transport recovery.
          </p>
        </div>

        <div className="engineering-updates-grid items-stretch">
          <div className="engineering-update-list">
            {engineeringNotes.map((note) => (
              <details className="engineering-update-item" key={note.category}>
                <summary>
                  <span className={`engineering-update-tag engineering-update-tag-${note.tone}`}>
                    {note.category}
                  </span>
                  <span className="engineering-update-title">{note.title}</span>
                  <span className="engineering-update-toggle" aria-hidden="true">
                    <span className="engineering-update-plus">+</span>
                    <span className="engineering-update-minus">−</span>
                  </span>
                </summary>
                <div className="engineering-update-content">
                  <div className="engineering-update-content-inner">
                    <p>{note.summary}</p>
                    <Link href={note.href}>
                      {note.link} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </details>
            ))}
          </div>

          <aside className="engineering-diagram-card">
            <div className="engineering-diagram-heading">
              <span className="section-kicker">SESSION HANDOFF / ILLUSTRATIVE</span>
              <h3>Checkpoint the stream. Route to healthy capacity.</h3>
            </div>
            <SessionFlowDiagram />
            <p>
              Diagram illustrates a possible recovery path. Confirm transport,
              protocol, and workload behavior in your deployment.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
