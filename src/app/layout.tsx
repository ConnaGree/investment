import type { Metadata } from "next";
import { Fraunces, Source_Sans_3, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const ethiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Blue Nile Pacific Partners",
    template: "%s · Blue Nile Pacific Partners",
  },
  description:
    "Connecting Ethiopian investors with EB-5 investment opportunities in Oregon, USA.",
  openGraph: {
    title: "Blue Nile Pacific Partners",
    description:
      "Connecting Ethiopian investors with EB-5 investment opportunities in Oregon, USA.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${ethiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
