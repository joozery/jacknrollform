import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-sans",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Meet & Greet 2026",
  description: "Exclusive Meet & Greet 2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-black">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
