import type { Metadata } from "next";
import { Inter, Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const portfolioInter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-portfolio-inter",
});

const portfolioRajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-portfolio-rajdhani",
});

const portfolioShareTech = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-portfolio-share-tech",
});

export const metadata: Metadata = {
  title: "Jerome Idhaya Michael – NOC Engineer",
  description:
    "NOC Engineer portfolio — network monitoring, incident management, and telecom infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${portfolioInter.variable} ${portfolioRajdhani.variable} ${portfolioShareTech.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
