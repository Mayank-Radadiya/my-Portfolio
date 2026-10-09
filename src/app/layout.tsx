import { BackgroundPattern } from "@/components/background-pattern";
import { CursorEffect } from "@/components/cursor-effect";
import Navbar from "@/components/navbar";
import { Oneko } from "@/components/oneko";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontHeading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: `${DATA.name} — Full-Stack Developer`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.summary,
  openGraph: {
    title: `${DATA.name} — Full-Stack Developer`,
    description: DATA.summary,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name} — Full-Stack Developer`,
    creator: "@_Mayank_005",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased selection:bg-black/10 selection:text-black dark:selection:bg-white/20 dark:selection:text-white",
          fontSans.variable,
          fontHeading.variable,
          fontMono.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <TooltipProvider delayDuration={0}>
            <Toaster />
            <BackgroundPattern />
            <CursorEffect />
            {children}
            <Navbar />
            {/* Bottom Gradient Blur Vignette */}
            <div
              className="fixed bottom-0 left-0 right-0 z-40 h-[100px] pointer-events-none bottom-blur-vignette"
              style={{
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                maskImage:
                  "linear-gradient(to top, black 0%, black 20%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to top, black 0%, black 20%, transparent 100%)",
              }}
              aria-hidden="true"
            />
            <Oneko />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
