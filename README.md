# SmartBase Frontend

Next.js 15 + TanStack Query による AIナレッジ管理システムのフロントエンド

## 技術スタック

- Next.js 15 (App Router)
- TypeScript
- TanStack Query v5
- React Hook Form + Zod
- Tailwind CSS

## クイックスタート

1. **依存関係のインストール**

```bash
pnpm install
```

2. **環境変数の設定**

`.env.local` ファイルを作成:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. **開発サーバーの起動**

```bash
pnpm dev
```

[http://localhost:3000](http://localhost:3000) にアクセス

## 主要な画面

- `/login` - ログイン画面
- `/dashboard` - ダッシュボード（ナレッジ一覧）
- `/knowledge/new` - ナレッジ作成
- `/knowledge/[id]` - ナレッジ詳細

## 詳細なセットアップ

詳しくは [SETUP.md](./SETUP.md) を参照してください。

## プロジェクト構成

```
src/
├── app/              # Next.js ページ
├── hooks/            # カスタムフック
├── lib/              # ユーティリティ
└── types/            # 型定義
```

## コマンド

```bash
pnpm dev      # 開発サーバー
pnpm build    # ビルド
pnpm start    # 本番起動
pnpm lint     # コードチェック
pnpm format   # フォーマット
```
