import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI YouTube Video Development Academy PhD International",
  description: "The ultimate 1-on-1 experience for YouTube creators and AI developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Global Header with Logo */}
        <header className="fixed top-0 left-0 w-full z-50 p-4 pointer-events-none">
          <div className="max-w-7xl mx-auto flex justify-start">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)] pointer-events-auto">
              {/* Using standard img tag since Next.js Image requires width/height/config for external images or just works with local. */}
              <img src="/logo.jpg" alt="AI YouTube Video Development Academy PhD International Logo" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
