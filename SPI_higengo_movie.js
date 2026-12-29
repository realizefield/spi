/* SPI非言語　ポップ動画解説（SPI_higengo_step.html 用） */
(()=>{
const HAS_VOICE=true;                /* 音声：voice/suiron/ */
const DIR="voice/higengo/";
/* 1パターン5場面：問題 → ステップ1 → 2 → 3 → 答え */
const N={"zuhyo":["図表の問題です。数字は多いですが、使うのはほんの一部です。",
"まず、バスの行と、社員数の表だけを抜き出しましょう。",
"支店の割合を、会社全体に対する割合に直します。かけ算を使います。",
"もとになる全体がそろったので、3つの支店の割合を足します。",
"答えは19パーセントです。単純に平均しないように気をつけましょう。"],
"shugo":["集合の問題です。丸を2つ重ねた、ベン図をかいて考えます。",
"真ん中の、両方飼っている20人から書き入れます。",
"丸の中の人数をまとめます。重なりは1回だけ数えます。",
"全体の200人から、丸の中の人数を引きます。",
"答えは95人です。両方の人を2回引かないようにしましょう。"],
"junretsu":["カードを3枚並べて、偶数を作る問題です。",
"条件のきびしい、一の位から決めます。",
"残りの百の位と、十の位の入れ方を順に考えます。",
"それぞれの通り数を、かけ算でまとめます。",
"答えは24通りです。"],
"kumi":["少なくとも1人、という言葉が出てくる組み合わせの問題です。",
"反対の場合を考えると、ずっと楽になります。",
"まずは、9人から3人を選ぶ、全部の選び方を求めます。",
"全体から、反対の場合を引きます。",
"答えは74通りです。"],
"kakuritsu":["くじを2人が順に引く、確率の問題です。",
"どちらか1人だけが当たる場面を、書き出します。",
"1つ目の場面です。引いたくじは戻さないので、残りの本数に注意します。",
"2つの場面の確率を、足し合わせます。",
"答えは15分の7です。場面が2つあることを忘れないようにしましょう。"],
"waribiki":["団体料金の問題です。全員が割引になるわけではありません。",
"30人までと、30人を超えた分に分けます。",
"割引されたあとの、1人分の料金を求めます。",
"2つの料金をそれぞれ計算して、合計します。",
"答えは36000円です。"],
"soneki":["仕入れ値を求める、損益算の問題です。",
"仕入れ値をエックス円として、定価を式で表します。",
"定価の1割引の、売値を式で表します。",
"売値から仕入れ値を引いたものが、利益の340円です。",
"仕入れ値は2000円です。"],
"bunkatsu":["3回に分けて支払う問題です。総額を1とおいて考えます。",
"1回目を払ったあとの、残額を出します。",
"2回目は、残額の8分の3です。総額に対する割合に直します。",
"総額の1から、1回目と2回目の分を引きます。",
"答えは2分の1です。"],
"shigoto":["2人の仕事の問題です。全体の仕事量を、数で決めましょう。",
"全体を24とすると、1日分がわかります。",
"Pが1人で働いた3日分を、全体から引きます。",
"残りの仕事を、2人の1日分で割ります。",
"答えは6日間です。聞かれているのは、2人で働いた日数です。"],
"hayasa":["バスの速さの問題です。単位に気をつけて解きましょう。",
"行きにかかった45分を、時間の単位に直します。",
"距離を時間で割って、行きの時速を出します。",
"帰りの時間を求めて、分に直します。",
"答えは40分です。"],
"oitsuki":["兄が弟を追いかける、追いつきの問題です。",
"兄が出発するときに、弟が何キロ先にいるかを出します。",
"同じ向きに進むので、速さの差の分だけ近づきます。",
"2人の差を、1時間に縮まる距離で割ります。",
"答えは10分後です。"],
"wariai":["男女の割合の問題です。全体を100人と考えましょう。",
"男性と女性の人数を出します。",
"表にまとめると、全体の様子がよくわかります。",
"何を、もとになる全体にするかを確かめて、割ります。",
"答えは60パーセントです。"],
"seisan":["3人で代金を分ける、精算の問題です。",
"合計を3人で割って、1人分の負担額を出します。",
"払った額と、1人分との差を調べます。",
"誰にいくら渡すかを決めて、確かめます。",
"Pに2100円、Qに300円を支払います。"],
"shiryo":["料金のきまりを読み取る問題です。アからウまで、1つずつ確かめます。",
"まずアです。3時間を超えた分は、半額になります。",
"次はイです。会員の割引が使える曜日を確認しましょう。",
"最後にウです。平日の会員なので、割引を考えます。",
"一致するのは、アとウです。"],
"chobun":["長い文章から数字を拾う問題です。先に設問を読みましょう。",
"必要なのは、2024年度の児童書と、全体の冊数です。",
"5パーセント増えた、2024年度の全体を計算します。",
"児童書の冊数を、全体の冊数で割ります。",
"答えは、約36パーセントです。"],
"seisuu":["割ると余りが出る整数を、推測する問題です。",
"あといくつあれば割り切れるかを考えます。",
"2を足すと、6と8の公倍数になります。",
"2けたの中で、いちばん大きいものを選びます。",
"答えは94です。"],
"ryoiki":["グラフの領域の中で、合計金額がいちばん高い点を探します。",
"条件を、不等式に直します。",
"境界線が、どの条件にあたるかを確かめます。",
"点の座標を読んで、金額を比べます。",
"いちばん高くなるのは、点ロです。"],
"nagare":["業者の間の、商品の流れを式にする問題です。",
"商品が合流する、業者Rを先に式にします。",
"矢印をたどって、Sの式を作ります。",
"具体的な数を入れて、確かめます。",
"正しいのは、イとウです。"],
"fn":["月会費が、年ごとに増えていく式の問題です。",
"nに1を入れて、1年後の月会費を求めます。",
"1年後の金額を使って、2年後を考えます。",
"同じ手順で、3年後を求めます。",
"答えは1600円です。"],
"sochi":["0と1の信号が、装置を通る問題です。",
"2つの装置のルールを、短く書きかえます。",
"アの信号を、左から順に書き込みます。",
"イとウも、同じように調べます。",
"Tが1になるのは、イだけです。"]};
const OK="正解です。その調子！",NG="おしい！もう一度考えてみましょう。";

const css=`
.mvbtn{display:block;width:100%;min-height:56px;margin:4px 0 14px;border:3px solid #2a1f24;border-radius:16px;background:#ffe45c;color:#2a1f24;font-weight:800;font-size:19px;box-shadow:5px 5px 0 var(--pink)}
.mvbtn:active{transform:translate(3px,3px);box-shadow:2px 2px 0 var(--pink)}
dialog.mv{width:min(900px,100vw);max-width:100vw;height:min(720px,100dvh);max-height:100dvh;padding:0;border:4px solid var(--pink);border-radius:20px;background:var(--bg);color:var(--ink)}
@media(max-width:600px){dialog.mv{height:100dvh;border-radius:0}}
dialog.mv[open]{display:flex;flex-direction:column}
dialog.mv::backdrop{background:rgba(20,8,14,.75)}
.mvhd{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--pink);color:#fff;font-weight:800}
.mvhd span{flex:1}
.mvhd button,.mvctl button{min-height:44px;min-width:44px;padding:4px 12px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font-weight:700}
.mvdots{display:flex;gap:5px;padding:8px 12px 0}
.mvdots button{flex:1;height:24px;border:0;background:linear-gradient(var(--line),var(--line)) center/100% 8px no-repeat;padding:0}
.mvdots button[aria-current=true],.mvdots button.past{background-image:linear-gradient(var(--pink),var(--pink))}
.mvstage{flex:1;overflow:auto;padding:12px 16px;background:radial-gradient(var(--pinkbg) 2px,transparent 2.5px) 0 0/22px 22px}
.mvtitle{display:inline-block;background:#ffe45c;color:#2a1f24;font-size:21px;font-weight:800;padding:6px 16px;border-radius:10px;transform:rotate(-2deg);box-shadow:4px 4px 0 var(--pink);margin-bottom:12px}
.mvbody{background:var(--panel);border:2px solid var(--line);border-radius:16px;padding:12px 14px;overflow-x:auto}
.mvin{opacity:0}.mvin.on{opacity:1;animation:mvpop .45s cubic-bezier(.3,1.7,.5,1)}
@keyframes mvpop{from{opacity:0;transform:scale(.6) rotate(-3deg)}to{opacity:1;transform:none}}
.mvq{margin-top:14px;padding:12px;border:3px dashed var(--teal);border-radius:16px;background:var(--panel)}
.mvq p{margin:0 0 8px;font-weight:700;font-size:18px}
.mvtalk{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-top:2px solid var(--line);background:var(--panel)}
.mvtalk.talking .mvsub{box-shadow:4px 4px 0 #ffe45c}
.mvsub{flex:1;border:2px solid var(--pink);border-radius:14px;padding:8px 12px;font-weight:700;min-height:84px;max-height:130px;overflow:auto}
.mvsub small{display:block;color:var(--pink)}
.mvctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px}
.mvctl .main{background:var(--pink);border-color:var(--pink);color:#fff;min-width:130px}
.mvfx{position:fixed;top:-20px;width:10px;height:16px;pointer-events:none;animation:mvfall 1.4s ease-in forwards}
@keyframes mvfall{to{transform:translateY(100vh) rotate(720deg)}}
@media(prefers-reduced-motion:reduce){.mvin.on{animation:none}.mvfx{display:none}}
`;
document.head.insertAdjacentHTML("beforeend",`<style>${css}</style>`);
const d=document.createElement("dialog");d.className="mv";
d.innerHTML=`<div class="mvhd"><span></span><button data-m="close" aria-label="閉じる">✕ とじる</button></div>
<div class="mvdots"></div><div class="mvstage"></div>
<div class="mvtalk"><div class="mvsub" aria-live="polite"><small>四国めたん</small><span></span></div></div>
<div class="mvctl"><button data-m="prev">◀ 前へ</button><button data-m="play" class="main"></button><button data-m="next">次へ ▶</button><button data-m="speed">速さ 1.0</button></div>`;
document.body.append(d);
const q=s=>d.querySelector(s),stage=q(".mvstage"),talk=q(".mvtalk"),sub=q(".mvsub span"),playBtn=q('[data-m=play]');
const audio=new Audio();
let p,i=0,playing=false,waiting=false,speed=1,timers=[],run=0;

const clear=()=>{run++;timers.forEach(clearTimeout);timers=[];audio.onended=audio.onerror=null;audio.pause();talk.classList.remove("talking")};
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const label=()=>playBtn.textContent=waiting?"答えをタップ":playing?"⏸ 一時停止":i===4?"↻ もう一度":"▶ 再生";

function speak(text,file,done){
 const me=run;sub.textContent=text;talk.classList.add("talking");
 const end=()=>{if(me!==run)return;talk.classList.remove("talking");done&&done()};
 const byTime=()=>later(end,(text.length*170+900)/speed);
 if(!HAS_VOICE)return byTime();
 audio.src=(file==="ok"||file==="ng"?"voice/suiron/":DIR)+file+".mp3";audio.playbackRate=speed;audio.onended=end;
 audio.play().catch(()=>{if(me===run)byTime()});
}
function scene(){
 const titles=["今日の問題","ステップ1　"+p.steps[0].t,"ステップ2　"+p.steps[1].t,"ステップ3　"+p.steps[2].t,"答え"];
 const st=p.steps[i-1];
 const body=i===0?p.prob:i===4?`<p class="mvtitle">${p.choices[p.ans]}</p><p>${p.end}</p><ol>${p.imp.map(x=>`<li>${x}</li>`).join("")}</ol>`:`<span class="pop">${st.pop}</span>${st.b}`;
 stage.innerHTML=`<div class="mvtitle">${titles[i]}</div><div class="mvbody">${body}</div>`;
 stage.scrollTop=0;
 d.querySelectorAll(".mvdots button").forEach((b,k)=>{b.setAttribute("aria-current",k===i);b.classList.toggle("past",k<i)});
}
function start(){
 clear();waiting=false;scene();label();
 const items=[...stage.querySelectorAll(".mvbody>*, .mvbody li, .mvbody tr, .mvbody .slots span, .mvbody .bar")];
 items.forEach(e=>e.classList.add("mvin"));
 if(!playing){items.forEach(e=>e.classList.add("on"));sub.textContent=N[p.id][i];return}
 const gap=Math.min(350,2600/Math.max(items.length,1))/speed;
 items.forEach((e,k)=>later(()=>e.classList.add("on"),250+k*gap));
 speak(N[p.id][i],p.id+"_"+i,()=>{
  if(i>=1&&i<=3)return ask();
  if(i<4)later(()=>{i++;start()},900);else{playing=false;label()}
 });
}
function ask(){
 const st=p.steps[i-1];waiting=true;label();
 stage.insertAdjacentHTML("beforeend",`<div class="mvq"><p>きみの番！　${st.q}</p><div class="ch">${st.o.map((o,j)=>`<button data-m="ans" data-j="${j}">${o}</button>`).join("")}</div><div class="fb" aria-live="polite"></div></div>`);
 stage.lastElementChild.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function confetti(){for(let k=0;k<36;k++){const e=document.createElement("i");e.className="mvfx";e.style.cssText=`left:${Math.random()*100}%;background:${["#e4417e","#ffe45c","#4fd1c5","#7aa8ff"][k%4]};animation-delay:${Math.random()*.3}s`;d.append(e);setTimeout(()=>e.remove(),1900)}}
function answer(b){
 if(!waiting)return;
 const st=p.steps[i-1],j=+b.dataset.j,fb=stage.querySelector(".mvq .fb");
 clear();
 if(j!==st.a){b.classList.add("bad");fb.className="fb bad";fb.textContent=st.ng;return speak(NG,"ng")}
 waiting=false;playing=true;label();b.classList.add("good");fb.className="fb good";fb.textContent=st.ok;confetti();
 speak(OK,"ok",()=>later(()=>{i++;start()},1600));
}
function open(id){
 p=window.HIGENGO_P.find(x=>x.id===id);i=0;playing=true;
 q(".mvhd span").textContent="▶ 動画解説　"+p.name;
 q(".mvdots").innerHTML=[0,1,2,3,4].map(k=>`<button data-m="go" data-k="${k}" aria-label="場面${k+1}"></button>`).join("");
 d.showModal();start();
}
d.addEventListener("close",()=>{clear();playing=false});
document.addEventListener("click",e=>{
 const o=e.target.closest("[data-movie]");if(o)return open(o.dataset.movie);
 const b=e.target.closest("[data-m]");if(!b)return;
 const m=b.dataset.m;
 if(m==="close")d.close();
 else if(m==="prev"){i=Math.max(0,i-1);start()}
 else if(m==="next"){i=Math.min(4,i+1);start()}
 else if(m==="go"){i=+b.dataset.k;start()}
 else if(m==="ans")answer(b);
 else if(m==="speed"){speed=speed===1?1.25:speed===1.25?0.8:1;b.textContent="速さ "+speed.toFixed(speed===1?1:2);audio.playbackRate=speed}
 else if(m==="play"){
  if(waiting)return stage.querySelector(".mvq").scrollIntoView({behavior:"smooth"});
  if(playing){playing=false;clear();stage.querySelectorAll(".mvin").forEach(x=>x.classList.add("on"));label()}
  else{if(i===4)i=0;playing=true;start()}
 }
});
window.HIGENGO_SCRIPT={N,OK,NG};
})();
