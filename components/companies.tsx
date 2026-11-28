import React from "react";
import { Subheading } from "./subheading";

export const Companies = () => {
  const companies = [
    {
      title: "Zuraverser",
      description: "Technology consulting and digital transformation.",
      href: "https://zuratech.com",
    },
    {
      title: "Inkhub",
      description: "Content platform and creator economy tools.",
      href: "https://inkhub.in",
    },
    {
      title: "Dr Rajeev Clinic",
      description: "Healthcare marketing and patient acquisition.",
      href: "https://www.rajeevclinic.com",
    },
  ];
  return (
    <section>
      <Subheading>Companies I've worked with</Subheading>
      <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
        {companies.map((company) => (
          <div key={company.title} className="flex flex-col gap-3">
            <a
              href={company.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2"
            >
              <div className="size-8 rounded-md bg-neutral-100 flex items-center justify-center shadow-sm outline outline-1 -outline-offset-1 outline-black/10 group-hover:bg-neutral-200 transition-colors">
                <span className="text-primary font-medium text-sm">
                  {company.title.charAt(0)}
                </span>
              </div>
              <p className="text-foreground text-sm font-medium group-hover:text-primary transition-colors">
                {company.title}
              </p>
            </a>
            <p className="text-foreground/70 text-sm text-pretty">
              {company.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
