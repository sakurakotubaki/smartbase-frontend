# デバッグ手順 - AIナレッジ生成が正しく動作しているか確認

## 現状の問題

スクリーンショットから、ナレッジ詳細ページで：
- ✅ `raw_input`（元の入力）は表示されている
- ❌ `title`（タイトル）が表示されていない
- ❌ `tags`（タグ）が表示されていない

→ **バックエンドのAI処理が動作していない可能性が高い**

## 1. APIレスポンスを確認（最優先）

### 方法A: curlコマンドで確認

```bash
# ナレッジ詳細を取得
curl -s http://localhost:8000/api/knowledge/1/ \
  -H "Authorization: Bearer <あなたのトークン>" | python3 -m json.tool
```

**トークンの取得方法:**
1. ブラウザの開発者ツール (F12) を開く
2. Application タブ → Local Storage → http://localhost:3000
3. `auth_token` の値をコピー

### 方法B: ブラウザの開発者ツールで確認

1. ブラウザで開発者ツールを開く（F12 または Cmd+Option+I）
2. **Network** タブを開く
3. ナレッジ詳細ページをリロード
4. `knowledge/1/` のGETリクエストをクリック
5. **Response** タブでレスポンスを確認

### 期待されるレスポンス（正常な場合）

```json
{
  "id": 1,
  "title": "パターンB：データ分析の基礎（Python/Pandas）",  // ← 値があるはず
  "raw_input": "パターンB：データ分析の基礎...",
  "content": "## 概要\nPythonのPandasライブラリ...",  // ← 値があるはず
  "tags": [                                              // ← 配列に要素があるはず
    {"id": 1, "name": "Python"},
    {"id": 2, "name": "Pandas"},
    {"id": 3, "name": "データ分析"}
  ],
  "author": "admin",
  "created_at": "2026-03-28T18:39:13Z",
  "updated_at": "2026-03-28T18:39:13Z"
}
```

### 問題のあるレスポンス（AI処理が失敗している場合）

```json
{
  "id": 1,
  "title": "",                    // ← 空文字列
  "raw_input": "パターンB：データ分析の基礎...",
  "content": "",                  // ← 空文字列
  "tags": [],                     // ← 空配列
  "author": "admin",
  "created_at": "2026-03-28T18:39:13Z",
  "updated_at": "2026-03-28T18:39:13Z"
}
```

## 2. バックエンドのログを確認

### Djangoコンソールで以下のようなログが出ているか確認

```
✅ 正常な場合:
POST /api/knowledge/
[GeminiService] AI API呼び出し開始
[GeminiService] 生成成功 - タイトル: パターンB：データ分析の基礎（Python/Pandas）
[GeminiService] 生成されたタグ数: 3

❌ 異常な場合:
POST /api/knowledge/
[GeminiService] AI API呼び出しエラー: API key not valid
または
[GeminiService] AI API呼び出しエラー: GEMINI_API_KEY not found
```

## 3. 環境変数を確認（バックエンド）

```bash
# Docker環境の場合
docker exec -it <コンテナ名> env | grep GEMINI

# ローカル環境の場合
echo $GEMINI_API_KEY
```

## 4. データベースを直接確認

```bash
# バックエンドで Django shell を起動
python manage.py shell

# 以下を実行
from knowledge.models import Knowledge
k = Knowledge.objects.latest('created_at')
print(f"ID: {k.id}")
print(f"Title: '{k.title}'")  # 空なら ''
print(f"Content: '{k.content[:100] if k.content else ''}'")
print(f"Tags: {[tag.name for tag in k.tags.all()]}")
```

## 5. 考えられる原因と対処法

| 原因 | 確認方法 | 対処法 |
|------|---------|--------|
| GEMINI_API_KEY が設定されていない | 環境変数確認 | `.env` に `GEMINI_API_KEY=...` を追加 |
| API キーが無効 | バックエンドログ確認 | 正しいAPIキーを設定 |
| AI処理で例外が発生 | バックエンドログ確認 | エラーログを見て修正 |
| Serializer で AI処理が呼ばれていない | コード確認 | `create()` メソッドを確認 |
| データベースに保存されていない | データベース確認 | 保存処理を確認 |

## 6. フロントエンド側の確認（念のため）

APIレスポンスに `title` と `tags` が含まれているのに表示されない場合のみ、フロントエンドに問題があります。

```bash
# フロントエンドのコンソールでエラーがないか確認
# ブラウザの開発者ツール → Console タブ
```

## 次のステップ

1. **まず上記の「1. APIレスポンスを確認」を実行してください**
2. レスポンスの内容を確認
   - `title` と `tags` が空 → バックエンドの問題
   - `title` と `tags` に値がある → フロントエンドの問題
3. 結果に応じて適切な修正を実施
