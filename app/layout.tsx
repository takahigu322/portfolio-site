import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, JetBrains_Mono, Noto_Sans_JP } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { withBasePath } from "@/lib/site-config"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })
// Japanese glyph fallback only; Google Fonts splits it into unicode-range chunks loaded on demand.
const _notoSansJp = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "500", "700"], preload: false })

const title = "Takahiro Higuchi — AI & Computer Vision Engineer / Ph.D. Candidate"
const description =
  "AI・画像処理エンジニア × 社会人博士 樋口 貴大のポートフォリオ。深層学習による産業用外観検査・異常検知の研究から、ロボットアーム統合・PoCの社会実装まで。"

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Takahiro Higuchi", url: "https://github.com/takahigu322" }],
  keywords: ["Computer Vision", "Anomaly Detection", "外観検査", "異常検知", "ROS2", "PyTorch", "Portfolio"],
  openGraph: { title, description, type: "website", locale: "ja_JP" },
  twitter: { card: "summary", title, description, creator: "@takahigu322" },
  generator: "v0.app",
  icons: {
    icon: [
      { url: withBasePath("/icon-light-32x32.png"), media: "(prefers-color-scheme: light)" },
      { url: withBasePath("/icon-dark-32x32.png"), media: "(prefers-color-scheme: dark)" },
      { url: withBasePath("/icon.svg"), type: "image/svg+xml" },
    ],
    apple: withBasePath("/apple-icon.png"),
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
