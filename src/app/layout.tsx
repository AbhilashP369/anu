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

export const metadata: Metadata = {
  title: "Kanamkombil (H) — Housewarming Celebration | Anu Benny & Family",
  description:
    "With love, we invite you to our housewarming celebration at Kanamkombil (H), Kulamavu, Idukki, Kerala on 09 January 2027 at 10:45 AM.",
  openGraph: {
    title: "Kanamkombil (H) — Housewarming Celebration | Anu Benny & Family",
    description:
      "Join us on 09 January 2027 at 10:45 AM in Kulamavu, Idukki, Kerala as we celebrate our new home.",
    images: [
      {
        url: "/images/home-render.jpg",
        alt: "Kanamkombil (H) Housewarming Celebration",
      },
    ],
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

