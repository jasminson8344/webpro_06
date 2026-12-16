"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 英単語帳のデータ
let vocab = [
  { id:1, word:"linguistics", meaning:"言語学", part:"名詞",
    example:"I studied linguistics in college, but that doesn't mean I'm fluent in a second language.",
    derivatives:"linguistically（副詞）, linguistic（形容詞）, linguist（名詞）" },
  { id:2, word:"scientific", meaning:"科学的な、科学の", part:"形容詞",
    example:"I know it doesn't sound very scientific, but I feel that five minutes of exercise a day is more than enough.",
    derivatives:"scientifically（副詞）, science（名詞）, scientist（名詞）" },
  { id:3, word:"inquiry", meaning:"調査；質問、問い合わせ", part:"名詞",
    example:"I think there should be a thorough inquiry into those shady restaurants downtown.",
    derivatives:"inquire（動詞）" },
  { id:4, word:"language", meaning:"言語、言葉遣い；（特定の国や地域の）言語", part:"名詞",
    example:"I'm always so impressed by people who speak more than one language.",
    derivatives:"" },
  { id:5, word:"form", meaning:"（表現の）形式；形、形状；記入用紙；形を成す、形成する", part:"名詞・動詞",
    example:"Could you please fill out this application form?",
    derivatives:"formation（名詞）" },
  { id:6, word:"meaning", meaning:"意味；（人生などの）意義", part:"名詞",
    example:"I love this artist's work because it has so much meaning, but in a really subtle way.",
    derivatives:"mean（動詞）" },
  { id:7, word:"context", meaning:"文脈、状況、背景、コンテクスト", part:"名詞",
    example:"Can you give me some context behind why you suddenly want a new phone?",
    derivatives:"contextual（形容詞）, contextually（副詞）" },
];

// 一覧表示
app.get("/vocab", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render("vocab", { data: vocab });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
