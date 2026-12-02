/**
 * Semantic theme palettes for programmatic reference.
 * Primary runtime styling uses CSS custom properties defined in globals.css.
 */
export const DESIGN_TOKENS = {
  dark: {
    background: "#0A0B0D",
    surface: "#15181D",
    surfaceElevated: "#1B1F26",
    border: "#242830",
    foreground: "#F0F1F3",
    muted: "#969CA6",
    accent: "#C6A66B",
  },
  light: {
    background: "#F6F5F1",
    surface: "#FFFFFF",
    surfaceElevated: "#EFECE5",
    border: "#DFDCD3",
    foreground: "#121417",
    muted: "#525863",
    accent: "#7D5E26",
  },
} as const;

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme-preference";
