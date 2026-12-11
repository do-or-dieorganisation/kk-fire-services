
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kkfireservices.in"),

  title: {
    default:
      "KK Fire Services | Fire Fighting AMC & Fire Safety Systems in Pune",
    template: "%s | KK Fire Services",
  },

  description:
    "ISO 9001:2015 certified fire fighting contractor in Pune providing Fire AMC, Hydrant, Sprinkler, Fire Alarm & Safety Solutions.",

  applicationName: "KK Fire Services",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
  },

  verification: {
    google: "z9_RcGOdNPNweYsmNWThw8jX3euKEX_HA0-Fmglbbl4",
  },

  openGraph: {
    title: "KK Fire Services | Fire Safety Solutions",
    description:
      "Fire Fighting AMC, Hydrant, Sprinkler, Fire Alarm and Safety Solutions.",
    url: "https://www.kkfireservices.in",
    siteName: "KK Fire Services",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
