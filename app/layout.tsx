import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const funnelDisplay = localFont({
  src: "../node_modules/@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2",
  weight: "300 800",
  variable: "--font-funnel-display",
});

export const metadata: Metadata = {
  title: "DevClub | NST × RU",
  description:
    "Explore projects, workshops and open source at Newton School of Technology, Rishihood University.",
};
export const viewport: Viewport = {
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#f9faf4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={funnelDisplay.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
