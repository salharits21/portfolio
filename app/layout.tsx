import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Faishal Harits | Software Engineer",
  description: "Portfolio of Faishal Harits Al Fajri, a Software Engineering graduate focused on backend systems, full-stack applications, APIs, and databases.",
  keywords: ["Faishal Harits", "Software Engineer", "Backend Developer", "Full Stack Developer", "Telkom University", "Bandung", "Laravel", "React", "Node.js", "MySQL", "PostgreSQL"],
  authors: [{ name: "Faishal Harits Al Fajri" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="bg-[#FFF9F0] text-[#17140F] font-sans antialiased selection:bg-[#C8F24E] selection:text-[#17140F]">
        {children}
      </body>
    </html>
  );
}
