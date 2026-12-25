import { BackgroundPattern } from "@/components/background-pattern";
import Navbar from "@/components/navbar";
import { Oneko } from "@/components/oneko";
import { SoundProvider } from "@/components/sound-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const fontCaveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${DATA.name} | Software Engineer Portfolio`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.summary,
  openGraph: {
    title: `${DATA.name} | Software Engineer Portfolio`,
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
    title: `${DATA.name} | Software Engineer Portfolio`,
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
          "min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-900 dark:selection:bg-sky-400/25 dark:selection:text-sky-200",
          fontSans.variable,
          fontMono.variable,
          fontCaveat.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SoundProvider>
            <TooltipProvider delayDuration={0}>
              <Toaster
                toastOptions={{
                  className:
                    "!bg-card !text-foreground !border !border-border !font-mono !text-xs !shadow-lg",
                }}
              />
              <BackgroundPattern />
              <Navbar />
              {children}
              {/* Subtle bottom frosted edge */}
              <div
                className="fixed bottom-0 left-0 right-0 z-10 h-14 pointer-events-none bottom-blur-vignette"
                aria-hidden="true"
              />
              <Oneko />
            </TooltipProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
