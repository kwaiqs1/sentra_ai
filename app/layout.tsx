import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { BottomNavigation } from "@/components/features/BottomNavigation";
import { SplashScreen } from "@/components/features/SplashScreen";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1220' }
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Sentra.AI",
  description: "AI-powered retail security platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-background text-foreground antialiased min-h-screen selection:bg-primary/20`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SplashScreen />
          <div className="flex flex-col min-h-[100dvh] pb-24 max-w-md mx-auto relative overflow-x-hidden bg-background sm:border-x sm:border-border sm:shadow-2xl">
            <main className="flex-1 w-full bg-background flex flex-col relative z-0">
              {children}
            </main>
            <BottomNavigation />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
