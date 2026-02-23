export interface Project {
  title: string;
  slug: string;
  description: string;
  problem: string;
  approach: string;
  impact: string;
  technologies: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Festival of Harmony Mobile App",
    slug: "festival-of-harmony",
    description:
      "Mobile application for the BAPS Hindu Mandir Abu Dhabi Festival of Harmony, serving 50,000+ registrations with QR code integration and facial recognition scanning at entry gates.",
    problem:
      "Large-scale cultural festival needed a unified digital platform for registration, check-in, and event coordination — handling 50,000+ attendees across multiple venues and days with secure identity verification.",
    approach:
      "Built a React Native application with OAuth 2.0 / OIDC identity layer (Authorization Code, Client Credentials flows). Integrated QR code check-in and facial recognition scanning at entry gates. IAM solutions integrated with Next.js (NextAuth), mobile apps, and backend services for SSO.",
    impact:
      "50,000+ successful registrations. Zero downtime during peak events. Sub-second check-in with QR + facial recognition at gates.",
    technologies: [
      "React Native",
      "OAuth2/OIDC",
      "Keycloak",
      "NextAuth",
      "SSO",
      "QR Code",
      "Facial Recognition",
    ],
    link: "https://mandir.ae",
  },
  {
    title: "mandir.ae — Official Web Platform",
    slug: "mandir-ae",
    description:
      "Official web platform for BAPS Hindu Mandir Abu Dhabi — providing devotees with a user-friendly interface for donations and information dissemination.",
    problem:
      "Needed a high-performance, accessible web presence for one of the most significant Hindu temples in the Middle East, supporting donations, event info, and multi-language content.",
    approach:
      "Built with Next.js and server-side rendering for optimal performance. Implemented RBAC and attribute-based access control (ABAC) using Keycloak roles and token claims. Integrated IAM with NextAuth for seamless SSO.",
    impact:
      "Handles millions of page views. 95+ Lighthouse scores. Seamless donation and information experience for devotees worldwide.",
    technologies: ["Next.js", "TypeScript", "Keycloak", "NextAuth", "SSO", "RBAC", "ABAC"],
    link: "https://mandir.ae",
  },
  {
    title: "Krypsm — Crypto Trading Platform",
    slug: "krypsm",
    description:
      "Real-time cryptocurrency trading platform with JWT-based authentication, RBAC, and AWS-hosted backend infrastructure.",
    problem:
      "Crypto trading requires sub-second data delivery, bulletproof authentication, and strict role separation between traders, admins, and compliance across web and mobile clients.",
    approach:
      "Implemented JWT-based authentication and RBAC to secure workflows. Built and secured AWS-hosted backend APIs with token validation and least-privilege access. Defined identity and access boundaries between client applications and backend services.",
    impact:
      "Secure multi-tenant trading environment with real-time data feeds. Laid groundwork for future centralized IAM adoption.",
    technologies: [
      "AWS",
      "JWT",
      "RBAC",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "WebSocket",
    ],
  },
  {
    title: "BITS Dubai Events Platform",
    slug: "bits-events",
    description:
      "Central website with subdomains for individual college events — STEAM, JASHN, Research Day, QbD — with shared admin panel for registration tracking.",
    problem:
      "Multiple college events needed independent web presence while sharing registration infrastructure and admin tooling for organizers.",
    approach:
      "Developed a central site with subdomains for each event using React.js, Tailwind CSS, and Firebase. Integrated a shared admin panel to track registrations and manage data across events with real-time updates.",
    impact:
      "Seamless event management across 4+ major events. Dynamic UIs with optimized performance and enhanced participant engagement.",
    technologies: ["React.js", "Tailwind CSS", "Firebase", "TypeScript"],
  },
  {
    title: "KPI Approval System — ADNOC",
    slug: "kpi-approval",
    description:
      "Internal KPI approval system with approval matrices and authorization flows, built during ADNOC Offshore internship.",
    problem:
      "Enterprise KPI tracking needed structured approval workflows with role-based authorization and audit trails aligned with corporate governance.",
    approach:
      "Headed development with Keycloak-configured realms, clients, roles, groups, and composite roles aligned with least-privilege access. Designed approval matrices and authorization flows for internal tooling.",
    impact:
      "Streamlined KPI approval process with proper identity governance and least-privilege access enforcement.",
    technologies: ["Keycloak", "OAuth2", "OIDC", "RBAC", "Docker"],
  },
];
