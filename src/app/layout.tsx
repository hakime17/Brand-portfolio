import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE_PLACEHOLDERS } from "@/lib/site-config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_PLACEHOLDERS.brandName} — Software & Technology Solutions`,
    template: `%s | ${SITE_PLACEHOLDERS.brandName}`,
  },
  description:
    "Software development, custom business applications, workflow automation, data solutions, and ongoing website maintenance.",
};

/**
 * Synchronous pre-paint theme initialization script.
 * Follows system preference when no explicit choice is saved, falling back to dark.
 */
const THEME_INIT_SCRIPT = `(function(){try{var k="theme-preference",v=localStorage.getItem(k),m=(v==="light"||v==="dark")?v:"system",r=m;if(m==="system"){r=(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark";}var d=document.documentElement;d.dataset.theme=r;d.dataset.themeMode=m;}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.themeMode="system";}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border focus:border-accent focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
