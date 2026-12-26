# LoLキャラ管理 開発者向け仕様書

## 1. データ構造

1体分のキャラデータが持つ項目を次の表に示す。

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | 数値 | キャラを区別する番号 |
| name | 文字列 | キャラ名 |
| lane | 文字列 | レーン（Top / Jungle / Mid / ADC / Support） |
| type | 文字列 | タイプ（LoL公式サイトの表記。例：ファイター / タンク） |
| difficulty | 文字列 | 難易度（低 / 中 / 高） |
| strong | 文字列 | 有利な相手のキャラ名（1体） |
| weak | 文字列 | 不利な相手のキャラ名（1体） |
| tips | 文字列 | 立ち回りのコツ |

データは配列 `champion` に、1件ずつオブジェクトとして保持する（データベースは使わない）。初期データはトップレーンの8体で、strong・weak はこの8体の中から、2026年12月時点の U.GG（パッチ26.24）の勝率をもとに選んでいる。

## 2. ページ遷移

### 2.1 ページ遷移図

ページ（URL）どうしのつながりを次の図に示す。箱はURL、矢印はリンクやボタンを表す。

```mermaid
stateDiagram-v2
    state "/champion" as list
    state "/champion/create" as create
    state "/champion/:number" as detail
    state "/champion/edit/:number" as edit
    state "/champion/confirm/:number" as confirm
    state "/champion/delete/:number" as remove

    [*] --> list
    list --> detail : キャラ名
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
| 一覧表示 | GET | /champion |
| 追加画面の表示 | GET | /champion/create |
| 追加（登録） | POST | /champion |
| 詳細表示 | GET | /champion/:number |
| 編集画面の表示 | GET | /champion/edit/:number |
| 更新 | POST | /champion/update/:number |
| 削除の確認画面の表示 | GET | /champion/confirm/:number |
| 削除 | GET | /champion/delete/:number |

`:number` には、配列 `champion` の何番目のデータか（0から数える添字）が入る。`id` の値ではない。

### 2.3 追加・削除・編集後の表示

追加・更新・削除のあとに表示されるページを次の表に示す。

| 操作 | 処理のあと | 表示されるページ |
| --- | --- | --- |
| 追加（登録） | 一覧のテンプレートをそのまま表示する | キャラ一覧（アドレスは /champion のまま） |
| 更新 | /champion へリダイレクトする | キャラ一覧 |
| 削除 | /champion へリダイレクトする | キャラ一覧 |

どの操作のあとも一覧に戻り、結果を一覧で確認できるようにする。

## 3. リソースごとの機能の詳細

この章では、リソースごとに受け取るもの・すること・表示するものを示す。

### 3.1 一覧表示（GET /champion）
- 受け取るもの：なし
- すること：配列 `champion` をそのまま渡す
- 表示するもの：`champion.ejs`。全データを表で表示し（tips は長いので詳細ページだけに出す）、name（キャラ名） を詳細ページ `/champion/:number` へのリンクにする。表の下に「新規登録」リンク（`/champion/create`）を置く

### 3.2 追加画面の表示（GET /champion/create）
- 受け取るもの：なし
- すること：追加用のフォームへリダイレクトする
- 表示するもの：`/public/champion_new.html`。name・lane・type・difficulty・strong・weak・tips の入力欄と登録ボタンがあるフォーム。送信先は `POST /champion`

### 3.3 追加（POST /champion）
- 受け取るもの：フォームの値 `req.body`（name・lane・type・difficulty・strong・weak・tips）
- すること：`id` を「最後のデータの id + 1」（データが0件なら1）で決め、新しいデータとして配列 `champion` の最後に追加する
- 表示するもの：`champion.ejs`で一覧を表示する

### 3.4 詳細表示（GET /champion/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `champion` の `number` 番目のデータを取り出す
- 表示するもの：`champion_detail.ejs`。そのデータの全項目と、「編集」リンク（`/champion/edit/:number`）、「削除」リンク（`/champion/confirm/:number`）

### 3.5 編集画面の表示（GET /champion/edit/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `champion` の `number` 番目のデータを取り出す
- 表示するもの：`champion_edit.ejs`。今の値が入った状態の入力欄と更新ボタン。送信先は `POST /champion/update/:number`

### 3.6 更新（POST /champion/update/:number）
- 受け取るもの：URLの番号 `req.params.number` と、フォームの値 `req.body`（name・lane・type・difficulty・strong・weak・tips）
- すること：配列 `champion` の `number` 番目のデータの各項目を、フォームの値で書き換える
- 表示するもの：`/champion` へリダイレクトして一覧を表示する

### 3.7 削除の確認画面の表示（GET /champion/confirm/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `champion` の `number` 番目のデータを取り出す。ここではまだ消さない
- 表示するもの：`champion_confirm.ejs`。消すデータの id と name（キャラ名）、「削除する」リンク（`/champion/delete/:number`）、「やめる」リンク（詳細ページ `/champion/:number` に戻る）

### 3.8 削除（GET /champion/delete/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `champion` から `number` 番目のデータを1件取り除く（`splice`）
- 表示するもの：`/champion` へリダイレクトして一覧を表示する
