import type { Metadata } from "next";
import { PageContainer, PageHeader } from "@/components/page-container";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TechBadge } from "@/components/tech-badge";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Pratham Gajjar — Identity systems, cloud platforms, mobile applications, and AI-integrated infrastructure.",
};

export default function ProjectsPage() {
  return (
    <PageContainer>
      <PageHeader
        accent="Projects"
        title="Selected work."
        subtitle="Systems designed, built, and shipped — from identity platforms to AI-integrated infrastructure."
      />

      <div className="grid gap-8 sm:gap-10">
        {projects.map((project, index) => (
          <Card
            key={project.slug}
            className="bg-card/50 border-border/40 hover:border-primary/20 glow transition-all duration-300"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-medium text-foreground">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div>
                  <Badge
                    variant="outline"
                    className="font-accent text-[10px] mb-2"
                  >
                    Problem
                  </Badge>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <Badge
                    variant="outline"
                    className="font-accent text-[10px] mb-2"
                  >
                    Approach
                  </Badge>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.approach}
                  </p>
                </div>
                <div>
                  <Badge
                    variant="outline"
                    className="font-accent text-[10px] mb-2"
                  >
                    Impact
                  </Badge>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.impact}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
