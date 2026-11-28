import React from "react";
import { Subheading } from "./subheading";

export const Companies = () => {
  const companies = [
    {
      title: "Real Estate Developer",
      description: "Residential project marketing and lead generation.",
      icon: "/static/images/companies/cursor.png",
    },
    {
      title: "Lifestyle Brand",
      description: "Social media management and community growth.",
      icon: "/static/images/companies/figma.png",
    },
    {
      title: "Marketing Agency",
      description: "B2B outbound experiments and client acquisition.",
      icon: "/static/images/companies/replit.png",
    },
  ];
  return (
    <section>
      <Subheading>Companies I've worked with</Subheading>
      <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
        {companies.map((company) => (
          <div key={company.title} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <img
                src={company.icon}
                alt={`${company.title} logo`}
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="size-8 rounded-md shadow-sm outline outline-1 -outline-offset-1 outline-black/10"
              />
              <p className="text-foreground text-sm font-medium">
                {company.title}
              </p>
            </div>
            <p className="text-foreground/70 text-sm text-pretty">
              {company.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
