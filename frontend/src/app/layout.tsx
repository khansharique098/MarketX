// App Root Layout
import type { Metadata } from "next";
import "./globals.css";

// Contexts aur naya MainLayout import kar rahe hain
import { AuthProvider } from "@/context/AuthContext";
import { MarketProvider } from "@/context/MarketContext";
import MainLayout from "@/components/MainLayout";

export const metadata: Metadata = {
  title: "MarketX - Premium AI-Powered Automated Trading Brokerage Platform",
  description: "Experience next-generation automated paper trading and intelligence with MarketX. Access real-time options chain signals, 5EMA breakouts, advanced risk management tools, and live market statistics.",
  keywords: ["MarketX", "AI Trading", "Automated Trading Bot", "Options Trading", "Nifty 50 Signals", "Sensex Algorithmic Trading", "5EMA Breakout Strategy", "Indian Market Algo"],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "MarketX - Premium AI-Powered Automated Trading Brokerage Platform",
    description: "Experience next-generation automated paper trading and intelligence with MarketX.",
    url: "https://marketx.in",
    siteName: "MarketX",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <MarketProvider>
            {/* YAHAN HAI MAGIC JAHAN SE SIDEBAR AAYEGA! */}
            <MainLayout>
              {children}
            </MainLayout>
          </MarketProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
