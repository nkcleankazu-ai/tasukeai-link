
import type { Metadata, Viewport } from "next";
import "./globals.css";
import AuthNav from "./components/AuthNav";

const siteUrl = "https://tasukeai-link.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "ZENVARX",
  title: {
    default: "ZENVARX｜ゼンヴァークス",
    template: "%s｜ZENVARX",
  },
  description:
    "ZENVARX（ゼンヴァークス）が運営する、困っている人と助けたい人、仕事を依頼したい人と職人をつなぐマッチングサービスです。",
  keywords: [
    "ZENVARX",
    "ゼンヴァークス",
    "たすけあいリンク",
    "助け合い",
    "生活支援",
    "仕事依頼",
    "職人",
    "建設",
    "外構工事",
    "清掃",
    "マッチングサービス",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "ZENVARX",
    title: "ZENVARX｜ゼンヴァークス",
    description:
      "困っている人と助けたい人、仕事を依頼したい人と職人をつなぎます。",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZENVARX｜ゼンヴァークス",
    description: "ゼンヴァークス公式サイト",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "F3JJk3VO2c2HJnGIbgzggxLa7JgawZfTAf9zIpVoTZY",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ZENVARX",
  },
};

export const viewport: Viewport = {
  themeColor: "#173d35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta
          name="google-site-verification"
          content="Qj9PzPEMyqTWYkdCH99u9WphR5loqjoRrFSjt09MLQQ"
        />
      </head>
      <body>
        <header className="top">
          <div className="wrap top-inner">
            <a className="brand" href="/">
              ♥ たすけあいリンク
              <small>〜助け合いで、困っている人をゼロに！〜</small>
            </a>
            <nav className="nav">
              <AuthNav />
            </nav>
          </div>
        </header>

        <main className="wrap">{children}</main>

        <footer className="footer">
          <div className="wrap">
            <p>ZENVARX｜ゼンヴァークス</p>
            <p>
              支援金の受け渡しは現在未実装です。
              緊急時は公的窓口・警察・消防などへ直接ご相談ください。
            </p>
            <p>
              <a href="/safety">安全ガイド</a>{" "}
              <a href="/terms">利用規約（草案）</a>{" "}
              <a href="/privacy">プライバシー（草案）</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
