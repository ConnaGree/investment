import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Ethiopic, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const display = Libre_Baskerville({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const ethiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Blue Nile Pacific Partners",
    template: "%s",
  },
  description:
    "Connecting Ethiopian investors with EB-5 investment opportunities in Oregon, USA.",
  openGraph: {
    title: "Blue Nile Pacific Partners",
    description:
      "Connecting Ethiopian investors with EB-5 investment opportunities in Oregon, USA.",
    type: "website",
    siteName: "Blue Nile Pacific Partners",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Nile Pacific Partners",
    description:
      "Connecting Ethiopian investors with EB-5 investment opportunities in Oregon, USA.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${display.variable} ${ethiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
