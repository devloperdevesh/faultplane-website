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
  const isPreemption = guide.slug === "spot-gpu-preemptions-ai-agents";
  const isGateway = guide.slug === "stateless-gateways-live-llm-streams";

  return (
    <svg
      aria-labelledby={`${titleId} ${descriptionId}`}
      className="guide-card-art-svg w-full max-w-full h-auto"
      role="img"
      viewBox="0 0 640 300"
    >
      <title id={titleId}>{guide.title}</title>
      <desc id={descriptionId}>
        Geometric illustration of {guide.title.toLowerCase()}.
      </desc>
      <defs>
        <linearGradient id={`${guide.slug}-background`} x1="0" x2="1" y1="0" y2="1">
          {isPreemption ? (
            <>
              <stop offset="0" stopColor="#0B1120" />
                <stop offset=".42" stopColor="#173D76" />
                <stop offset=".76" stopColor="#123C36" />
                <stop offset="1" stopColor="#142844" />
            </>
          ) : isGateway ? (
            <>
                <stop offset="0" stopColor="#EFF6FF" />
                <stop offset=".38" stopColor="#ECFDF5" />
                <stop offset=".72" stopColor="#FEFCE8" />
                <stop offset="1" stopColor="#FFF1F2" />
            </>
          ) : (
            <>
                <stop offset="0" stopColor="#FEFCE8" />
                <stop offset=".36" stopColor="#FFF1F2" />
                <stop offset=".7" stopColor="#EFF6FF" />
                <stop offset="1" stopColor="#ECFDF5" />
            </>
          )}
        </linearGradient>
        {isPreemption && (
          <pattern
            height="32"
            id={`${guide.slug}-grid`}
            patternUnits="userSpaceOnUse"
            width="32"
          >
            <path d="M32 0H0V32" fill="none" stroke="#fff" strokeOpacity=".07" />
          </pattern>
        )}
      </defs>
      <rect fill={`url(#${guide.slug}-background)`} height="300" width="640" />
      {isPreemption && (
        <>
          <rect fill={`url(#${guide.slug}-grid)`} height="300" width="640" />
          <path className="guide-art-stream-path" d="M80 142H250L320 90H470" stroke="#8EC5FF" strokeWidth="4" />
          <path className="guide-art-stream-path" d="M250 142V212H470" stroke="#86EFAC" strokeDasharray="9 10" strokeWidth="4" />
          <rect x="36" y="98" width="92" height="88" rx="20" fill="#15243B" stroke="#3B82F6" strokeWidth="2" />
          <circle cx="82" cy="142" r="13" fill="#34A853" />
          <circle cx="250" cy="142" r="13" fill="#EA4335" />
          <rect x="202" y="196" width="96" height="32" rx="16" fill="#1D4ED8" opacity=".8" />
          <rect x="466" y="54" width="112" height="76" rx="18" fill="#172554" stroke="#60A5FA" strokeWidth="2" />
          <rect x="466" y="174" width="112" height="76" rx="18" fill="#123C36" stroke="#34A853" strokeWidth="2" />
          <path d="M496 94H548M496 214H548" stroke="#DCEBFF" strokeLinecap="round" strokeWidth="6" />
          <circle cx="470" cy="90" r="5" fill="#1A73E8" />
          <circle cx="470" cy="210" r="5" fill="#34A853" />
        </>
      )}
      {isGateway && (
        <>
          <rect x="38" y="62" width="238" height="176" rx="22" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="2" />
          <rect x="364" y="62" width="238" height="176" rx="22" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
          <path className="guide-art-stream-path" d="M94 150H190M450 150H550" stroke="#64748B" strokeWidth="4" />
          <rect x="78" y="120" width="68" height="60" rx="14" fill="#E8F0FE" stroke="#1A73E8" strokeWidth="2" />
          <rect x="190" y="120" width="58" height="60" rx="14" fill="#FFF7E0" stroke="#D89B00" strokeWidth="2" />
          <path d="M290 150H344" stroke="#EA4335" strokeDasharray="7 8" strokeWidth="4" />
          <circle cx="317" cy="150" r="13" fill="#FCE8E6" stroke="#EA4335" strokeWidth="3" />
          <path d="M312 145L322 155M322 145L312 155" stroke="#EA4335" strokeLinecap="round" strokeWidth="3" />
          <rect x="404" y="120" width="58" height="60" rx="14" fill="#E8F5E9" stroke="#34A853" strokeWidth="2" />
          <rect x="462" y="120" width="54" height="60" rx="10" fill="#DBEAFE" />
          <rect x="523" y="120" width="48" height="60" rx="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
          <path d="M470 134V166M485 134V166M500 134V166M535 139H559M535 151H559M535 163H559" stroke="#64748B" strokeWidth="3" />
        </>
      )}
      {!isPreemption && !isGateway && (
        <>
          <path className="guide-art-stream-path" d="M86 150H218M420 150H554" stroke="#B45309" strokeWidth="4" />
          <path d="M100 112L124 150L148 106L172 150L196 115" stroke="#EA4335" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
          <circle cx="100" cy="112" r="8" fill="#EA4335" />
          <circle cx="196" cy="115" r="8" fill="#EA4335" />
          <path d="M320 58L388 84V142C388 184 362 212 320 236C278 212 252 184 252 142V84L320 58Z" fill="#FFFFFF" stroke="#D89B00" strokeWidth="3" />
          <path d="M286 146L310 170L354 119" stroke="#137333" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8" />
          <rect x="490" y="116" width="92" height="68" rx="18" fill="#FFFFFF" stroke="#EA4335" strokeWidth="2" />
          <circle cx="536" cy="150" r="12" fill="#FBBC04" />
          <circle cx="218" cy="150" r="8" fill="#EA4335" />
          <circle cx="420" cy="150" r="8" fill="#34A853" />
        </>
      )}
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
            <div className="guide-card-art h-[176px] rounded-2xl overflow-hidden mb-5 border border-zinc-200/80">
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
                <span>Read guide</span>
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
