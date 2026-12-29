/* SPI全単元共通　四国めたんのポップ動画解説。台本は movie/<講座>.js の window.SPI_MOVIE */
(()=>{
const M=window.SPI_MOVIE, page=location.pathname.split("/").pop().replace(/\.html$/,"");
const D=M&&M.pages[page]; if(!D)return;
/* D.ex: 例題欄のないページは最初の解説ボックスのidで指定。D.blocks: ページに解説がない場合は台本側で持つ */
const first=D.ex&&document.getElementById(D.ex);
const label0=D.blocks?document.querySelector(".summary-grid"):first||document.querySelector(".clabel.ex"); if(!label0)return;
/* 最初の例題を読み取る */
let prob=[],exps=[],anchor=null;
if(D.blocks){
 const mk=(h,c)=>{const e=document.createElement("div");e.className=c;e.innerHTML=h;return e};
 prob=[mk(D.prob,"q-text")];exps=D.blocks.map(h=>mk(h,"exp-box"));
}else if(first){
 const q0=D.ex.startsWith("exA")?first.closest(".card").querySelector(".q-text"):first.previousElementSibling;
 prob=[q0];anchor=q0;
 exps=[...first.parentNode.children].filter(n=>n.id.startsWith(D.ex.slice(0,-1))&&n.matches(".exp-box"));
}else{
for(let n=label0.nextElementSibling;n&&!n.classList.contains("clabel")&&!n.classList.contains("prob-divider");n=n.nextElementSibling){
 if(n.matches(".exp-box"))exps.push(n);
 else if(n.querySelector(".exp-box"))exps.push(...n.querySelectorAll(".exp-box"));
 else if(!exps.length&&!n.matches(".reveal-btn")&&!n.querySelector("button"))prob.push(n);
}
}
const copy=n=>{const c=n.cloneNode(true);c.removeAttribute("id");c.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));c.classList.add("mvshow");return c.outerHTML};
const groups=D.g||(exps.length===3?[[0],[1],[2]]:exps.length===4?[[0],[1],[2,3]]:[[0,1],[2],[3,4]]);
const lines=D.n, OK="正解です。その調子！",NG="おしい！もう一度考えてみましょう。";
const DIR=M.dir, HAS_VOICE=M.voice;
const p={name:D.name||label0.textContent.trim(),prob:prob.map(copy).join(""),answer:D.answer,
 steps:D.q.map((x,k)=>({t:x[0],q:x[1],o:x[2],a:x[3],ok:x[4],ng:x[5],b:groups[k].map(j=>copy(exps[j])).join("")}))};
const open0=document.createElement("button");open0.className="mvbtn";open0.dataset.movie=page;open0.textContent="▶ 動画で解説を見る（四国めたん）";
if(anchor)anchor.before(open0);else if(D.blocks)label0.before(open0);else label0.after(open0);
const css=`
dialog.mv{--bg:#fffafc;--ink:#2a1f24;--panel:#fff;--pink:#e4417e;--line:#eed3de;--pinkbg:#fde7ef;--teal:#0d9478;line-height:1.8;font-family:"Noto Sans JP",sans-serif}
.mvbtn{--pink:#e4417e;cursor:pointer}
.mvstage .mvshow{display:block!important;opacity:1}
.mvstage .mvshow.mvin{opacity:0}.mvstage .mvshow.mvin.on{opacity:1}
.mvstage svg{max-width:100%;height:auto}
.mvq .mvch{display:flex;background:none;border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}
.mvq .mvch button{width:100%;padding:6px 10px;margin:0;min-height:48px;border:2px solid var(--line);border-radius:12px;background:var(--panel);color:var(--ink);font-size:17px;font-weight:700;cursor:pointer}
.mvq .mvch button.good{background:#d9f5ea;border-color:#0d9478}.mvq .mvch button.bad{background:#fde0e0;border-color:#c0392b}
.mvq .fb{margin-top:8px;font-weight:700}.mvq .fb.good{color:#0d9478}.mvq .fb.bad{color:#c0392b}
.mvdl{font-size:24px;font-weight:800;text-align:center;padding:10px}
@media print{.mvbtn{display:none}}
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
let i=0,playing=false,waiting=false,speed=1,timers=[],run=0;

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
 const titles=["今日の問題",...p.steps.map((x,k)=>"ステップ"+(k+1)+"　"+x.t),"答え"];
 const body=i===0?p.prob:i===4?`<p class="mvdl">${p.answer}</p>`:p.steps[i-1].b;
 stage.innerHTML=`<div class="mvtitle">${titles[i]}</div><div class="mvbody">${body}</div>`;
 stage.scrollTop=0;
 d.querySelectorAll(".mvdots button").forEach((b,k)=>{b.setAttribute("aria-current",k===i);b.classList.toggle("past",k<i)});
}
function start(){
 clear();waiting=false;scene();label();
 const items=[...stage.querySelectorAll(".mvbody>*")];
 items.forEach(e=>e.classList.add("mvin"));
 if(!playing){items.forEach(e=>e.classList.add("on"));sub.textContent=lines[i];return}
 const gap=Math.min(350,2600/Math.max(items.length,1))/speed;
 items.forEach((e,k)=>later(()=>e.classList.add("on"),250+k*gap));
 speak(lines[i],page.replace(/^SPI_/,"")+"_"+i,()=>{
  if(i>=1&&i<=3)return ask();
  if(i<4)later(()=>{i++;start()},900);else{playing=false;label()}
 });
}
function ask(){
 const st=p.steps[i-1];waiting=true;label();
 stage.insertAdjacentHTML("beforeend",`<div class="mvq"><p>きみの番！　${st.q}</p><div class="mvch">${st.o.map((o,j)=>`<button data-m="ans" data-j="${j}">${o}</button>`).join("")}</div><div class="fb" aria-live="polite"></div></div>`);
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
 i=0;playing=true;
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
})();
