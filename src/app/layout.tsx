import type { Metadata } from "next";
import localFont from "next/font/local";
import { SkipLink } from "@/components/layout/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const josefinSans = localFont({
  src: [
    {
      path: "../../public/fonts/josefin-sans-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/josefin-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/josefin-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/josefin-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-josefin",
  display: "swap",
});

const montserrat = localFont({
  src: [
    {
      path: "../../public/fonts/montserrat-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/montserrat-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/montserrat-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | CATWALL",
    default: "CATWALL | Construction & Interiors | Nepal",
  },
  description:
    "CATWALL is Nepal's premier construction and interior design firm, delivering bespoke residential homes, commercial landmarks, and architectural interiors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${josefinSans.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-black selection:text-white flex flex-col">
        <LanguageProvider>
          <SkipLink />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ChatbotWidget whatsappNumber="+977 9824000053" />
        </LanguageProvider>
      </body>
    </html>
  );
}
