import Link from "next/link";
import Image from "next/image";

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
      <Image
        src="/logo/logo.png"
        alt=""
        aria-hidden="true"
        width={1192}
        height={1115}
        className="h-7 w-7 shrink-0 object-contain"
      />
      <span className="font-bold text-[19px] tracking-[-0.03em] text-zinc-950">
        FaultPlane
      </span>
    </Link>
  );
}
