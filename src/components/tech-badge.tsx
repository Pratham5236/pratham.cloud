"use client";

import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSystemsView } from "@/components/systems-view-provider";

const termDefinitions: Record<string, string> = {
  OAuth2: "Open Authorization 2.0 — Industry standard for token-based authorization",
  OIDC: "OpenID Connect — Identity layer built on OAuth 2.0",
  RBAC: "Role-Based Access Control — Permissions assigned by role",
  ABAC: "Attribute-Based Access Control — Fine-grained policy-based access",
  SSO: "Single Sign-On — One identity, many applications",
  JWT: "JSON Web Token — Compact, self-contained token format",
  Keycloak: "Open-source IAM platform for SSO, IdP, and federation",
  LDAP: "Lightweight Directory Access Protocol — Directory service protocol",
  "OAuth2/OIDC": "Authorization + Identity layer for secure authentication",
};

interface TechBadgeProps {
  label: string;
  variant?: "default" | "outline" | "secondary";
}

export function TechBadge({ label, variant = "outline" }: TechBadgeProps) {
  const { enabled } = useSystemsView();
  const definition = termDefinitions[label];

  if (enabled && definition) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge
            variant={variant}
            className="font-accent text-[10px] cursor-help border-primary/30 text-primary"
          >
            {label}
          </Badge>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          className="font-accent text-xs max-w-xs"
        >
          {definition}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Badge
      variant={variant}
      className="font-accent text-[10px]"
    >
      {label}
    </Badge>
  );
}
