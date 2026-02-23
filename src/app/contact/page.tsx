import type { Metadata } from "next";
import { PageContainer, PageHeader } from "@/components/page-container";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/content/site";
import { Github, Linkedin, Mail, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pratham Gajjar — AI & Systems Specialist.",
};

const contactLinks = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/Pratham5236",
    href: siteConfig.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/prathamgajjar",
    href: siteConfig.linkedin,
    icon: Linkedin,
  },
];

export default function ContactPage() {
  return (
    <PageContainer>
      <PageHeader
        accent="Contact"
        title="Let's talk systems."
        subtitle="Whether it's identity architecture, cloud infrastructure, or an interesting problem — I'm available."
      />

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") || link.href.startsWith("tel:") ? undefined : "_blank"}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-all">
                <link.icon size={16} />
              </div>
              <div>
                <p className="font-accent text-xs text-muted-foreground/60 tracking-wider uppercase">
                  {link.label}
                </p>
                <p className="text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <ContactForm />
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-5 py-2.5 text-sm text-muted-foreground hover:text-primary hover:border-primary/40 transition-all font-accent tracking-wider"
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>
    </PageContainer>
  );
}
