import type { Metadata } from "next";
import { PageContainer, PageHeader } from "@/components/page-container";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Pratham Gajjar — AI & Systems Specialist. Backend, web, mobile, and cloud-native infrastructure expert.",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <PageHeader
        accent="About"
        title="Systems first. Identity at the core."
        subtitle="AI-first versatile developer with expertise in backend systems, IAM architecture, and cloud-native infrastructure."
      />

      <div className="grid gap-16 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-lg font-medium text-foreground">
              Who I Am
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m an AI-first versatile developer with expertise in backend
              and server development, building scalable web apps with React and
              Next.js, and custom cloud solutions on Azure and AWS. I have
              in-depth experience initializing, developing, and testing
              cloud-based solutions across platforms.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Experienced in mobile app development using Flutter and React
              Native, with a proven ability to deliver high-performance,
              cross-platform software and code complex agentic solutions to
              meet diverse technical needs. Accomplished work in Open Source.
            </p>
          </section>

          <Separator className="bg-border/40" />

          <section className="space-y-4">
            <h2 className="text-lg font-medium text-foreground">
              Systems &amp; Identity
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              I approach infrastructure as composition — not a pile of services
              wired together, but a coherent architecture where every component
              has a clear boundary and contract. Identity sits at the center of
              that composition.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My work spans the full stack of identity: from OAuth&nbsp;2.0 and
              OpenID Connect protocol design, through Keycloak realm
              configuration and multi-tenant SSO, to RBAC/ABAC policy engines
              that scale across organizations. I&apos;ve designed identity
              systems for enterprise environments at ADNOC, campus-wide
              governance at BITS Pilani, and public-facing applications
              serving 50,000+ users.
            </p>
          </section>

          <Separator className="bg-border/40" />

          <section className="space-y-4">
            <h2 className="text-lg font-medium text-foreground">
              AI-Forward Engineering
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              AI changes the infrastructure conversation. It introduces new
              identity challenges — model-to-model authentication, prompt
              security boundaries, and governance over automated agents. I
              integrate AI into infrastructure workflows while keeping the
              identity layer clean and auditable.
            </p>
          </section>

          <Separator className="bg-border/40" />

          <section className="space-y-4">
            <h2 className="text-lg font-medium text-foreground">
              Technical Depth
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: "IAM & Identity",
                  items: "Keycloak, OAuth2, OIDC, SAML, SSO, RBAC, ABAC, PKCE, Identity Federation",
                },
                {
                  label: "Cloud & Infra",
                  items: "AWS, Azure, Docker, Kubernetes, Cloudflare, Vercel, Terraform",
                },
                {
                  label: "Backend",
                  items: "Java Spring, Node.js, Express, Python, Django, Golang",
                },
                {
                  label: "Frontend & Mobile",
                  items: "React, Next.js, TypeScript, Flutter, React Native",
                },
                {
                  label: "Databases",
                  items: "PostgreSQL, MongoDB, SQL, Firebase Firestore, Redis",
                },
                {
                  label: "DevOps & API",
                  items: "Git, Jenkins, GitHub Actions, RESTful, GraphQL, CI/CD",
                },
              ].map((area) => (
                <div
                  key={area.label}
                  className="rounded-lg border border-primary/10 bg-card/50 p-4 hover:border-primary/25 transition-colors"
                >
                  <p className="font-accent text-xs text-muted-foreground tracking-wider uppercase mb-2">
                    {area.label}
                  </p>
                  <p className="text-sm text-foreground/80">{area.items}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <section>
            <p className="font-accent text-xs text-muted-foreground tracking-wider uppercase mb-4">
              Education
            </p>
            <div className="space-y-4">
              {siteConfig.education.map((edu) => (
                <div key={edu.institution}>
                  <p className="text-sm font-medium text-foreground">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                  <p className="font-accent text-xs text-muted-foreground/60 mt-1">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Separator className="bg-border/40" />

          <section>
            <p className="font-accent text-xs text-muted-foreground tracking-wider uppercase mb-4">
              Certifications
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {siteConfig.certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-primary/40 shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </section>

          <Separator className="bg-border/40" />

          <section>
            <p className="font-accent text-xs text-muted-foreground tracking-wider uppercase mb-4">
              Approach
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Security by design, not by patch",
                "Least privilege as default posture",
                "Infrastructure as code, identity as code",
                "Observability over assumption",
                "Systems over features",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground/40 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </PageContainer>
  );
}
