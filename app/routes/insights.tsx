import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Subheading } from "@/components/subheading";
import { DottedSeparator } from "@/components/separator";
import { BlogList } from "@/components/blog/blog-list";
import { getInsights } from "@/lib/insights";
import { pageTitle, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/insights")({
  loader: () => getInsights(),
  headers: () => ({ "Cache-Control": "public, max-age=0, s-maxage=3600" }),
  head: () => ({
    meta: [
      { title: "Insights — Zaid Hassan" },
      {
        name: "description",
        content:
          "Marketing strategy, paid ads, lead generation and funnel optimization articles by Zaid Hassan.",
      },
      { property: "og:title", content: "Insights — Zaid Hassan" },
      { property: "og:description",
        content:
          "Marketing strategy, paid ads, lead generation and funnel optimization articles by Zaid Hassan." },
      { property: "og:url", content: `${SITE_URL}/insights` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/insights` }],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const insights = Route.useLoaderData();

  return (
    <section>
      <Container className="min-h-screen">
        <Subheading className="mt-4">Writing</Subheading>
        <p className="text-foreground pt-4 text-base">
          I write about marketing strategy, paid ads, lead generation and funnel optimization.
        </p>

        <BlogList posts={insights} />

        <Container>
          <DottedSeparator className="my-8" />
        </Container>
      </Container>
    </section>
  );
}