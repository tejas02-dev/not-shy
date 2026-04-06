import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { manrope, plusJakartaSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "NotShy — Practice conversations without the awkward silence",
  description:
    "Waitlist for an AI conversation coach for shy and introverted people: real-life scenarios, feedback on what you said, and daily tips so you always know what to say next.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body
        className={`${manrope.className} min-h-full flex flex-col bg-[#0b0b0b]`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
