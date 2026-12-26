"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// サッカー選手のデータ（2026年12月19日時点で調べた内容）
let player = [
  { id:1, name:"ジュード・ベリンガム", team:"レアル・マドリード", position:"MF", number:5, foot:"右" },
  { id:2, name:"キリアン・エムバペ", team:"レアル・マドリード", position:"FW", number:10, foot:"右" },
  { id:3, name:"ラミン・ヤマル", team:"FCバルセロナ", position:"FW", number:10, foot:"左" },
  { id:4, name:"久保建英", team:"レアル・ソシエダ", position:"MF", number:14, foot:"左" },
  { id:5, name:"田中碧", team:"リーズ・ユナイテッド", position:"MF", number:22, foot:"右" },
  { id:6, name:"ラヤン・シェルキ", team:"マンチェスター・シティ", position:"MF", number:10, foot:"両" },
  { id:7, name:"フィルジル・ファンダイク", team:"リヴァプール", position:"DF", number:4, foot:"右" },
  { id:8, name:"モハメド・サラー", team:"トラブゾンスポル", position:"FW", number:10, foot:"左" },
  { id:9, name:"ロドリ", team:"FCバルセロナ", position:"MF", number:16, foot:"右" },
  // ここから下は年俸ランキング上位50人のうち、上の9人以外（2026年12月26日時点で調べた内容）
  { id:10, name:"クリスティアーノ・ロナウド", team:"アル・ナスル", position:"FW", number:7, foot:"右" },
  { id:11, name:"サディオ・マネ", team:"アル・ナスル", position:"FW", number:10, foot:"右" },
  { id:12, name:"アーリング・ハーランド", team:"マンチェスター・シティ", position:"FW", number:9, foot:"左" },
  { id:13, name:"ヴィニシウス・ジュニオール", team:"レアル・マドリード", position:"FW", number:7, foot:"右" },
  { id:14, name:"リヤド・マフレズ", team:"アル・シャマル", position:"FW", number:26, foot:"左" },
  { id:15, name:"リオネル・メッシ", team:"インテル・マイアミ", position:"FW", number:10, foot:"左" },
  { id:16, name:"ハリー・ケイン", team:"バイエルン・ミュンヘン", position:"FW", number:9, foot:"右" },
  { id:17, name:"ジャマル・ムシアラ", team:"バイエルン・ミュンヘン", position:"MF", number:10, foot:"右" },
  { id:18, name:"セルゲイ・ミリンコヴィッチ＝サヴィッチ", team:"アル・ヒラル", position:"MF", number:22, foot:"右" },
  { id:19, name:"アイヴァン・トニー", team:"アル・アハリ", position:"FW", number:17, foot:"右" },
  { id:20, name:"エンソ・フェルナンデス", team:"マンチェスター・シティ", position:"MF", number:17, foot:"右" },
  { id:21, name:"ベルナルド・シルヴァ", team:"レアル・マドリード", position:"MF", number:20, foot:"左" },
  { id:22, name:"テオ・エルナンデス", team:"アル・ヒラル", position:"DF", number:19, foot:"左" },
  { id:23, name:"マーカス・ラッシュフォード", team:"マンチェスター・ユナイテッド", position:"FW", number:9, foot:"右" },
  { id:24, name:"イブラヒマ・コナテ", team:"レアル・マドリード", position:"DF", number:16, foot:"右" },
  { id:25, name:"ヨシュア・キミッヒ", team:"バイエルン・ミュンヘン", position:"MF", number:6, foot:"右" },
  { id:26, name:"キングスレイ・コマン", team:"アル・ナスル", position:"FW", number:21, foot:"右" },
  { id:27, name:"ガブリエル・マルティネッリ", team:"アル・ヒラル", position:"FW", number:7, foot:"右" },
  { id:28, name:"ヤン・オブラク", team:"アトレティコ・マドリード", position:"GK", number:13, foot:"右" },
  { id:29, name:"フレンキー・デ・ヨング", team:"FCバルセロナ", position:"MF", number:21, foot:"右" },
  { id:30, name:"ヴィクター・オシムヘン", team:"ガラタサライ", position:"FW", number:45, foot:"右" },
  { id:31, name:"マーク・ゲイ", team:"マンチェスター・シティ", position:"DF", number:6, foot:"右" },
  { id:32, name:"ブルーノ・フェルナンデス", team:"マンチェスター・ユナイテッド", position:"MF", number:8, foot:"右" },
  { id:33, name:"ブカヨ・サカ", team:"アーセナル", position:"FW", number:7, foot:"左" },
  { id:34, name:"ウスマン・デンベレ", team:"パリ・サンジェルマン", position:"FW", number:10, foot:"両" },
  { id:35, name:"ジョアン・フェリックス", team:"アル・ナスル", position:"FW", number:79, foot:"右" },
  { id:36, name:"ライアン・フラーフェンベルフ", team:"リヴァプール", position:"MF", number:38, foot:"右" },
  { id:37, name:"フィル・フォーデン", team:"マンチェスター・シティ", position:"MF", number:47, foot:"左" },
  { id:38, name:"サンドロ・トナーリ", team:"トッテナム・ホットスパー", position:"MF", number:16, foot:"右" },
  { id:39, name:"オマル・マルムーシュ", team:"トッテナム・ホットスパー", position:"FW", number:22, foot:"右" },
  { id:40, name:"クライセンシオ・サマーヴィル", team:"アル・ヒラル", position:"FW", number:38, foot:"右" },
  { id:41, name:"カイ・ハヴァーツ", team:"アーセナル", position:"FW", number:29, foot:"左" },
  { id:42, name:"トレント・アレクサンダー＝アーノルド", team:"レアル・マドリード", position:"DF", number:12, foot:"右" },
  { id:43, name:"フェデリコ・バルベルデ", team:"レアル・マドリード", position:"MF", number:8, foot:"右" },
  { id:44, name:"ロドリゴ", team:"レアル・マドリード", position:"FW", number:11, foot:"右" },
  { id:45, name:"ハフィーニャ", team:"FCバルセロナ", position:"FW", number:11, foot:"左" },
  { id:46, name:"ラウタロ・マルティネス", team:"インテル", position:"FW", number:10, foot:"右" },
  { id:47, name:"ダヨ・ウパメカノ", team:"バイエルン・ミュンヘン", position:"DF", number:2, foot:"右" },
  { id:48, name:"カゼミーロ", team:"インテル・マイアミ", position:"MF", number:5, foot:"右" },
  { id:49, name:"ロベルト・レヴァンドフスキ", team:"シカゴ・ファイアー", position:"FW", number:9, foot:"右" },
  { id:50, name:"ジュール・クンデ", team:"FCバルセロナ", position:"DF", number:23, foot:"右" },
  { id:51, name:"アレクサンデル・イサク", team:"リヴァプール", position:"FW", number:9, foot:"右" },
  { id:52, name:"ドミニク・ソボスライ", team:"リヴァプール", position:"MF", number:8, foot:"右" },
];

// セブン‐イレブン商品のデータ（2026年12月時点、セブン‐イレブン公式サイトで調べた内容）
// price: 税込価格（円）、kcal: カロリー、rating: 自分の評価
// rating は1〜5。null は空欄（kcal: 公式に記載なし）
let seven = [
  { id:1, name:"こく旨キムチ鍋", price:559.44, kcal:272, category:"惣菜", area:"北海道、東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州", rating:4 },
  { id:2, name:"７プレミアム まるで完熟マンゴー", price:170.64, kcal:114, category:"アイス", area:"全国", rating:5 },
  { id:3, name:"レッドブル エナジードリンク３５５", price:289.44, kcal:null, category:"飲料", area:"全国", rating:4 },
  { id:4, name:"７プレミアム 強炭酸水 ５００ｍｌ", price:91.80, kcal:0, category:"飲料", area:"全国", rating:3 },
  { id:5, name:"７プレミアム 鶏白湯のとり雑炊", price:332.64, kcal:186, category:"冷凍食品", area:"全国", rating:3 },
  { id:6, name:"７ＰＧ 金のきのこ クリーム 生パスタ", price:462.24, kcal:511, category:"冷凍食品", area:"福島県、茨城県、栃木県、群馬県、埼玉県、千葉県、山梨県、長野県、東海、近畿、沖縄", rating:5 },
  { id:7, name:"７プレミアムゴールド 金のボロネーゼ", price:494.64, kcal:625, category:"冷凍食品", area:"全国", rating:4 },
  { id:8, name:"カプリチョーザ監修 イカスミ", price:494.64, kcal:364, category:"冷凍食品", area:"滋賀県、京都府、兵庫県、奈良県、沖縄", rating:5 },
  { id:9, name:"７プレミアム 大盛り魚介豚骨まぜそば", price:416.88, kcal:482, category:"冷凍食品", area:"全国", rating:4 },
  { id:10, name:"もち米もっちり 赤飯おこわおむすび", price:213.84, kcal:225, category:"おにぎり", area:"福島県、関東、甲信越、北陸、東海、近畿、中国、九州", rating:5 },
  { id:11, name:"ＢＩＧポークフランク", price:213.84, kcal:288, category:"ホットスナック", area:"北海道、東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州", rating:3 },
  { id:12, name:"ジューシー粗挽きソーセージ", price:162, kcal:191, category:"ホットスナック", area:"北海道、東北、関東、甲信越、北陸、東海、近畿、中国、四国、九州", rating:4 },
  { id:13, name:"揚げ鶏", price:250.56, kcal:175, category:"ホットスナック", area:"全国", rating:2 },
  { id:14, name:"７プレミアム銀座千疋屋 まるでクラウンメロン", price:321.84, kcal:107, category:"アイス", area:"栃木県、群馬県、埼玉県、千葉県、東京都", rating:5 },
  { id:15, name:"ＯＮＩＣＨＡ コーン茶 ６００ｍｌ", price:149.04, kcal:null, category:"飲料", area:"全国", rating:4 },
  { id:16, name:"７プレミアム 緑茶 １．５Ｌ", price:181.44, kcal:0, category:"飲料", area:"全国", rating:2 },
  { id:17, name:"７プレミアム 烏龍茶 １．５Ｌ", price:159.84, kcal:0, category:"飲料", area:"全国", rating:3 },
  { id:18, name:"７Ｐ アールグレイ 無糖 １．５Ｌ", price:159.84, kcal:0, category:"飲料", area:"全国", rating:3 },
  { id:19, name:"７プレミアム むぎ茶 １．５Ｌ", price:170.64, kcal:0, category:"飲料", area:"全国", rating:2 },
  { id:20, name:"７プレミアム 厚切りビーフジャーキー ３０ｇ", price:429.84, kcal:77, category:"おつまみ", area:"全国", rating:4 },
  { id:21, name:"セブンプレミアム 乾燥させた生ハム", price:213.84, kcal:35, category:"おつまみ", area:"全国", rating:4 },
  { id:22, name:"７プレミアム カシューナッツ", price:343.44, kcal:462, category:"おつまみ", area:"全国", rating:5 },
  { id:23, name:"７プレミアム 焼ほたて貝ひも １８ｇ", price:181.44, kcal:56, category:"おつまみ", area:"全国", rating:5 },
  { id:24, name:"７プレミアム ポップコーン 塩バター味 ７５ｇ", price:170.64, kcal:373, category:"菓子", area:"全国", rating:4 },
  { id:25, name:"７Ｐ 人生餃子監修 皿台湾 大盛り汁なし台湾ラーメン", price:494.64, kcal:522, category:"冷凍食品", area:"全国", rating:4 },
  { id:26, name:"７プレミアム スモークタン", price:278.64, kcal:147, category:"おつまみ", area:"全国", rating:4 },
  { id:27, name:"７プレミアム カルパス", price:127.44, kcal:303, category:"おつまみ", area:"全国", rating:4 },
  { id:28, name:"７プレミアム さきいか １６ｇ", price:213.84, kcal:46, category:"おつまみ", area:"全国", rating:3 },
  { id:29, name:"７プレミアム 厚切りポテト 石垣の塩味", price:278.64, kcal:561, category:"菓子", area:"全国", rating:3 },
  { id:30, name:"７Ｐ 厚切りポテト 贅沢のりしお味", price:278.64, kcal:546, category:"菓子", area:"全国", rating:4 },
  { id:31, name:"７プレミアム 厚切りポテト うま味ごま油味", price:278.64, kcal:548, category:"菓子", area:"全国", rating:4 },
  { id:32, name:"明治 ガルボ チョコ ポケットパック", price:195.48, kcal:null, category:"菓子", area:"全国", rating:1 },
  { id:33, name:"７プレミアム くだもの充実 みかん ２００ｇ", price:213.84, kcal:132, category:"デザート", area:"全国", rating:3 },
  { id:34, name:"７プレミアム 燻製もも生ハム", price:203.04, kcal:62, category:"おつまみ", area:"全国", rating:4 },
  { id:35, name:"７プレミアム 生ハムロース", price:203.04, kcal:67, category:"おつまみ", area:"全国", rating:4 },
  { id:36, name:"明治 ストロベリーチョコスティックパック", price:257.04, kcal:null, category:"菓子", area:"全国", rating:3 },
];

// LoLのトップのキャラデータ（2026年12月時点で調べた内容）
// type・difficulty: LoL公式サイトの表記
// strong: 有利な相手、weak: 不利な相手（U.GG パッチ26.24の勝率をもとに選んだ。
//   id 1〜8 はその8体の中から、id 9〜37 は37体全体の中から選んだ）
// tips: 立ち回りのコツ
let champion = [
  { id:1, name:"ダリウス", lane:"Top", type:"ファイター / タンク", difficulty:"低", strong:"ランブル", weak:"ヨリック", tips:"3レベのタイミングでロングトレードできるように、ファーストウェーブはプルウェーブにする" },
  { id:2, name:"ヨリック", lane:"Top", type:"ファイター / タンク", difficulty:"中", strong:"ダリウス", weak:"グウェン", tips:"霧の乙女が出るまでは、セーフティーにプレイする" },
  { id:3, name:"エイトロックス", lane:"Top", type:"ファイター", difficulty:"中", strong:"ランブル", weak:"ダリウス", tips:"強化AAをうまく使う。Eはむやみに前に使わない" },
  { id:4, name:"アンベッサ", lane:"Top", type:"ファイター / アサシン", difficulty:"高", strong:"グウェン", weak:"ランブル", tips:"スキルの間にオートアタックを挟む。ショートトレードがメインなので、引きながら戦う" },
  { id:5, name:"ランブル", lane:"Top", type:"ファイター / メイジ", difficulty:"高", strong:"アンベッサ", weak:"カミール", tips:"オールインするときは、ゲージを70%にしてからファイトする" },
  { id:6, name:"ジャックス", lane:"Top", type:"ファイター", difficulty:"中", strong:"ヨリック", weak:"ランブル", tips:"1コアができるまではおとなしくする" },
  { id:7, name:"カミール", lane:"Top", type:"ファイター / アサシン", difficulty:"中", strong:"ヨリック", weak:"ダリウス", tips:"スケールチャンピオンなので、序盤はセーフティーにプレイする" },
  { id:8, name:"グウェン", lane:"Top", type:"ファイター", difficulty:"中", strong:"ヨリック", weak:"アンベッサ", tips:"Qはできるだけ真ん中を当てるようにする" },
  { id:9, name:"ガレン", lane:"Top", type:"ファイター / タンク", difficulty:"中", strong:"カ・サンテ", weak:"ケイル", tips:"攻撃を受けずに待つと体力が回復するので、減ったら一度下がる" },
  { id:10, name:"マルファイト", lane:"Top", type:"タンク / メイジ", difficulty:"低", strong:"トリンダメア", weak:"ドクター・ムンド", tips:"しばらく攻撃を受けずにいて、岩のシールドを張り直してから戦う" },
  { id:11, name:"レネクトン", lane:"Top", type:"ファイター / タンク", difficulty:"低", strong:"リヴェン", weak:"イラオイ", tips:"フューリーを50以上ためてからWを使い、スタンの時間を長くする" },
  { id:12, name:"ジェイス", lane:"Top", type:"ファイター / マークスマン", difficulty:"中", strong:"ボリベア", weak:"マルファイト", tips:"キャノンモードのQをEのゲートに通して、遠くから強い一発を当てる" },
  { id:13, name:"ガングプランク", lane:"Top", type:"ファイター", difficulty:"高", strong:"シンジド", weak:"ケイル", tips:"Eの火薬樽を置いておき、相手が近づいたら攻撃して爆発させる" },
  { id:14, name:"セト", lane:"Top", type:"ファイター / タンク", difficulty:"低", strong:"イレリア", weak:"ケイル", tips:"ダメージを受けて闘魂をためてから、Wの中心を相手に当てる" },
  { id:15, name:"モルデカイザー", lane:"Top", type:"ファイター / メイジ", difficulty:"中", strong:"イラオイ", weak:"シンジド", tips:"攻撃を3回当ててオーラを出し、近くで戦い続ける" },
  { id:16, name:"フィオラ", lane:"Top", type:"ファイター / アサシン", difficulty:"低", strong:"カ・サンテ", weak:"マルファイト", tips:"相手の急所をねらって攻撃し、体力を回復しながら戦う" },
  { id:17, name:"イレリア", lane:"Top", type:"ファイター / アサシン", difficulty:"中", strong:"アンベッサ", weak:"クレッド", tips:"スキルを当ててスタックを最大までためてから、通常攻撃で殴り合う" },
  { id:18, name:"ボリベア", lane:"Top", type:"ファイター / タンク", difficulty:"低", strong:"ヨリック", weak:"ティーモ", tips:"同じ相手にWを2回当てて、追加ダメージを出しながら体力を回復する" },
  { id:19, name:"ナー", lane:"Top", type:"ファイター / タンク", difficulty:"高", strong:"トリンダメア", weak:"アーゴット", tips:"怒りのたまり具合を見て、メガナーに変身するときに合わせて戦う" },
  { id:20, name:"ザーヘン", lane:"Top", type:"ファイター", difficulty:"低", strong:"ジェイス", weak:"ティーモ", tips:"攻撃を当て続けてスタックを最大までため、攻撃力を上げて戦う" },
  { id:21, name:"カ・サンテ", lane:"Top", type:"タンク / ファイター", difficulty:"高", strong:"トランドル", weak:"ケイル", tips:"スキルを当ててマークを付け、次の通常攻撃で追加ダメージを出す" },
  { id:22, name:"ティーモ", lane:"Top", type:"マークスマン / メイジ", difficulty:"中", strong:"イラオイ", weak:"マルファイト", tips:"通常攻撃が主な相手には、Qで視界をうばってから攻撃する" },
  { id:23, name:"ドクター・ムンド", lane:"Top", type:"タンク / ファイター", difficulty:"中", strong:"ジェイス", weak:"グウェン", tips:"Qのノコギリを遠くから当てて、相手の足を遅くしながら体力を減らす" },
  { id:24, name:"オーン", lane:"Top", type:"タンク", difficulty:"中", strong:"ランブル", weak:"シェン", tips:"Eで壁などの地形にぶつかり、衝撃波で相手を打ち上げる" },
  { id:25, name:"オラフ", lane:"Top", type:"ファイター / タンク", difficulty:"低", strong:"リヴェン", weak:"クレッド", tips:"Qで投げた斧を拾って、すぐにもう一度投げる" },
  { id:26, name:"シェン", lane:"Top", type:"タンク", difficulty:"中", strong:"カ・サンテ", weak:"ザーヘン", tips:"通常攻撃が主な相手には、Wのフィールドの中で戦って攻撃を防ぐ" },
  { id:27, name:"ナサス", lane:"Top", type:"ファイター / タンク", difficulty:"中", strong:"トランドル", weak:"クレッド", tips:"Qで敵にとどめを刺し続けて、Qの威力をどんどん上げる" },
  { id:28, name:"リヴェン", lane:"Top", type:"ファイター / アサシン", difficulty:"高", strong:"カ・サンテ", weak:"ケネン", tips:"スキルの合間に通常攻撃をはさんで、追加ダメージを出す" },
  { id:29, name:"トリンダメア", lane:"Top", type:"ファイター / アサシン", difficulty:"中", strong:"アンベッサ", weak:"マルファイト", tips:"通常攻撃でフューリーをためて、クリティカルを出やすくする" },
  { id:30, name:"グラガス", lane:"Top", type:"ファイター / メイジ", difficulty:"中", strong:"グウェン", weak:"ヨリック", tips:"Qのタルは少し待ってから爆発させて、威力を上げる" },
  { id:31, name:"ケイル", lane:"Top", type:"マークスマン / メイジ", difficulty:"中", strong:"カ・サンテ", weak:"ナサス", tips:"レベルが上がるほど通常攻撃が強くなるので、序盤は無理をしない" },
  { id:32, name:"ケネン", lane:"Top", type:"メイジ", difficulty:"中", strong:"トランドル", weak:"ドクター・ムンド", tips:"スキルを3回当てて、相手をスタンさせる" },
  { id:33, name:"イラオイ", lane:"Top", type:"ファイター / タンク", difficulty:"中", strong:"レネクトン", weak:"ティーモ", tips:"触手の近くで戦い、Wで周りの触手にも一緒に攻撃させる" },
  { id:34, name:"シンジド", lane:"Top", type:"タンク / メイジ", difficulty:"中", strong:"ランブル", weak:"ケイル", tips:"Wの粘着剤の上にEで相手を投げて、動けなくする" },
  { id:35, name:"アーゴット", lane:"Top", type:"ファイター / タンク", difficulty:"高", strong:"シンジド", weak:"ケイル", tips:"ほかのスキルを先に当てて、Wの速射でその相手をねらう" },
  { id:36, name:"クレッド", lane:"Top", type:"ファイター", difficulty:"中", strong:"イレリア", weak:"シンジド", tips:"スカールから降ろされたら、攻撃して勇気をため、もう一度乗る" },
  { id:37, name:"トランドル", lane:"Top", type:"ファイター / タンク", difficulty:"中", strong:"イレリア", weak:"ケネン", tips:"Wの範囲の中で戦い、攻撃速度と移動速度を上げて殴り合う" },
];

// ---------- 3つのアプリで共通して使う関数 ----------

// 新しいデータの id を決める（最後のデータの id + 1。データが0件なら1）
// 「配列の長さ + 1」だと、削除したあとに同じ id が2つできることがある
function nextId(data) {
  if( data.length === 0 ) return 1;
  return data[data.length - 1].id + 1;
}

// フォームの文字列を数値にする。空欄のときは null にする
function toNumberOrNull(text) {
  if( text === "" ) return null;
  return Number( text );
}

// URLの番号のデータが配列にあるかを確かめる（あれば true、なければ false）
// URLは利用者が自由に書きかえられるので、番号を使う前に確かめる
// 確かめないと、エラー画面になったり、splice が別のデータを消したりする
function hasNumber(data, number) {
  for( let i = 0; i < data.length; i++ ) {
    if( number === String( i ) ) return true;
  }
  return false;
}

// ---------- サッカー選手管理（/player） ----------

// 一覧表示
app.get("/player", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render("player", { data: player });
});

// 追加画面の表示（/player/:number より前に書く）
app.get("/player/create", (req, res) => {
  res.redirect("/public/player_new.html");
});

// 追加
app.post("/player", (req, res) => {
  const newdata = {
    id: nextId( player ),
    name: req.body.name,
    team: req.body.team,
    position: req.body.position,
    number: Number( req.body.number ),
    foot: req.body.foot
  };
  player.push( newdata );
  // 再読み込みで二重に登録されないように、一覧へ移動させる
  res.redirect("/player");
});

// 詳細表示
app.get("/player/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( player, number ) ) {
    res.redirect("/player");
    return;
  }
  const detail = player[ number ];
  res.render("player_detail", { number: number, data: detail });
});

// 編集画面の表示
app.get("/player/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( player, number ) ) {
    res.redirect("/player");
    return;
  }
  const detail = player[ number ];
  res.render("player_edit", { number: number, data: detail });
});

// 更新
app.post("/player/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( player, number ) ) {
    res.redirect("/player");
    return;
  }
  player[ number ].name = req.body.name;
  player[ number ].team = req.body.team;
  player[ number ].position = req.body.position;
  player[ number ].number = Number( req.body.number );
  player[ number ].foot = req.body.foot;
  res.redirect("/player");
});

// 削除の確認画面の表示（ここではまだ消さない）
app.get("/player/confirm/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( player, number ) ) {
    res.redirect("/player");
    return;
  }
  const detail = player[ number ];
  res.render("player_confirm", { number: number, data: detail });
});

// 削除
app.get("/player/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( player, number ) ) {
    res.redirect("/player");
    return;
  }
  player.splice( number, 1 );
  res.redirect("/player");
});

// ---------- セブン‐イレブン商品管理（/7-11） ----------

// 一覧表示
app.get("/7-11", (req, res) => {
  res.render("seven", { data: seven });
});

// 追加画面の表示（/7-11/:number より前に書く）
app.get("/7-11/create", (req, res) => {
  res.redirect("/public/seven_new.html");
});

// 追加
app.post("/7-11", (req, res) => {
  const newdata = {
    id: nextId( seven ),
    name: req.body.name,
    price: Number( req.body.price ),
    kcal: toNumberOrNull( req.body.kcal ),
    category: req.body.category,
    area: req.body.area,
    rating: toNumberOrNull( req.body.rating )
  };
  seven.push( newdata );
  // 再読み込みで二重に登録されないように、一覧へ移動させる
  res.redirect("/7-11");
});

// 詳細表示
app.get("/7-11/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( seven, number ) ) {
    res.redirect("/7-11");
    return;
  }
  const detail = seven[ number ];
  res.render("seven_detail", { number: number, data: detail });
});

// 編集画面の表示
app.get("/7-11/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( seven, number ) ) {
    res.redirect("/7-11");
    return;
  }
  const detail = seven[ number ];
  res.render("seven_edit", { number: number, data: detail });
});

// 更新
app.post("/7-11/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( seven, number ) ) {
    res.redirect("/7-11");
    return;
  }
  seven[ number ].name = req.body.name;
  seven[ number ].price = Number( req.body.price );
  seven[ number ].kcal = toNumberOrNull( req.body.kcal );
  seven[ number ].category = req.body.category;
  seven[ number ].area = req.body.area;
  seven[ number ].rating = toNumberOrNull( req.body.rating );
  res.redirect("/7-11");
});

// 削除の確認画面の表示（ここではまだ消さない）
app.get("/7-11/confirm/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( seven, number ) ) {
    res.redirect("/7-11");
    return;
  }
  const detail = seven[ number ];
  res.render("seven_confirm", { number: number, data: detail });
});

// 削除
app.get("/7-11/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( seven, number ) ) {
    res.redirect("/7-11");
    return;
  }
  seven.splice( number, 1 );
  res.redirect("/7-11");
});

// ---------- LoLキャラ管理（/champion） ----------

// 一覧表示
app.get("/champion", (req, res) => {
  res.render("champion", { data: champion });
});

// 追加画面の表示（/champion/:number より前に書く）
app.get("/champion/create", (req, res) => {
  res.redirect("/public/champion_new.html");
});

// 追加
app.post("/champion", (req, res) => {
  const newdata = {
    id: nextId( champion ),
    name: req.body.name,
    lane: req.body.lane,
    type: req.body.type,
    difficulty: req.body.difficulty,
    strong: req.body.strong,
    weak: req.body.weak,
    tips: req.body.tips
  };
  champion.push( newdata );
  // 再読み込みで二重に登録されないように、一覧へ移動させる
  res.redirect("/champion");
});

// 詳細表示
app.get("/champion/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( champion, number ) ) {
    res.redirect("/champion");
    return;
  }
  const detail = champion[ number ];
  res.render("champion_detail", { number: number, data: detail });
});

// 編集画面の表示
app.get("/champion/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( champion, number ) ) {
    res.redirect("/champion");
    return;
  }
  const detail = champion[ number ];
  res.render("champion_edit", { number: number, data: detail });
});

// 更新
app.post("/champion/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( champion, number ) ) {
    res.redirect("/champion");
    return;
  }
  champion[ number ].name = req.body.name;
  champion[ number ].lane = req.body.lane;
  champion[ number ].type = req.body.type;
  champion[ number ].difficulty = req.body.difficulty;
  champion[ number ].strong = req.body.strong;
  champion[ number ].weak = req.body.weak;
  champion[ number ].tips = req.body.tips;
  res.redirect("/champion");
});

// 削除の確認画面の表示（ここではまだ消さない）
app.get("/champion/confirm/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( champion, number ) ) {
    res.redirect("/champion");
    return;
  }
  const detail = champion[ number ];
  res.render("champion_confirm", { number: number, data: detail });
});

// 削除
app.get("/champion/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( champion, number ) ) {
    res.redirect("/champion");
    return;
  }
  champion.splice( number, 1 );
  res.redirect("/champion");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
