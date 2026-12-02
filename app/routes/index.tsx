import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Header } from "@/components/header";
import { Reach } from "@/components/reach";
import { Work } from "@/components/work";
import { DottedSeparator } from "@/components/separator";
import { Companies } from "@/components/companies";
import { WorkWithMe } from "@/components/work-with-me";
import { IntentPopup } from "@/components/intent-popup";
import { SITE_URL, CACHE_HEADERS } from "@/lib/site";

export const Route = createFileRoute("/")({
  headers: () => CACHE_HEADERS,
  head: () => ({
    meta: [
      { title: "Zaid Hassan" },
      {
        name: "description",
        content:
          "Personal portfolio of Zaid Hassan, a digital marketing professional focused on performance marketing, customer acquisition, social media management and business growth.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Container>
        <Header />
        <DottedSeparator className="my-10" />
        <Reach />
        <DottedSeparator className="my-10" />
        <Work />
        <DottedSeparator className="my-10" />
        <Companies />
        <DottedSeparator className="my-10" />
        <WorkWithMe id="work-with-me" />
        <DottedSeparator className="my-10" />
      </Container>
      <IntentPopup />
    </>
  );
}
