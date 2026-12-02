export type ServiceIconKey =
  | "globe"
  | "layers"
  | "workflow"
  | "database"
  | "shield";

export interface HomeServiceItem {
  index: string;
  slug: string;
  title: string;
  summary: string;
  focusAreas: readonly string[];
  icon: ServiceIconKey;
}

export interface FeaturedProjectPlaceholder {
  index: string;
  slug: string;
  title: string;
  category: string;
  workTypeBadge: string;
  placeholderNotice: string;
  problemSummary: string;
  technologies: readonly string[];
  variant: "grid" | "flow" | "ledger";
}

export interface ProcessPreviewStep {
  number: string;
  title: string;
  description: string;
}

export interface FeaturedInsightPlaceholder {
  slug: string;
  category: string;
  placeholderNotice: string;
  title: string;
  excerpt: string;
}

export const HOME_SERVICES: readonly HomeServiceItem[] = [
  {
    index: "01",
    slug: "web-development",
    title: "Web Development",
    summary:
      "Business websites, web platforms, landing pages, and responsive web applications structured to communicate clearly and support business goals.",
    focusAreas: ["Business Websites", "Web Platforms", "Landing Pages"],
    icon: "globe",
  },
  {
    index: "02",
    slug: "custom-software",
    title: "Custom Software & Applications",
    summary:
      "Tailored digital applications, management systems, inventory tools, and internal software built around specific operational workflows.",
    focusAreas: ["Management Systems", "Internal Tools", "Operational Apps"],
    icon: "layers",
  },
  {
    index: "03",
    slug: "automation-integrations",
    title: "Automation & Integrations",
    summary:
      "Workflow automation, API connections, scheduled data processing, and reporting pipelines that reduce repetitive manual work.",
    focusAreas: ["Workflow Automation", "API Integrations", "Data Pipelines"],
    icon: "workflow",
  },
  {
    index: "04",
    slug: "business-systems-data",
    title: "Business Systems & Data Solutions",
    summary:
      "Dashboards, structured data management, operational reporting, and analytics tools that give teams clearer visibility into day-to-day operations.",
    focusAreas: ["Dashboards", "Data Organization", "Reporting"],
    icon: "database",
  },
  {
    index: "05",
    slug: "maintenance-support",
    title: "Website Maintenance & Technical Support",
    summary:
      "Ongoing security updates, backups, uptime and broken-page monitoring, performance checks, troubleshooting, and agreed minor content updates.",
    focusAreas: ["Security & Backups", "Monitoring", "Technical Fixes"],
    icon: "shield",
  },
];

export const FEATURED_PROJECT_PLACEHOLDERS: readonly FeaturedProjectPlaceholder[] =
  [
    {
      index: "01",
      slug: "operations-management-platform-placeholder",
      title: "[Project Placeholder — Operations & Inventory Web System]",
      category: "Custom Software & Applications",
      workTypeBadge: "Client Work · Placeholder",
      placeholderNotice: "Sample Slot · Managed via Admin Dashboard",
      problemSummary:
        "Placeholder case study illustrating how a centralized web application replaces scattered spreadsheets for tracking stock, orders, and daily team workflows.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL"],
      variant: "ledger",
    },
    {
      index: "02",
      slug: "workflow-reporting-automation-placeholder",
      title: "[Project Placeholder — Automated Intake & Reporting Pipeline]",
      category: "Automation & Integrations",
      workTypeBadge: "System Integration · Placeholder",
      placeholderNotice: "Sample Slot · Managed via Admin Dashboard",
      problemSummary:
        "Placeholder case study demonstrating automated data synchronization across forms, internal databases, and scheduled operational summaries.",
      technologies: ["REST APIs", "Webhooks", "Node.js"],
      variant: "flow",
    },
    {
      index: "03",
      slug: "service-business-platform-placeholder",
      title: "[Project Placeholder — Service Booking & Inquiry Platform]",
      category: "Web Development",
      workTypeBadge: "Prototype / Experiment · Placeholder",
      placeholderNotice: "Sample Slot · Managed via Admin Dashboard",
      problemSummary:
        "Placeholder prototype entry showing how deployed client work and experimental/personal builds will be clearly distinguished in the portfolio.",
      technologies: ["React", "Tailwind CSS", "Prisma"],
      variant: "grid",
    },
  ];

export const HOW_WE_WORK_PREVIEW: readonly ProcessPreviewStep[] = [
  {
    number: "01",
    title: "Discuss & Understand",
    description:
      "We start with a clear conversation around your idea, operational bottleneck, existing setup, and practical goals.",
  },
  {
    number: "02",
    title: "Scope & Plan",
    description:
      "Requirements, deliverables, technical direction, timeline, and terms are defined transparently before build work begins.",
  },
  {
    number: "03",
    title: "Build & Review",
    description:
      "Software is developed in structured stages with testing, clear progress visibility, and client review before launch.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "We handle deployment and handover cleanly, with optional ongoing maintenance and technical support arrangements.",
  },
];

export const FEATURED_INSIGHT_PLACEHOLDER: FeaturedInsightPlaceholder = {
  slug: "when-to-replace-spreadsheets-with-custom-software-placeholder",
  category: "Technology for Businesses",
  placeholderNotice: "Article Placeholder · Featured Insight Slot",
  title:
    "[Article Placeholder — Recognizing When Manual Spreadsheets Should Become a Dedicated Tool]",
  excerpt:
    "Placeholder Insights entry. This slot will highlight practical articles expanding on real engineering experiments, business automation patterns, and software problem-solving.",
};
