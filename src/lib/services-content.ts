import type { ServiceIconKey } from "@/lib/home-content";

export type ServiceSlug =
  | "web-development"
  | "custom-software"
  | "automation-integrations"
  | "business-systems-data"
  | "maintenance-support";

export interface ServiceOverviewItem {
  index: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  icon: ServiceIconKey;
  tagline: string;
  overviewDescription: string;
  problemFocus: string;
  highlights: readonly string[];
}

export interface CommonProblemItem {
  code: string;
  title: string;
  description: string;
  relevantServiceSlugs: readonly ServiceSlug[];
}

export interface OverviewProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceApproachStep {
  step: string;
  title: string;
  detail: string;
}

export interface CapabilityGroup {
  groupTitle: string;
  groupNote: string;
  items: readonly string[];
}

export interface WorkflowPattern {
  label: string;
  trigger: string;
  process: string;
  outcome: string;
}

export interface MaintenanceArrangement {
  tier: string;
  focus: string;
  typicalInclusion: string;
}

export interface ServiceDetailContent {
  slug: ServiceSlug;
  index: string;
  icon: ServiceIconKey;
  title: string;
  shortTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroHeading: string;
  heroLead: string;
  scopeNote: string;
  problemHeading: string;
  problemIntro: string;
  problemPoints: readonly {
    title: string;
    detail: string;
  }[];
  provisionHeading: string;
  provisionBody: string;
  capabilitiesNote: string;
  capabilities: readonly string[];
  capabilityGroups?: readonly CapabilityGroup[];
  workflowPatterns?: readonly WorkflowPattern[];
  maintenanceArrangements?: readonly MaintenanceArrangement[];
  scopeBoundaryNote?: string;
  approachHeading: string;
  approachIntro: string;
  approachSteps: readonly ServiceApproachStep[];
  suitableFor: readonly {
    group: string;
    context: string;
  }[];
  practicalBenefits: readonly {
    title: string;
    detail: string;
  }[];
  relatedSlugs: readonly [ServiceSlug, ServiceSlug];
  ctaHeading: string;
  ctaDescription: string;
}

export const SERVICES_OVERVIEW_ITEMS: readonly ServiceOverviewItem[] = [
  {
    index: "01",
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    icon: "globe",
    tagline: "Purposeful websites, portals, and web applications",
    overviewDescription:
      "Design and development of responsive business websites, landing pages, web portals, and content-driven platforms structured to communicate clearly and support day-to-day digital operations.",
    problemFocus:
      "Addresses outdated, confusing, or underperforming websites that fail to explain what a business offers or guide visitors toward meaningful action.",
    highlights: [
      "Business & corporate websites",
      "Landing pages & redesigns",
      "Web portals & responsive web apps",
      "Performance & usability focus",
    ],
  },
  {
    index: "02",
    slug: "custom-software",
    title: "Custom Software & Applications",
    shortTitle: "Custom Software",
    icon: "layers",
    tagline: "Software shaped around specific operational workflows",
    overviewDescription:
      "Purpose-built web and internal applications created when off-the-shelf software or manual spreadsheets no longer fit how your team actually works.",
    problemFocus:
      "Addresses fragmented spreadsheets, rigid third-party tools, and manual operational tracking that slow teams down as requirements grow.",
    highlights: [
      "Internal operational tools",
      "Inventory & management systems",
      "Workflow-specific applications",
      "Scoped integrations & reporting",
    ],
  },
  {
    index: "03",
    slug: "automation-integrations",
    title: "Automation & Integrations",
    shortTitle: "Automation & Integrations",
    icon: "workflow",
    tagline: "Connected tools and reduced repetitive manual work",
    overviewDescription:
      "Practical workflow automation, API connections, webhooks, and scheduled scripts that allow existing business systems to exchange information reliably.",
    problemFocus:
      "Addresses repetitive copy-pasting, manual data entry across disconnected platforms, and delayed internal notifications or reports.",
    highlights: [
      "Repetitive task automation",
      "API & webhook integrations",
      "Cross-system data sync",
      "Automated reporting & alerts",
    ],
  },
  {
    index: "04",
    slug: "business-systems-data",
    title: "Business Systems & Data Solutions",
    shortTitle: "Business Systems & Data",
    icon: "database",
    tagline: "Structured records, tracking systems, and operational clarity",
    overviewDescription:
      "Organization of scattered operational records into structured systems, tracking tools, and practical reporting views that help teams understand day-to-day activity.",
    problemFocus:
      "Addresses scattered files, inconsistent record-keeping, and lack of clear visibility into sales, inventory, or operational progress.",
    highlights: [
      "Business data organization",
      "Operational & sales tracking",
      "Reporting dashboards",
      "Structured information systems",
    ],
  },
  {
    index: "05",
    slug: "maintenance-support",
    title: "Website Maintenance & Technical Support",
    shortTitle: "Maintenance & Support",
    icon: "shield",
    tagline: "Continued technical care, updates, and troubleshooting",
    overviewDescription:
      "Ongoing maintenance, software updates, backup planning, security hygiene, bug fixes, and agreed content edits to keep existing websites dependable after launch.",
    problemFocus:
      "Addresses neglected updates, broken pages, recurring technical glitches, and website owners lacking dependable post-launch technical support.",
    highlights: [
      "Updates & security maintenance",
      "Bug fixes & troubleshooting",
      "Backup planning & care",
      "Agreed content & page updates",
    ],
  },
];

export const COMMON_PROBLEMS_SOLVED: readonly CommonProblemItem[] = [
  {
    code: "P1",
    title: "Inefficient manual processes",
    description:
      "Important day-to-day steps rely on paper notes, ad-hoc messages, or manual handoffs that make routine operations slower and harder to track.",
    relevantServiceSlugs: ["custom-software", "automation-integrations"],
  },
  {
    code: "P2",
    title: "Weak or outdated digital presence",
    description:
      "An existing website looks dated, loads poorly on mobile devices, or fails to communicate services clearly to prospective customers.",
    relevantServiceSlugs: ["web-development", "maintenance-support"],
  },
  {
    code: "P3",
    title: "Disconnected business tools",
    description:
      "Forms, accounting tools, databases, and communication channels operate in isolation, forcing staff to move the same information between systems by hand.",
    relevantServiceSlugs: ["automation-integrations", "custom-software"],
  },
  {
    code: "P4",
    title: "Scattered business information",
    description:
      "Customer records, stock counts, or project details live across multiple spreadsheets and devices with no consistent structure.",
    relevantServiceSlugs: ["business-systems-data", "custom-software"],
  },
  {
    code: "P5",
    title: "Repetitive administrative work",
    description:
      "Staff spend hours compiling routine summaries, formatting exports, sending standard follow-ups, or re-entering form submissions.",
    relevantServiceSlugs: ["automation-integrations", "business-systems-data"],
  },
  {
    code: "P6",
    title: "Operational visibility problems",
    description:
      "Owners and managers struggle to get a straightforward view of current orders, inventory status, inquiries, or operational bottlenecks.",
    relevantServiceSlugs: ["business-systems-data", "custom-software"],
  },
  {
    code: "P7",
    title: "Technical difficulties and maintenance concerns",
    description:
      "Outdated dependencies, broken links, layout bugs, or missing backups create avoidable risk for businesses without dedicated technical staff.",
    relevantServiceSlugs: ["maintenance-support", "web-development"],
  },
];

export const SERVICES_PROCESS_PREVIEW: readonly OverviewProcessStep[] = [
  {
    step: "01",
    title: "Understanding the problem",
    description:
      "We examine your current workflow, business goals, technical constraints, and what actually needs to improve.",
  },
  {
    step: "02",
    title: "Planning the solution",
    description:
      "We define a practical scope, recommended approach, clear deliverables, and realistic expectations before building.",
  },
  {
    step: "03",
    title: "Development and implementation",
    description:
      "Work progresses in structured stages with clean code, appropriate technology choices, and transparent communication.",
  },
  {
    step: "04",
    title: "Testing and refinement",
    description:
      "Functionality, responsiveness, usability, and edge cases are reviewed carefully alongside client feedback.",
  },
  {
    step: "05",
    title: "Delivery and continued support",
    description:
      "We handle launch and handover cleanly, with ongoing maintenance or technical support available where agreed.",
  },
];

export const SERVICE_DETAILS_BY_SLUG: Record<ServiceSlug, ServiceDetailContent> =
  {
    "web-development": {
      slug: "web-development",
      index: "01",
      icon: "globe",
      title: "Web Development",
      shortTitle: "Web Development",
      metaDescription:
        "Purposeful business websites, landing pages, web portals, redesigns, and responsive web applications built for clarity, usability, and operational value.",
      eyebrow: "Service 01 · Web Development",
      heroHeading:
        "Purposeful websites and web platforms built as practical business tools.",
      heroLead:
        "A business website should do more than occupy a domain. We design and build websites, portals, and web applications that clarify what you do, support customer interaction, capture qualified inquiries, and fit smoothly into your operations.",
      scopeNote:
        "Every project is scoped individually—from focused landing pages and redesigns to full content-driven websites and custom web portals.",
      problemHeading:
        "When a website becomes a bottleneck instead of an asset",
      problemIntro:
        "Many businesses outgrow their initial online presence or rely on generic templates that fail to explain their value clearly.",
      problemPoints: [
        {
          title: "Unclear positioning and messaging structure",
          detail:
            "Visitors cannot quickly tell what the business offers, who it serves, or how to take the next step.",
        },
        {
          title: "Poor mobile and cross-device usability",
          detail:
            "Layouts break or feel cramped on phones and tablets, creating friction where most prospective clients first browse.",
        },
        {
          title: "Hard-to-update pages and rigid templates",
          detail:
            "Adding new services, projects, or articles requires awkward workarounds or risks breaking existing layouts.",
        },
        {
          title: "Disconnected inquiry and lead capture",
          detail:
            "Contact paths are buried, broken, or disconnected from how the business actually follows up with prospects.",
        },
      ],
      provisionHeading: "What we build and how it supports your business",
      provisionBody:
        "We treat web development as structured communication and engineering working together. Depending on your goals, that may mean a clear corporate or portfolio website, a focused campaign landing page, a redesign of an outdated site, or a custom web application with backend logic and third-party integrations.",
      capabilitiesNote:
        "Capabilities are selected to match your agreed project scope, goals, and budget—not every website requires every item below.",
      capabilities: [
        "Business websites",
        "Corporate websites",
        "Landing pages",
        "Portfolio websites",
        "Web portals",
        "Responsive web applications",
        "Website redesigns",
        "Content-driven websites",
        "Frontend and backend development where appropriate",
        "Website integrations",
        "Performance-conscious development",
        "Usability and responsive design",
      ],
      capabilityGroups: [
        {
          groupTitle: "Public & Brand Websites",
          groupNote:
            "Clear visibility, credibility, and inquiry generation for businesses and professionals.",
          items: [
            "Business websites",
            "Corporate websites",
            "Landing pages",
            "Portfolio websites",
            "Website redesigns",
          ],
        },
        {
          groupTitle: "Dynamic & Interactive Platforms",
          groupNote:
            "Structured content management, user flows, and functional web interfaces.",
          items: [
            "Content-driven websites",
            "Web portals",
            "Responsive web applications",
            "Frontend and backend development where appropriate",
          ],
        },
        {
          groupTitle: "Quality & Technical Execution",
          groupNote:
            "Foundational engineering details built into every scoped web project.",
          items: [
            "Usability and responsive design",
            "Performance-conscious development",
            "Website integrations",
          ],
        },
      ],
      approachHeading: "How we approach web development projects",
      approachIntro:
        "Rather than starting with decorative templates, we start with what the website needs to communicate and accomplish for your visitors.",
      approachSteps: [
        {
          step: "01",
          title: "Clarify audience, purpose, and page structure",
          detail:
            "Identify who visits the site, what questions they have, and the clearest path from discovery to inquiry or action.",
        },
        {
          step: "02",
          title: "Design hierarchy, layout, and responsive behavior",
          detail:
            "Establish clean typography, readable content structure, and mobile-first responsiveness before locking visual details.",
        },
        {
          step: "03",
          title: "Implement frontend, backend, and required integrations",
          detail:
            "Build maintainable pages, forms, content structures, and third-party connections appropriate to the agreed scope.",
        },
        {
          step: "04",
          title: "Verify usability, performance, and launch readiness",
          detail:
            "Test across screen sizes, validate forms and links, check loading behavior, and support a clean deployment.",
        },
      ],
      suitableFor: [
        {
          group: "Small and medium-sized businesses",
          context:
            "Establishing a credible, well-structured website that supports customer trust and inquiries.",
        },
        {
          group: "Startups and entrepreneurs",
          context:
            "Launching a clear digital presence, product landing page, or initial web platform.",
        },
        {
          group: "Professionals and organisations",
          context:
            "Presenting services, portfolios, publications, or public information cleanly.",
        },
        {
          group: "Businesses with an outdated existing website",
          context:
            "Modernizing structure, mobile usability, maintainability, and technical reliability.",
        },
      ],
      practicalBenefits: [
        {
          title: "Clearer communication with prospective clients",
          detail:
            "Visitors understand your services and value proposition without wading through clutter.",
        },
        {
          title: "Consistent experience across desktop and mobile",
          detail:
            "Pages, navigation, and inquiry actions remain readable and usable across screen sizes.",
        },
        {
          title: "Lower friction from visit to inquiry",
          detail:
            "Intentional calls to action and straightforward forms make it easy for interested visitors to reach out.",
        },
        {
          title: "A maintainable technical foundation",
          detail:
            "Clean code structure makes future content updates, new pages, or ongoing maintenance simpler.",
        },
      ],
      relatedSlugs: ["custom-software", "maintenance-support"],
      ctaHeading: "Planning a new website or rethinking an existing one?",
      ctaDescription:
        "Tell us what your website needs to achieve—whether it is a straightforward business site, a redesign, or a custom web application.",
    },

    "custom-software": {
      slug: "custom-software",
      index: "02",
      icon: "layers",
      title: "Custom Software & Applications",
      shortTitle: "Custom Software",
      metaDescription:
        "Purpose-built business applications, internal tools, inventory systems, and workflow-specific software designed around practical operational requirements.",
      eyebrow: "Service 02 · Custom Software & Applications",
      heroHeading:
        "Software designed around how your operations actually run.",
      heroLead:
        "Off-the-shelf tools and spreadsheets solve many early problems, but they can become awkward when a business has specific workflows, approval steps, or tracking needs. We design and build custom software scoped around real operational requirements and technical feasibility.",
      scopeNote:
        "Custom software is always evaluated for practical fit and scoped in clear stages—never over-engineered where a simpler solution would serve better.",
      problemHeading:
        "When generic tools and spreadsheets start creating friction",
      problemIntro:
        "Teams often piece together manual workarounds for years before realizing how much daily effort goes into maintaining the workaround itself.",
      problemPoints: [
        {
          title: "Outgrown, fragile spreadsheets",
          detail:
            "Critical inventory, order, or client records depend on complex sheets where accidental edits or version conflicts cause confusion.",
        },
        {
          title: "Rigid off-the-shelf software",
          detail:
            "Generic subscriptions force your staff to adapt to workflows built for a different industry or charge heavily for features you never use.",
        },
        {
          title: "Manual tracking and handoff gaps",
          detail:
            "Requests, approvals, and status updates live across chat threads and paper notes with no single place to check current progress.",
        },
        {
          title: "Fragmented internal tools",
          detail:
            "Different departments maintain separate records that do not align when management needs a unified operational picture.",
        },
      ],
      provisionHeading: "What we provide",
      provisionBody:
        "We develop focused, maintainable applications tailored to specific business workflows—whether that is an internal management portal, an inventory and stock-tracking tool, an operational request system, or a dedicated line-of-business web application with structured data and reporting.",
      capabilitiesNote:
        "Features, integrations, and platform targets are defined during planning according to technical feasibility and agreed project scope.",
      capabilities: [
        "Custom business applications",
        "Internal business tools",
        "Inventory management systems",
        "Operational applications",
        "Business management systems",
        "Workflow-specific software",
        "Data management tools",
        "Reporting functionality",
        "Application integrations",
        "Cross-platform solutions where appropriate and technically feasible",
      ],
      approachHeading: "How custom software projects are approached",
      approachIntro:
        "Good custom software starts with understanding the operational rules—not rushing straight into code.",
      approachSteps: [
        {
          step: "01",
          title: "Map the current workflow and pain points",
          detail:
            "Review how tasks, records, and edge cases are handled today, and confirm whether custom software is genuinely the right answer.",
        },
        {
          step: "02",
          title: "Define data structure, roles, and practical scope",
          detail:
            "Prioritize essential core functionality first so the initial release solves the primary bottleneck cleanly without scope sprawl.",
        },
        {
          step: "03",
          title: "Iterative development and milestone reviews",
          detail:
            "Build the data model, business logic, and user interfaces in structured stages, sharing progress so feedback happens early.",
        },
        {
          step: "04",
          title: "Testing, deployment, and operational handover",
          detail:
            "Validate data validation rules, user flows, and integrations thoroughly before deploying and guiding your team through adoption.",
        },
      ],
      suitableFor: [
        {
          group: "Businesses with specific operational workflows",
          context:
            "Processes that standard SaaS templates do not accommodate cleanly.",
        },
        {
          group: "Growing businesses outgrowing spreadsheets",
          context:
            "Moving from shared files to structured multi-user records, permissions, and validation.",
        },
        {
          group: "Organisations with internal tool needs",
          context:
            "Dedicated staff portals, tracking systems, intake tools, or administrative back-offices.",
        },
        {
          group: "Teams using fragmented tools",
          context:
            "Consolidating scattered manual steps into one coherent operational interface.",
        },
      ],
      practicalBenefits: [
        {
          title: "Workflow alignment without unnecessary bloat",
          detail:
            "Screens, fields, and statuses match your actual terminology and operational steps.",
        },
        {
          title: "More consistent, validated records",
          detail:
            "Structured forms and database rules reduce accidental overwrites and missing information.",
        },
        {
          title: "Clearer day-to-day accountability",
          detail:
            "Team members work from the same live system rather than passing conflicting file copies.",
        },
        {
          title: "Room to evolve in planned stages",
          detail:
            "A modular codebase allows additional workflows, reports, or integrations to be scoped later as needs mature.",
        },
      ],
      relatedSlugs: ["automation-integrations", "business-systems-data"],
      ctaHeading: "Have an operational workflow that standard tools do not fit?",
      ctaDescription:
        "Describe how your team currently handles the process and where it breaks down—we can evaluate whether a custom tool or a simpler approach makes sense.",
    },

    "automation-integrations": {
      slug: "automation-integrations",
      index: "03",
      icon: "workflow",
      title: "Automation & Integrations",
      shortTitle: "Automation & Integrations",
      metaDescription:
        "Practical workflow automation, API integrations, webhooks, data synchronization, and custom scripts to reduce repetitive work across business systems.",
      eyebrow: "Service 03 · Automation & Integrations",
      heroHeading:
        "Connect existing tools and remove avoidable repetitive work.",
      heroLead:
        "Businesses often already use capable software—forms, CRMs, spreadsheets, accounting tools, messaging apps—yet spend hours moving information between them by hand. We build practical automations and integrations that connect systems reliably where clear rules exist.",
      scopeNote:
        "Not every process should be automated. We focus on stable, repeatable rules where automation genuinely reduces errors and manual effort.",
      problemHeading: "Where manual handoffs quietly drain time and accuracy",
      problemIntro:
        "Repetitive administrative tasks rarely look urgent on a single day, but over months they create delays, missed follow-ups, and inconsistent records.",
      problemPoints: [
        {
          title: "Duplicate data entry across platforms",
          detail:
            "Copying the same customer, order, or inquiry details from website forms into spreadsheets, email lists, and internal trackers.",
        },
        {
          title: "Delayed internal alerts and handoffs",
          detail:
            "Important submissions, stock thresholds, or status changes sit unnoticed until someone manually checks a dashboard or inbox.",
        },
        {
          title: "Manual report compilation",
          detail:
            "Exporting CSV files from multiple tools every week just to clean, merge, and format routine operational updates.",
        },
        {
          title: "Siloed software that supports APIs",
          detail:
            "Existing tools already offer APIs or webhooks, but lack the custom glue logic needed to talk to one another safely.",
        },
      ],
      provisionHeading: "Practical integration and automation—not buzzwords",
      provisionBody:
        "Instead of treating automation as an abstract trend or forcing you to replace software your team already likes, we examine how data enters, moves through, and exits your workflow. Where third-party APIs, webhooks, or custom background scripts can handle routine steps predictably, we implement and document those connections cleanly.",
      capabilitiesNote:
        "Integration options depend on the APIs, export formats, and technical capabilities supported by the third-party systems involved.",
      capabilities: [
        "Repetitive task automation",
        "Data processing automation",
        "Automated reporting",
        "Notification workflows",
        "API integrations",
        "Webhooks where applicable",
        "Data synchronization",
        "Connecting existing software",
        "Custom scripts using appropriate technologies",
        "Workflow automation",
      ],
      workflowPatterns: [
        {
          label: "Pattern A · Intake & Lead Routing",
          trigger: "Website inquiry or form submission",
          process: "Validate payload, enrich category, store structured record",
          outcome: "Lead logged centrally + instant email/messaging alert to team",
        },
        {
          label: "Pattern B · Cross-System Synchronization",
          trigger: "Order, payment, or status event via webhook/API",
          process: "Transform fields and reconcile identifiers safely",
          outcome: "Internal tracker and accounting/inventory records stay aligned",
        },
        {
          label: "Pattern C · Scheduled Data & Reporting",
          trigger: "Daily or weekly scheduled job",
          process: "Aggregate operational records and flag anomalies or pending items",
          outcome: "Clean summary delivered automatically without manual CSV exports",
        },
      ],
      approachHeading: "How we evaluate and build automations",
      approachIntro:
        "Automating an unstable or poorly understood process only creates faster confusion. Our approach prioritizes reliability and visibility.",
      approachSteps: [
        {
          step: "01",
          title: "Audit the manual steps and exceptions",
          detail:
            "Document exact inputs, decision rules, edge cases, and which parts still require human judgment.",
        },
        {
          step: "02",
          title: "Verify API, webhook, and data access feasibility",
          detail:
            "Check documentation, rate limits, authentication, and data formats across the tools you want connected.",
        },
        {
          step: "03",
          title: "Build with validation and error handling",
          detail:
            "Implement scripts, webhooks, or integration services with clear input checks and failure visibility so silent data loss is avoided.",
        },
        {
          step: "04",
          title: "Test with realistic scenarios and hand over cleanly",
          detail:
            "Verify normal runs and edge cases before switching live workflows over, keeping clear documentation of how systems connect.",
        },
      ],
      suitableFor: [
        {
          group: "Businesses with repetitive routine workflows",
          context:
            "Predictable administrative tasks that follow consistent rules week after week.",
        },
        {
          group: "Teams performing manual data entry",
          context:
            "Re-keying information between forms, spreadsheets, CRMs, or operational tools.",
        },
        {
          group: "Organisations using disconnected software",
          context:
            "Bridging gaps between existing SaaS tools and internal databases via APIs.",
        },
        {
          group: "Operations seeking timely notifications and summaries",
          context:
            "Replacing manual inbox checks and spreadsheet merges with automated updates.",
        },
      ],
      practicalBenefits: [
        {
          title: "Less time spent on mechanical copy-paste work",
          detail:
            "Staff can focus on customer communication, exceptions, and judgment calls rather than routine re-entry.",
        },
        {
          title: "Fewer transcription and handoff mistakes",
          detail:
            "Validated field mapping reduces typos and overlooked submissions between tools.",
        },
        {
          title: "Timelier operational awareness",
          detail:
            "Notifications and status updates trigger promptly when relevant events occur.",
        },
        {
          title: "More value from software you already pay for",
          detail:
            "Connecting existing platforms often solves bottlenecks without a full system replacement.",
        },
      ],
      relatedSlugs: ["custom-software", "business-systems-data"],
      ctaHeading: "Wondering whether a repetitive workflow can be connected or automated?",
      ctaDescription:
        "Tell us which tools you currently use and what manual steps take up your team's time—we will give you an honest assessment of what is practical.",
    },

    "business-systems-data": {
      slug: "business-systems-data",
      index: "04",
      icon: "database",
      title: "Business Systems & Data Solutions",
      shortTitle: "Business Systems & Data",
      metaDescription:
        "Structured business data organization, operational tracking systems, reporting dashboards, and custom data tools for clearer day-to-day visibility.",
      eyebrow: "Service 04 · Business Systems & Data Solutions",
      heroHeading:
        "Turn scattered business records into structured, usable operational insight.",
      heroLead:
        "Useful dashboards and reports are impossible without clean, well-organized underlying data. We help businesses structure operational records, build practical tracking systems, and surface clear reporting views that support everyday management decisions.",
      scopeNote:
        "This service goes beyond visual charts—covering how operational information is captured, organized, validated, and reviewed.",
      problemHeading:
        "Why business information becomes difficult to trust or use",
      problemIntro:
        "As transactions, customers, inventory items, or projects accumulate, informal record-keeping makes simple operational questions surprisingly hard to answer.",
      problemPoints: [
        {
          title: "Records split across files, chats, and folders",
          detail:
            "Sales logs, stock movements, and client histories live in separate places with inconsistent naming and formats.",
        },
        {
          title: "No reliable single view of daily operations",
          detail:
            "Answering basic questions—what is pending, what sold, what needs restocking—requires manually cross-checking several sources.",
        },
        {
          title: "Dashboards built on messy inputs",
          detail:
            "Charts or summary sheets break or show misleading totals because underlying entries lack validation or consistent categories.",
        },
        {
          title: "Time-consuming periodic reporting",
          detail:
            "Managers wait until the end of the week or month to assemble numbers manually instead of seeing current status when needed.",
        },
      ],
      provisionHeading: "More than dashboard design: structure first, clarity second",
      provisionBody:
        "We work across the full lifecycle of operational business data: designing sensible database or record structures, building clean tools for capturing and updating entries, processing historical or incoming data, and presenting clear reporting dashboards tailored to the questions owners and operations teams actually ask.",
      capabilitiesNote:
        "Solutions are scaled to the complexity of your data—ranging from focused tracking and reporting tools to comprehensive operational information systems.",
      capabilities: [
        "Business data organization",
        "Reporting dashboards",
        "Sales and operational tracking",
        "Data processing",
        "Inventory and sales analysis",
        "Data visualization",
        "Structured reporting",
        "Operational information systems",
        "Business tracking tools",
        "Custom data solutions",
      ],
      approachHeading: "How we structure data and reporting systems",
      approachIntro:
        "We start with the operational questions you need answered, then work backward to make sure the underlying records can support them reliably.",
      approachSteps: [
        {
          step: "01",
          title: "Audit existing records and key operational questions",
          detail:
            "Examine where data currently lives, where inconsistencies creep in, and what managers actually need to monitor.",
        },
        {
          step: "02",
          title: "Design a clean, practical data model",
          detail:
            "Define clear entities, relationships, statuses, and categories so information is recorded once and referenced consistently.",
        },
        {
          step: "03",
          title: "Build tracking interfaces and data processing logic",
          detail:
            "Create straightforward input flows, imports, or automated pipelines alongside clean aggregation queries.",
        },
        {
          step: "04",
          title: "Deliver clear, readable reporting views",
          detail:
            "Present summaries, filters, tables, and visualizations focused on legibility and actionability rather than decorative chart clutter.",
        },
      ],
      suitableFor: [
        {
          group: "Business owners and founders",
          context:
            "Seeking a clearer view of sales activity, inquiries, orders, or operational health.",
        },
        {
          group: "Operations teams and managers",
          context:
            "Coordinating stock, fulfillment, service delivery, or multi-step internal tracking.",
        },
        {
          group: "Organisations with scattered historical records",
          context:
            "Consolidating inconsistent spreadsheets into a structured, searchable system.",
        },
        {
          group: "Businesses needing tailored operational reporting",
          context:
            "Replacing manual end-of-month spreadsheet assembly with structured reporting tools.",
        },
      ],
      practicalBenefits: [
        {
          title: "Better confidence in operational numbers",
          detail:
            "Structured categories and input validation reduce conflicting totals across spreadsheets.",
        },
        {
          title: "Faster answers to routine management questions",
          detail:
            "Filterable views and organized records make it straightforward to inspect status, trends, or bottlenecks.",
        },
        {
          title: "Clearer visibility across inventory, sales, or tasks",
          detail:
            "Relevant operational details are surfaced in a readable format built around your business model.",
        },
        {
          title: "Foundation for future automation",
          detail:
            "Once business records are cleanly structured, automated alerts and integrations become much easier to add.",
        },
      ],
      relatedSlugs: ["automation-integrations", "custom-software"],
      ctaHeading: "Need clearer organization or visibility across your business data?",
      ctaDescription:
        "Share how you currently track sales, inventory, or operations—we can help plan a clean, practical structure and reporting approach.",
    },

    "maintenance-support": {
      slug: "maintenance-support",
      index: "05",
      icon: "shield",
      title: "Website Maintenance & Technical Support",
      shortTitle: "Maintenance & Support",
      metaDescription:
        "Practical website maintenance, software updates, troubleshooting, security hygiene, backup planning, and agreed technical support after launch.",
      eyebrow: "Service 05 · Website Maintenance & Technical Support",
      heroHeading:
        "Practical ongoing care to keep websites functional, updated, and dependable.",
      heroLead:
        "Launching a website is not the end of its lifecycle. Browsers evolve, dependencies release security patches, content changes, and unexpected bugs occasionally surface. We provide structured maintenance and technical support for websites we build as well as suitable existing sites.",
      scopeNote:
        "Maintenance and support are provided under clear, agreed arrangements defining scope, update allowances, and response expectations.",
      problemHeading:
        "What happens when an active website goes unmaintained",
      problemIntro:
        "Even a well-built website gradually accumulates technical debt and operational risk when nobody is responsible for routine upkeep.",
      problemPoints: [
        {
          title: "Outdated frameworks, libraries, and plugins",
          detail:
            "Deferred software updates increase exposure to known vulnerabilities and cause compatibility issues when changes are finally forced.",
        },
        {
          title: "Unnoticed broken pages, forms, or links",
          detail:
            "A broken inquiry form, expired integration, or layout regression can quietly turn away prospective customers until someone reports it.",
        },
        {
          title: "Missing or unverified backups",
          detail:
            "Without a clear backup and restoration plan, accidental deletions, hosting issues, or bad updates become much harder to recover from.",
        },
        {
          title: "No dependable contact for small fixes and updates",
          detail:
            "Business owners lose time trying to troubleshoot technical errors themselves or struggle to get minor text and page updates completed.",
        },
      ],
      provisionHeading: "Steady technical upkeep and responsive troubleshooting",
      provisionBody:
        "We act as a practical technical partner for ongoing website care—handling routine dependency and security maintenance, investigating bugs or broken features, planning sensible backup routines, reviewing performance bottlenecks where applicable, and carrying out minor content or business-information updates within an agreed scope.",
      capabilitiesNote:
        "Specific tasks, check frequencies, response expectations, and update allowances are established clearly in each maintenance agreement.",
      capabilities: [
        "Website updates",
        "Bug fixes",
        "Technical troubleshooting",
        "Security maintenance",
        "Backup planning",
        "Content updates",
        "Performance improvements where appropriate",
        "Technical assistance",
        "Website maintenance",
        "Ongoing support arrangements subject to agreed scope",
      ],
      maintenanceArrangements: [
        {
          tier: "Basic Maintenance",
          focus: "Essential upkeep & backup hygiene",
          typicalInclusion:
            "Routine software/dependency updates, basic security hygiene reviews, and scheduled backup planning within agreed intervals.",
        },
        {
          tier: "Standard Maintenance",
          focus: "Upkeep, troubleshooting & minor edits",
          typicalInclusion:
            "Includes Basic care plus technical troubleshooting, periodic performance/page checks, and a defined allowance for minor content updates.",
        },
        {
          tier: "Advanced Maintenance",
          focus: "Closer care & larger technical allowance",
          typicalInclusion:
            "More frequent checks, prioritized response within agreed business windows, and a broader agreed allowance for ongoing technical adjustments.",
        },
      ],
      scopeBoundaryNote:
        "Scope boundary: Maintenance covers routine care, troubleshooting, and minor updates as defined in each agreement. It does not imply 24/7 emergency availability or absolute guarantees against downtime or security incidents. Major redesigns, substantial new features, or full rebuilds are scoped and agreed separately.",
      approachHeading: "How ongoing maintenance and support work",
      approachIntro:
        "Whether we built your website or are stepping in to support an existing one, we begin by establishing a clear technical baseline.",
      approachSteps: [
        {
          step: "01",
          title: "Initial technical review and baseline check",
          detail:
            "Inspect the existing codebase, hosting setup, dependencies, backup status, and any immediate errors before confirming support fit.",
        },
        {
          step: "02",
          title: "Agree on maintenance scope and arrangement",
          detail:
            "Define what routine tasks are covered, how update requests are submitted, expected response windows, and scope boundaries.",
        },
        {
          step: "03",
          title: "Stabilize urgent issues and backup routines",
          detail:
            "Address known bugs or configuration gaps and verify that practical backup and recovery procedures are in place.",
        },
        {
          step: "04",
          title: "Scheduled upkeep and request handling",
          detail:
            "Perform periodic updates, compatibility checks, troubleshooting, and agreed content edits with clear communication.",
        },
      ],
      suitableFor: [
        {
          group: "Business website owners without in-house developers",
          context:
            "Wanting reliable technical care without hiring full-time technical staff.",
        },
        {
          group: "Organisations and growing companies",
          context:
            "Keeping public websites accurate, updated, and properly backed up over time.",
        },
        {
          group: "Businesses experiencing recurring website issues",
          context:
            "Needing structured troubleshooting for broken features, layout glitches, or neglected updates.",
        },
        {
          group: "Clients continuing after a new website launch",
          context:
            "Transitioning smoothly from initial delivery into structured post-launch care.",
        },
      ],
      practicalBenefits: [
        {
          title: "Reduced technical drift and update neglect",
          detail:
            "Regular maintenance keeps dependencies and configurations healthier than sporadic emergency fixes.",
        },
        {
          title: "Better preparedness through backup planning",
          detail:
            "Documented backup routines provide a practical safety net when unexpected issues arise.",
        },
        {
          title: "Straightforward channel for fixes and small updates",
          detail:
            "Minor text adjustments, broken elements, and technical questions have a clear path to resolution.",
        },
        {
          title: "Clear distinction between upkeep and new builds",
          detail:
            "Transparent scope boundaries prevent confusion over what is covered under routine support versus separate development.",
        },
      ],
      relatedSlugs: ["web-development", "custom-software"],
      ctaHeading: "Need ongoing maintenance or help resolving issues on an existing website?",
      ctaDescription:
        "Share your website URL (if live) and what kind of support or troubleshooting you are looking for—we will review fit and outline practical next steps.",
    },
  };

export const ALL_SERVICE_SLUGS: readonly ServiceSlug[] =
  SERVICES_OVERVIEW_ITEMS.map((item) => item.slug);

export function getServiceBySlug(
  slug: string
): ServiceDetailContent | undefined {
  if (Object.prototype.hasOwnProperty.call(SERVICE_DETAILS_BY_SLUG, slug)) {
    return SERVICE_DETAILS_BY_SLUG[slug as ServiceSlug];
  }
  return undefined;
}
