import React from "react";
import { LinkPreview } from "./link-preview";
import { SOCIALS } from "@/lib/site";

export const Header = () => {
  return (
    <div>
      <p className="text-foreground pt-4 text-base text-pretty">
        I'm a digital marketing professional based in Ranchi, specializing in
        performance marketing, customer acquisition, and social media management.
        I help businesses grow through data-driven paid media strategies, content
        systems, and outbound experiments.
      </p>
      <p className="text-foreground pt-4 text-base text-pretty">
        Want to discuss a project or get a second opinion on your marketing
        approach?{" "}
        <a
          href={SOCIALS.email.href}
          className="text-primary hover:underline font-medium"
        >
          Get in touch
        </a>
        .
      </p>
    </div>
  );
};
