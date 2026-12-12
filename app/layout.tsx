import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Мои растения",
  description: "Трекер полива растений с прогнозом роста, энциклопедией и диагностикой болезней по фото.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#26733f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
