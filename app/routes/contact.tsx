import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { Subheading } from "@/components/subheading";
import { CONTACT_INFO, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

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

type ContactPageProps = {
  contact: typeof CONTACT_INFO;
  subjectOptions: DefaultSubjectOptions[];
};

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

export function ContactPage({ contact, subjectOptions }: ContactPageProps) {
  const [submitting, setSubmitting] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  return (
    <section className="pt-4">
      <Container>
        <Subheading className="mt-4">Let's work together</Subheading>

        <p className="text-foreground pt-4 text-base">
          Have a project in mind? I'm always open to discussing new opportunities, whether it's a full campaign strategy, optimization of existing efforts, or just a second opinion on your marketing approach.
        </p>

        {showSuccess && (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-8 text-center">
            <p className="text-primary">Message sent successfully!</p>
            <p className="text-foreground/60 mt-2">
              I'll get back to you within 2 business days. Thank you for reaching out.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-white rounded-md hover:bg-primary/5 transition-colors"
            >
              Close
            </button>
          </div>
        )}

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
    </section>
  );
}