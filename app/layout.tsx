import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuPricer – Optimize Restaurant Menu Prices",
  description: "Scrape competitor menus, analyze local market pricing, and get AI-powered price recommendations to maximize your restaurant's profit."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="29823102-0f3b-4da7-80aa-a6eb600be160"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
