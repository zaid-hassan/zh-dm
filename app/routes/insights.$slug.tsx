import { createFileRoute } from "@tanstack/react-router";
import { BlogArticleShell } from "@/components/blog/blog-article-shell";
import { getInsight } from "@/lib/insights";
import { pageTitle, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => getInsight(params.slug),
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const { title, date, readingTime, keyPoints, content } = loaderData;
    const url = `${SITE_URL}/insights/${params.slug}`;

    return {
      meta: [
        { title: pageTitle(title) },
        { name: "description", content: title },
        { property: "og:title", content: title },
        { property: "og:description", content: title },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: title },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: InsightDetailPage,
});

function InsightDetailPage() {
  const insight = Route.useLoaderData();

  if (!insight) {
    return <div className="min-h-screen flex items-center justify-center">Insight not found</div>;
  }

  const dateLabel = new Date(insight.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <section className="pt-4">
      <article className="prose prose-neutral prose-headings:scroll-mt-24 prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none">
        <h2 className="text-2xl font-bold text-primary pt-3 tracking-tight">
          {insight.title}
        </h2>
        <div className="text-foreground/50 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs">
          <span>Zaid Hassan</span>
          <span aria-hidden className="text-foreground/30">·</span>
          <time dateTime={insight.date}>{dateLabel}</time>
        </div>

        <div className="text-foreground/60 mb-6 text-sm leading-relaxed">
          {insight.content}
        </div>

        {insight.keyPoints.length > 0 && (
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-primary font-medium tracking-tight mb-4">Key Points</h3>
            <ul className="list-disc list-inside text-foreground/80 space-y-2">
              {insight.keyPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 pt-8 border-t">
          <h3 className="text-primary font-medium tracking-tight mb-4">Tags</h3>
          <p className="text-foreground/60">
            {insight.tags.join(", ")}
          </p>
        </div>
      </article>
    </section>
  );
}