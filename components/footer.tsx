import React from "react";
import Container from "./container";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { SOCIALS } from "@/lib/site";

const socials = [
  { ...SOCIALS.github, Icon: IconBrandGithub },
  { ...SOCIALS.linkedin, Icon: IconBrandLinkedin },
  { ...SOCIALS.x, Icon: IconBrandX },
];

export const Footer = () => {
  return (
    <Container className="pb-10">
      <footer className="my-8 flex flex-col items-center gap-4">
        <nav aria-label="Social links">
          <ul className="flex flex-wrap items-center justify-center gap-1">
            {socials.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`${label}: ${handle}`}
                  className="text-foreground/60 hover:text-primary flex h-10 items-center gap-1.5 rounded-md px-2.5 text-sm transition-colors duration-150 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
                >
                  <Icon aria-hidden className="size-4" stroke={1.5} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-foreground/40 text-center text-sm text-balance">
          Built by Zaid Hassan.
        </p>
      </footer>
    </Container>
  );
};