import Link from "next/link";

type LogoProps = {
  className?: string;
};

export default function Logo({ className = "wordmark" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`${className} group inline-flex items-center gap-2`}
      aria-label="FaultPlane home"
    >
      <svg
        aria-hidden="true"
        className="h-7 w-7 shrink-0 object-contain"
        focusable="false"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#EA4335"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#FBBC04"
          transform="rotate(45 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#34A853"
          transform="rotate(90 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#1A73E8"
          transform="rotate(135 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#EA4335"
          transform="rotate(180 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#FBBC04"
          transform="rotate(225 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#34A853"
          transform="rotate(270 24 24)"
        />
        <path
          d="M24 24C18.5 17.8 12.5 11.6 12.5 5.7c0-3 2.7-4.6 5.5-3.3 6.3 3 10 9.3 9 14.7-.4 2.8-1.5 4.9-3 6.9Z"
          fill="#1A73E8"
          transform="rotate(315 24 24)"
        />
      </svg>
      <span className="font-bold text-[19px] tracking-[-0.03em] text-zinc-950">
        FaultPlane
      </span>
    </Link>
  );
}
