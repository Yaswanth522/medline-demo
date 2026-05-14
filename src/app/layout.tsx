import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { YellowMessengerBoot } from "@/components/YellowMessengerBoot";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Medline – Medical supply products and supply chain solutions company",
  description:
    "As a medical supply company, we make healthcare run better by providing clinical and supply chain expertise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} h-full scroll-smooth`}>
      <body
        className={`${openSans.className} min-h-full bg-[#d7dde6] px-3 sm:px-5 md:px-8 lg:px-10`}
      >
        {/* Boxed column (~1708px cap) like Avada “layout-boxed-mode” — gutters on wide viewports */}
        <div className="mx-auto min-h-full w-full max-w-[1708px] bg-white shadow-[0_0_24px_rgba(0,45,114,0.1)]">
          {children}
          <YellowMessengerBoot />
        </div>
      </body>
    </html>
  );
}
