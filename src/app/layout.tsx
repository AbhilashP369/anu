import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kanamkombil (H) · Housewarming Invitation",
  description:
    "Anu Benny & family invite you to our housewarming at Kulamavu, Idukki on Sat, 09 Jan 2027 at 10:45 AM.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Kanamkombil (H)",
    title: "Kanamkombil (H) · Housewarming Invitation",
    description:
      "Anu Benny & family invite you to our housewarming at Kulamavu, Idukki on Sat, 09 Jan 2027 at 10:45 AM.",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 675,
        alt: "Kanamkombil (H) Housewarming Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanamkombil (H) · Housewarming Invitation",
    description:
      "Anu Benny & family invite you to our housewarming at Kulamavu, Idukki on Sat, 09 Jan 2027 at 10:45 AM.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#F6F1E7] text-[#241B15] antialiased selection:bg-[#C59B5F]/25">
        {children}
      </body>
    </html>
  );
}

