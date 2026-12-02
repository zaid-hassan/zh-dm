import React, { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconArrowUpRight,
  IconChevronDown,
  IconCalendarEvent,
  IconChartPpf,
  IconSearch,
  IconBriefcase,
} from "@tabler/icons-react";
import { Box } from "./box";
import { Subheading } from "./subheading";
import { cn } from "@/lib/utils";

type WorkItem = {
  href: string;
  domain: string;
  title: string;
  description: string;
  details: string;
  cta: string;
  banner?: string;
  icon: React.ReactNode;
  boxClassName: string;
};

const iconClassName = "size-4 text-white drop-shadow-xl drop-shadow-black/40";

const workItems: WorkItem[] = [
  {
    href: "https://cal.com/zaid-hassan/strategy",
    domain: "cal.com/zaid-hassan",
    title: "Strategy Consultation",
    description: "30-min 1-on-1 strategy session · Free.",
    details:
      "A free 30-minute 1-on-1 session via Zoom. Includes a quick tactical review and next-steps roadmap.",
    cta: "Book a call",
    icon: <IconCalendarEvent className={iconClassName} />,
    boxClassName: "bg-linear-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
  },
  {
    href: "mailto:zaidhassan251@gmail.com",
    domain: "zaidhassan251@gmail.com",
    title: "Performance Marketing",
    description: "Done-for-you paid media · from ₹40K/mo.",
    details:
      "Done-for-you paid media (Meta/Google). Includes campaign structure, creative direction, and weekly optimization. Retainer starts at ₹40K/mo.",
    cta: "Start a project",
    icon: <IconChartPpf className={iconClassName} />,
    boxClassName: "bg-linear-to-b from-orange-400 to-orange-600 ring-offset-orange-500",
  },
  {
    href: "mailto:zaidhassan251@gmail.com",
    domain: "zaidhassan251@gmail.com",
    title: "Marketing Audit & Roadmap",
    description: "Account + funnel audit · ₹75K.",
    details:
      "Comprehensive audit of your current ad accounts. Includes channel analysis, funnel audit, and a 3-month growth roadmap.",
    cta: "Request audit",
    icon: <IconSearch className={iconClassName} />,
    boxClassName: "bg-linear-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
  },
  {
    href: "/zaid-hassan-resume.pdf",
    domain: "zaid-hassan-resume.pdf",
    title: "Hiring / Freelance",
    description: "Open to projects & partnerships · Remote.",
    details:
      "Available for short-term projects or long-term growth partnerships. Location: Remote. Notice period: Immediate.",
    cta: "Download résumé",
    icon: <IconBriefcase className={iconClassName} />,
    boxClassName: "bg-linear-to-b from-purple-400 to-purple-600 ring-offset-purple-500",
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const WorkWithMe = ({ id }: { id?: string }) => {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id={id}>
      <Subheading>Work with me</Subheading>
      <ul className="mt-4 flex flex-col gap-2 md:gap-1">
        {workItems.map((item) => (
          <WorkRow
            key={item.title}
            item={item}
            open={open === item.title}
            onToggle={() =>
              setOpen((current) => (current === item.title ? null : item.title))
            }
          />
        ))}
      </ul>
    </section>
  );
};

const WorkRow = ({
  item,
  open,
  onToggle,
}: {
  item: WorkItem;
  open: boolean;
  onToggle: () => void;
}) => {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const isHiring = item.title === "Hiring / Freelance";

  return (
    <li>
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        data-hiring={isHiring ? "true" : "false"}
        className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-4 rounded-lg px-2 py-2 text-left transition-colors duration-150 hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
      >
        <Box className={cn("shrink-0", item.boxClassName)}>{item.icon}</Box>
        <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 md:flex-row md:items-center md:gap-2">
          <span className="text-foreground group-hover:text-primary shrink-0 font-medium transition-colors duration-150">
            {item.title}
          </span>
          <span aria-hidden className="hidden size-1 rounded-full bg-neutral-200 md:block" />
          <span className="text-foreground/70 text-pretty">
            {item.description}
          </span>
        </span>
        <IconChevronDown
          aria-hidden
          className={cn(
            "text-foreground/40 group-hover:text-primary size-4 shrink-0 transition-[rotate,color] duration-200 ease-out",
            open && "text-primary rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: { type: "spring", duration: 0.45, bounce: 0 },
                opacity: { duration: 0.2, ease: EASE_OUT },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { duration: 0.22, ease: EASE_OUT },
            }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-4 pt-3 pb-5 md:pl-12">
              {item.banner ? (
                <motion.div
                  initial={reduceMotion ? false : { clipPath: "inset(0% 0% 100% 0% round 12px)", scale: 1.04, filter: "blur(6px)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0% round 12px)", scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 }}
                  className="relative overflow-hidden rounded-xl shadow-md shadow-black/10"
                >
                  <img
                    src={item.banner}
                    alt={`${item.title} website preview`}
                    width={1200}
                    height={630}
                    decoding="async"
                    className="aspect-[1200/630] w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-xl outline outline-1 -outline-offset-1 outline-black/10" />
                </motion.div>
              ) : null}
              <p className="text-foreground/80 max-w-prose text-sm leading-relaxed text-pretty">
                {item.details}
              </p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group/visit inline-flex w-fit items-center gap-1 rounded-md bg-linear-to-b from-blue-400 to-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm ring-1 shadow-black/15 ring-white/25 transition-transform duration-150 ease-out ring-inset active:scale-[0.96]",
                  item.boxClassName,
                )}
              >
                {item.cta}
                <IconArrowUpRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-200 ease-out group-hover/visit:translate-x-px group-hover/visit:-translate-y-px"
                />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
};