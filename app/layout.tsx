
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand Boomer",
  description:
    "Discover exceptional professionals and collaborate with ambitious businesses.",
    icons: {
    icon: "/logo.png",
  },
  applicationName: "BrandBoomer",
  openGraph: {
    title: "Brand Boomer",
    description:
      "Discover exceptional professionals and collaborate with ambitious businesses.",
    url: "https://brandboomer.com",
    siteName: "Brand Boomer",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en-US",
    type: "website",
  }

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
