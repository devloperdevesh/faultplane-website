import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/failure-lab" },
};

export default function FailureLabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
