import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Betely. — Expert Brand Consulting",
  description:
    "Revitalize your brand with expert consulting services. Strong, recognizable brands built by a team of professionals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${urbanist.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
