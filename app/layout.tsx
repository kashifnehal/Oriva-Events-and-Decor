import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import { Providers } from "./providers";
import Navbar from "./components/Navbar";
import "./globals.css";

// Import fonts
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eventdecor.com"),
  title: {
    default: "Event Decor Booking Platform - Premium Decoration Services",
    template: "%s | Event Decor",
  },
  description:
    "Book premium balloon and decoration services for birthdays, anniversaries, proposals, and special events. Professional decorators available in your city.",
  keywords: [
    "event decoration",
    "balloon decoration",
    "birthday decoration",
    "anniversary decoration",
    "party decoration",
    "event planning",
    "celebration services",
  ],
  authors: [
    {
      name: "Event Decor Team",
      url: "https://eventdecor.com",
    },
  ],
  creator: "Event Decor Team",
  publisher: "Event Decor",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://eventdecor.com",
    title: "Event Decor Booking Platform",
    description: "Book premium decoration services for your special events",
    siteName: "Event Decor",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Event Decor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Decor Booking Platform",
    description: "Book premium decoration services for your special events",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://eventdecor.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#FF4D6D" />
      </head>
      <body
        className={`${poppins.variable} ${inter.variable} bg-background-light font-inter`}
        suppressHydrationWarning
      >
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
