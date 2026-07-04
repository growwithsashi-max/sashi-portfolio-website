import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL("https://growwithsashi.com"),
  icons: { icon: [{ url: "/favicon.png?v=3", type: "image/png", sizes: "any" }], shortcut: "/favicon.png?v=3", apple: "/favicon.png?v=3" },
  title: { default: "Grow with Sashi | AI Marketing Expert in Kathmandu", template: "%s | Grow with Sashi" },
  description: "Grow with Sashi helps businesses grow using AI-powered marketing, Meta Ads, lead generation systems, content marketing, landing pages, and automation.",
  keywords: ["AI marketing expert", "digital marketing Kathmandu", "Meta Ads Nepal", "lead generation", "marketing automation"],
  openGraph: { title: "Grow with Sashi", description: "AI-powered marketing solutions for business growth.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${manrope.variable} antialiased`}><Navbar /><main>{children}</main><Footer /></body></html>;
}
