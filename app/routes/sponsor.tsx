import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Companies } from "@/components/companies";
import { CopyEmailInline } from "@/components/copy-email-inline";
import { Focus } from "@/components/focus";
import { DottedSeparator } from "@/components/separator";
import { Reach } from "@/components/reach";
import { CACHE_HEADERS, pageTitle, SITE_URL, SOCIALS } from "@/lib/site";

export const Route = createFileRoute("/sponsor")({
  loader: () => ({ contact: SOCIALS.email }),
  headers: () => CACHE_HEADERS,
  head: () => ({
    meta: [
      { title: pageTitle("Sponsor - Zaid Hassan") },
      {
        name: "description",
        content:
          "Partner with Zaid Hassan to feature marketing products and services to an audience of digital marketers and business owners.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/sponsor` }],
  }),
  component: SponsorsPage,
});

function SponsorsPage() {
  const { contact } = Route.useLoaderData();
  return (
    <>
      <Container className="min-h-screen">
        <div className="text-foreground pt-4 text-base">
          I talk about marketing products, tools, and strategies that I genuinely
          use and recommend. If you have a marketing tool, platform, or service
          that helps businesses grow, I'd love to feature it.
        </div>
        <div className="text-foreground pt-4 text-base">
          It should collectively help my audience of marketers and business
          owners build better marketing strategies. If you think your product is
          a good fit, valuable and useful, please reach out to me at{" "}
          <CopyEmailInline>my email</CopyEmailInline>.
        </div>
        <DottedSeparator className="my-8" />
        <Reach youtube={null} />
        <DottedSeparator className="my-8" />
        <Focus />
        <DottedSeparator className="my-8" />
        <Companies />
      </Container>
      <Container>
        <DottedSeparator className="my-8" />
      </Container>
    </>
  );
}
