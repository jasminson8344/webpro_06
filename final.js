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
];

// 一覧表示
app.get("/player", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render("player", { data: player });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
