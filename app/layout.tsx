
import type { Metadata } from "next";
import "./globals.css";


import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brandboomer.in"),

  title: "BrandBoomer | Digital Solutions Agency",

  description:
    "We design, develop, and deliver modern websites, web applications, AI solutions, and creative digital experiences.",

  icons: {
    icon: "/logo.png",
  },

  applicationName: "BrandBoomer",

  alternates: {
    canonical: "https://www.brandboomer.in",
  },

  openGraph: {
    title: "BrandBoomer | Digital Solutions Agency",
    description:
      "Turning ideas into reality through design, development, and innovative technology.",
    url: "https://www.brandboomer.in",
    siteName: "BrandBoomer",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "BrandBoomer Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BrandBoomer | Digital Solutions Agency",
    description:
      "We build modern digital experiences for ambitious businesses.",
    images: ["/logo.png"],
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

      <body>{children}</body>
    </html>
  );
}
