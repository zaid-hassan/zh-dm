import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Subheading } from "@/components/subheading";
import { CONTACT_INFO, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export type ContactFormField = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const DEFAULT_SUBJECT_OPTIONS = [
  "Performance Marketing",
  "Customer Acquisition",
  "Social Media Management",
  "Strategy Consulting",
  "Other",
] as const;

export type DefaultSubjectOptions = (typeof DEFAULT_SUBJECT_OPTIONS)[number];

export const Route = createFileRoute("/contact")({
  loader: () => ({
    contact: CONTACT_INFO,
    subjectOptions: DEFAULT_SUBJECT_OPTIONS,
  }),
  head: () => ({
    meta: [
      { title: "Contact — Zaid Hassan" },
      {
        name: "description",
        content:
          "Contact Zaid Hassan, digital marketing professional based in Ranchi. Discuss projects, optimization, or get a second opinion on your marketing approach.",
      },
      { property: "og:title", content: "Contact — Zaid Hassan" },
      { property: "og:description",
        content:
          "Contact Zaid Hassan, digital marketing professional based in Ranchi. Discuss projects, optimization, or get a second opinion on your marketing approach." },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

function handleFormSubmit(
  e: React.FormEvent,
  formData: FormData,
  onSuccess: (data: { success: boolean }) => void
) {
  e.preventDefault();

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  // Simple validation
  if (!name.trim() || !email.trim() || !message.trim()) {
    alert("Please fill in all required fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // TODO: Replace with actual Formspree integration
  // For now, simulate success
  onSuccess({ success: true });

  // Reset form
  (e.target as HTMLFormElement).reset();
}

export function ContactPage() {
  const { contact, subjectOptions } = Route.useLoaderData();
  const [submitting, setSubmitting] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  return (
    <section className="pt-4">
      <Container>
        <Subheading className="mt-4">Let's work together</Subheading>

        <p className="text-foreground pt-4 text-base">
          Have a project in mind? I'm always open to discussing new opportunities, whether it's a full campaign strategy, optimization of existing efforts, or just a second opinion on your marketing approach.
        </p>

        <form
          onSubmit={(e) => handleFormSubmit(e, new FormData(e.target as HTMLFormElement), ({ success }) => setShowSuccess(success))}
          className="max-w-xl space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              className={cn(
                "w-full px-3 py-2 rounded-md border border-border focus:ring-2 focus:ring-primary placeholder:text-foreground/40 transition-colors",
                submitting && "disabled"
              )}
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className={cn(
                "w-full px-3 py-2 rounded-md border border-border focus:ring-2 focus:ring-primary placeholder:text-foreground/40 transition-colors",
                submitting && "disabled"
              )}
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
              Subject (optional)
            </label>
            <select
              id="subject"
              name="subject"
              className={cn(
                "w-full px-3 py-2 rounded-md border border-border focus:ring-2 focus:ring-primary placeholder:text-foreground/40 transition-colors",
                submitting && "disabled"
              )}
            >
              <option value="" disabled>
                Select a subject
              </option>
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className={cn(
                "w-full px-3 py-2 rounded-md border border-border focus:ring-2 focus:ring-primary placeholder:text-foreground/40 resize-none transition-colors",
                submitting && "disabled"
              )}
              placeholder="Tell me about your project..."
            ></textarea>
          </div>

          <button
            type="submit"
            className={cn(
              "w-full px-4 py-3 rounded-md bg-primary text-white font-medium text-sm hover:bg-primary/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
              submitting && "disabled"
            )}
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="mt-6 text-sm text-foreground/50">
          <p>
            <strong>Contact Methods:</strong>
          </p>
          <ul className="list-disc list-inside text-foreground/60 space-y-1">
            <li>
              <strong>Email:</strong> {contact.email}
            </li>
            <li>
              <strong>Phone:</strong> {contact.phone}
            </li>
            <li>
              <strong>LinkedIn:</strong> {contact.linkedin}
            </li>
            <li>
              <strong>Location:</strong> {contact.location}
            </li>
          </ul>
        </div>
      </Container>

      {showSuccess && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowSuccess(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-xl shadow-2xl p-8 text-center animate-slide-up">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-foreground/40 hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="size-5" />
            </button>
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <svg
                className="size-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 id="success-title" className="text-2xl font-bold text-foreground mb-2">
              Message Sent!
            </h2>
            <p className="text-foreground/60 mb-6">
              I'll get back to you within 2 business days. Thank you for reaching out.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="px-6 py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}