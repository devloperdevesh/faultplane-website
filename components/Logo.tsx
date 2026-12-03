import Link from "next/link";

type LogoProps = {
  className?: string;
};

export default function Logo({ className = "wordmark" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`${className} group`}
      aria-label="FaultPlane home"
    >
      <span className="logo-mark-badge p-1.5 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_6px_20px_rgba(26,115,232,0.14)] group-hover:scale-105 transition-transform duration-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icon.png"
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 rounded-xl object-cover"
        />
      </span>
      <span className="font-bold tracking-[-0.035em]">FaultPlane</span>
    </Link>
  );
}
