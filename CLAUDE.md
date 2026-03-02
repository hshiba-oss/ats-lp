# Opinio ATS ランディングページ

## プロジェクト概要

Opinio ATS（採用管理システム）の販売用シングルLP。Vercelにデプロイ予定。

### プロダクトコンセプト

「使うたびに、採用が進化する。」

Opinio ATSはAI時代の採用インフラ。管理ツールではなく、採用が育つインフラとして位置づける。4つのベネフィット（短期：ルーティン自動化、短期〜中期：評価のデータ化、中期：候補者体験向上、長期：採用精度の成長）を軸にストーリーで訴求。

### VISION / MISSION / VALUE

- VISION: すべての選択肢に、納得のいくストーリーを。
- MISSION: AI時代のキャリアインフラになる。
- VALUE: The Dream Team / Truth First / Think Big

### コアメッセージ

- タグライン: 「データが、採用を変える。」
- コンセプト: 「使うたびに、採用が進化する。」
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
│       ├── Header.tsx          # 固定ヘッダー（ベネフィット・活用イメージ・導入者の声・導入の流れ・FAQ・資料請求）
│       ├── Hero.tsx            # ファーストビュー「データが、採用を変える。」+ AppMockup
│       ├── AppMockup.tsx       # 製品モックアップ（ダッシュボード・マッチスコア・AI評価）
│       ├── Numbers.tsx         # 実績数字バッジ
│       ├── Logos.tsx           # 導入企業ロゴ（プレースホルダー）
│       ├── Benefits.tsx        # 4つのベネフィット（ルーティン自動化・評価データ化・候補者体験・採用精度成長）
│       ├── Story.tsx           # 採用担当者の1日（朝・昼・夕方・夜のタイムライン）
│       ├── Testimonials.tsx    # 導入者の声（3名の長編エピソード・アコーディオン形式）
│       ├── Flow.tsx            # 導入の流れ（4ステップ）
│       ├── FAQ.tsx             # FAQ（アコーディオン・7問）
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

### 旧コンポーネント（未使用・削除可）

- `Problems.tsx` - 旧: 課題提起セクション（Benefits.tsxに統合）
- `Philosophy.tsx` - 旧: 思想セクション（Benefits.tsxに統合）
- `Features.tsx` - 旧: 機能紹介セクション（Benefits.tsxに統合）
- `Comparison.tsx` - 旧: 競合比較表（削除済）

## セクション順序（page.tsx）

```
Header → Hero → Numbers → Logos → Benefits → Story → Testimonials → Flow → FAQ → CTA → HubSpotForm → Security → Footer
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
- [ ] 実績数字の検証（Numbers.tsx）
- [ ] layout.tsxのメタデータを新コンセプトベースに更新
- [ ] Vercelデプロイ・独自ドメイン設定
- [ ] 旧コンポーネント（Problems.tsx, Philosophy.tsx, Features.tsx, Comparison.tsx）の削除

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
