import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Header } from "@/components/header";
import { Reach } from "@/components/reach";
import { Work } from "@/components/work";
import { DottedSeparator } from "@/components/separator";
import { Companies } from "@/components/companies";
import { BlogList } from "@/components/blog/blog-list";
import { WorkWithMe } from "@/components/work-with-me";
import { getPosts } from "@/lib/posts";
import { CACHE_HEADERS, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  loader: async () => {
    const posts = await getPosts();
    return {
      posts: posts.sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      ),
    };
  },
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
  const { posts } = Route.useLoaderData();

  return (
    <Container>
      <Header />
      <DottedSeparator className="my-10" />
      <Reach youtube={null} />
      <DottedSeparator className="my-10" />
      <Work />
      <DottedSeparator className="my-10" />
      <Companies />
      <DottedSeparator className="my-10" />
      <WorkWithMe />
      <DottedSeparator className="my-10" />
      <BlogList posts={posts} />
      <DottedSeparator className="my-10" />
    </Container>
  );
}