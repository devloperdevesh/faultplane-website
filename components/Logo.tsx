import Link from "next/link";

type LogoProps = {
  className?: string;
};

export default function Logo({ className = "wordmark" }: LogoProps) {
  return (
    <Link href="/" className={className} aria-label="FaultPlane home">
      {/* Use the original local logo directly in both the navbar and footer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icon.png"
        alt="FaultPlane"
        width={32}
        height={32}
        className="h-8 w-8 rounded-lg"
      />
      <span>FaultPlane</span>
    </Link>
  );
}
