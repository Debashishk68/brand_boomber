import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brandboomer.in"),

  title: {
    default: "BrandBoomer | Web Development & Digital Solutions",
    template: "%s | BrandBoomer",
  },

  description:
    "BrandBoomer helps businesses grow through professional website development, custom web applications, UI/UX design, AI automation, and creative digital solutions.",

  applicationName: "BrandBoomer",

  keywords: [
    "BrandBoomer",
    "web development company",
    "website development",
    "custom web applications",
    "Next.js development",
    "UI UX design",
    "AI automation",
    "digital solutions",
  ],

  icons: {
    icon: "/logo.png",
  },

  alternates: {
    canonical: "https://www.brandboomer.in/",
  },

  openGraph: {
    title: "BrandBoomer | Web Development & Digital Solutions",
    description:
      "We design and develop modern websites, custom web applications, and AI-powered digital experiences for growing businesses.",
    url: "https://www.brandboomer.in/",
    siteName: "BrandBoomer",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BrandBoomer - Web Development and Digital Solutions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BrandBoomer | Web Development & Digital Solutions",
    description:
      "Professional website development, UI/UX design, and AI-powered digital solutions.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <QueryProvider>
          {children}
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  );
}
