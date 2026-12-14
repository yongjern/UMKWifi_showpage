import type { Metadata } from "next";
import { AnnouncementBanner } from "@/components/announcement-banner";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "@fontsource/ibm-plex-mono/700.css";
import "@fontsource/eb-garamond/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : new URL("http://localhost:3000"),
  applicationName: "CampusTap",
  title: "CampusTap — Campus Wi-Fi for Microsoft Edge",
  description: "CampusTap is a browser extension for connecting to UMK Wi-Fi through Microsoft Edge.",
  themeColor: "#040836",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "CampusTap — Campus Wi-Fi for Microsoft Edge",
    description: "CampusTap is a browser extension for connecting to UMK Wi-Fi through Microsoft Edge.",
    siteName: "CampusTap",
    images: [
      {
        url: "/background.png",
        width: 1672,
        height: 942,
        alt: "CampusTap campus Wi-Fi extension",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CampusTap — Campus Wi-Fi for Microsoft Edge",
    description: "CampusTap is a browser extension for connecting to UMK Wi-Fi through Microsoft Edge.",
    images: ["/background.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AnnouncementBanner />
        {children}
      </body>
    </html>
  );
}
