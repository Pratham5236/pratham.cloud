export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    title: "Data Engineering Executive",
    company: "ICD Technologies",
    period: "Jul 2025 — Jan 2026",
    location: "Dubai, UAE",
    description:
      "Working with the Data & AI team to design and develop scalable ETL/ELT pipelines and support data integration for enterprise clients. Building and optimizing data lake and warehouse architectures using cloud-native tools and real-time data streaming.",
    highlights: [
      "Involved in system design and managing system architecture across projects",
      "Designing scalable ETL/ELT pipelines for enterprise data processing",
      "Building and optimizing data lake and warehouse architectures",
      "Working with cloud-native tools and real-time data streaming",
    ],
    technologies: ["Python", "SQL", "AWS", "Azure", "PostgreSQL", "Kafka"],
  },
  {
    title: "IT Intern",
    company: "ADNOC Offshore",
    period: "Jan 2025 — Jul 2025",
    location: "Abu Dhabi, UAE",
    description:
      "Configured Keycloak realms, clients, roles, groups, and composite roles aligned with least-privilege access models as part of enterprise IAM training. Headed development of a KPI Approval system with internal tools, including approval matrices and authorization flows.",
    highlights: [
      "Configured Keycloak realms, clients, roles, groups, and composite roles",
      "Implemented least-privilege access models for enterprise applications",
      "Led development of KPI Approval system with approval matrices",
      "Designed authorization flows for internal tooling",
    ],
    technologies: ["Keycloak", "OAuth2", "OIDC", "RBAC", "Docker"],
  },
  {
    title: "Chief Operating Officer",
    company: "Krypsm Private Limited",
    period: "Dec 2023 — Apr 2025",
    location: "Nagpur, India",
    description:
      "Led the design and development of a real-time crypto trading platform, implementing JWT-based authentication and RBAC to secure workflows across web and mobile clients.",
    highlights: [
      "Built and secured AWS-hosted backend APIs with token validation and least-privilege access",
      "Defined identity and access boundaries between client applications and backend services",
      "Contributed to secure cloud architecture and groundwork for centralized IAM adoption",
      "Designed JWT authentication and RBAC authorization architecture",
    ],
    technologies: ["AWS", "JWT", "RBAC", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    title: "Systems Administrator",
    company: "Google Developer Groups on Campus, BITS Pilani",
    period: "Apr 2024 — May 2025",
    location: "Dubai, UAE",
    description:
      "Technical lead and Vice President heading the team for innovative digital transformations. Focused on access management and identity governance for students, aligning identities with the university ERP.",
    highlights: [
      "Led digital transformation initiatives for access management",
      "Aligned student identities with university ERP systems",
      "Headed team for identity governance across campus services",
      "Implemented SSO and access control across campus applications",
    ],
    technologies: ["SSO", "ERP", "LDAP", "Active Directory", "IAM"],
  },
  {
    title: "Salesforce Developer / Trainee",
    company: "Smaartt",
    period: "Jun 2023 — Aug 2023",
    location: "Remote",
    description:
      "Developed and customized Salesforce solutions, including automation of workflows, reports, and dashboards to enhance business processes and client management.",
    highlights: [
      "Built custom objects, fields, and validation rules for client requirements",
      "Automated workflows, reports, and dashboards",
      "Integrated third-party applications with Salesforce for data synchronization",
      "Enhanced overall system functionality and business processes",
    ],
    technologies: ["Salesforce", "Apex", "SOQL", "REST API", "Lightning"],
  },
];

export const volunteering: Experience[] = [
  {
    title: "Identity & Systems Architect",
    company: "BAPS Hindu Mandir, Abu Dhabi",
    period: "Jun 2022 — Present",
    location: "Abu Dhabi, UAE",
    description:
      "Spearheading transformative initiatives to enhance digital capabilities at BAPS Hindu Mandir, Abu Dhabi. Orchestrated the deployment of the Festival of Harmony Mobile Application accommodating 50,000+ registrations.",
    highlights: [
      "Deployed Festival of Harmony app with 50,000+ registrations, QR code and facial recognition at gates",
      "Led development and maintenance of mandir.ae website for donations and information",
      "Implemented OAuth 2.0 / OIDC flows (Authorization Code, Client Credentials) for secure auth",
      "Integrated IAM solutions with Next.js (NextAuth), mobile apps, and backend services for SSO",
      "Implemented RBAC and ABAC using Keycloak roles and token claims",
    ],
    technologies: [
      "React Native",
      "OAuth2",
      "OIDC",
      "Keycloak",
      "Next.js",
      "NextAuth",
      "SSO",
      "QR",
      "Facial Recognition",
    ],
  },
  {
    title: "Lead Developer",
    company: "BITS Dubai Events",
    period: "Sep 2023 — Mar 2025",
    location: "Dubai, UAE",
    description:
      "Developed a central website with subdomains for individual college events, enabling seamless event management and accessibility across STEAM, JASHN, Research Day, and QbD.",
    highlights: [
      "Built central website with subdomains for individual college events",
      "Integrated shared admin panel to track registrations across events",
      "Implemented dynamic UIs and optimized performance across event subdomains",
      "Events: STEAM, JASHN, Research Day, QbD",
    ],
    technologies: ["React.js", "Tailwind CSS", "Firebase", "TypeScript"],
  },
];
