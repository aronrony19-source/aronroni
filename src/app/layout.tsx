import type { Metadata, Viewport } from "next";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/bodoni-moda/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { portfolioConfig } from "@/config/portfolio";
import { ThemeProvider } from "@/context/ThemeContext";
import { ConsentProvider } from "@/context/ConsentContext";
import { TransitionProvider } from "@/context/TransitionContext";
import { PaperGrain } from "@/components/layout/PaperGrain";
import { ExhibitionShell } from "@/components/layout/ExhibitionShell";
import { ConsentBanner } from "@/components/privacy/ConsentBanner";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.defaultTitle,
    template: "%s",
  },
  description: siteConfig.defaultDescription,
  applicationName: siteConfig.siteName,
  authors: [{ name: portfolioConfig.identity.name, url: siteConfig.siteUrl }],
  creator: portfolioConfig.identity.name,
  publisher: portfolioConfig.identity.name,
  verification: {
    ...(siteConfig.verification.googleSiteVerification
      ? { google: siteConfig.verification.googleSiteVerification }
      : {}),
    ...(siteConfig.verification.bingVerification
      ? {
          other: {
            "msvalidate.01": siteConfig.verification.bingVerification,
          },
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="vintage-blue" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var t = localStorage.getItem("aron-roni-portfolio-theme");
                  if (t) document.documentElement.setAttribute("data-theme", t);
                  var m = localStorage.getItem("aron-roni-portfolio-mode");
                  if (m !== "light" && m !== "dark") {
                    m = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                  }
                  document.documentElement.setAttribute("data-mode", m);
                  document.documentElement.style.colorScheme = m;
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <ConsentProvider>
            <TransitionProvider>
              <PaperGrain />
              <ExhibitionShell>{children}</ExhibitionShell>
              <ConsentBanner />
              <AnalyticsScripts />
            </TransitionProvider>
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
