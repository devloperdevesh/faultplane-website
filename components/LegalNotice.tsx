import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";

type LegalNoticeProps = {
  title: string;
  notice: string;
  detail: string;
};

export default function LegalNotice({
  title,
  notice,
  detail,
}: LegalNoticeProps) {
  return (
    <>
      <SiteNav />
      <main className="legal-page">
        <section className="legal-notice scroll-mt-24">
          <span className="docs-eyebrow">PRE-LAUNCH NOTICE</span>
          <h1>{title}</h1>
          <p className="legal-notice-lead">{notice}</p>
          <p>{detail}</p>
          <Link href="/">Return to FaultPlane</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
