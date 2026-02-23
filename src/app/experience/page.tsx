import type { Metadata } from "next";
import { PageContainer, PageHeader } from "@/components/page-container";
import { TechBadge } from "@/components/tech-badge";
import { Separator } from "@/components/ui/separator";
import { experiences, volunteering } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Pratham Gajjar — AI & systems, IAM, cloud infrastructure, and full-stack development.",
};

export default function ExperiencePage() {
  return (
    <PageContainer>
      <PageHeader
        accent="Experience"
        title="Building systems that scale."
        subtitle="Backend, identity, cloud infrastructure, and AI-integrated platforms across enterprise and public-facing environments."
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/15 hidden sm:block" />

        <div className="space-y-12 sm:space-y-16">
          {experiences.map((exp, index) => (
            <article
              key={exp.company}
              className="relative sm:pl-10"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1.5 hidden sm:block">
                <div className="h-2 w-2 rounded-full bg-primary/60 -translate-x-[3.5px]" />
              </div>

              <p className="font-accent text-xs text-muted-foreground/60 tracking-wider mb-2">
                {exp.period} · {exp.location}
              </p>

              <h2 className="text-lg font-medium text-foreground">
                {exp.title}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {exp.company}
              </p>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {exp.description}
              </p>

              <ul className="mt-4 space-y-1.5">
                {exp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-muted-foreground/80"
                  >
                    <span className="mt-2 h-px w-3 bg-border shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <Separator className="bg-border/40 my-16" />

      <div>
        <p className="font-accent text-xs text-muted-foreground tracking-wider uppercase mb-10">
          Volunteering &amp; Freelance
        </p>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-primary/15 hidden sm:block" />
          <div className="space-y-12 sm:space-y-16">
            {volunteering.map((exp, index) => (
              <article
                key={exp.company}
                className="relative sm:pl-10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute left-0 top-1.5 hidden sm:block">
                  <div className="h-2 w-2 rounded-full bg-primary/60 -translate-x-[3.5px]" />
                </div>

                <p className="font-accent text-xs text-muted-foreground/60 tracking-wider mb-2">
                  {exp.period} · {exp.location}
                </p>

                <h2 className="text-lg font-medium text-foreground">
                  {exp.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {exp.company}
                </p>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {exp.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-muted-foreground/80"
                    >
                      <span className="mt-2 h-px w-3 bg-border shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
