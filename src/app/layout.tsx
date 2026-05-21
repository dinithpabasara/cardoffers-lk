import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
// HeroUI v3 does not require a Provider wrapper

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CardOffers.lk — Sri Lanka's Best Credit Card Deals",
  description:
    "Discover and compare the best credit card offers from all major Sri Lankan banks. Cashback, discounts, instalment plans — updated every 6 hours.",
  keywords: [
    "Sri Lanka credit card offers",
    "HNB credit card deals",
    "Commercial Bank offers",
    "Sampath Bank discounts",
    "credit card cashback Sri Lanka",
  ],
  openGraph: {
    title: "CardOffers.lk",
    description: "All Sri Lankan bank credit card offers in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
