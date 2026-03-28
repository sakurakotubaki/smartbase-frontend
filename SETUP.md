# SmartBase Frontend セットアップガイド

Next.js 15 + TanStack Query による AIナレッジ管理システムのフロントエンド

## 技術スタック

- **Next.js 15** (App Router)
- **TypeScript**
- **TanStack Query v5** (データフェッチング)
- **React Hook Form + Zod** (フォームバリデーション)
- **Tailwind CSS** (スタイリング)

## セットアップ手順

### 1. 依存関係のインストール

```bash
pnpm install
```

### 2. 環境変数の設定

`.env.local` ファイルを作成し、以下の内容を設定してください：

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. 開発サーバーの起動

```bash
pnpm dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## ディレクトリ構造

```
src/
├── app/                    # Next.js App Router ページ
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # ホーム（/dashboard へリダイレクト）
│   ├── login/             # ログイン画面
│   ├── dashboard/         # ダッシュボード（一覧画面）
│   └── knowledge/
│       ├── new/           # ナレッジ作成画面
│       └── [id]/          # ナレッジ詳細画面
├── hooks/                  # カスタムフック
│   ├── useAuth.ts         # 認証関連
│   └── useKnowledge.ts    # ナレッジ取得・作成
├── lib/                    # ユーティリティ
│   ├── api.ts             # API通信ラッパー
│   └── query-client.tsx   # TanStack Query設定
└── types/                  # 型定義
    └── api.ts             # API型定義
```

## 主要な機能

### 認証

- JWT認証を使用
- トークンは localStorage に保存
- ログイン画面: `/login`

### ナレッジ管理

1. **一覧表示** (`/dashboard`)
   - ページネーション対応
   - カード形式で表示
   - タグ表示

2. **新規作成** (`/knowledge/new`)
   - raw_input の入力
   - AIが自動でタイトル・タグを生成

3. **詳細表示** (`/knowledge/[id]`)
   - タイトル、本文、タグ
   - 作成日時、更新日時
   - 元の入力内容

## API エンドポイント

バックエンドAPI: `http://localhost:8000`

- `POST /api/token/` - ログイン（JWT取得）
- `GET /api/knowledge/` - ナレッジ一覧
- `GET /api/knowledge/{id}/` - ナレッジ詳細
- `POST /api/knowledge/` - ナレッジ作成
- `GET /api/tags/` - タグ一覧

## 開発時の注意点

### TanStack Query

- キャッシュ時間: 60秒
- ウィンドウフォーカス時の再取得: 無効
- 詳細は [lib/query-client.tsx](src/lib/query-client.tsx) を参照

### 環境変数

- `NEXT_PUBLIC_API_URL`: バックエンドAPIのURL
- ブラウザで使用する環境変数は `NEXT_PUBLIC_` プレフィックスが必要

### 認証フロー

1. ログイン画面でユーザー名・パスワードを入力
2. `/api/token/` にPOSTしてトークンを取得
3. トークンを localStorage に保存
4. 以降のAPIリクエストで `Authorization: Bearer {token}` を付与

## ビルド・デプロイ

### ビルド

```bash
pnpm build
```

### 本番起動

```bash
pnpm start
```

## コードフォーマット

```bash
# チェック
pnpm lint

# フォーマット
pnpm format
```

## トラブルシューティング

### CORS エラー

バックエンドで CORS 設定を確認してください。

### 認証エラー

1. バックエンドが起動しているか確認
2. `.env.local` の `NEXT_PUBLIC_API_URL` が正しいか確認
3. ブラウザの開発者ツールでネットワークタブを確認

### ビルドエラー

```bash
# node_modules とキャッシュを削除
rm -rf node_modules .next
pnpm install
pnpm dev
```

## 今後の拡張

### Markdown レンダリング

現在は改行のみ対応。完全な Markdown レンダリングには `marked` や `react-markdown` を使用可能。

### リフレッシュトークン

現在はアクセストークンのみ使用。リフレッシュトークンによる自動更新は未実装。

### 編集・削除機能

ナレッジの編集・削除機能は未実装。

### タグフィルタ

ダッシュボードでのタグフィルタリング機能は未実装。
