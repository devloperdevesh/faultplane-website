import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
};

export default function Logo({ className = "wordmark" }: LogoProps) {
  return (
    <Link href="/" className={className} aria-label="FaultPlane home">
      <Image
        src="/icon.png"
        alt=""
        width={32}
        height={32}
        className="rounded-lg"
        priority
      />
      <span>FaultPlane</span>
    </Link>
  );
}
