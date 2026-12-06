import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-300.css";
import "@fontsource/cormorant-garamond/latin-300-italic.css";
import "@fontsource/jost/latin-300.css";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/amiri/arabic-400.css";
import "./globals.css";
import { wedding } from "@/lib/wedding";
import { ArchMark } from "@/components/primitives";

export const metadata: Metadata = {
  // Absolute base so link-preview crawlers (WhatsApp etc.) can resolve app/opengraph-image.jpg.
  metadataBase: new URL("https://wedding-of-daughter-of-tahir-hussain.vercel.app"),
  title: `${wedding.bride} & ${wedding.groom} — Wedding Invitation`,
  description: `Join us to celebrate our wedding in ${wedding.city}, Pakistan.`,
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#F8F5EF" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // suppressHydrationWarning: extensions (ColorZilla, Grammarly, password managers)
  // add their own attributes to <body> before hydration; the inline script below
  // sets data-opened on <html>. One level deep only, so genuine mismatches inside
  // the app are still reported.
  return <html lang="en" suppressHydrationWarning>
    <head>
      {/* Runs synchronously during parse, so reduced-motion users never see the
          envelope flash. See Next.js "preventing flash before hydration". */}
      <script dangerouslySetInnerHTML={{ __html: `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-opened","1")}catch(e){}})()` }} />
    </head>
    <body suppressHydrationWarning>
      {/* The invitation is designed for phones; at tablet width and up this note replaces the page. */}
      <div className="desktop-notice"><ArchMark /><p className="desktop-notice-names">{wedding.bride}<em>&amp;</em>{wedding.groom}</p><p>This invitation is made for phones.<br /><em>Please open this link on your mobile.</em></p></div>
      {children}
    </body>
  </html>;
}
