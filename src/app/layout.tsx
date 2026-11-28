import type { Metadata } from "next";
import { Anton, Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RepoRoast — Your GitHub. Scored. Roasted. Fixed.",
    template: "%s | RepoRoast",
  },
  description:
    "Free AI-powered GitHub profile & README analyzer. Get an instant 0-100 score, brutal feedback, and a shareable developer score card.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  openGraph: {
    title: "RepoRoast — Your GitHub. Scored. Roasted. Fixed.",
    description:
      "Paste your username and get an AI score for your profile, repos and READMEs in 20 seconds.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RepoRoast — Your GitHub. Scored. Roasted. Fixed.",
    description:
      "Paste your username and get an AI score for your profile, repos and READMEs in 20 seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-primary">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
