import { createFileRoute } from "@tanstack/react-router";
import { BlogArticleShell } from "@/components/blog/blog-article-shell";
import { getCaseStudy } from "@/lib/work";
import { pageTitle, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => getCaseStudy(params.slug),
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const { title, industry, date, type, role } = loaderData;
    const url = `${SITE_URL}/work/${params.slug}`;

    return {
      meta: [
        { title: pageTitle(title) },
        { name: "description", content: `Case study: ${title}` },
        { property: "og:title", content: title },
        { property: "og:description", content: `Case study: ${title}` },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: `Case study: ${title}` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const caseStudy = Route.useLoaderData();

  if (!caseStudy) {
    return <div className="min-h-screen flex items-center justify-center">Case study not found</div>;
  }

  return (
    <section className="pt-4">
      <h2 className="text-2xl font-bold text-primary mb-4">
        {caseStudy.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-foreground/80">
        <div>
          <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Industry</p>
          <p className="text-primary font-medium">{caseStudy.industry}</p>
        </div>
        <div>
          <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Date</p>
          <p className="text-primary font-medium">{caseStudy.date}</p>
        </div>
        <div>
          <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Type</p>
          <p className="text-primary font-medium">{caseStudy.type}</p>
        </div>
        <div>
          <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Role</p>
          <p className="text-primary font-medium">{caseStudy.role}</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Objective</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.objective}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Strategy</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.strategy}
        </p>
      </div>

      {caseStudy.execution && (
        <div className="mb-6">
          <h3 className="text-primary font-medium tracking-tight mb-2">Execution</h3>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {caseStudy.execution}
          </p>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Channels</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.channels.join(", ")}
        </p>
      </div>

      {caseStudy.metrics.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-2">
          <h3 className="text-primary font-medium tracking-tight mb-2">Metrics</h3>
          {caseStudy.metrics.map((metric, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-foreground/60 text-xs flex-0">
                {metric.label}:&nbsp;
              </span>
              <span className="text-primary font-medium">{metric.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Results</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.results}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Learnings</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.learnings}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Improvements</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.improvements}
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-primary font-medium tracking-tight mb-2">Tags</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {caseStudy.tags.join(", ")}
        </p>
      </div>

      <div className="mt-8 pt-8 border-t">
        <a
          href="/work"
          className="text-primary hover:underline"
        >
          ← Back to all case studies
        </a>
      </div>
    </section>
  );
}