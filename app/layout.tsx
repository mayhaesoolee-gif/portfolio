import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Geist } from "next/font/google";
import { MeshBackground } from "@/components/mesh-background";
import { Chatbot } from "@/components/chatbot";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const gemola = localFont({
  src: "./fonts/Gemola.ttf",
  variable: "--font-gemola",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Haeley Haesoo Lee — Communication Designer",
  description:
    "Communication designer with 15 years of experience crafting user-centric visual languages at global IT companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} ${gemola.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col text-foreground">
        <MeshBackground />
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
