import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/press-start-2p/cyrillic-400.css";
import "@fontsource/press-start-2p/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Итоги года | igorao79", template: "%s | igorao79" },
  description: "Мой путь в программировании по годам. Активность на GitHub и мои проекты.",
  icons: { icon: "/images/logo.webp" },
};

export const viewport: Viewport = { themeColor: "#060917" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  );
}
