import { createFileRoute } from "@tanstack/react-router";
import { Work } from "@/components/work";
import { CACHE_HEADERS, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/work")({
  loader: () => ({
    caseStudies: import("@/lib/work").then((m) => m.getAllCaseStudies()),
  }),
  headers: () => CACHE_HEADERS,
  head: () => ({
    meta: [
      { title: "Work — Zaid Hassan" },
      {
        name: "description",
        content:
          "Zaid Hassan's portfolio case studies showcasing real estate lead generation, social media management, and B2B cold email experiments.",
      },
      { property: "og:title", content: "Work — Zaid Hassan" },
      { property: "og:description",
        content:
          "Zaid Hassan's portfolio case studies showcasing real estate lead generation, social media management, and B2B cold email experiments." },
      { property: "og:url", content: `${SITE_URL}/work` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/work` }],
  }),
  component: Work,
});