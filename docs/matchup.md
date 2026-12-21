# LoLマッチアップ管理 開発者向け仕様書

## 1. データ構造

1件のマッチアップデータが持つ項目を次の表に示す。

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | 数値 | マッチアップを区別する番号 |
| my | 文字列 | 自分が使うチャンピオン名 |
| enemy | 文字列 | 相手のチャンピオン名 |
| lane | 文字列 | レーン（Top / Jungle / Mid / ADC / Support） |
| advantage | 数値 | 自分の感覚での有利さ（1〜5。5が最も有利） |
| myTips | 文字列 | 自分側（my）がやるべきこと・立ち回りのコツ |
| enemyTips | 文字列 | 相手側（enemy）がやるべきこと・立ち回りのコツ |

データは配列 `matchup` に、1件ずつオブジェクトとして保持する（データベースは使わない）。

## 2. ページ遷移

### 2.1 ページ遷移図

ページ（URL）どうしのつながりを次の図に示す。箱はURL、矢印はリンクやボタンを表す。

```mermaid
stateDiagram-v2
    state "/matchup" as list
    state "/matchup/create" as create
    state "/matchup/:number" as detail
    state "/matchup/edit/:number" as edit
    state "/matchup/delete/:number" as remove

    [*] --> list
    list --> list : 検索
    list --> detail : 相手チャンピオン名
    list --> create : 新規登録
    create --> list : 登録
    detail --> edit : 編集
    edit --> list : 更新
    detail --> remove : 削除
    remove --> list : 削除完了
```

### 2.2 HTTPメソッドとリソース名

各機能で使うHTTPメソッドとリソース名を次の表に示す。

| 機能 | method | リソース名 |
| --- | --- | --- |
| 一覧表示 | GET | /matchup |
| 検索（絞り込み） | GET | /matchup?my=〇〇&enemy=〇〇 |
| 追加画面の表示 | GET | /matchup/create |
| 追加（登録） | POST | /matchup |
| 詳細表示 | GET | /matchup/:number |
| 編集画面の表示 | GET | /matchup/edit/:number |
| 更新 | POST | /matchup/update/:number |
| 削除 | GET | /matchup/delete/:number |

`:number` には、配列 `matchup` の何番目のデータか（0から数える添字）が入る。`id` の値ではない。

検索は一覧と同じリソース `/matchup` を使い、条件をクエリ文字列（URLの `?` のあとに付ける `名前=値` の部分）で渡す。そのため新しいページは増えない。

### 2.3 追加・削除・編集後の表示

追加・更新・削除のあとに表示されるページを次の表に示す。

| 操作 | 処理のあと | 表示されるページ |
| --- | --- | --- |
| 追加（登録） | 一覧のテンプレートをそのまま表示する | マッチアップ一覧（アドレスは /matchup のまま） |
| 更新 | /matchup へリダイレクトする | マッチアップ一覧 |
| 削除 | /matchup へリダイレクトする | マッチアップ一覧 |

どの操作のあとも一覧に戻り、結果を一覧で確認できるようにする。

## 3. リソースごとの機能の詳細

この章では、リソースごとに受け取るもの・すること・表示するものを示す。
※ テンプレート（.ejs）とHTMLのファイル名は仮。プログラムを書いたあとに合わせて直す。

### 3.1 一覧表示・検索（GET /matchup）
- 受け取るもの：クエリ文字列の `req.query.my`（自分のチャンピオン名）と `req.query.enemy`（相手のチャンピオン名）。どちらも省略できる
- すること：
  - 条件が何もなければ、配列 `matchup` の全データを渡す
  - `enemy` があれば、`enemy` が一致するデータだけに絞り込む
  - `my` があれば、`my` が一致するデータだけに絞り込む
  - 絞り込んだ結果は `advantage` の大きい順（有利な順）に並べる
- 表示するもの：`matchup.ejs`（仮）。データを表で表示し、enemy（相手チャンピオン名） を詳細ページ `/matchup/:number` へのリンクにする。表の上に検索フォーム（my と enemy の入力欄、送信先は `GET /matchup`）を、表の下に「新規登録」リンク（`/matchup/create`）を置く。該当するデータがないときは「見つかりませんでした」と表示する
- 注意：絞り込んだあとも、詳細ページへのリンクの `:number` は元の配列 `matchup` での添字にする（絞り込んだ結果の中での順番ではない）

検索の使い方の例を次の表に示す。

| やりたいこと | URLの例 | 結果 |
| --- | --- | --- |
| ダリウスのカウンターを調べる | /matchup?enemy=ダリウス | 相手がダリウスのデータが、有利な順に並ぶ |
| ダリウス戦の内容を調べる | /matchup?my=ガレン&enemy=ダリウス | その組み合わせのデータ（通常1件）が出る。詳細ページで myTips と enemyTips を見る |

### 3.2 追加画面の表示（GET /matchup/create）
- 受け取るもの：なし
- すること：追加用のフォームへリダイレクトする
- 表示するもの：`/public/matchup_new.html`（仮）。my・enemy・lane・advantage・myTips・enemyTips の入力欄と登録ボタンがあるフォーム。送信先は `POST /matchup`

### 3.3 追加（POST /matchup）
- 受け取るもの：フォームの値 `req.body`（my・enemy・lane・advantage・myTips・enemyTips）
- すること：`id` を「配列の長さ + 1」で決め、新しいデータとして配列 `matchup` の最後に追加する
- 表示するもの：`matchup.ejs`（仮）で一覧を表示する

### 3.4 詳細表示（GET /matchup/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `matchup` の `number` 番目のデータを取り出す
- 表示するもの：`matchup_detail.ejs`（仮）。そのデータの全項目と、「編集」リンク（`/matchup/edit/:number`）、「削除」リンク（`/matchup/delete/:number`）

### 3.5 編集画面の表示（GET /matchup/edit/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `matchup` の `number` 番目のデータを取り出す
- 表示するもの：`matchup_edit.ejs`（仮）。今の値が入った状態の入力欄と更新ボタン。送信先は `POST /matchup/update/:number`

### 3.6 更新（POST /matchup/update/:number）
- 受け取るもの：URLの番号 `req.params.number` と、フォームの値 `req.body`（my・enemy・lane・advantage・myTips・enemyTips）
- すること：配列 `matchup` の `number` 番目のデータの各項目を、フォームの値で書き換える
- 表示するもの：`/matchup` へリダイレクトして一覧を表示する

### 3.7 削除（GET /matchup/delete/:number）
- 受け取るもの：URLの番号 `req.params.number`
- すること：配列 `matchup` から `number` 番目のデータを1件取り除く（`splice`）
- 表示するもの：`/matchup` へリダイレクトして一覧を表示する
