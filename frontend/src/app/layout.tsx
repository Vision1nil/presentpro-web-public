import type { Metadata } from "next";
import { AuthBoundarySync } from "@/components/auth/AuthBoundarySync";
import { ThemeProvider } from "@/components/theme-provider";
import { InstantPage } from "@/components/InstantPage";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { rootMetadata } from "@/lib/seo/metadata";
import "./globals.css";

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <AuthBoundarySync />
        <InstantPage />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
