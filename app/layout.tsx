import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vedant Sinha — Full-Stack Developer / Future Blockchain Engineer",
  description:
    "Explore Vedant Sinha’s full-stack and backend systems, Solana and blockchain projects, cloud/DevOps work, and engineering journey.",
  applicationName: "Vedant Sinha — Developer Portfolio",
  authors: [{ name: "Vedant Sinha" }],
  creator: "Vedant Sinha",
  publisher: "Vedant Sinha",
  keywords: [
    "Vedant Sinha",
    "Full-Stack Developer",
    "Backend Engineering",
    "Solana",
    "Blockchain",
    "Cloud Engineering",
    "DevOps",
    "Software Projects",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    title: "Vedant Sinha — Full-Stack Developer / Future Blockchain Engineer",
    description:
      "Full-stack and backend systems, Solana and blockchain projects, cloud/DevOps work, and the engineering journey behind them.",
    siteName: "Vedant Sinha — Developer Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Vedant Sinha — Full-Stack Developer / Future Blockchain Engineer",
    description:
      "Full-stack and backend systems, Solana and blockchain projects, cloud/DevOps work, and the engineering journey behind them.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#07070b]">{children}</body>
    </html>
  );
}
