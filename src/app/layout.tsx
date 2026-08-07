import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://isteshirnigroup.com"),
  title: {
    default: "ISTeshirni Group | Legal & Administrative Services in Turkey",
    template: "%s | ISTeshirni Group",
  },
  description:
    "Legal, residency, marriage, translation, consular and administrative guidance in Turkey, in Arabic and English.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${manrope.variable} ${ibmPlexArabic.variable}`}>{children}</body>
    </html>
  );
}
