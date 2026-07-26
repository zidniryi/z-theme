import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "../components/providers";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: {
    default: "ZTheme — Beautiful by Default. Powerful by Design.",
    template: "%s · ZTheme",
  },
  description:
    "ZTheme is a next-generation open-source design system for modern web and desktop applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <SiteHeader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
