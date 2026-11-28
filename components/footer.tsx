import React from "react";
import { Box } from "./box";
import { SOCIALS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Footer = () => {
  const socials = [
    SOCIALS.linkedin,
    SOCIALS.x,
  ] as const;

  return (
    <footer className="bg-neutral-950 text-neutral-300 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-2xl font-bold text-primary">Zaid Hassan</div>
          <div className="flex gap-4">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-primary transition-colors"
              >
                <span className="sr-only">Social media</span>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center text-neutral-500 text-sm">
          {" "}
          © {new Date().getFullYear()} Zaid Hassan. All rights reserved.
        </div>
      </div>
    </footer>
  );
};