import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hubix — операционная система бизнеса",
  description:
    "Управляйте бизнесом в одной системе. Hubix объединяет продажи, клиентов, рассрочки, финансы и аналитику на единой платформе.",
  metadataBase: new URL("https://hubix.example.com"),
  openGraph: {
    title: "Hubix — операционная система бизнеса",
    description: "Управляйте бизнесом в одной системе.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-ink-max text-paper antialiased">{children}</body>
    </html>
  );
}
