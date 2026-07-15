import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nextune Technologies Pvt Ltd | Visitor Pro",
  description:
    "Nextune Technologies builds AI-powered SaaS solutions for workplace management, security, and visitor operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-[#f8fafc] text-[#12151c]">{children}</body>
    </html>
  );
}
