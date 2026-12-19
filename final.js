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

// 一覧表示
app.get("/player", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render("player", { data: player });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
