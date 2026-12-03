import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type HeroVisual =
  | "quickstart"
  | "architecture"
  | "shield"
  | "network"
  | "guides"
  | "legal";

type EditorialPageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  visual: HeroVisual;
  primaryAction: {
    href: string;
    label: string;
  };
  secondaryAction?: {
    href: string;
    label: string;
  };
  meta?: ReactNode;
  inset?: boolean;
};

function HeroIllustration({ visual }: { visual: HeroVisual }) {
  return (
    <div
      className={`editorial-hero-art editorial-hero-art-${visual}`}
      aria-hidden="true"
    >
      <svg
        className="w-full max-w-full h-auto"
        viewBox="0 0 480 210"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="editorial-hero-pastel" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#EFF6FF" />
            <stop offset=".38" stopColor="#ECFDF5" />
            <stop offset=".72" stopColor="#FEFCE8" />
            <stop offset="1" stopColor="#FFF1F2" />
          </linearGradient>
          <linearGradient id="editorial-hero-obsidian" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#0B1120" />
            <stop offset=".55" stopColor="#142844" />
            <stop offset="1" stopColor="#123C36" />
          </linearGradient>
        </defs>
        {visual === "quickstart" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-obsidian)" />
            <path className="editorial-stream-path" d="M37 142H168L222 88H350" stroke="#1A73E8" strokeOpacity=".7" strokeWidth="3" />
            <path className="editorial-stream-path" d="M170 142H300L348 94H432" stroke="#34A853" strokeOpacity=".8" strokeWidth="3" />
            <circle cx="168" cy="142" r="8" fill="#1A73E8" />
            <circle cx="348" cy="94" r="8" fill="#34A853" />
            <rect x="66" y="46" width="188" height="98" rx="14" fill="#121B2D" stroke="#34445F" />
            <circle cx="86" cy="65" r="4" fill="#EA4335" />
            <circle cx="101" cy="65" r="4" fill="#FBBC04" />
            <circle cx="116" cy="65" r="4" fill="#34A853" />
            <path d="M94 96L111 108L94 120M120 120H150" stroke="#8EC5FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
            <rect x="316" y="55" width="76" height="76" rx="20" fill="#13243A" stroke="#1A73E8" strokeOpacity=".65" />
            <path d="M340 94L352 106L370 82" stroke="#86EFAC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
          </>
        )}
        {visual === "architecture" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-pastel)" />
            <path d="M78 55V157M402 55V157" stroke="#A5B4FC" strokeDasharray="4 7" strokeWidth="2" />
            {["#1A73E8", "#34A853", "#EA4335"].map((color, layer) => {
              const y = 44 + layer * 54;
              return (
                <g key={layer}>
                  <rect x="112" y={y} width="256" height="38" rx="13" fill="#FFFFFF" stroke="#D8DEEF" />
                  <rect x="128" y={y + 11} width="16" height="16" rx="8" fill={color} />
                  <path className="editorial-stream-path" d={`M163 ${y + 13}H310`} stroke={color} strokeOpacity=".42" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="340" cy={y + 19} r="5" fill={color} />
                </g>
              );
            })}
            <circle cx="78" cy="55" r="9" fill="#1A73E8" />
            <circle cx="402" cy="157" r="9" fill="#34A853" />
          </>
        )}
        {visual === "shield" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-pastel)" />
            <path d="M32 105H152M328 105H448" stroke="#94A3B8" strokeOpacity=".55" strokeWidth="3" />
            <path className="editorial-signal-path" d="M48 82L66 104L85 78L103 105L123 82L141 105" stroke="#EA4335" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
            <path className="editorial-stream-path" d="M339 105H452" stroke="#34A853" strokeWidth="4" />
            <circle cx="363" cy="105" r="5" fill="#1A73E8" />
            <circle cx="398" cy="105" r="5" fill="#1A73E8" />
            <circle cx="430" cy="105" r="5" fill="#1A73E8" />
            <path d="M240 34L304 58V106C304 144 281 169 240 190C199 169 176 144 176 106V58L240 34Z" fill="#FFFFFF" stroke="#34A853" strokeWidth="3" />
            <path d="M208 109L229 130L273 83" stroke="#137333" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8" />
            <circle cx="48" cy="82" r="6" fill="#EA4335" />
            <circle cx="141" cy="105" r="6" fill="#EA4335" />
          </>
        )}
        {visual === "network" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-pastel)" />
            <path d="M45 42H435M45 84H435M45 126H435M45 168H435M80 24V186M160 24V186M240 24V186M320 24V186M400 24V186" stroke="#DCE3F0" strokeWidth="1" />
            <path className="editorial-stream-path" d="M78 106H166L240 60H324L402 106" stroke="#1A73E8" strokeOpacity=".65" strokeWidth="3" />
            <path className="editorial-stream-path" d="M78 106H166L240 152H324L402 106" stroke="#34A853" strokeOpacity=".65" strokeWidth="3" />
            <rect x="53" y="81" width="50" height="50" rx="14" fill="#E8F0FE" stroke="#1A73E8" />
            <rect x="215" y="36" width="50" height="50" rx="14" fill="#FFF7E0" stroke="#D89B00" />
            <rect x="215" y="127" width="50" height="50" rx="14" fill="#E8F5E9" stroke="#34A853" />
            <rect x="377" y="81" width="50" height="50" rx="14" fill="#FCE8E6" stroke="#EA4335" />
            <circle cx="78" cy="106" r="7" fill="#1A73E8" />
            <circle cx="240" cy="60" r="7" fill="#D89B00" />
            <circle cx="240" cy="152" r="7" fill="#34A853" />
            <circle cx="402" cy="106" r="7" fill="#EA4335" />
          </>
        )}
        {visual === "guides" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-pastel)" />
            <path className="editorial-stream-path" d="M80 105H400" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="56" y="58" width="102" height="94" rx="16" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
            <rect x="189" y="39" width="102" height="132" rx="16" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
            <rect x="322" y="58" width="102" height="94" rx="16" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="2" />
            <path className="editorial-stream-path" d="M79 91H135M79 108H125M79 125H116" stroke="#1A73E8" strokeLinecap="round" strokeWidth="5" />
            <path className="editorial-stream-path" d="M212 76H268M212 95H256M212 114H267M212 133H248" stroke="#EA4335" strokeLinecap="round" strokeWidth="5" />
            <path className="editorial-stream-path" d="M345 91H401M345 108H391M345 125H382" stroke="#34A853" strokeLinecap="round" strokeWidth="5" />
            <circle cx="80" cy="105" r="7" fill="#1A73E8" />
            <circle cx="240" cy="105" r="7" fill="#EA4335" />
            <circle cx="400" cy="105" r="7" fill="#34A853" />
          </>
        )}
        {visual === "legal" && (
          <>
            <rect width="480" height="210" rx="20" fill="url(#editorial-hero-pastel)" />
            <rect x="112" y="34" width="178" height="146" rx="14" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="2" />
            <path d="M144 70H256M144 93H256M144 116H226M144 139H214" stroke="#CBD5E1" strokeLinecap="round" strokeWidth="6" />
            <circle cx="322" cy="123" r="57" fill="#E8F5E9" />
            <path d="M294 123L314 143L352 103" stroke="#137333" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9" />
            <circle cx="112" cy="34" r="8" fill="#1A73E8" />
            <circle cx="290" cy="180" r="8" fill="#FBBC04" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function EditorialPageHero({
  eyebrow,
  title,
  description,
  visual,
  primaryAction,
  secondaryAction,
  meta,
  inset = false,
}: EditorialPageHeroProps) {
  return (
    <section
      className={`editorial-page-hero${inset ? " editorial-page-hero-inset" : ""}`}
    >
      <div className="editorial-page-hero-copy">
        <span className="editorial-page-hero-eyebrow">{eyebrow}</span>
        <h1 className="editorial-page-hero-title">{title}</h1>
        <p className="editorial-page-hero-description">{description}</p>
        {meta && <div className="editorial-page-hero-meta">{meta}</div>}
        <div className="editorial-page-hero-actions">
          <Link
            className="editorial-page-hero-primary"
            href={primaryAction.href}
          >
            {primaryAction.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {secondaryAction && (
            <Link
              className="editorial-page-hero-secondary"
              href={secondaryAction.href}
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
      <HeroIllustration visual={visual} />
    </section>
  );
}
