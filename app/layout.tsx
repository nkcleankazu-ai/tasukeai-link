
import type { Metadata, Viewport } from "next";
import "./globals.css";
import AuthNav from "./components/AuthNav";

const siteUrl = "https://tasukeai-link.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "たすけあいリンク",
  title: {
    default: "たすけあいリンク｜助け合いマッチングサービス",
    template: "%s｜たすけあいリンク",
  },
  description:
    "たすけあいリンクは、困っている人と助けたい人をつなぐ全国対応の助け合いマッチングサービスです。生活支援、買い物代行、掃除、仕事依頼、職人探し、工事や片付けの依頼に利用できます。",
  keywords: [
    "たすけあいリンク",
    "助け合い マッチング",
    "生活支援 依頼",
    "買い物代行",
    "掃除 依頼",
    "仕事を依頼",
    "仕事探し",
    "職人 探し",
    "建設業 求人",
    "外構工事 依頼",
    "不用品撤去",
    "家具撤去",
    "荷物運搬",
    "困りごと 解決",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "たすけあいリンク",
    title: "たすけあいリンク｜助け合いマッチングサービス",
    description:
      "困っている人と助けたい人をつなぐ、たすけあいリンク。生活支援や仕事依頼、職人探しなどに利用できます。",
  },
  twitter: {
    card: "summary_large_image",
    title: "たすけあいリンク｜助け合いマッチングサービス",
    description:
      "困っている人と助けたい人をつなぐ助け合いマッチングサービスです。",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "F3JJk3VO2c2HJnGIbgzggxLa7JgawZfTAf9zIpVoTZY",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "たすけあいリンク",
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
            <p>たすけあいリンク</p>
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
