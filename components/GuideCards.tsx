import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  engineeringGuides,
  type EngineeringGuide,
} from "@/app/guides/guides";

type GuideCardsProps = {
  showHeading?: boolean;
};

function GuideCardIllustration({ guide }: { guide: EngineeringGuide }) {
  const titleId = `guide-art-title-${guide.slug}`;
  const descriptionId = `guide-art-description-${guide.slug}`;

  if (guide.slug === "spot-gpu-preemptions-ai-agents") {
    return (
      <svg
        aria-labelledby={`${titleId} ${descriptionId}`}
        className="guide-card-art-svg"
        role="img"
        viewBox="0 0 640 300"
      >
        <title id={titleId}>Spot GPU preemption and standby handoff</title>
        <desc id={descriptionId}>
          An illustrative timeline from an active GPU worker through a preemption
          signal to a standby worker, with a stream checkpoint between them.
        </desc>
        <defs>
          <linearGradient id={`${guide.slug}-background`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#101828" />
            <stop offset="1" stopColor="#173D76" />
          </linearGradient>
          <pattern
            height="32"
            id={`${guide.slug}-grid`}
            patternUnits="userSpaceOnUse"
            width="32"
          >
            <path d="M32 0H0V32" fill="none" stroke="#fff" strokeOpacity=".07" />
          </pattern>
        </defs>
        <rect fill={`url(#${guide.slug}-background)`} height="300" width="640" />
        <rect fill={`url(#${guide.slug}-grid)`} height="300" width="640" />
        <text className="guide-art-overline" x="32" y="38">
          SPOT GPU PREEMPTION · ILLUSTRATIVE
        </text>
        <rect className="guide-art-panel guide-art-panel-dark" height="72" rx="14" width="150" x="32" y="76" />
        <circle cx="54" cy="99" fill="#34A853" r="5" />
        <text className="guide-art-label-light" x="68" y="103">
          ACTIVE WORKER
        </text>
        <text className="guide-art-small-light" x="50" y="129">
          GPU NODE · PRIMARY
        </text>
        <path d="M182 112H253" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="253" cy="112" fill="#EA4335" r="7" />
        <path d="M253 119V183H343" fill="none" stroke="#FCA5A5" strokeDasharray="5 6" strokeWidth="2" />
        <rect className="guide-art-event" height="32" rx="9" width="144" x="183" y="143" />
        <text className="guide-art-event-text" x="201" y="164">
          PREEMPTION SIGNAL
        </text>
        <rect className="guide-art-panel guide-art-panel-blue" height="72" rx="14" width="150" x="343" y="147" />
        <path d="M362 182H385l9-12 11 22 10-10h54" fill="none" stroke="#93C5FD" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <text className="guide-art-label-light" x="362" y="169">
          STREAM CHECKPOINT
        </text>
        <path d="M493 183H532" stroke="#86EFAC" strokeWidth="2" />
        <rect className="guide-art-panel guide-art-panel-dark" height="72" rx="14" width="116" x="532" y="147" />
        <circle cx="553" cy="170" fill="#34A853" r="5" />
        <text className="guide-art-small-light" x="566" y="174">
          STANDBY
        </text>
        <text className="guide-art-small-light" x="548" y="199">
          HANDOFF PATH
        </text>
        <path d="M32 245H608" stroke="#fff" strokeOpacity=".18" />
        <text className="guide-art-footnote" x="32" y="270">
          RECOVERY DESIGN · DEPLOYMENT PATTERNS
        </text>
      </svg>
    );
  }

  if (guide.slug === "stateless-gateways-live-llm-streams") {
    return (
      <svg
        aria-labelledby={`${titleId} ${descriptionId}`}
        className="guide-card-art-svg"
        role="img"
        viewBox="0 0 640 300"
      >
        <title id={titleId}>Request routing and stream-state illustration</title>
        <desc id={descriptionId}>
          A gateway request path is shown beside a separate ring-buffer stream
          checkpoint path.
        </desc>
        <defs>
          <linearGradient id={`${guide.slug}-background`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ECFDF5" />
            <stop offset="1" stopColor="#EEF2FF" />
          </linearGradient>
        </defs>
        <rect fill={`url(#${guide.slug}-background)`} height="300" width="640" />
        <text className="guide-art-overline guide-art-overline-dark" x="32" y="38">
          REQUEST ROUTING / STREAM STATE
        </text>
        <rect className="guide-art-panel" height="164" rx="16" width="254" x="32" y="65" />
        <text className="guide-art-label-dark" x="52" y="94">
          HTTP GATEWAY
        </text>
        <rect className="guide-art-node" height="42" rx="10" width="70" x="52" y="116" />
        <rect className="guide-art-node" height="42" rx="10" width="90" x="141" y="116" />
        <path d="M122 137H141" stroke="#475569" strokeWidth="2" />
        <text className="guide-art-small-dark" textAnchor="middle" x="87" y="142">
          CLIENT
        </text>
        <text className="guide-art-small-dark" textAnchor="middle" x="186" y="142">
          ROUTE
        </text>
        <path d="M231 137H249" stroke="#EA4335" strokeDasharray="4 5" strokeWidth="2" />
        <circle cx="249" cy="137" fill="#EA4335" r="8" />
        <path d="m245 133 8 8m0-8-8 8" stroke="#fff" strokeLinecap="round" strokeWidth="2" />
        <text className="guide-art-small-dark" x="52" y="187">
          REQUEST RETRY ≠ SESSION RESTORE
        </text>
        <rect className="guide-art-panel" height="164" rx="16" width="286" x="322" y="65" />
        <text className="guide-art-label-dark" x="342" y="94">
          TRANSPORT CHECKPOINT
        </text>
        <path d="M348 139H383M507 139H551" stroke="#137333" strokeWidth="2" />
        <rect className="guide-art-node-green" height="48" rx="11" width="70" x="342" y="115" />
        <text className="guide-art-small-dark" textAnchor="middle" x="377" y="143">
          STREAM
        </text>
        <rect className="guide-art-buffer" height="50" rx="11" width="124" x="383" y="114" />
        <rect height="24" rx="5" width="22" x="394" y="127" fill="#fff" />
        <rect height="24" rx="5" width="22" x="421" y="127" fill="#fff" />
        <rect height="24" rx="5" width="22" x="448" y="127" fill="#fff" />
        <rect height="24" rx="5" width="22" x="475" y="127" fill="#fff" />
        <rect className="guide-art-node-indigo" height="48" rx="11" width="70" x="526" y="115" />
        <text className="guide-art-small-dark" textAnchor="middle" x="561" y="143">
          STATE
        </text>
        <text className="guide-art-small-dark" x="342" y="187">
          EXPLICIT OFFSETS · APPLICATION SEMANTICS STILL MATTER
        </text>
        <text className="guide-art-footnote guide-art-footnote-dark" x="32" y="270">
          ARCHITECTURAL COMPARISON · DETAILS VARY BY IMPLEMENTATION
        </text>
      </svg>
    );
  }

  return (
    <svg
      aria-labelledby={`${titleId} ${descriptionId}`}
      className="guide-card-art-svg"
      role="img"
      viewBox="0 0 640 300"
    >
      <title id={titleId}>Kernel policy and runaway loop illustration</title>
      <desc id={descriptionId}>
        An illustrative token loop meets a kernel policy boundary before reaching
        a workload.
      </desc>
      <defs>
        <linearGradient id={`${guide.slug}-background`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFBEB" />
          <stop offset="1" stopColor="#FFF1F2" />
        </linearGradient>
        <linearGradient id={`${guide.slug}-shield`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F87171" />
        </linearGradient>
      </defs>
      <rect fill={`url(#${guide.slug}-background)`} height="300" width="640" />
      <text className="guide-art-overline guide-art-overline-dark" x="32" y="38">
        eBPF / XDP POLICY · ILLUSTRATIVE
      </text>
      <rect className="guide-art-node-amber" height="64" rx="14" width="144" x="32" y="99" />
      <text className="guide-art-label-dark" x="52" y="127">
        TOKEN LOOP
      </text>
      <text className="guide-art-small-dark" x="52" y="147">
        REPEATED REQUESTS
      </text>
      <path d="M176 131H247" stroke="#B45309" strokeWidth="2" />
      <circle cx="247" cy="131" fill="#EA4335" r="7" />
      <path d="M247 138V192H303" fill="none" stroke="#EA4335" strokeDasharray="5 6" strokeWidth="2" />
      <path d="m238 122 18 18m0-18-18 18" stroke="#fff" strokeLinecap="round" strokeWidth="2" />
      <path d="m369 74 66 25v49c0 49-28 79-66 100-38-21-66-51-66-100V99l66-25Z" fill={`url(#${guide.slug}-shield)`} stroke="#B45309" strokeWidth="2" />
      <path d="M336 142h22l12-20 14 43 12-23h18" fill="none" stroke="#7F1D1D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <text className="guide-art-label-dark" textAnchor="middle" x="369" y="180">
        POLICY GATE
      </text>
      <path d="M435 131H502" stroke="#B45309" strokeWidth="2" />
      <rect className="guide-art-node-coral" height="64" rx="14" width="122" x="502" y="99" />
      <text className="guide-art-label-dark" textAnchor="middle" x="563" y="127">
        WORKLOAD
      </text>
      <text className="guide-art-small-dark" textAnchor="middle" x="563" y="147">
        POLICY CHECK
      </text>
      <rect className="guide-art-budget" height="31" rx="15.5" width="190" x="274" y="239" />
      <text className="guide-art-budget-text" textAnchor="middle" x="369" y="260">
        CONFIGURED LIMIT · VERIFY SIGNAL
      </text>
    </svg>
  );
}

export default function GuideCards({ showHeading = true }: GuideCardsProps) {
  return (
    <div className="guide-cards-section">
      {showHeading && (
        <div className="guide-section-heading">
          <span className="section-kicker">HANDPICKED RESOURCES</span>
          <h2>Handpicked resources to help you get started.</h2>
        </div>
      )}
      <div className="guide-cards-grid items-stretch">
        {engineeringGuides.map((guide) => (
          <article className="guide-card h-full" key={guide.slug}>
            <div className="guide-card-art rounded-2xl overflow-hidden mb-5">
              <GuideCardIllustration guide={guide} />
            </div>
            <div className="guide-card-content">
              <div className="guide-card-meta">
                <span className="guide-card-category">{guide.category}</span>
                <span className="guide-card-meta-divider" aria-hidden="true">
                  ·
                </span>
                <span className="guide-card-reading-time">{guide.readingTime}</span>
              </div>
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <Link
                className="guide-card-link relative z-20 cursor-pointer transition-buttery"
                href={`/guides/${guide.slug}`}
              >
                <span>Read the guide</span>
                <span className="guide-card-link-icon">
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
