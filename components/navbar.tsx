import React from "react";
import { motion } from "motion/react";
import { GENERAL_VARIANT, SPRING_CONFIG } from "@/lib/motion-config";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { DottedUnderline } from "./dotted-underline";
import { NAV_LINKS, PERSONAL_INFO } from "@/lib/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const Navbar = () => {
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <nav className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 pt-4 md:pt-8">
      <div className="flex items-center gap-2 perspective-distant">
        <motion.div
          variants={GENERAL_VARIANT}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={SPRING_CONFIG}
          className="rounded-md bg-white shadow-md"
        >
          <div className="aspect-square size-6 rounded-md shadow-2xl bg-primary flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {PERSONAL_INFO.name.charAt(0)}
            </span>
          </div>
        </motion.div>
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <h1 className="text-foreground text-xl font-medium tracking-tight md:text-2xl">
            {PERSONAL_INFO.name}
          </h1>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        {NAV_LINKS.map((link) => {
          const active = isActivePath(pathname, link.href);
          return (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "group relative transition-colors",
                active
                  ? "text-primary"
                  : "text-foreground/70 hover:text-primary",
              )}
            >
              {link.title}
              <DottedUnderline
                className={cn(
                  "mask-x-from-90% transition-opacity duration-300",
                  active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                )}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
