import type { Metadata, Viewport } from "next";
import { Quicksand, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/i18n";

// Identidade RESPIRO: Quicksand (arredondada, calma — app de pausa/descanso)
// + JetBrains Mono (relógio e números tabulares). Zero fonte-default de template.
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jbm = JetBrains_Mono({
  variable: "--font-jbm",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Pause 20 — Eye-rest reminder",
  description:
    "Keep this tab open and get periodic reminders to take your eyes off the screen and look at other things. Based on the 20-20-20 rule, with quick challenges and guided 20-second breaks.",
  keywords: [
    "20-20-20 rule",
    "eye rest",
    "eye health",
    "screen break",
    "eye strain",
    "productivity",
  ],
  authors: [{ name: "Lucas Gabriel", url: "https://github.com/lucsdevgg" }],
  openGraph: {
    title: "Pause 20 — Eye-rest reminder",
    description:
      "Every 20 minutes, a reminder (or a quick challenge) to take your eyes off the screen for 20 seconds.",
    url: "https://pause-20.vercel.app",
    siteName: "Pause 20",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${quicksand.variable} ${jbm.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <footer style={{ textAlign: "center", padding: "1rem", fontSize: "0.85rem" }}>
              <a href="/privacy.html">Privacy</a>
            </footer>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
