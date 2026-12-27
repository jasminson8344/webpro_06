const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

// 第9回のデータ（乗り換え線・乗降客数・東京駅からの距離を増やしたもの）
// 第9回の7駅に残りの11駅を足して全18駅にした
// passengers はJR東日本「各駅の乗車人員 2023年度」の1日平均（乗った人だけの数）
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE03", name:"越中島駅", change:"", passengers:5221, distance:2.8 },
  { id:4, code:"JE04", name:"潮見駅", change:"", passengers:14834, distance:5.4 },
  { id:5, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:6, code:"JE06", name:"葛西臨海公園駅", change:"", passengers:13646, distance:10.6 },
  { id:7, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:8, code:"JE08", name:"新浦安駅", change:"", passengers:50380, distance:16.1 },
  { id:9, code:"JE09", name:"市川塩浜駅", change:"", passengers:7720, distance:18.2 },
  { id:10, code:"JE10", name:"二俣新町駅", change:"", passengers:5095, distance:22.6 },
  { id:11, code:"JE11", name:"南船橋駅", change:"", passengers:21678, distance:26.0 },
  { id:12, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:13, code:"JE13", name:"幕張豊砂駅", change:"", passengers:5830, distance:30.0 },
  { id:14, code:"JE14", name:"海浜幕張駅", change:"", passengers:55196, distance:31.7 },
  { id:15, code:"JE15", name:"検見川浜駅", change:"", passengers:14469, distance:33.7 },
  { id:16, code:"JE16", name:"稲毛海岸駅", change:"", passengers:19590, distance:35.3 },
  { id:17, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:18, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

// フォームの入力を受け取り、駅データを追加する
app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push(newdata);
  // 一覧で登録結果を確認する。続けて入力する場合は下の行を使う。
  // res.redirect('/public/keiyo_add.html');
  res.render('db1', { data: station });
});

// ---------- 京葉線データベースアプリ（/keiyo2） 第9回・第10回 ----------

// 新しいデータの id を決める（最後のデータの id + 1。データが0件なら1）
function nextId(data) {
  if( data.length === 0 ) return 1;
  return data[data.length - 1].id + 1;
}

// URLの番号のデータが配列にあるかを確かめる（あれば true、なければ false）
function hasNumber(data, number) {
  for( let i = 0; i < data.length; i++ ) {
    if( number === String( i ) ) return true;
  }
  return false;
}

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', { data: station2 });
});

// 追加画面の表示（/keiyo2/:number より前に書く）
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// 追加
app.post("/keiyo2", (req, res) => {
  const newdata = {
    id: nextId( station2 ),
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number( req.body.passengers ),
    distance: Number( req.body.distance )
  };
  station2.push( newdata );
  // 再読み込みで二重に登録されないように、一覧へ移動させる
  res.redirect('/keiyo2');
});

// 詳細表示
app.get("/keiyo2/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( station2, number ) ) {
    res.redirect('/keiyo2');
    return;
  }
  const detail = station2[ number ];
  res.render('keiyo2_detail', { number: number, data: detail });
});

// 編集画面の表示
app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( station2, number ) ) {
    res.redirect('/keiyo2');
    return;
  }
  const detail = station2[ number ];
  res.render('keiyo2_edit', { number: number, data: detail });
});

// 更新
app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( station2, number ) ) {
    res.redirect('/keiyo2');
    return;
  }
  station2[ number ].code = req.body.code;
  station2[ number ].name = req.body.name;
  station2[ number ].change = req.body.change;
  station2[ number ].passengers = Number( req.body.passengers );
  station2[ number ].distance = Number( req.body.distance );
  res.redirect('/keiyo2');
});

// 削除の確認画面の表示（ここではまだ消さない）
app.get("/keiyo2/confirm/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( station2, number ) ) {
    res.redirect('/keiyo2');
    return;
  }
  const detail = station2[ number ];
  res.render('keiyo2_confirm', { number: number, data: detail });
});

// 削除
app.get("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasNumber( station2, number ) ) {
    res.redirect('/keiyo2');
    return;
  }
  station2.splice( number, 1 );
  res.redirect('/keiyo2');
});

// ---------- ここまで /keiyo2 ----------

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
