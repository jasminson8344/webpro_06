# 料理レシピ管理 開発者向け仕様書

## 1. データ構造

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | 数値 | レシピを区別する番号 |
| name | 文字列 | 料理名 |
| genre | 文字列 | ジャンル（和食 / 洋食 / 中華 など） |
| time | 数値 | 調理時間（分） |
| ingredients | 文字列 | 材料（「、」区切りで1つの文字列にまとめる） |

データは配列 `recipe` に、1件ずつオブジェクトとして保持する（データベースは使わない）。

## 2. ページ遷移

### 2.1 ページ遷移図

```mermaid
stateDiagram-v2
    state "/recipe" as list
    state "/recipe/create" as create
    state "/recipe/:number" as detail
    state "/recipe/edit/:number" as edit
    state "/recipe/delete/:number" as remove

    [*] --> list
    list --> detail : 料理名
    list --> create : 新規登録
    create --> list : 登録
    detail --> edit : 編集
    edit --> list : 更新
    detail --> remove : 削除
    remove --> list : 削除完了
```

### 2.2 HTTPメソッドとリソース名

| 機能 | method | リソース名 |
| --- | --- | --- |
| 一覧表示 | GET | /recipe |
| 追加画面の表示 | GET | /recipe/create |
| 追加（登録） | POST | /recipe |
| 詳細表示 | GET | /recipe/:number |
| 編集画面の表示 | GET | /recipe/edit/:number |
| 更新 | POST | /recipe/update/:number |
| 削除 | GET | /recipe/delete/:number |

`:number` には、配列 `recipe` の何番目のデータか（0から数える添字）が入る。`id` の値ではない。

### 2.3 追加・削除・編集後の表示

| 操作 | 処理のあと | 表示されるページ |
| --- | --- | --- |
| 追加（登録） | 一覧のテンプレートをそのまま表示する | レシピ一覧（アドレスは /recipe のまま） |
| 更新 | /recipe へリダイレクトする | レシピ一覧 |
| 削除 | /recipe へリダイレクトする | レシピ一覧 |

どの操作のあとも一覧に戻り、結果を一覧で確認できるようにする。

## 3. リソースごとの機能の詳細

※ テンプレート（.ejs）とHTMLのファイル名は仮。プログラムを書いたあとに合わせて直す。

### 3.1 一覧表示（GET /recipe）
- 受け取るもの：なし
- すること：配列 `recipe` をそのまま渡す
- 表示するもの：`recipe.ejs`（仮）。全データを表で表示し、name（料理名） を詳細ページ `/recipe/:number` へのリンクにする。表の下に「新規登録」リンク（`/recipe/create`）を置く

### 3.2 追加画面の表示（GET /recipe/create）
- 受け取るもの：なし
- すること：追加用のフォームへリダイレクトする
- 表示するもの：`/public/recipe_new.html`（仮）。name・genre・time・ingredients の入力欄と登録ボタンがあるフォーム。送信先は `POST /recipe`

### 3.3 追加（POST /recipe）
- 受け取るもの：フォームの値 `req.body`（name・genre・time・ingredients）
- すること：`id` を「配列の長さ + 1」で決め、新しいデータとして配列 `recipe` の最後に追加する
- 表示するもの：`recipe.ejs`（仮）で一覧を表示する

### 3.4 詳細表示（GET /recipe/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `recipe` の `number` 番目のデータを取り出す
- 表示するもの：`recipe_detail.ejs`（仮）。そのデータの全項目と、「編集」リンク（`/recipe/edit/:number`）、「削除」リンク（`/recipe/delete/:number`）

### 3.5 編集画面の表示（GET /recipe/edit/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `recipe` の `number` 番目のデータを取り出す
- 表示するもの：`recipe_edit.ejs`（仮）。今の値が入った状態の入力欄と更新ボタン。送信先は `POST /recipe/update/:number`

### 3.6 更新（POST /recipe/update/:number）
- 受け取るもの：URLの番号 `req.params.number` と、フォームの値 `req.body`（name・genre・time・ingredients）
- すること：配列 `recipe` の `number` 番目のデータの各項目を、フォームの値で書き換える
- 表示するもの：`/recipe` へリダイレクトして一覧を表示する

### 3.7 削除（GET /recipe/delete/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `recipe` から `number` 番目のデータを1件取り除く（`splice`）
- 表示するもの：`/recipe` へリダイレクトして一覧を表示する
