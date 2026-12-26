# サッカー選手管理 開発者向け仕様書

## 1. データ構造

1人分の選手データが持つ項目を次の表に示す。

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | 数値 | 選手を区別する番号 |
| name | 文字列 | 選手名 |
| team | 文字列 | 所属チーム |
| position | 文字列 | ポジション（GK / DF / MF / FW） |
| number | 数値 | 背番号 |
| foot | 文字列 | 利き足（右 / 左 / 両） |

データは配列 `player` に、1件ずつオブジェクトとして保持する（データベースは使わない）。

## 2. ページ遷移

### 2.1 ページ遷移図

ページ（URL）どうしのつながりを次の図に示す。箱はURL、矢印はリンクやボタンを表す。

```mermaid
stateDiagram-v2
    state "/player" as list
    state "/player/create" as create
    state "/player/:number" as detail
    state "/player/edit/:number" as edit
    state "/player/confirm/:number" as confirm
    state "/player/delete/:number" as remove

    [*] --> list
    list --> detail : 選手名
    list --> create : 新規登録
    create --> list : 登録
    detail --> edit : 編集
    edit --> list : 更新
    detail --> confirm : 削除
    confirm --> remove : 削除する
    confirm --> detail : やめる
    remove --> list : 削除完了
```

### 2.2 HTTPメソッドとリソース名

各機能で使うHTTPメソッドとリソース名を次の表に示す。

| 機能 | method | リソース名 |
| --- | --- | --- |
| 一覧表示 | GET | /player |
| 追加画面の表示 | GET | /player/create |
| 追加（登録） | POST | /player |
| 詳細表示 | GET | /player/:number |
| 編集画面の表示 | GET | /player/edit/:number |
| 更新 | POST | /player/update/:number |
| 削除の確認画面の表示 | GET | /player/confirm/:number |
| 削除 | GET | /player/delete/:number |

`:number` には、配列 `player` の何番目のデータか（0から数える添字）が入る。`id` の値ではない。

### 2.3 追加・削除・編集後の表示

追加・更新・削除のあとに表示されるページを次の表に示す。

| 操作 | 処理のあと | 表示されるページ |
| --- | --- | --- |
| 追加（登録） | 一覧のテンプレートをそのまま表示する | 選手一覧（アドレスは /player のまま） |
| 更新 | /player へリダイレクトする | 選手一覧 |
| 削除 | /player へリダイレクトする | 選手一覧 |

どの操作のあとも一覧に戻り、結果を一覧で確認できるようにする。

## 3. リソースごとの機能の詳細

この章では、リソースごとに受け取るもの・すること・表示するものを示す。

### 3.1 一覧表示（GET /player）
- 受け取るもの：なし
- すること：配列 `player` をそのまま渡す
- 表示するもの：`player.ejs`。全データを表で表示し、name（選手名） を詳細ページ `/player/:number` へのリンクにする。表の下に「新規登録」リンク（`/player/create`）を置く

### 3.2 追加画面の表示（GET /player/create）
- 受け取るもの：なし
- すること：追加用のフォームへリダイレクトする
- 表示するもの：`/public/player_new.html`。name・team・position・number・foot の入力欄と登録ボタンがあるフォーム。送信先は `POST /player`

### 3.3 追加（POST /player）
- 受け取るもの：フォームの値 `req.body`（name・team・position・number・foot）
- すること：`id` を「最後のデータの id + 1」（データが0件なら1）で決める。number はフォームから文字列で届くので数値に変換する。新しいデータとして配列 `player` の最後に追加する
- 表示するもの：`player.ejs`で一覧を表示する

### 3.4 詳細表示（GET /player/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `player` の `number` 番目のデータを取り出す
- 表示するもの：`player_detail.ejs`。そのデータの全項目と、「編集」リンク（`/player/edit/:number`）、「削除」リンク（`/player/confirm/:number`）

### 3.5 編集画面の表示（GET /player/edit/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `player` の `number` 番目のデータを取り出す
- 表示するもの：`player_edit.ejs`。今の値が入った状態の入力欄と更新ボタン。送信先は `POST /player/update/:number`

### 3.6 更新（POST /player/update/:number）
- 受け取るもの：URLの番号 `req.params.number` と、フォームの値 `req.body`（name・team・position・number・foot）
- すること：配列 `player` の `number` 番目のデータの各項目を、フォームの値で書き換える。数値の項目の扱いは 3.3 と同じ
- 表示するもの：`/player` へリダイレクトして一覧を表示する

### 3.7 削除の確認画面の表示（GET /player/confirm/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `player` の `number` 番目のデータを取り出す。ここではまだ消さない
- 表示するもの：`player_confirm.ejs`。消すデータの id と name（選手名）、「削除する」リンク（`/player/delete/:number`）、「やめる」リンク（詳細ページ `/player/:number` に戻る）

### 3.8 削除（GET /player/delete/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `player` から `number` 番目のデータを1件取り除く（`splice`）
- 表示するもの：`/player` へリダイレクトして一覧を表示する
