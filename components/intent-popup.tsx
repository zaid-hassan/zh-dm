"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Mail, User, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function IntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("intent-popup-seen");
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleOption = (option: "hire" | "project" | "visitor") => {
    setIsExiting(true);

    const handleAnimationComplete = () => {
      sessionStorage.setItem("intent-popup-seen", "true");
      setIsOpen(false);
      setIsExiting(false);

      if (option === "hire") {
        const workWithMeSection = document.getElementById("work-with-me");
        if (workWithMeSection) {
          // Get navbar height for offset
          const navbar = document.querySelector("header, nav, [role='banner']");
          const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 0;
          
          const targetPosition = workWithMeSection.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
          
          window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: "smooth",
          });

          // Wait for scroll to complete, then expand hiring card
          setTimeout(() => {
            const hiringButton = workWithMeSection.querySelector(
              'button[data-hiring="true"]'
            ) as HTMLButtonElement;
            if (hiringButton && hiringButton.getAttribute("aria-expanded") === "false") {
              hiringButton.click();
            }
          }, 800);
        }
      } else if (option === "project") {
        window.location.href = "/contact";
      }
    };

    setTimeout(handleAnimationComplete, 200);
  };

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => {
      sessionStorage.setItem("intent-popup-seen", "true");
      setIsOpen(false);
      setIsExiting(false);
    }, 200);
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intent-title"
        >
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            aria-hidden="true"
          />
          <motion.div
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            initial={isExiting ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
            animate={isExiting ? { opacity: 0, scale: 0.92, y: 20 } : { opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
              duration: 0.25,
            }}
          >
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-foreground/40 hover:text-foreground transition-colors"
              aria-label="Dismiss"
            >
              <X className="size-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="size-7 text-primary" aria-hidden="true" />
              </div>
              <h2 id="intent-title" className="text-2xl font-bold text-foreground">
                What brings you here?
              </h2>
              <p className="text-foreground/60 mt-2">
                Help me tailor your experience
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                onClick={() => handleOption("hire")}
                className={cn(
                  "group relative p-4 rounded-xl border border-border bg-background",
                  "hover:border-primary/50 hover:bg-primary/5 transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                )}
              >
                <div className="mx-auto mb-2 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Briefcase className="size-5 text-primary group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-foreground">Here to Hire</p>
                <p className="text-xs text-foreground/50 mt-1">Looking for talent</p>
              </button>

              <button
                onClick={() => handleOption("project")}
                className={cn(
                  "group relative p-4 rounded-xl border border-border bg-background",
                  "hover:border-primary/50 hover:bg-primary/5 transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                )}
              >
                <div className="mx-auto mb-2 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail className="size-5 text-primary group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-foreground">Project in Mind</p>
                <p className="text-xs text-foreground/50 mt-1">Want to work together</p>
              </button>

              <button
                onClick={() => handleOption("visitor")}
                className={cn(
                  "group relative p-4 rounded-xl border border-border bg-background",
                  "hover:border-primary/50 hover:bg-primary/5 transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                )}
              >
                <div className="mx-auto mb-2 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <User className="size-5 text-primary group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-foreground">Just Browsing</p>
                <p className="text-xs text-foreground/50 mt-1">Curious visitor</p>
              </button>
            </div>

            <p className="text-xs text-foreground/40 text-center">
              No pressure — explore at your own pace
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}