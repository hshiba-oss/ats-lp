# Opinio ATS ランディングページ

## プロジェクト概要

Opinio ATS（採用管理システム）の販売用シングルLP。Vercelにデプロイ予定。

### プロダクトの思想

Opinio ATSは「採用判断を再現可能にする」ためのATS。従来のATSが「誰が・今・どこにいるか」を管理するのに対し、Opinioは「なぜその判断をしたか」を記録する。中途採用から始める理由は、定量的な評価基準が確立されていない領域だから。

### コアメッセージ

- タグライン: 「採用判断を、再現可能にする。」
- CTAは全て「資料請求」に統一
- アイコンはLucide Reactを使用（絵文字は使わない）

## 技術スタック

- Next.js 15 (App Router / TypeScript)
- React 19
- Tailwind CSS v3（v4ではない）
- Lucide React（アイコン）
- HubSpot Forms（フォーム埋め込み）

## ブランドカラー

| 名前 | HEX | 用途 |
|------|------|------|
| primary | #332c54 | テキスト、ヘッダー背景 |
| primary-light | #4a4270 | ホバー |
| secondary | #4e878c | アクセント（グラデーション等） |
| accent | #65b891 | CTAボタン |
| accent-light | #7ec9a4 | CTAホバー |
| background | #f4f4ed | 背景 |
| background-dark | #e8e8df | セクション背景交互 |

## フォルダ構成

```
ats-lp/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # ルートレイアウト（メタデータ、GA4、HubSpot追跡）
│   │   ├── page.tsx            # メインページ（セクション組み立て）
│   │   ├── globals.css         # Tailwind v3 ディレクティブ
│   │   ├── opengraph-image.tsx # OG画像自動生成（Edge Runtime）
│   │   ├── sitemap.ts          # 自動生成サイトマップ
│   │   ├── robots.ts           # 自動生成robots.txt
│   │   ├── not-found.tsx       # 404ページ
│   │   └── privacy/page.tsx    # プライバシーポリシー
│   └── components/
│       ├── Header.tsx          # 固定ヘッダー（思想・機能・導入の流れ・FAQ・資料請求）
│       ├── Hero.tsx            # ファーストビュー + AppMockup
│       ├── AppMockup.tsx       # 製品モックアップ（マッチ度・判断理由カラム）
│       ├── Numbers.tsx         # 実績数字バッジ
│       ├── Logos.tsx           # 導入企業ロゴ（プレースホルダー）
│       ├── Problems.tsx        # 課題提起「採用の本当の失敗とは？」
│       ├── Philosophy.tsx      # Opinioの思想（3つの柱）
│       ├── Features.tsx        # 機能紹介（コア4 + サブ6）
│       ├── Comparison.tsx      # 競合比較表
│       ├── Testimonials.tsx    # お客様の声（プレースホルダー）
│       ├── Flow.tsx            # 導入の流れ（4ステップ）
│       ├── FAQ.tsx             # FAQ（アコーディオン）
│       ├── CTA.tsx             # CTA帯
│       ├── HubSpotForm.tsx     # HubSpotフォーム埋め込み
│       ├── Security.tsx        # セキュリティ
│       ├── FadeIn.tsx          # スクロールアニメーション
│       └── Footer.tsx          # フッター
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
└── package.json
```

## セクション順序（page.tsx）

```
Header → Hero → Numbers → Logos → Problems → Philosophy → Features → Comparison → Testimonials → Flow → FAQ → CTA → HubSpotForm → Security → Footer
```

## HubSpot連携

- ポータルID: `244556311`
- フォームID: `42ca1112-8763-491c-b87d-9d9512ba4179`
- リージョン: `na2`
- 形式: 新しいembed形式（`hs-form-frame` div）
- 追跡コード: `js.hs-scripts.com/244556311.js`

## 未対応事項

- [ ] GA4 計測ID（現在 `G-XXXXXXXXXX` プレースホルダー）
- [ ] サイトURL確定（現在 `https://ats.opinio.co.jp`）
- [ ] 導入企業ロゴの差し替え（Logos.tsx内プレースホルダー）
- [ ] お客様の声の実データ差し替え（Testimonials.tsx）
- [ ] 実績数字の検証（Numbers.tsx）
- [ ] layout.tsxのメタデータを哲学ベースのコピーに更新
- [ ] Vercelデプロイ・独自ドメイン設定

## よく使うコマンド

```bash
npm run dev    # 開発サーバー起動
npm run build  # 本番ビルド
npm run start  # 本番サーバー起動
npm run lint   # Lint実行
```

## 注意点

- Tailwind CSS v3を使用。v4の `@tailwindcss/postcss` は使わないこと
- postcss.config.mjs は `tailwindcss` + `autoprefixer` プラグイン形式
- フォントは Inter（next/font）+ Noto Sans JP（Google Fonts CDN）
- 全CTAのリンク先は `#contact`（HubSpotFormのセクションID）
