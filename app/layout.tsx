import type { Metadata } from "next";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "./globals.css";
import "@fontsource/archivo/latin-600-italic.css";
import "./ds/tokens.css";
import "./inner-pages.css";
import { RevealRoot } from "./ds/RevealRoot";

const description = "Containerised, bulk, reefer, bonded and regulated cargo logistics across Southern Africa.";

export const metadata: Metadata = {
  title: { default: "Dynamic Solvents | Southern Africa Logistics", template: "%s | Dynamic Solvents" },
  description,
  icons: { icon: "/dynamic-solvents-logo.png", shortcut: "/dynamic-solvents-logo.png" },
  openGraph: { title: "Dynamic Solvents | Southern Africa Logistics", description, images: [{ url: "/media/social-sharing.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title: "Dynamic Solvents | Southern Africa Logistics", description, images: ["/media/social-sharing.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<RevealRoot /></body></html>;
}
