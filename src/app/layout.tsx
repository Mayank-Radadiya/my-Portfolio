import { AppShell } from "@/components/app-shell";
import { MinecraftProvider } from "@/components/minecraft/minecraft-provider";
import { SoundProvider } from "@/components/sound-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { UiThemeProvider } from "@/components/ui-theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import {
  Hanken_Grotesk,
  JetBrains_Mono,
  Caveat,
  Pixelify_Sans,
  Silkscreen,
} from "next/font/google";
import "./globals.css";

const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const fontPixel = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: ["400", "500", "600", "700"],
});

const fontSilkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-silkscreen",
  weight: ["400", "700"],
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

const UI_THEME_INIT_SCRIPT = `(function(){try{var p=new URLSearchParams(window.location.search).get("theme");var s=window.localStorage.getItem("portfolio-ui-theme");var t=(p==="clean"||p==="minecraft")?p:(s==="clean"||s==="minecraft")?s:"minecraft";document.documentElement.setAttribute("data-ui-theme",t);}catch(e){document.documentElement.setAttribute("data-ui-theme","minecraft");}})();`;

export const metadata: Metadata = {
  title: {
    default: `${PORTFOLIO_DATA.identity.name} | Software Engineer Portfolio`,
    template: `%s | ${PORTFOLIO_DATA.identity.name}`,
  },
  description: PORTFOLIO_DATA.identity.summary,
  openGraph: {
    title: `${PORTFOLIO_DATA.identity.name} | Software Engineer Portfolio`,
    description: PORTFOLIO_DATA.identity.summary,
    siteName: PORTFOLIO_DATA.identity.name,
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
    title: `${PORTFOLIO_DATA.identity.name} | Software Engineer Portfolio`,
    creator: `@${PORTFOLIO_DATA.contact.socials.x.username}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-ui-theme="minecraft" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: UI_THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden selection:bg-sakura-300/45 selection:text-sakura-900 dark:selection:bg-campfire-400/30 dark:selection:text-campfire-300",
          fontSans.variable,
          fontPixel.variable,
          fontSilkscreen.variable,
          fontMono.variable,
          fontCaveat.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <UiThemeProvider>
            <MinecraftProvider>
              <SoundProvider>
                <TooltipProvider delayDuration={0}>
                  <AppShell>{children}</AppShell>
                </TooltipProvider>
              </SoundProvider>
            </MinecraftProvider>
          </UiThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
