import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://faultplane.io";

  const pages = [
    "",
    "/roadmap",
    "/architecture",
    "/pricing",
    "/failure-lab",
    "/quickstart",
    "/docs",
    "/feedback",
    "/guides",
    "/guides/spot-gpu-preemptions-ai-agents",
    "/guides/stateless-gateways-live-llm-streams",
    "/guides/kernel-token-caps-runaway-agents",
    "/blog",
    "/blog/faultplane-vs-litellm",
    "/blog/faultplane-vs-temporal",
    "/blog/faultplane-vs-portkey",
    "/changelog",
    "/privacy",
    "/terms",
    "/cookies",
    "/msa",
    "/security",
  ];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}