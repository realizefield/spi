/* SPI推論　ポップ動画解説（SPI_suiron_step.html 用） */
(()=>{
const HAS_VOICE=true;                /* 音声：voice/suiron/ */
const DIR="voice/suiron/";
/* 1パターン5場面：問題 → ステップ1 → 2 → 3 → 答え */
const N={
jun:["5人の順位を決める問題です。わかっていることは3つ。さっそく手順で解いていきましょう。",
"まずは5つの枠を書きます。順位が決まっているBを、3位に入れましょう。",
"DはAのすぐ後です。AとDは2人で1つのブロックにして、入る場所を探します。",
"最後に、AはCより先、という条件で確かめます。合わない案は消しましょう。",
"どの場合でも正しいのは、Aは1位、だけです。答えは、アだけです。"],
ichi:["5つの席に5人が座る問題です。間に2人、という言葉に注目しましょう。",
"Rは3番の席です。間に2人いるということは、番号の差がいくつになるでしょうか。",
"PとQは、左右を入れ替えた場合も忘れずに、全部書き出します。",
"SはQのすぐ右です。この条件で、合わない案を消していきます。",
"残った2通りの両方で正しいのは、TはPの隣、だけです。答えは、アだけです。"],
uchi:["合わせて8個の買い物です。条件を式に直すと、ぐっと考えやすくなります。",
"3つの条件を式にします。どれも1個以上、というところに気をつけてください。",
"サラダの個数で場合分けをして、おにぎりとパンの組を全部書き出します。",
"ならば、の文は、反例が1つでもあれば、必ず正しいとは言えません。",
"どの行でも成り立つのはウだけです。答えは、ウだけです。"],
taisen:["4チームの総当たり戦です。対戦の問題は、表を書くのが一番の近道です。",
"対戦表を書きます。1つの試合で、2つのマスが埋まります。",
"わかっている勝ち負けを書き込みます。まだ決まっていない試合を見つけましょう。",
"残った2試合を場合分けして、BとDの勝ち数が同じになる行を探します。",
"Dが勝った相手は、AとCです。"],
seigo:["赤玉と白玉の発言の問題です。発言を同じものさしにそろえるのがコツです。",
"すべての発言を、赤玉の個数に言いかえます。",
"範囲を帯にして並べます。目で見ると、重なり方がすぐわかります。",
"前の発言の範囲が、後ろの発言の範囲にすっぽり入れば、正しい推論です。",
"正しいのは、アとイです。ウには、赤玉6個という反例があります。"],
heikin:["3人のテストの平均の問題です。平均を見たら、合計に直しましょう。",
"平均かける人数で、合計を出します。",
"3人の合計から、PとQの合計を引くと、Rの点数がわかります。",
"PとQは、合計と差がわかっています。差を引いて、2で割りましょう。",
"Pの点数は、60点です。3人の平均が70点になるか、検算もしておきましょう。"],
seisu:["りんごとみかんの買い物です。個数は必ず整数、というのが大きなヒントです。",
"代金を式にして、両辺を10で割り、数を小さくします。",
"値段の高いりんごを、1個、2個と順番に試して表を作ります。",
"5の倍数は、一の位が0か5です。これで候補がすぐに見つかります。",
"りんご4個とみかん4個。合わせて8個が答えです。"],
wari:["昨年と今年の生徒数の問題です。わからない数はエックスと置きます。",
"昨年の男子をエックス人とします。女子はどう表せるでしょうか。",
"増えた分と減った分だけを使って、式を作ります。",
"式を計算します。出た答えは、問題の条件に戻して検算しましょう。",
"昨年の男子は、120人です。"],
jouken:["アとイ、どちらの情報があれば年齢がわかるか、という問題です。",
"まず、アだけで考えます。イのことは、いったん忘れてください。",
"次はイだけです。答えが1つに決まるかどうかを確かめます。",
"アだけ、イだけの結果を並べて、選択肢に当てはめます。",
"答えは、アだけでわかるが、イだけではわからない、です。"]
};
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
 audio.src=DIR+file+".mp3";audio.playbackRate=speed;audio.onended=end;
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
 p=window.SUIRON_P.find(x=>x.id===id);i=0;playing=true;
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
window.SUIRON_SCRIPT={N,OK,NG};
})();
