import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";

const title = "四季の家庭料理 九州路｜新高円寺";
const url = "https://kyusyuji-koenji.com/";

export const metadata: Metadata = {
  title,
  description:
    "新高円寺の四季の家庭料理 九州路。別府のとり天、うす焼き、日々の惣菜。東京都杉並区梅里1丁目8−14。",
  robots: { index: true, follow: true },
  alternates: { canonical: url },
  icons: {
    icon: `${process.env.PAGES_BASE_PATH ?? ""}/assets/images/wordmark.svg`,
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    images: [url + "assets/images/kyushuji-toriten-landscape.webp"],
    url,
    title,
    description:
      "別府の料理を、新高円寺で。とり天やうす焼き、日々の家庭料理を囲むひととき。",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
