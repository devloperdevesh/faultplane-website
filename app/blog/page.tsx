import type { Metadata } from "next";
import Footer from "@/components/Footer";
import SiteNav from "@/components/SiteNav";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Engineering Blog & Comparisons",
  description:
    "Technical comparisons and engineering notes on AI agent stream recovery, workflow durability, and resilient GPU workloads.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <SiteNav />
      <main className="editorial-page min-h-screen bg-[#FAF9F6] text-zinc-950">
        <BlogIndex />
      </main>
      <Footer />
    </>
  );
}
