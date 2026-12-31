import type { Metadata } from "next";
import { Cormorant_Garamond, Work_Sans } from "next/font/google";
import "./globals.css";
import { StarField } from "@/components/StarField";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const workSans = Work_Sans({
  variable: "--font-worksans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tarot-web.vercel.app"),
  title: {
    default: "Tarotmistik — Peramal Tarot Ramah Pemula",
    template: "%s — Tarotmistik",
  },
  description:
    "Petik kartu, baca artinya. Pembacaan tarot interaktif dalam bahasa manusia — tarot harian, spread 3 kartu, Celtic Cross, dan katalog 78 kartu.",
  openGraph: {
    title: "Tarotmistik — Peramal Tarot Ramah Pemula",
    description:
      "Pembacaan tarot interaktif bahasa Indonesia: tarot harian, 4 spread, katalog 78 kartu, dan riwayat bacaan.",
    type: "website",
    locale: "id_ID",
    siteName: "Tarotmistik",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${workSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StarField />
        {children}
      </body>
    </html>
  );
}
