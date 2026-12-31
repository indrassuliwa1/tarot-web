import type { Metadata } from "next";
import { IM_Fell_English, Newsreader } from "next/font/google";
import "./globals.css";
import { Ambient } from "@/components/Ambient";

const fell = IM_Fell_English({
  variable: "--font-fell",
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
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
      className={`${fell.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Ambient />
        {children}
      </body>
    </html>
  );
}
