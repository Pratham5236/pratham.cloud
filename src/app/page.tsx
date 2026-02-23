import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/grid-background";
import { ArrowRight, Github, Mail, Download } from "lucide-react";
import { siteConfig } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <GridBackground />
      <section className="relative z-10 flex flex-1 items-center overflow-hidden">
        <div className="mx-auto max-w-5xl px-6">
          <div className="max-w-3xl">
            <p className="font-accent text-xs tracking-widest text-muted-foreground uppercase mb-6 animate-fade-in">
              {siteConfig.name}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.1] animate-fade-in-delay-1">
              AI &amp; Systems
              <br />
              <span className="text-primary">Specialist</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed animate-fade-in-delay-2">
              Backend, web, mobile &amp; cloud expert. Building scalable
              systems with secure identity architectures, AI integration,
              and cloud-native infrastructure on AWS &amp; Azure.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 animate-fade-in-delay-3">
              <Button asChild variant="default" size="default">
                <Link href="/projects">
                  View Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="default">
                <Link href="/contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact
                </Link>
              </Button>
              <Button asChild variant="ghost" size="default">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="ghost" size="default">
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>

            <div className="flex-wrap mt-8 flex items-center gap-4 text-xs text-primary/40 font-accent animate-fade-in-delay-3">
              <span>OAuth2</span>
              <span className="h-px w-4 bg-primary/20" />
              <span>Keycloak</span>
              <span className="h-px w-4 bg-primary/20" />
              <span>AWS</span>
              <span className="h-px w-4 bg-primary/20" />
              <span>Next.js</span>
              <span className="h-px w-4 bg-primary/20" />
              <span>Docker</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
