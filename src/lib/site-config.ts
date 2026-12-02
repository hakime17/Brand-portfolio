/**
 * Centralized placeholder brand and navigation configuration for Stage 0.
 * Replace placeholders via SiteSetting (DB) or user-approved copy in later stages.
 */
export const SITE_PLACEHOLDERS = {
  brandName: "[Brand Name]",
  brandMonogram: "[BN]",
  tagline: "[Software & Technology Solutions Placeholder]",
  contactEmail: "[contact@example.com]",
  whatsappLabel: "[WhatsApp Contact Placeholder]",
  locationLabel: "[Location Placeholder]",
} as const;

export const PRIMARY_NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
] as const;
