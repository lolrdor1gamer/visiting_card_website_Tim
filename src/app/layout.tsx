import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Font Configuration
 * 
 * - Geist Sans: Clean body text
 * - Geist Mono: Technical headings and labels
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Metadata Configuration
 * 
 * SEO and social sharing optimized for job seekers.
 */
export const metadata: Metadata = {
  title: "Tim Štimac | Performer & Dance Artist",
  description:
    "Performer and dance artist based in Arnhem, Netherlands. Specializing in contemporary dance, somatic practices, and performance work.",
  keywords: [
    "Dancer",
    "Performance Artist",
    "Contemporary Dance",
    "Choreography",
    "Somatic Practices",
    "Dance Artist",
    "Netherlands",
    "Arnhem",
    "Performance",
  ],
  authors: [{ name: "Tim Štimac" }],
  creator: "Tim Štimac",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Tim Štimac | Performer & Dance Artist",
    description:
      "Performer and dance artist specializing in contemporary dance and somatic practices.",
    siteName: "Tim Štimac Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Torgovets | Embedded Systems Engineer",
    description:
      "Embedded Systems Engineer specializing in automation, robotics, and real-time systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-base-900 text-text-primary overflow-x-hidden max-w-full`}
      >
        {children}
      </body>
    </html>
  );
}
