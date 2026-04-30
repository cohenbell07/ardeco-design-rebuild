import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Chatbot } from "@/components/chatbot";
import { ScrollToTop } from "@/components/scroll-to-top";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ardeco-design-rebuild.vercel.app"),
  title: {
    default: "ARdeco Design and Developments — Edmonton Custom Homes & Renovations",
    template: "%s · ARdeco Design and Developments",
  },
  description:
    "Edmonton's design-build team for custom homes, renovations, legal basement suites and decks. Five-star rated, finished like the photos.",
  openGraph: {
    title: "ARdeco Design and Developments — Edmonton design-build, finished like the photos",
    description:
      "Custom homes, full renovations, legal basement suites and decks across Edmonton. 5.0★ × 45 Google reviews.",
    type: "website",
    locale: "en_CA",
    siteName: "ARdeco Design and Developments",
    images: [
      {
        url: "/photos/hero-bar.jpg",
        width: 1200,
        height: 630,
        alt: "ARdeco — basement bar build, Edmonton custom home renovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ARdeco — Edmonton design-build studio",
    description: "Custom homes, renovations, legal basement suites. Finished like the photos.",
    images: ["/photos/hero-bar.jpg"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <ScrollToTop />
        <Header />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
