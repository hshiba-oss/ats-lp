# Opinio ATS ランディングページ

Next.js + Tailwind CSS で構築した Opinio ATS の販売用シングルLP。

## セットアップ

```bash
cd ats-lp
npm install
npm run dev
```

http://localhost:3000 でプレビューできます。

## HubSpotフォーム設定

`src/components/HubSpotForm.tsx` の `formId` を実際のフォームIDに置き換えてください：

```tsx
window.hbspt.forms.create({
  portalId: "244556311",
  formId: "YOUR_FORM_ID_HERE",  // ← ここを変更
  ...
});
```

フォームIDの確認方法：
1. HubSpot > マーケティング > フォーム > 「1-1_Opinio公式サイトからのお問い合わせ」
2. フォーム編集画面のURLからIDを取得: `https://app-na2.hubspot.com/forms/244556311/editor/FORM_ID_HERE/...`

## Vercelデプロイ

### 1. GitHubリポジトリを作成

```bash
cd ats-lp
git init
git add .
git commit -m "init: Opinio ATS LP"
gh repo create opinio-ats-lp --private --source=. --push
```

### 2. Vercelにデプロイ

1. https://vercel.com にアクセスしGitHubでログイン
2. 「Add New Project」→ `opinio-ats-lp` リポジトリを選択
3. Framework Preset は「Next.js」が自動検出されるのでそのまま「Deploy」

### 3. 独自ドメイン設定

1. Vercelダッシュボード → プロジェクト → Settings → Domains
2. ドメインを入力（例: `ats.opinio.co.jp`）
3. 表示されるDNSレコードをドメイン管理画面で設定
   - CNAME: `cname.vercel-dns.com`

## 技術スタック

- Next.js 15 (App Router)
- Tailwind CSS 3
- TypeScript
- HubSpot Forms Embed
