import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Subheading } from "@/components/subheading";
import { DottedSeparator } from "@/components/separator";
import { SOCIALS, PERSONAL_INFO, CONTACT_INFO, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/about")({
  loader: () => ({
    socials: Object.values(SOCIALS).filter((s) => s.label !== "GitHub" && s.label !== "YouTube"),
    personal: PERSONAL_INFO,
    contact: CONTACT_INFO,
  }),
  head: () => ({
    meta: [
      { title: "About — Zaid Hassan" },
      {
        name: "description",
        content:
          "Personal portfolio of Zaid Hassan, a digital marketing professional focused on performance marketing, customer acquisition, social media management and business growth.",
      },
      { property: "og:title", content: "About — Zaid Hassan" },
      { property: "og:description",
        content:
          "Personal portfolio of Zaid Hassan, a digital marketing professional focused on performance marketing, customer acquisition, social media management and business growth." },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { personal, contact, socials } = Route.useLoaderData();

  return (
    <section className="pt-4">
      <Container>
        <Subheading className="mt-4">{personal.title}</Subheading>

        <p className="text-foreground/80 text-lg leading-relaxed mb-8">
          {personal.bio}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="p-4 rounded-lg bg-neutral-50/50 backdrop-blur-sm">
            <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Location</p>
            <p className="text-primary font-medium">{personal.location}</p>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50/50 backdrop-blur-sm">
            <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Tagline</p>
            <p className="text-primary font-medium">{personal.tagline}</p>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50/50 backdrop-blur-sm">
            <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Core Competencies</p>
            <ul className="text-foreground/80 space-y-1 text-sm">
              {personal.coreCompetencies.map((comp, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-primary flex-shrink-0 size-3 rounded bg-primary/10 p-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4"
                    >
                      <path
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </span>
                  <span className="text-foreground">{comp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DottedSeparator className="my-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-4 rounded-lg bg-neutral-50/50 backdrop-blur-sm">
            <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="text-primary hover:underline font-medium"
            >
              {contact.email}
            </a>
          </div>

          <div className="p-4 rounded-lg bg-neutral-50/50 backdrop-blur-sm">
            <p className="text-foreground/60 text-xs uppercase tracking-wider mb-2">Phone</p>
            <a
              href={`tel:${contact.phone}`}
              className="text-primary hover:underline font-medium"
            >
              {contact.phone}
            </a>
          </div>
        </div>

        <h3 className="text-primary font-medium tracking-tight mb-4">Social Links</h3>
        <div className="flex flex-wrap gap-3">
          {Object.values(socials).map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-100/50 text-foreground/60 hover:text-primary transition-colors duration-150"
            >
              {label}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4"
              >
                <path
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}