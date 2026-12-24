
"use strict";
(function(){
try{
var TIME_MUL=24;
var DECAY={hunger:1.1,mood:0.7,energy:0.45,clean:0.55}; /* hatake-playfix13 */
var BASE_BG="img/hatake-room-bg.txt";
var BG_ART={"uchichin-ss3":"img/hatake-bg2-uchichin-ss3.txt","kaeruchan-awakened":"img/hatake-bg2-kaeruchan-awakened.txt",
 "earth1995-developer":"img/hatake-bg2-earth1995-developer.txt","neo":"img/hatake-bg2-neo.txt","god-developer":"img/hatake-bg2-god-developer.txt"};
var GIF_ART={"uchichin-ss3":"img/hatake-cut-uchichin-ss3.txt?v=20261216xr1","kaeruchan-awakened":"img/hatake-cut-kaeruchan-awakened.txt?v=20261216kaeru3",
 "earth1995-developer":"img/hatake-cut-earth1995-developer.txt?v=20261216xr1","neo":"img/hatake-cut-neo.txt?v=20261216xr1","god-developer":"img/hatake-cut-god-developer.txt?v=20261216xr1"};
var CUT_ART={"uchichin":"img/hatake-cut-uchichin.txt?v=20261216lr1","kaeruchan":"img/hatake-cut-kaeruchan.txt?v=20261216lr1","god":"img/hatake-cut-god.txt?v=20261216lr1",
 "cat-eden":"img/hatake-cut-cat-eden.txt?v=20261216lr1","the-dev":"img/hatake-cut-the-dev.txt?v=20261216lr2","pien":"img/hatake-cut-pien.txt?v=20261216lr3","frog-true":"img/hatake-cut-frog-true.txt?v=20261216lr3","michael":"img/hatake-cut-michael.txt?v=20261216lr3","tamura-eternity":"img/hatake-cut-tamura-eternity.txt?v=20261216lr3","salmon":"img/hatake-cut-salmon.txt?v=20261216lr4","dev-shin":"img/hatake-cut-dev-shin.txt?v=20261216lr4","archive":"img/hatake-cut-archive.txt?v=20261216lr4","doctor":"img/hatake-cut-doctor.txt?v=20261216lr4","jogen-oni-ooya":"img/hatake-cut-jogen-oni-ooya.txt?v=20261216lr2",
 "jogen-star1":"img/hatake-cut-jogen-star1.txt?v=20261216lr2","jogen-kusobaka":"img/hatake-cut-jogen-kusobaka.txt?v=20261216lr2","jogen-takeshi":"img/hatake-cut-jogen-takeshi.txt?v=20261216takeshi14","yonjun":"img/hatake-cut-yonjun.txt?v=20261225yonjun"}; /* takeshi-implement-20261216 */ /* yonjun-implement-20261225 */
var KNOWN_CARD={"uchichin-ss3":"img/uchichin-ss3-card.txt","kaeruchan-awakened":"img/kaeruchan-awakened-card.txt",
 "earth1995-developer":"img/earth1995-developer-card.txt","neo":"img/neo-card.txt","god-developer":"img/god-developer-card.txt","yonjun":"img/yonjun-card.txt", /* yonjun-implement-20261225 */
 "uchichin":"img/uchichin-card.txt","kaeruchan":"img/kaeruchan-card.txt","god":"img/god-card.txt",
 "jogen-oni-ooya":"img/jogen-oni-ooya-card.txt","jogen-star1":"img/jogen-star1-card.txt","jogen-kusobaka":"img/jogen-kusobaka-card-v2.txt","jogen-takeshi":"img/jogen-takeshi-card-v14.txt", /* takeshi-implement-20261216 */
 "cat-eden":"img/neko-card.txt"};
var EMBEDDED_CARD=["aphrodite","archive","cat-hell","dev-earth1","dev-gx","dev-shin","doctor","ebi","enma","frog-true","hanako","hien-deshi","himawari","hyogikai-shoki","infinity","jigoku-fuku","jigoku-gokusotsu","jigoku-kerberos","kanosei-tabibito","kiroku-shugosha","kukan-annai","kusobaka","maguro","michael","multiverse-choritsusha","pien","pien-king","reviewer","salmon","shi-annai","star4-reviewer","tamura-eternity","tengai-monban","tengai-seraphim","tengai-shitennagami","the-dev","toki-minarai","ufo-crew","ufo-king","watcher","yogibo"];
var S12_CARD=["bousou","bug","cat-1995","chihuahua3","claimer","dev-1995","enjou","eternity-god","frog-1995","furoshiki","hades","hashira","hyouryu","ichimatsu","kakin-demon","kakin-maou","kako-jibun","kamigami","kansoku","kyojin-king","kyomu","kyomu-shisha","memory-frog","monster-frog","mudan","muryo-borei","oni-imouto","oni-king","oyabun","reviewer-miren","saikoi-tenshi","shield-frog","shounin-maou","star11","tamura-fusion","tamura-jr","tenshi-guide","ufo-ver2","vampire-angel","watcher-shin","yami-kaeru","yugami","zetsu-cat","zetsu-dev","zetsu-salmon","zeus","zombie-niki","zombie-oniooya"];
var RARITY_ART={"UR":"img/hatake-rarity-ur.txt","SSR":"img/hatake-rarity-ssr.txt",
 "SR":"img/hatake-rarity-sr.txt","R":"img/hatake-rarity-r.txt"};
function cardArtFor(id){
 if(KNOWN_CARD[id])return KNOWN_CARD[id];
 if(EMBEDDED_CARD.indexOf(id)>=0)return "img/hatake-card-"+id+".txt";
 if(S12_CARD.indexOf(id)>=0)return "s12/"+id+".txt";
 return RARITY_ART[rarityOf(id)]||RARITY_ART.R;
}
function bgFor(id){return BASE_BG;}
var view="care",talkCache={},currentTalk=null,lastReply="",selectedId=null,filterQ="",filterR="ALL",shown=60,artCache={},candsScroll=0;
function save(){return (window.SG&&SG.save)||null;}
function clampNum(v,lo,hi,def){return typeof v==="number"&&isFinite(v)?Math.max(lo,Math.min(hi,v)):def;}
function hk(){
 var s=save();if(!s)return null;
 if(!s.hatake||typeof s.hatake!=="object")s.hatake={};
 var h=s.hatake;
 if(!("charId" in h))h.charId=null;
 if(!h.meters||typeof h.meters!=="object")h.meters={hunger:80,mood:80,energy:80,clean:80};
 ["hunger","mood","energy","clean"].forEach(function(k){h.meters[k]=clampNum(h.meters[k],0,100,80);});
 if(!h.aff||typeof h.aff!=="object")h.aff={};
 if(!h.personality||typeof h.personality!=="object")h.personality={};
 if(!h.seen||typeof h.seen!=="object")h.seen={};
 if(!h.metersByChar||typeof h.metersByChar!=="object")h.metersByChar={};
 if(!h.placedAtByChar||typeof h.placedAtByChar!=="object")h.placedAtByChar={};
 if(typeof h.lastTick!=="number")h.lastTick=Date.now();
 if(!h.crop||typeof h.crop!=="object")h.crop={stage:0,plantedAt:0};
 if(typeof h.talkCount!=="number")h.talkCount=0;
 if(typeof h.careCount!=="number")h.careCount=0;
 if(h.charId&&!charOf(h.charId))h.charId=null;
 return h;
}
function persist(){
 var s=save();if(!s)return;
 try{localStorage.setItem("resubaS3SoshageV1",JSON.stringify(s));}catch(e){}
 try{if(typeof renderWallets==="function")renderWallets();}catch(e){}
}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function codex(){return (window.SG&&SG.CODEX)||[];}
function charOf(id){return codex().find(function(c){return c.id===id;});}
function rarityOf(id){
 var g=(window.SG&&SG.GACHA_RARITY)||{};
 if(g[id])return g[id];
 var c=charOf(id);return c?c.rarity:"R";
}
function canTalk(id){var r=rarityOf(id);return r==="XR"||r==="LR";}
function affRaw(id){var h=hk();if(!h)return 1;return clampNum(h.aff[id],1,100,1);}
function affOf(id){return Math.floor(affRaw(id));}
function clampAff(a){return Math.max(1,Math.min(100,Math.round(a)));}
function clampAffRaw(a){return Math.max(1,Math.min(100,a));}
function statMulFor(id){return affRaw(id)>=100?2:1;}
function gameHoursBetween(fromMs,toMs){return Math.max(0,(toMs-fromMs)/3600000*TIME_MUL);}
function decayMeters(meters,gameHours){
 var out={};
 Object.keys(DECAY).forEach(function(k){
  var v=clampNum(meters&&meters[k],0,100,80)-DECAY[k]*gameHours;
  out[k]=Math.max(15,Math.min(100,v));
 });
 return out;
}
function tick(){
 var h=hk();if(!h||!h.charId)return;
 var now=Date.now(),gh=gameHoursBetween(h.lastTick,now);
 if(gh>0){h.meters=decayMeters(h.meters,gh);h.lastTick=now;h.metersByChar[h.charId]=h.meters;}
}
function gameClock(){
 var h=hk();var base=h&&h.charId&&h.placedAtByChar[h.charId]?h.placedAtByChar[h.charId]:(h&&h.placedAt?h.placedAt:Date.now());
 var gh=gameHoursBetween(base,Date.now());
 var day=Math.floor(gh/24)+1,hour=Math.floor(gh%24);
 var part=hour<5?"夜":hour<11?"朝":hour<17?"昼":hour<20?"夕方":"夜";
 return {day:day,hour:hour,part:part,label:"畑の"+day+"日目 "+hour+"時"};
}
function placeLabel(id){return "おへや";}
function bubble(){
 var h=hk(),m=h.meters;
 if(m.hunger<=20)return "おなかすいた……";
 if(m.mood<=20)return "ねえ、遊ぼう？";
 if(m.energy<=20)return "眠い……少し休みたい";
 if(m.clean<=20)return "おふろ入りたいな";
 if(canTalk(h.charId))return "ねえ、今日は話を聞きたい？";
 return "おへや、落ち着くね";
}
function pickTalk(list,aff,seenIdx){
 var seen={};(seenIdx||[]).forEach(function(i){seen[i]=1;});
 var cand=list.map(function(t,i){return{i:i,t:t};}).filter(function(x){return aff>=(x.t.min||1)&&aff<=(x.t.max||100);});
 if(!cand.length)cand=list.map(function(t,i){return{i:i,t:t};});
 var fresh=cand.filter(function(x){return !seen[x.i];});
 var pool=fresh.length?fresh:cand;
 return pool[Math.floor(Math.random()*pool.length)];
}
function loadTalks(id){
 if(talkCache[id])return Promise.resolve(talkCache[id]);
 return fetch("hatake/talks-long-"+id+".json",{cache:"no-cache"}).then(function(r){
  if(!r.ok)throw new Error("long talks "+id);
  return r.json();
 }).catch(function(){
  return fetch("hatake/talks-"+id+".json",{cache:"no-cache"}).then(function(r){
   if(!r.ok)throw new Error("talks "+id);
   return r.json();
  });
 }).then(function(list){talkCache[id]=list;return list;});
}
function body(){return document.querySelector("#scr-farm .sg-scroll");}
function setSub(t){var el=document.querySelector("#scr-farm .sg-sub");if(el)el.textContent=t;}
function loadArt(path,kind){
 if(!artCache[path])artCache[path]=fetch(path,{cache:"no-cache"}).then(function(r){
  if(!r.ok)throw new Error(path);
  return r.text();
 }).then(function(t){return "data:image/"+(kind==="gif"?"gif":"webp")+";base64,"+t.trim();});
 return artCache[path];
}
var cardIO=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){
  if(!e.isIntersecting)return;
  cardIO.unobserve(e.target);hydrateOne(e.target);
 });
},{rootMargin:"240px"}):null;
function hydrateOne(img){
 var path=img.dataset.hkArt||img.dataset.hkGif||img.dataset.hkBg||img.dataset.hkMenu;
 if(!path||img.dataset.hkLoaded)return;
 img.dataset.hkLoaded="1";
 var attempt=function(){
  return loadArt(path,img.dataset.hkGif?"gif":"webp").then(function(src){
   if(img.dataset.hkGif){
    img.dataset.hkGifSrc=src;
    if(!document.hidden)img.src=src;
   }else img.src=src;
   img.classList.add("hk-loaded");
  });
 };
 attempt().catch(function(){
  delete artCache[path];
  return attempt();
 }).catch(function(){
  if(img.dataset.hkFallback&&img.dataset.hkFallback!==path){
   var fb=img.dataset.hkFallback;img.dataset.hkFallback="";
   return loadArt(fb,"webp").then(function(src){img.src=src;img.classList.add("hk-loaded");});
  }
  throw new Error("art fallback none");
 }).catch(function(){
  if(img.dataset.hkEmoji&&img.parentNode){
   var sp=document.createElement("span");sp.className="emo";sp.textContent=img.dataset.hkEmoji;
   img.parentNode.replaceChild(sp,img);
  }else img.remove();
 });
}
function hydrateArt(root){
 root.querySelectorAll("[data-hk-bg],[data-hk-menu]").forEach(hydrateOne);
 root.querySelectorAll("[data-hk-gif]").forEach(hydrateOne);
 root.querySelectorAll("[data-hk-art]").forEach(function(img){
  if(img.closest(".hk-card")&&cardIO)cardIO.observe(img);else hydrateOne(img);
 });
}
function stageHTML(id,inner,cls,bgOverride){
 return '<div class="hk-stage '+(cls||"")+'"><img class="hk-bg" alt="" src="'+(bgOverride||"data:image/gif;base64,R0lGODlhAQABAAAAACw=")+'" '+(bgOverride?"":'data-hk-bg="'+esc(bgFor(id))+'"')+'>'
  +'<div class="hk-content">'+inner+'</div></div>';
}
function charHTML(id,cls){
 var c=charOf(id),emoji=c?c.emoji:"❓";
 var ground='<div class="hk-ground" aria-hidden="true"></div><div class="hk-shadow" aria-hidden="true"></div><div class="hk-grass" aria-hidden="true"></div>';
 if(GIF_ART[id])return '<div class="'+cls+' hk-cut">'+ground+'<img class="hk-sprite" alt="'+esc(c?c.name:id)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-gif="'+esc(GIF_ART[id])+'"></div>';
 if(CUT_ART[id])return '<div class="'+cls+' hk-cut">'+ground+'<img class="hk-sprite hk-bob" alt="'+esc(c?c.name:id)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-art="'+esc(CUT_ART[id])+'"></div>';
 var art=cardArtFor(id);
 if(art)return '<div class="'+cls+' hk-cardart">'+ground+'<img class="hk-sprite" alt="'+esc(c?c.name:id)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-art="'+esc(art)+'">'
  +(art.indexOf("hatake-rarity-")>=0?'<div class="hk-medalname hk-cardname">'+esc(c?c.name:id)+'</div>':"")+'</div>';
 return '<div class="'+cls+' hk-cut">'+ground+'<div class="hk-medalwrap hk-bob"><div class="hk-medal">'+esc(emoji)+'</div><div class="hk-medalname">'+esc(c?c.name:id)+'</div></div></div>';
}
function ownedSorted(){
 var s=save();if(!s)return [];
 var owned=Object.keys(s.chars).filter(function(id){return charOf(id)&&(rarityOf(id)==="XR"||rarityOf(id)==="LR");});
 var rank={XR:0,LR:1,UR:2,SSR:3,SR:4,R:5};
 owned.sort(function(a,c){
  var ra=rank[rarityOf(a)];if(ra===undefined)ra=9;
  var rc=rank[rarityOf(c)];if(rc===undefined)rc=9;
  return ra-rc;
 });
 return owned;
}
function filteredOwned(){
 return ownedSorted().filter(function(id){
  if((filterR==="XR"||filterR==="LR")&&rarityOf(id)!==filterR)return false;
  if(!filterQ)return true;
  var c=charOf(id);
  return (c.name+" "+id).toLowerCase().indexOf(filterQ.toLowerCase())>=0;
 });
}
function cardHTML(id){
 var c=charOf(id),r=rarityOf(id),art=cardArtFor(id);
 return '<button class="hk-card r-'+esc(r)+(selectedId===id?" sel":"")+'" data-hk-place="'+esc(id)+'" aria-label="'+esc(c.name)+'">'
  +'<span class="art'+(art?"":" hk-genart")+'">'+(art?'<img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-art="'+esc(art)+'" data-hk-emoji="'+esc(c.emoji)+'">':'<span class="hk-medal">'+esc(c.emoji)+'</span><span class="hk-genrare">'+esc(r)+'</span>')+'</span>'
  +'<span class="nm"><span class="hk-badge r-'+esc(r)+'">'+esc(r)+'</span><span>'+esc(c.name)+'</span></span>'
  +(canTalk(id)?'<span class="meta">好感度 '+affOf(id)+'　会話OK</span>':'<span class="meta">畑で育成できる</span>')
  +'</button>';
}
function renderSelect(){
 var h=hk(),b=body();if(!b||!h)return;
 setSub("育てるキャラを選んでね");
 if(!selectedId||!charOf(selectedId))selectedId=h.charId||filteredOwned()[0]||null;
 var list=filteredOwned();
 var inner='<div class="hk-topbar"><div class="t1"><span>畑</span><span style="font-size:17px">畑Lv.'+Math.max(1,Math.floor(h.careCount/20)+1)+'</span></div>'
  +'<div class="t2">育てるキャラを選んでね</div></div>'
  +'<div class="hk-tools"><input id="hk-search" type="search" placeholder="名前で探す" value="'+esc(filterQ)+'">'
  +'<select id="hk-rarity" aria-label="レアリティ（LR・XRのみ）"><option value="ALL"'+(filterR==="ALL"?" selected":"")+'>LR・XRのみ</option>'
  +["XR","LR"].map(function(r){return '<option value="'+r+'"'+(filterR===r?" selected":"")+'>'+r+'</option>';}).join("")
  +'</select></div>'
  +'<div class="hk-count">'+list.length+'体（LR・XRのみ選択可）／ 置けるのは1体だけ<br>時間は現実の24倍・放置ペナルティなし</div>'
  +'<div class="hk-cands" id="hk-cands">'+list.slice(0,shown).map(cardHTML).join("")
  +(list.length>shown?'<button class="hk-more" id="hk-more">もっと見る（残り'+(list.length-shown)+'件）</button>':"")+'</div>'
  +'<button class="hk-go" id="hk-go"'+(selectedId?"":" disabled")+'>この子を畑へ連れて行く</button>';
 b.innerHTML=stageHTML(selectedId,inner,"hk-select-stage");
 b.scrollTop=0;
 var candsEl=b.querySelector("#hk-cands");
 if(candsEl){candsEl.scrollTop=candsScroll;
  candsEl.addEventListener("scroll",function(){candsScroll=candsEl.scrollTop;});}
 hydrateArt(b);
 var search=b.querySelector("#hk-search");
 search.addEventListener("input",function(){filterQ=search.value;shown=60;candsScroll=0;renderSelect();var n=body().querySelector("#hk-search");n.focus();n.setSelectionRange(n.value.length,n.value.length);});
 b.querySelector("#hk-rarity").addEventListener("change",function(e){filterR=e.target.value;shown=60;candsScroll=0;renderSelect();});
 b.querySelectorAll("[data-hk-place]").forEach(function(btn){
  btn.addEventListener("click",function(){selectedId=btn.dataset.hkPlace;renderSelect();});
 });
 var more=b.querySelector("#hk-more");
 if(more)more.addEventListener("click",function(){shown+=60;renderSelect();});
 var go=b.querySelector("#hk-go");
 if(go)go.addEventListener("click",function(){if(selectedId)place(selectedId);});
}
function place(id){
 var h=hk();if(!h||!charOf(id)||!(rarityOf(id)==="XR"||rarityOf(id)==="LR"))return;
 tick();
 if(h.charId)h.metersByChar[h.charId]=h.meters;
 h.charId=id;selectedId=id;
 if(!h.placedAtByChar[id])h.placedAtByChar[id]=Date.now();
 h.placedAt=h.placedAtByChar[id];h.lastTick=Date.now();
 h.meters=h.metersByChar[id]?decayMeters(h.metersByChar[id],0):{hunger:80,mood:80,energy:80,clean:80};
 h.metersByChar[id]=h.meters;
 if(typeof h.aff[id]!=="number")h.aff[id]=1;
 if(currentTalk&&currentTalk.charId!==id)currentTalk=null;
 view="care";lastReply="";persist();render();
}
function care(kind){
 var h=hk();if(!h||!h.charId)return;
 tick();
 var before={hunger:h.meters.hunger,mood:h.meters.mood,energy:h.meters.energy,clean:h.meters.clean};
 if(kind==="food"){h.meters.hunger=Math.min(100,h.meters.hunger+45);h.meters.mood=Math.min(100,h.meters.mood+5);lastReply="もぐもぐ……おいしい！";}
 if(kind==="play"){h.meters.mood=Math.min(100,h.meters.mood+45);h.meters.energy=Math.max(0,h.meters.energy-10);lastReply="わーい！楽しい！";}
 if(kind==="clean"){h.meters.clean=100;h.meters.mood=Math.min(100,h.meters.mood+10);lastReply="さっぱりした。ありがとう";}
 if(kind==="rest"){h.meters.energy=100;lastReply="よく寝た。元気いっぱい！";}
 if(kind==="harvest"){
  var s=save();
  if(h.crop.stage>=2){s.coins=(s.coins||0)+3000;s.mats=(s.mats||0)+50;h.crop={stage:0,plantedAt:0};lastReply="収穫できた！ 🪙3,000と素材50を手に入れた";}
  else if(h.crop.stage===0){h.crop={stage:1,plantedAt:Date.now()};lastReply="種をまいた。育つのが楽しみだね";}
  else lastReply="まだ育ってる途中だよ";
 }
 h.careCount++;
 var key={food:"hunger",play:"mood",clean:"clean",rest:"energy"}[kind];
 if(key&&before[key]<70&&h.meters[key]>before[key])h.aff[h.charId]=clampAffRaw(affRaw(h.charId)+1);
 h.metersByChar[h.charId]=h.meters;
 persist();
 if(view==="farm"&&kind!=="harvest")view="care";
 render();
}
function cropLabel(){
 var h=hk();
 if(h.crop.stage===0)return "🌰 種をまく";
 var gh=gameHoursBetween(h.crop.plantedAt,Date.now());
 if(gh>=24){h.crop.stage=2;return "🌾 収穫する";}
 return "🌱 育成中（あと約"+Math.max(1,Math.ceil((24-gh)/TIME_MUL*60))+"分）";
}
function meterHTML(label,key,val){
 return '<div class="hk-meter"><span>'+label+'</span><span class="hk-bar"><i class="'+key+'" data-hk-meter="'+key+'" style="width:'+Math.round(val)+'%"></i></span></div>';
}
function menuButton(kind,kanji,label,extra){
 return '<button '+(extra||"")+'><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-menu="img/hatake-shield-'+kind+'.txt"><span class="lab"><span class="kanji">'+kanji+'</span>'+label+'</span></button>';
}
function bottomNavHTML(on){
 return '<div class="hk-bottomnav">'
  +'<button id="hk-nav-home" class="'+(on==="home"?"on":"")+'" aria-label="ホーム">🏠<span style="font-size:11px;font-weight:900;display:block">ホーム</span></button>'
  +'<button id="hk-nav-star" class="'+(on==="star"?"on":"")+'" aria-label="コレクション">📖<span style="font-size:11px;font-weight:900;display:block">コレクション</span></button>'
  +'<button id="hk-nav-gear" class="'+(on==="gear"?"on":"")+'" aria-label="設定">⚙️<span style="font-size:11px;font-weight:900;display:block">設定</span></button>'
  +'</div>';
}
function bindBottomNav(b){
 var home=b.querySelector("#hk-nav-home"),star=b.querySelector("#hk-nav-star"),gear=b.querySelector("#hk-nav-gear");
 if(home)home.addEventListener("click",function(){if(view==="care"){if(window.SG&&SG.goScreen)SG.goScreen("scr-main");else if(typeof showScreen==="function")showScreen("scr-main");return;}view="care";render();});
 if(star)star.addEventListener("click",function(){view="collection";render();});
 if(gear)gear.addEventListener("click",function(){view="settings";render();});
}
function renderCare(){
 var h=hk(),b=body();if(!b||!h)return;
 tick();
 var id=h.charId,c=charOf(id),clock=gameClock(),sv=save();
 setSub(clock.label+" ／ 時間は現実の24倍");
 var gh=gameHoursBetween(h.placedAtByChar[id]||Date.now(),Date.now());
 var minute=Math.floor((gh%1)*60);
 var clockText=clock.hour+":"+(minute<10?"0":"")+minute;
 var inner='<div class="hk-hud">'
  +'<div class="hk-lv">Lv.'+levelOf()+'</div>'
  +'<div class="hk-hudmeter"><div class="lab">❤️ げんき</div><div class="bar"><i class="genki" data-hk-meter="energy" style="width:'+Math.round(h.meters.energy)+'%"></i></div><div class="val">'+Math.round(h.meters.energy)+' / 100</div></div>'
  +'<div class="hk-hudmeter"><div class="lab">⭐ のうりょく</div><div class=\"bar\"><i class=\"nouryou\" style=\"width:'+abilityOf(id)+'%\"> </i></div><div class=\"val\">'+abilityOf(id)+' / 100</div></div>'
  +'<div class="hk-hudside"><span>🪙 '+prod().gold+'G</span><span>💎 '+(sv&&typeof sv.gems==="number"?sv.gems:0)+'</span><span>🕐 '+clockText+'</span></div>'
  +'</div>'
  +'<button class="hk-help" id="hk-help-btn" aria-label="'+(canTalk(id)?"かいわ":"ヘルプ")+'">？</button>'
  +(lastReply?'<div class="hk-toast">'+esc(lastReply)+'</div>':"")
  +charHTML(id,"hk-char")
  +'<div class="hk-menu shield">'
  +menuButton("food","","ごはん",'data-pview="food"')
  +menuButton("play","","あそぶ",'data-pview="play"')
  +menuButton("clean","","おふろ",'data-pview="bath"')
  +menuButton("medicine","","おくすり",'data-pview="medicine"')
  +menuButton("shop","","ショップ",'id="hk-shop-btn"')
  +'</div>'
  +bottomNavHTML("home");
 b.innerHTML=stageHTML(id,inner,"hk-care-stage");
 hydrateArt(b);
 b.querySelectorAll("[data-hk-care]").forEach(function(btn){
  btn.addEventListener("click",function(){care(btn.dataset.hkCare);});
 });
 b.querySelector("#hk-shop-btn").addEventListener("click",function(){view="shop";render();});
 b.querySelectorAll("[data-pview]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.eatMsg="";prodSel.bathMsg="";prodSel.medMsg="";prodSel.shopMsg="";prodSel.game=null;prodSel.bathReact="";view=btn.dataset.pview;render();});});
 var charEl=b.querySelector(".hk-char");
 if(charEl){charEl.style.pointerEvents="auto";charEl.style.cursor="pointer";charEl.addEventListener("click",function(){
  var reacts=["えへへ、くすぐったい！","なあに？今日も一緒だね","タップしてくれた！嬉しい","もっと遊ぼう？"];
  lastReply=reacts[Math.floor(Math.random()*reacts.length)];
  prod().happy=Math.min(100,prod().happy+2);persist();renderCare();});}
 b.querySelector("#hk-help-btn").addEventListener("click",function(){view=canTalk(id)?"talk":"kokoro";render();});
 bindBottomNav(b);
}
function renderShop(){
 var h=hk(),b=body();if(!b||!h)return;
 tick();
 var id=h.charId,c=charOf(id);
 setSub("ショップ ／ "+gameClock().label);
 var inner='<div class="hk-topbar"><div class="t1"><span>ショップ</span></div>'
  +'<div class="t2">'+esc(c?c.name:id)+' のおへや　'+esc(gameClock().label)+'</div></div>'
  +charHTML(id,"hk-talk-char")
  +'<div class="hk-panel"><h3>🛒 ショップ</h3>'
  +'<p class="hk-note">'+esc(lastReply||"種まき・収穫や、キャラの交代ができるよ。")+'</p>'
  +'<div class="hk-actions">'
  +'<button data-hk-care="harvest">'+cropLabel()+'</button>'
  +(canTalk(id)?'<button id="hk-talk-btn">💬 かいわ</button>':"")
  +'<button id="hk-kokoro-btn">⭐ こころ</button>'
  +'<button id="hk-farm-btn">🌱 畑全体</button>'
  +'<button id="hk-change-btn">🔁 キャラを替える</button>'
  +'<button class="primary" id="hk-back-care">おへやへ戻る</button>'
  +'</div></div>'
  +bottomNavHTML("home");
 b.innerHTML=stageHTML(id,inner,"hk-talk-stage");
 hydrateArt(b);
 b.querySelectorAll("[data-hk-care]").forEach(function(btn){
  btn.addEventListener("click",function(){care(btn.dataset.hkCare);});
 });
 var tb=b.querySelector("#hk-talk-btn");
 if(tb)tb.addEventListener("click",function(){view="talk";render();});
 b.querySelector("#hk-kokoro-btn").addEventListener("click",function(){view="kokoro";render();});
 b.querySelector("#hk-farm-btn").addEventListener("click",function(){view="farm";render();});
 b.querySelector("#hk-change-btn").addEventListener("click",function(){selectedId=id;view="select";render();});
 b.querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
 bindBottomNav(b);
}
function personalityLabel(id){
 var h=hk(),p=h.personality[id]||{kind:0,bold:0,calm:0,play:0};
 var top=Object.keys(p).sort(function(a,c){return p[c]-p[a];})[0];
 return {kind:"優しい",bold:"強い",calm:"穏やか",play:"遊び好き"}[top]||"穏やか";
}
function talkHeader(id,total){
 var c=charOf(id);
 return '<div class="hk-topbar"><div class="t1"><span>会話　'+esc(c?c.name:id)+'</span><span style="font-size:17px">'+(total||600)+'種</span></div>'
  +'<div class="t2">好感度 '+affOf(id)+'　性格：'+esc(personalityLabel(id))+'</div></div>';
}
function renderTalk(){
 var h=hk(),b=body();if(!b||!h)return;
 var id=h.charId,c=charOf(id);
 setSub("会話 ／ 好感度 "+affOf(id)+" / 100");
 if(currentTalk&&currentTalk.charId!==id)currentTalk=null;
 if(!currentTalk){
  b.innerHTML=stageHTML(id,talkHeader(id,600)+charHTML(id,"hk-talk-char")
   +'<div class="hk-dialog"><div class="who">'+esc(c?c.name:id)+'</div><div class="say">会話を読み込んでるよ……</div></div>',"hk-talk-stage");
  hydrateArt(b);
  loadTalks(id).then(function(list){
   if(view!=="talk"||hk().charId!==id)return;
   var prog=h.talkProgress;
   if(prog&&prog.charId===id&&list[prog.index]){
    currentTalk={i:prog.index,t:list[prog.index],turnIdx:prog.turnIdx||0,total:list.length,charId:id};
   }else{
    currentTalk=pickTalk(list,affOf(id),h.seen[id]||[]);
    currentTalk.total=list.length;currentTalk.charId=id;currentTalk.turnIdx=0;
    h.talkProgress={charId:id,index:currentTalk.i,turnIdx:0};persist();
   }
   renderTalk();
  }).catch(function(){
   if(view!=="talk")return;
   b.innerHTML=stageHTML(id,talkHeader(id,600)+charHTML(id,"hk-talk-char")
    +'<div class="hk-dialog"><div class="who">'+esc(c?c.name:id)+'</div><div class="say">会話は準備中だよ。このキャラの会話は分割作成中。XRから順に手書きで増やしていくね。</div></div>'
    +'<div class="hk-choices"><button class="hk-back" id="hk-back-care">畑へ戻る</button></div>',"hk-talk-stage");
   hydrateArt(b);
   b.querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
  });
  return;
 }
 var t=currentTalk.t,turns=t.turns||[{say:t.say,choices:t.choices}];
 var turnIdx=currentTalk.turnIdx||0,turn=turns[Math.min(turnIdx,turns.length-1)];
 var inner=talkHeader(id,currentTalk.total)+charHTML(id,"hk-talk-char")
  +'<div class="hk-dialog"><div class="who">'+esc(c?c.name:id)+'</div>'
  +'<div class="say">'+esc(turn.say)+'</div>'
  +'<div class="sub">'+esc(t.t||"")+'（'+(turnIdx+1)+'/'+turns.length+'）／ 見た会話 '+((h.seen[id]||[]).length)+'回</div></div>'
  +'<div class="hk-choices">'
  +turn.choices.map(function(ch,i){return '<button class="hk-choice" data-hk-choice="'+i+'">「'+esc(ch[0])+'」</button>';}).join("")
  +'<button class="hk-back" id="hk-back-care">畑へ戻る</button></div>';
 b.innerHTML=stageHTML(id,inner,"hk-talk-stage");
 hydrateArt(b);
 b.querySelectorAll("[data-hk-choice]").forEach(function(btn){
  btn.addEventListener("click",function(){choose(Number(btn.dataset.hkChoice));});
 });
 b.querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
}
function choose(i){
 var h=hk(),id=h.charId,t=currentTalk.t,c=charOf(id);
 var turns=t.turns||[{say:t.say,choices:t.choices}];
 var turnIdx=currentTalk.turnIdx||0;
 var ch=turns[Math.min(turnIdx,turns.length-1)].choices[i];
 var before=affRaw(id);
 var delta=(ch[1]||0)/turns.length;
 h.aff[id]=clampAffRaw(before+delta);
 if(!h.personality[id])h.personality[id]={kind:0,bold:0,calm:0,play:0};
 if(ch[3]&&typeof h.personality[id][ch[3]]==="number")h.personality[id][ch[3]]++;
 if(!h.seen[id])h.seen[id]=[];
 var isLast=turnIdx>=turns.length-1;
 if(isLast){
  if(h.seen[id].indexOf(currentTalk.i)<0)h.seen[id].push(currentTalk.i);
  h.talkCount++;h.talkProgress=null;
 }else{
  h.talkProgress={charId:id,index:currentTalk.i,turnIdx:turnIdx+1};currentTalk.turnIdx=turnIdx+1;
 }
 lastReply=ch[2]||"";
 var shownDelta=Math.round((h.aff[id]-before)*10)/10;
 var inner=talkHeader(id,currentTalk.total)+charHTML(id,"hk-talk-char")
  +'<div class="hk-dialog"><div class="who">'+esc(c?c.name:id)+'</div>'
  +'<div class="say">'+esc(lastReply)+'</div>'
  +'<div class="sub">好感度 '+affOf(id)+' / 100'+(shownDelta>0?"（+"+shownDelta+"）":shownDelta<0?"（"+shownDelta+"）":"")
  +(h.aff[id]>=100&&before<100?" ／ 🎉 基礎ステータスが100%上昇した！":"")+'</div></div>'
  +'<div class="hk-choices"><button class="hk-choice" id="hk-next-talk">'+(isLast?"もう少し話す":"つづける（"+(turnIdx+2)+"/"+turns.length+"）")+'</button>'
  +'<button class="hk-back" id="hk-back-care">畑へ戻る</button></div>';
 body().innerHTML=stageHTML(id,inner,"hk-talk-stage");
 hydrateArt(body());persist();
 body().querySelector("#hk-next-talk").addEventListener("click",function(){
  if(isLast)currentTalk=null;
  renderTalk();
 });
 body().querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
}
function renderKokoro(){
 var h=hk(),b=body();if(!b||!h)return;
 var id=h.charId,c=charOf(id),p=h.personality[id]||{kind:0,bold:0,calm:0,play:0};
 setSub("こころ ／ 記録");
 var inner='<div class="hk-topbar"><div class="t1"><span>こころ</span>'
  +(canTalk(id)?'<span class="hk-affpill">好感度 '+affOf(id)+'/100</span>':"")+'</div>'
  +'<div class="t2">'+esc(c?c.name:id)+'　性格：'+esc(personalityLabel(id))+'</div></div>'
  +charHTML(id,"hk-talk-char")
  +'<div class="hk-panel"><h3>💗 '+esc(c?c.name:id)+' のこころ</h3>'
  +'<p class="hk-note">性格の傾向：'+esc(personalityLabel(id))+'（優しさ'+p.kind+' ／ 強さ'+p.bold+' ／ 落ち着き'+p.calm+' ／ 遊び心'+p.play+'）<br>'
  +(canTalk(id)?'好感度：'+affOf(id)+' / 100'+(affRaw(id)>=100?" ／ 基礎ステータス+100%":"")+'<br>':"")
  +'会話した回数：'+h.talkCount+'回 ／ 見た会話：'+((h.seen[id]||[]).length)+'種<br>'
  +'お世話した回数：'+h.careCount+'回<br>'+esc(gameClock().label)+'<br>'
  +'げんき '+Math.round(h.meters.energy)+' / 100 ／ のうりょう '+abilityOf(id)+' / 100 ／ 満腹 '+Math.round(h.meters.hunger)
  +' ／ ごきげん '+Math.round(h.meters.mood)+' ／ 清潔 '+Math.round(h.meters.clean)+'</p>'
  +'<div class="hk-actions"><button class="primary" id="hk-back-care">畑へ戻る</button></div></div>';
 b.innerHTML=stageHTML(id,inner,"hk-talk-stage hk-kokoro-stage");
 hydrateArt(b);
 b.querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
}
function renderFarm(){
 var h=hk(),b=body();if(!b||!h)return;
 tick();
 var id=h.charId,c=charOf(id);
 setSub("畑全体 ／ "+gameClock().label);
 var inner='<div class="hk-topbar"><div class="t1"><span>畑全体</span></div>'
  +'<div class="t2">'+esc(placeLabel(id))+'　'+esc(gameClock().label)+'　時間は現実の24倍</div></div>'
  +charHTML(id,"hk-talk-char")
  +'<div class="hk-panel"><h3>🌱 '+(c?esc(c.name):"")+' の畑</h3>'
  +'<p class="hk-note">'+esc(lastReply||"放置してもペナルティはないよ。メーターは0で止まって、好感度も下がらない。")+'</p>'
  +'<div class="hk-actions">'
  +'<button data-hk-care="rest">💤 休む（元気回復）</button>'
  +'<button data-hk-care="harvest">'+cropLabel()+'</button>'
  +'<button id="hk-change-btn">🔁 キャラを替える</button>'
  +'<button class="primary" id="hk-back-care">畑へ戻る</button>'
  +'</div></div>';
 b.innerHTML=stageHTML(id,inner,"hk-talk-stage hk-farm-stage",MG_ART["farm-bg"]);
 hydrateArt(b);
 b.querySelectorAll("[data-hk-care]").forEach(function(btn){
  btn.addEventListener("click",function(){care(btn.dataset.hkCare);});
 });
 b.querySelector("#hk-change-btn").addEventListener("click",function(){selectedId=id;view="select";render();});
 b.querySelector("#hk-back-care").addEventListener("click",function(){view="care";render();});
}
/* hatake-production-20261216: たろ本番仕様書・設計シート実装 */
var SCENE_IDS=["uchichin-ss3","kaeruchan-awakened","earth1995-developer","neo","god-developer","uchichin","kaeruchan","god","cat-eden","the-dev","pien","frog-true","michael","tamura-eternity","salmon","dev-shin","archive","doctor","jogen-oni-ooya","jogen-star1","jogen-kusobaka","jogen-takeshi"]; /* takeshi-implement-20261216 */
function sceneArt(scene,id){return SCENE_IDS.indexOf(id)>=0?"img/hatake-scene-"+scene+"-"+id+".txt?v=20261216takeshi14":null;}
function bathReactOf(kind){return {head:"laugh",cheek:"shy",tap:"surprise",wave:"wave",water:"puff",toy:"relax",body:"laugh",hand:"wave"}[kind]||"laugh";}
var CATALOG=[
{id:"bread",cat:"FOOD",name:"パン",icon:"🍞",price:30,desc:"げんき回復。ふわふわ焼きたて。",full:10,energy:10,happy:3,react:"ふわふわ！おいしい！"},
{id:"niku",cat:"FOOD",name:"焼き肉",icon:"🍖",price:50,desc:"げんき大幅回復。ごちそう。",full:20,energy:20,happy:8,react:"お肉だ！最高！"},
{id:"steak",cat:"FOOD",name:"高級ステーキ",icon:"🥩",price:150,desc:"贅沢なごちそう。大きく回復。",full:35,energy:35,happy:15,react:"高級ステーキ！とろける！"},
{id:"soup",cat:"FOOD",name:"野菜スープ",icon:"🍲",price:40,desc:"げんき回復。ほっとする味。",full:15,energy:15,happy:5,react:"ほっとするね……"},
{id:"cake",cat:"FOOD",name:"ケーキ",icon:"🍰",price:90,desc:"幸福度アップ。甘い幸せ。",full:15,energy:10,happy:20,react:"あまい！しあわせ！"},
{id:"fruit",cat:"FOOD",name:"魔法の果実",icon:"🍎",price:200,desc:"特殊効果。満腹・げんき・幸福すべて回復。",full:25,energy:25,happy:25,react:"魔法の味がする！力が湧く！"},
{id:"kaze",cat:"MEDICINE",name:"風邪薬",icon:"💊",price:80,desc:"風邪を治療する。",cure:"風邪"},
{id:"hirou",cat:"MEDICINE",name:"疲労回復薬",icon:"🧪",price:70,desc:"疲労を回復する。",cure:"疲労"},
{id:"ichou",cat:"MEDICINE",name:"胃腸薬",icon:"💊",price:60,desc:"お腹の不調を治療する。",cure:"胃腸"},
{id:"gedoku",cat:"MEDICINE",name:"解毒薬",icon:"🧴",price:100,desc:"毒状態を解除する。",cure:"毒"},
{id:"maryoku",cat:"MEDICINE",name:"魔力回復薬",icon:"🔮",price:90,desc:"魔力を回復する。",cure:"魔力不足"},
{id:"nyuyoku",cat:"BATH",name:"入浴剤",icon:"🛁",price:50,desc:"おふろで使うと幸福度アップ。",happy:15},
{id:"hanabira",cat:"BATH",name:"花びら",icon:"🌸",price:40,desc:"おふろが華やかになる。親密度アップ。",happy:10,inti:3},
{id:"omocha",cat:"BATH",name:"お風呂のおもちゃ",icon:"🦆",price:60,desc:"おふろで渡すと喜ぶ。",happy:12,inti:2},
{id:"fuku",cat:"EQUIPMENT",name:"洋服",icon:"👕",price:300,desc:"着せ替えコレクション。"},
{id:"boushi",cat:"EQUIPMENT",name:"帽子",icon:"🎩",price:200,desc:"着せ替えコレクション。"},
{id:"accessory",cat:"EQUIPMENT",name:"アクセサリー",icon:"💎",price:3,dia:1,desc:"特別な装飾。"},
{id:"ishou",cat:"EQUIPMENT",name:"特殊衣装",icon:"👗",price:10,dia:1,desc:"特別な衣装。"},
{id:"kagu",cat:"ROOM",name:"家具",icon:"🪑",price:400,desc:"部屋コレクション。"},
{id:"nuigurumi",cat:"ROOM",name:"ぬいぐるみ",icon:"🧸",price:250,desc:"部屋コレクション。"},
{id:"kabe",cat:"ROOM",name:"壁紙",icon:"🖼️",price:350,desc:"部屋コレクション。"},
{id:"yuka",cat:"ROOM",name:"床",icon:"🪵",price:350,desc:"部屋コレクション。"},
{id:"sou",cat:"ROOM",name:"装飾品",icon:"🏺",price:280,desc:"部屋コレクション。"}];
function itemOf(id){return CATALOG.find(function(x){return x.id===id;});}
function prod(){
 var h=hk();if(!h)return null;
 if(!h.prod||typeof h.prod!=="object")h.prod={};
 var p=h.prod;
 if(typeof p.gold!=="number")p.gold=500;
 if(!p.inv||typeof p.inv!=="object")p.inv={bread:2,soup:1,kaze:1,hirou:1,nyuyoku:1};
 if(typeof p.exp!=="number")p.exp=0;
 if(typeof p.fatigue!=="number")p.fatigue=20;
 if(typeof p.happy!=="number")p.happy=70;
 if(!p.intimacy||typeof p.intimacy!=="object")p.intimacy={};
 if(!p.cond||typeof p.cond!=="object")p.cond={};
 if(!p.daily||typeof p.daily!=="object")p.daily={date:"",earned:0};
 if(typeof p.cap!=="number")p.cap=1000;
 if(typeof p.anim!=="boolean")p.anim=true;
 if(typeof p.fx!=="boolean")p.fx=true;
 if(typeof p.eco!=="boolean")p.eco=false;
 if(typeof p.vol!=="number")p.vol=80;
 if(typeof p.bgmVol!=="number")p.bgmVol=60;
 if(typeof p.seVol!=="number")p.seVol=80;
 if(typeof p.fontSize!=="number")p.fontSize=1;
 if(!p.newItems||typeof p.newItems!=="object")p.newItems={};
 if(!p.mission||typeof p.mission!=="object")p.mission={date:"",food:0,play:0,bath:0,buy:0,med:0,claimed:false};
 if(p.mission.date!==new Date().toDateString())p.mission={date:new Date().toDateString(),food:0,play:0,bath:0,buy:0,med:0,claimed:false};
 if(!p.best||typeof p.best!=="object")p.best={};
 if(typeof p.lastProdTick!=="number")p.lastProdTick=Date.now();
 var today=new Date().toDateString();
 if(p.daily.date!==today)p.daily={date:today,earned:0};
 var gh=gameHoursBetween(p.lastProdTick,Date.now());
 if(gh>0){p.fatigue=Math.min(80,p.fatigue+gh*1.2);p.happy=Math.max(20,p.happy-gh*1.5);p.lastProdTick=Date.now();}
 return p;
}
function levelOf(){var p=prod();return Math.max(1,Math.floor(Math.sqrt(p.exp/50))+1);}
function abilityOf(id){return Math.min(100,Math.round(affRaw(id)*0.6+levelOf()*4));}
function intimacyOf(id){var p=prod();return clampNum(p.intimacy[id],0,100,0);}
function conditionOf(id){
 var h=hk(),p=prod();
 if(p.cond[id])return p.cond[id];
 if(p.fatigue>=65)return "疲労";
 if(h.meters.energy<=25)return "魔力不足";
 if(h.meters.hunger<=15)return "胃腸";
 return "健康";
}
function addExp(n){var p=prod();p.exp+=n;}
function gainGold(n){
 var p=prod();var room=Math.max(0,p.cap-p.daily.earned);var got=Math.min(n,room);
 p.gold+=got;p.daily.earned+=got;return got;
}
var MG_ART={"coin-copper":"data:image/png;base64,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","coin-silver":"data:image/png;base64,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","coin-gold":"data:image/png;base64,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","diamond":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAFv0lEQVR4nO2dOZIbRxQFHxQKGjyELBqyeRKdiIaOI0snGZvGWDyBrDHGgQywYxpgA+ilqv6W6SACg6WASLz3u7CMBAAAAAAAAAAAAAAAAAAAAFf889/5bL2GyPxmvYDITPIh4X4QcAev7+fz6/u1dEvnwXMQcCOv7+fzt+/Sy9v1+S9v0rfvl7/brCwmCLiBSb5HIOE2EHAlc/n++mP5MtP5SLiek/UCvDOJ9Ey+Of/+uJz+/efl9MunE8/zHX63XoBn1lTuI6brvr6fz0i4DBV8hyX51qTf0uWo5Psg4AJHk28JJFyGWphxO+/NWZt+c6ZZcA5z4TU8CT95lHp75JtYklC6iIiEVLCkPpX7DCr5QulX4KPKnTiSfhP3UlCikks+aGld6rWQb+KRhFLdSi5ZwRaV+4yqlVxOwLXytUy/tbdXUcIy74Ssmfc8MJewQiWnf4DS9sptnX5zns2CcyrMhekr2JN8W2+/QiWnFtDjwcZWskuYMt73znu902/OliqW8u4XpjsIyZB6S2T9aFeqCj4i38j0O3J/2So5jYCR5Dt6v5kkDF/BUfb3WpNlvzDswqU2855V+s3ZekByS+T9wrAVnPVgYw+RKzmkgK3k85B+Upt1RJUwVGy3nPe8yDfnaBVL8fYLwxyEULnriLZfGKKCW8vnMf2ktuuKUsnuBST59hNBQrcR3Wt/z2v6zWkxC87xPBe6W5DUL/UiyDfRWkLJ536huwqmcvvhsZLdvBp6v6UWKf0meqSg5KuSzRcg9U+9iPJN9JJQ8lHJ5hVM5drhoZJNBRwhX+T0k/qv31pCk3dCqn6EyiuWH+0a3v8jKzd6+s3pOQvOGT0XDq1g5NvPqMczupKHCcjBRhxGStgtas9nXxuecJzTqX01m2/DQG0QEExBQDAFAcGU7vs9Fke/2bZg5ozaD5zovS/YPQG/fDqdpk9fQCxGbEqnrODRKTGKjI9riICkYDxGvSU3LAGRMA4j3w9OWcEQh6ECjkzBbPMSn4YB6MBwAZkF/WLxHRGTBBwlYZYaHvE4rL6gRAWDKWYCUsV+sPx6pmkCjpAweg33Xr/1d4OpYDDFXECq2A7r9JMcCCj1lzBqDWf/WQ7JiYBQFzcCUsXj8JJ+kiMBpb4SRqvhnj/N5kU+yZmAUA93AlLF/fCWfpJDAaEWLgXslYJR5sAqP1AuORVQoopb4lU+ybGAUAPXAvZIQe813OOf1HhNP8m5gBJVfATv8kkBBITchBCwdQp6reGW64qQflIQASWqeAtR5JMCCQg5CSVgyxT0VsOt1hMp/aRgAkpU8SOiyScFFBByEVLAVinopYZbrCNi+klBBYQ8hBWQWfCDqOknBRZQQkIptnxScAFbYD0HWt+/NeEFrJyC0dNPSiCgVFPCDPJJSQQ8ilUNVq9fKZGAlVIwS/pJiQSUakiYST4pmYBHGF2H1O+FdAJmTsFs6SclFFDKKWFG+aSkAu5lVC1Svx+kFTBTCmZNPymxgFIOCTPLJyUXEPyTXsCtKdh7Ptty+9nTTyogIPimhIARZ8EK6ScVEVDaJmGvGl57u1XkkwoJCD4pJWCEKq6UflIxAaX1Erau4TW3V00+qaCA4IuSAnqs4orpJxUVUFonYasafnY7VeWTCgsIPigtoIcqrpx+UnEBpecSHq3hR9evLp+EgGAMAsqmikm/CwgIpiDgTx6l4N458N71SL8PEHDGiCpGvmsQEExBwBvupeDWGl66POn3Kwi4QI8qRr5lEBBMQcA7LKXg2hq+vRzpdx8EfECLKka+xyAgmIKAT7hNwWc1PP876fccBFzBnipGvnUgIJiCgCuZp+C9Gp7OJ/3Wg4BgCgJuYM0sSPptgydqB6/v5/PL26/nf/2MfFshAXdyOwfyu8/74NW6k9sUJP32QQLu5FY25NsHAh7g6+frU9gOAh5gSj3SDwAAAAAAAAAAAAAAAACc8T8mxXEFcoyU8gAAAABJRU5ErkJggg==","bomb":"data:image/png;base64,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","magic":"data:image/png;base64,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","chest":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAACqCAYAAADoZADPAAAFpklEQVR4nO3dv4odVRzA8RuxTLGBPIBVzCsYBLsthIDYBN06pQja+Ag2FnaClUUUGwmIFtsJEl8hpvIBAtkifSxkybq587szd87vnDMzn0+5e7nz557vnnP/7NzdDgAAAAAAYJ1utN6BLTi9e/Iq677Pn154DBM5uQVkBjCXgOZx8iboOYSphDOOkzRgTTGMJZo3OSFXbDGKIWL5z6ZPgiDG22owmzvoFlF8+v47aff945//pN33kC3FsokDzY4iM4C5sgNaeyyrPrjSYfQcwlSlw1lrKKs7qJJRrCmIQ0oGs6ZYVnMgJcLYUhCHlAhmDaEs/gDmhiGKw+bGsuRQFrvjc8KoGcV7H3+Qvo2/fvkjfRuX5sSyxFDebr0DUx0bhpmijKvncWosl4/dkkJZVCBT4xBFrmNjOb178mopkSwiEGH07/Kcjw1lKbNJ94FMiUMY7R0TSs+RdBuIMJZtSig9zyZdBjI2DmH0b2oovUXyVusduE4c6zT28ertE9bdzCDCWL+xs0lPS64uAhkThzDWY0oorSNpvsQSx3aNeVxbL7maBiIOeo+k2RLr0EELYzvGLLlaLbeazCDiYJ9Dj3uLmaR6IOIg0lskVQMRB2P0FEm1QMTBFL1E0vxl3t1OHOzXw7ioEkhUew8ngX5F46PGLJIeiDiYq2UkqYGIg1JaRdLFcxDoVVogZg9KazGLVJ9BxMEctcdPSiCtP4HJNmWMu6oziNmDEmqOo+KBmD1oqfT4qzaDmD0oqdZ48jIvBIoGYnlFD0qOwyoziOUVGWqMK0ssCAgEAsUCGVr3WV6RaWh8lXoeYgaBQPplf1p80X1PanwF29bPcSYzCAQEAgGBQEAgEBAIBAQCgWIv80ZX3vYhRrJkX/G96XWxYK7s8ZX6RuHYnb9353bmbqzems/fk2fPD94m87tD0gI5FMeaH1TKuTpOoliyImlyVRNxcIxD42YRVzURB5lqR1L1ZV5xUELNcVTtf9LFQUnReFrc/6SLgww1xpV30iGQ/i+30MJi/uXW8opM2ePLEgsCAoGAQCAgEAgU+3DX379/7lWsAb/+/Cjtvu8/OEu776V798NvZ4/v9OtibVlmGNe3IZQcllhJasTRcntbIZAErQarSMoTSGGtB2nr7a+N5yAFRYPzy69Oi2/vm6/PB/fDc5IyzCAVZMSReb+8JpBChmaP7EE8dP+WWmUIJFGtv/BmkjwCgYBAICAQCAgEAgKBgDcKO3H28PEbP3v0/UfV94P/E0hj+8K4/juhtGOJ1VAUxzG3o7xiM8hnX/yw9+dbuarJzVvTbj910J89fDx5Jvnpu98m3X6pxnxFwrHMIBAQSAPHLpksteoTCAQEAgGBQEAgEBBIA8e+8ecNw/oEAgGBNDJ1NjB7tCGQhsYOenG048OKjV0Ofp/m7ZNAOiGGPlliQUAgEBAIBAQCAYFAQCAQEAgEBJJo6Ps7lrqdLRJIIS9fnOz9efbgHbr/of1hGoFUkBWJmSOfj5oU9PLFye7mrYu9v6s5mM0e5ZhBCms9OFtvf20EkqDVIBVHeQJJUnuwiiOHQBK9fHGS/nXM9x+ciSORJ+kV+M7y5TKDQEAgEBAIBAQCAYFAQCAQEAgEBAIBgUBAIBAQCAQEAgGBQEAgEBAIBAQCAYFAQCAQSA/kybPn2Ztgw7LHV7FAzp9e3Ch1XzBXqfFoiQWBKoFYZpGhxrgqGkg0rYmEkqLxVHK5X3WJJRJKqDmOigdyqF6RMMeh8VP6xaKUGUQkZKgdx26XeOnR86cXN07vnrwa+v3Vg71353bWbrBwY/+YZr3NkHpt3kORXFrzjPJJhW2s+fyNkfkeXPqTdG8gkil7fFV5FUskZKgxrqq9zCsSSqo1nqp+P8jlQY15XgL71P5D2+QLdK4epFg4xOoDAAAAAAAAAAAAWK1/AUUb+M0PKINcAAAAAElFTkSuQmCC","mem-apple":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAADyklEQVR4nO3dvXUUQRBF4RKHKDAIQrbstYiAIBSMgiACLNmyFQSG0hAOfViG0f5I01PvVd3P1kHd1bdnFjigCAAAAAAAAAAAAAAAAAAAAABwdZO9APx19/P766Vf+/TtR4mzK7EJV9cEd45rkJaLdrdleEtuIVot1t3M8JZcQrRYpLs9w1tSD/FT9gKqy4xP4fufI307FN0fvp490IfHXzcRWoev+iTkCTiJUnwReusZCBCpCHAC1aeN4roIEKkIcGPP93fZSzhJ7SlIgEhFgEhFgEhFgEhFgBu7fXjKXsJJan8jQoBIRYATqD1lBsV1ESBSEeAkak8btfUMBDiRyqGrrGMNAU6WffjZ3/+cz9kL6GBEwL8J+R8B7miPEF3CGwgwwYwQ3cIbCDDRMpqO/zMCAQqpEtU1+F0wUhEgUhHghV5uD68vt4eLPqNd87Xd8RlwxVbxrP06X54f233OO4UA/9jriXX8fYixeYDZr0libBpgdnhrxpq6hdgqQMXwlrqF2CJAh/CWuoRYenOO4b2laohl/xywUnwR9fYzlAyw6mFV3Fepx3rFA3pLlVdymSdgp/gi6uy3RIBVDuNaFfZtH2CFQ/gI9/1bB+g+/K04z8E2QOehz+A6D8sAXYc9m+Nc7AJ0HPKe3OZjFyBqsQrQ7XZncZqTTYBOQ1XgMi+LAF2GqcZhbhYBoi75AB1usTL1+ckHiNqkA1S/vS6U5ygdIOqTDVD51jpSnadsgOhBMkDV2+pOca6SAaIPAkQquQAVXxOVqM1XLkD0QoBIJRWg2uuhKqU5SwWIfggQqQgQqQgQqWQCVPpg3IHKvGUCRE8EiFQEiFQEiFQEiFQEiFQEiFQEiFQEiFQEiFQEiFQEiFQyAVb50VMuVOYtEyB6IkCkIkCkIkCkkgpQ5YNxdUpzlgoQ/RAgUskFqPR6qEhtvnIBohcCRCrJANVeE1UozlUyQPQhG6DibXWmOk/ZANGDdICqt9aN8hylA0R98gEq314H6vOTDxC1WQSofotVOczNIsAIj2EqcZmXTYARPkPN5jQnqwBRj12ATrc7g9t87AKM8BvyXhznYhlghOewZ3Kdh22AEb5D35rzHKwDjPAe/hbc928fYIT/IbxXhX2XCDCixmFco8p+S2xiSeXHUM1QJbyhzBPwWLVDGiruq2SAEfUOq9p+hpKbWnJ+JVcNbyi9uSWnEKuHN7TY5JJyiF3CG1ptdkkpxG7hDS03vSYjxq7RHWs/gDUzYyS6fzGMC70nSmIDAAAAAAAAAAAAAAAAAAAAAACT/Ab4KEevvBcPFgAAAABJRU5ErkJggg==","mem-star":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAEHUlEQVR4nO3cPW4bMRCG4XHgSndxndpufScXupNb+QSpdBe3SmEvRK+1f9SSw2/4PkCaBEFW0pshKWtlBgAAAAAAAAAAAAAAAAAA0LnT8XDxvgZlf7wvAECm0/Fwufz7e2EK5mMCAoqG6Tf8YgrmYQLCFQHCFQFmOB0Pl+fXpx+/9/z6xFsyGQgQrghwo1vTb8AU3I4A4YoAN5ibfshDgDtjGd6GAOGKAFdi+S2DAAtgGV6PAFdg+pVDgIUwBdchQLgiwAUsv2URYEEsw8sIcAbTrzwCLIwpOI8AJzD96iBAuCLACliGpxHgDSy/9RBgJUzB2whwhOlXFwHCFQFWxDL8GwEmWH7rI0C4IsBvtaYfy/BPBAhXBGj1935MwSsChCsChKvuA/R664Vl+Ev3AcJX1wF6v/HMFDR79L6A0hRe4LlrfHn7fKh5LbVJPLh7IlL/0drH+znr76mEW/Uic0NSj8hDbrhmdePd9R9aCoyQNCzFu2egu5fuvbFHOR/v592nY5FRO0xCQoxhmIglluaiaz3TUF+JqZcq+j7gy9vnwz2bYfgqHZ9ZhTeiiVBTjfjMKv0khAi11IrPzOl9QPaFbSp52Jji8m45h5P21Jx6KZcPI7Akt8UrPjPHT8MQYRs84zNz/jgWEfryjs+skU/DcDipy+OwMcX9AlIcTsprYeqlmvpENEtyWa3FZ9ZYgGZEWEqL8Zk1tgSn2Bfuo6X93i1NXlSKfWG+VqdeqrkleIwlOY9CfGYCAZoR4VYq8ZmJBGhGhGspxWcmsAcc43ByW+uHjSlSF5vicHKlNvVSMkvwGEvyF+X4zIQDNCNC9fjMxAM06zfCCPGZCe8Bx3o5nKgeNqaEeBCpyIeTKFMvJb8Ej0VdkiPGZxYwQGgJF2DUJTjqt6mGCxBaCBCuCBCuQgUYdf83iLgPDBUg9BAgXBEgXIUJMPr+bxBtHxgmQGgiQLgiQLgKEWAv+79BpH1giAChiwDhigDhSj7A3vZ/gyj7QPkAoY0A7xTx/pOaHr0vQFV6e+TJzl3cElqC9F1WHvu/uftyPe5NVr9bjgm4wdKLPfzZyc5dHoxyEOAKW7+NgGV5PQKccc/XYDAN15HdO5Te/+25tyq9N1TeBzIBR0p8+U86Dc1YllME+K3Gt06xLP9GgFZ/CeOQciW5b9hr/9fCd+3t+VgU94HdTsBWXrDep2F3AbYw9cZ6PqR0E2CL4Y31eEhp9sWYkrNnamW53SLnvUPFxxl6AipMvSm9TMOQASqHNxb9kBIuQMVlaEnkQ4rUCzW3/4s09ZYsPQ9Kz4H8BOwpvEGkZVk6QLX/7XuKckiRDLDHqTdFfRrKvIDpPbCEdxvPUUERbsKuhecKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHCP/6HNXt37Pj1QAAAAAElFTkSuQmCC","mem-moon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAADnklEQVR4nO3dUVbbMBBA0UlPF8EaWVDX2F3QnxpSQyEkkmYk3fsNHEt+HTmmp40AAAAAAAAAAAAAAABgNpfsC5jFy+9fL7d83eXp2Z5+g836wK2xnYnv+2zYX/dGdxDffbbetEejO4jvfltuXKvwIsT3qK02r2V4EeJr4Wf2BYzQOryIiMvTc+sfuaWl/wT3CC/iNb6l926UH9kX0Iv45rDcEdwrvAjHbg9LTcCe8V0x/RpaJsDe8Tl6+1giwEHx0cH0AQ46diNMvy6mDnBEfKZfX9MGODg+06+TKQMceOzS2XQBjorP9BtjqgBNvvVME+DI+Ey/caYI0ORbV/kAR8fntctY5QNM5PgdoHSApt/6ygbouW8PZQNM5vgdpGSAGdPP8ZujZIDso1yAnv32UirArPhOx6/nv4FKBch+ygTo6N1TmQDZ0/YBev7LVSJAx+++SgTIvtIDNP32lh5gJr9+y7d1gORLDdDxiwn4xiuYBAIkVVqAjl8iTECSbRugVzA1bBsgNaQE6PmPgwlIKgGSSoCkEiCpBEiq4QH6BMw1E5BUAiSVAEklQFIJ8I0PRwkESCoBkkqApNo2wJffv7Ivgdg4QGoQIKkE+C+vYgYTIKkESCoBkmrrAP/zKsZz4EDDA7w8PftHgHi19QQknwBJtX2AngNzbR8guQRIqpQAJ/kk7BgewAQMfzUrkwBJJcDPOYY7Swuw2nOgYziHCfg1U7AjAZIqNcCJjmFTsBMTkFQCPDEFx0oPsNoxzFjpAVZkCo5TIsDJpqAIGyoRYEVeTI8hwPuYgo2UCbDiMfzFFBRhA2UCrMpR3FepACtOwS+Ygg8qFWBEzQgdxf2UC7AqEfZRMsCKU/AGIrxDyQCruuEDiQi/qWyAVaegCNsqG2CECHdQOsDKRNhG+QCrTsEIEbZQPsAIEa6s7I39SOX/bf3y9HzTl/W+jtlMMQEPk0/CCNPwnbI39DMLTMKISfe+tWk3YZEIIya+By1MvfjKEUYI8RbTL3qxCF+/rfV1VLXEQqtHGHF3iK/f3uo6qllmYTNEGPFwiO9+XMsflmH6BVybJcKIJiEuce+WWMS1mSI83BHjMvdtmYWczRji4ZMgl7tfyy3o2swRnlX+LdAjllzU2cwhrhreYenFnc0U4urhHbZY5FnlEHcJ77DVYs8qhbhbeIctF/2RjBh3je7a9hvwkZ4xiu5fNuNG90QpNgAAAAAAAAAAAAAAoJM/XzUcpayhOg0AAAAASUVORK5CYII=","mem-gem":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAEU0lEQVR4nO3azXHbSBgG4dZG4CAci8NRMA5jQ3AsCkIZYA8yS1ybAAERnPl++rm4yheDrMY7U7JAkiRJkiRJkiRJkiRJkgB4f1uW2c+Q2T+zHyCz97dl+fXTCB/xMvsBMroE9+vn59/9eP3489v3F7/TA/yyDrqs3pofr0Z4hEfwAffig49V9Ejezzd1h1tH7j0u4T5+QXfsWb013gvv84vZ8Eh811zDdd4BV5wVH3gv3OJb+Yev3Pf28kj+m1/ElTNXb4tH8ieP4N9GxQceydcMkLHxXRjhh9bHwDPve3t1vxe2/NAwZ/W2dL0XtjyCo8UHfY/kVm9chCP3nm5L2OaDRly9NZ3uheU/IOSK71qHNSx/B8waH/S4F5Z9uzLc9/aqfCSX+0CQe/W2VDySyx3BVeODmkdyqQArx3dRLcISc17pvrdXlXth6oeHHqu3Jfu9MPUR3D0+yH8kp3xzOh6592RdwnQP7Oqty3gvTPOgYHx7ZVrDNHdA49sv070w/Fvife/rMhzJYR8MXL2zRD6Swx7BxneeyEdyyACN73xRIww1y973ni/avTDEQ4CrN1qUe2GII9j4xotyJE99Azxy55u9hNP+YVcvjpn3wikBGl9MM9Zw+B3Q+OKacS8cVrv3vTxGHslDAnT1chpxJD/9CDa+vEYcyU8P8Nv3l5fLpCuXEgsobRkSoCuYz6gfyQxbQCPMY+TPAz2CNdXQAF3B+Eb/b4gLqKmGB+gKxtXi/4LBCCOa9WtZHsGaalqArmAcM38pdeoCGuF8s38j2iNYU00P0BWcZ/b6QYAAwQhniBAfBAlQfYUJ0BUcJ8r6QaAA1VOoAF3B54u0fhAsQDDCZ4oWHwQMUL2EDNAVPF/E9YOgAYIRnilqfBA4QPUQOkBX8HGR1w+CBwhG+Ijo8UGCAFVbigBdweMyrB8kCVB1pQnQFdwvy/pBogDBCPfIFB8kC1D1pAvQFVyXbf0gYYBghLdkjA+SBqg60gboCn7Kun6QOEAwQsgdHyQPUPmlD7DzCmZfPygQoHIrEWDHFaywflAkQOgVYZX4oFCAyqlUgB1WsNL6QbEAoXaE1eKDggEql5IBVlzBiusHRQOEWhFWjQ8KB6gcSgdYYQUrrx8UD1DxlQ8w8wpWXz9oECDkjLBDfNAkQMXVJsBMK9hl/aBRgJAjwk7xQbMAFU+7ACOvYLf1g4YBQswIO8YHTQNUHG0DjLSCXdcPGgeoGFoHGGEFO68fNA8Q5kbYPT4wQE1mgMxZQdfvgwH+NjJC4/tkgJrKAK+MWEHX7/8M8A/PjND4/maAmsoAb3jGCrp+txmgpjLAFWeuoOu3zgA3nBGh8W0zQE1lgHc8soKu330GuMNXIjS+fQxQUxngTkdW0PXbzwAP2BOh8R1jgJrKAA/aWkHX7zgD1FQG+AW3VtD103Dvb8vy7+uyvL8ty+xnycoFlDJz/SRJkiRJkiRJkiRJkgL5Dw5Mv2L5RusVAAAAAElFTkSuQmCC","mem-cake":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAB7klEQVR4nO3cO04CURiAUTB2NtYuw5W4VGsXYeMerG2sscCE1/CQx3wQz2kJmcnNN/+F5MJkAgAAAAAAAAAAAAAAAAAAAHCtpvUN3KLP55fZttee3l+t6R9YrAPtim4bMe53V9/ALTgmvlPe9594Qnc4Z0Cm4TATcItzTy/TcJgAB1wqFhFuEiApAa659JQyBVcJcMlYcYhwQYCkBEhKgL/G3hZtw3MCJCVAUgIkJUBSAiQlQFIC/DX2cSnHs+YESEqApAS4ZKxt0fa7IMA1l45DfKsESEqAAy41pUy/TQLc4tyxiG+YRTnAKUenhLebCXiAYyMS334W6Aj+GwYAuHHZ55XZ17cf5VyZ6ePD6D34FkxKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCk7rMrv31kl+Z6mICkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoCkBEhKgKQESEqApARISoAAAAAAAAAAAAAAAAAA3I4fOiNKZtaZVKQAAAAASUVORK5CYII=","mem-ribbon":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAADZklEQVR4nO3cy3EUSRQF0GJiDMAHNpgwPuAL2ML4gg9jAht8wANYoIrI6Wjoj6ryffIcA7o6X17dJy1U2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACU9/3D5x/R34HnnX1/f5354TshrGnGvf199gN2+2Hefvn0ZtYzec7MwpjSgCNtmNvs+5nWgCNtmE9UMUxvwJE2zCHyHkIDuG1CGC16/iEr+JKVPF908HbhDTjKMpTuMs05RQOOtOF5MgVvl6oBRxmHVVnWeaYN4LblHVo1meeYbgVfspKflzl4u9QNOKowzEyqzCt9A4604W1Vgrcr04CjakOepeJcSgZw22oO+0xV51FqBV+ykusGb1e2AUfVL+FZHc5dugFHK7Vhh+DtWjTgqNPlXNPtfO0CuG39LmnX8VxtVvClTiu5Y/B2LRtwVP3yqn//W9o24OjoNvzv/cffhuKfr/8e8ozuwdudvp6yDfLZEP4pdL/zbBi7zOweywVw2x4b6DPBu/RIEKvP61Htfwe85vuHzz/uuegjwnfv59z7nbpZsgFH1366jwreNdfasOKMjrJkA44um+fM8F1+/qqtN1o+gLvZQVg9eDsBHJzdfrOfU4EAvvj67Vvr52UlgIQSwC2ujbSgABJMAAm1fACj12D086MtH0BiCSChBJBQAkgoASSUABJq+QC+f/du6edHWz6AxBJAQgngFrcGV1+/2yaABBPAF7PbSPv9IoCDo95qkOU5FQjgi9kvMerw0qQjLB/At18+vRnDcHY7jZ9/+ewVLf2P6bcu/8j/XrsV7Mpzeo0lG/De5jmqDe/5nFXbcLkG9Hasx3k71kG8H/A5AvhKlVdb9/m1/x2wcvi2rf73v6XtK3o7Xdx+lgxteLSWDdgpfKOO52oXwI6XNOp2vjYruNvF/EmnldyiAVcK36jDuUs3YIcLeK3qbVi2AYXv/6rOo2QAqw77bBXnUmoFVxzwbNVWcpkGFL7HVJlX+gasMsiMKrRh6gYUvmNknmPaAGYeWkVZ55luBWcdVAcZV3KqBhS+OTLNOUUDZhrIKrK0YXgDCl+s6PmHBjD68PwSeQ8hK1jw8olaydMbUPhym30/0xpQ8OrI8gfKIVocYmHuDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4BA/Adwlklqs8TKCAAAAAElFTkSuQmCC","farm-bg":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAtAAAAQ4CAIAAACv8nweAABREUlEQVR4nO3dy881x50f9n6FFzYXBmEQgiFpYWhjQktBm2jJycULAYodRokXWoyQZYQ4mdGMAc0/IMBzVyADuWcCEFASRblwk7u1lBcaaCnIG0ILDmENCJkwBpxZZdHM4eE5z9Onursuv6r6fFbiq5fPqefXv6r6dvU5hy++85NfLgAAJX2q9QAAgPEJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFDcyxetRwAADM8JBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABTnP08PABTnhAMAKE7gAACKEzgAgOIEDgCgOIEDACjuZesBAB37R1/69PZf+Md/+ud1RgIEJ3AAOzxMGNt/X/6AaQkcQJK9UWPjh4gdMCGBA9iSJWc89zMlD5iHN40CzyqRNmr+fCAOJxzAE6pFAQ9ZYBICB/AJTU4dxA4YnkcqwMfaPuPwhAUGJnAAH4mw30cYA1CCwAEsS6SdPs5IgIxevmg9AqC53w62x/+jL336d72fA8bihANmFy1trGKOCjhM4ICpRd7XI48N2MvHYmFe8Xf03/Zshax++7N/kv6Xf/fPfr3cSCYkcAAwpl3xIuVfF0HOePGPf/LL1mMAGoh/vHHhkIN0J0NGOuFjLyccAHSvWs64f0XJI5ETDphRR8cbK4ccPKd+1HiS2PGQEw4A+hMkZ1w48HjICQdMp7vjjZVDDlbRosaTxI57TjgA6EMXUWO1DlXsuOaLv2AunR5vLD2PnCw6ShsXPY65HCccAITW9bbtqOPCCQcAcXWdNi7G+C1OcsIBQESDbdKOOl78rk+pjOu30p55/543/48usRO6oF0n8VtjpY1rvzdr5hA4hpJlX7GgD2CkhHFDf85g4LSxmjNzCBwjKLS7WNn7MnDIuKYtxzZ81Lg2W+wQODpWbYOxxEc2Sc640I0DmyptrKbKHAJHl5rsMRb6UGbLGTd043gmTBureTKHwNGZ5tuMhb6t5g0QjYYcw7RpYzVJ5hA4ehJks7HENxHk6sekJ7s2edpYzZA5BI4+BNxsLPHVBLz6MenJHkkbF8NnDoGjA2H3G+t7aWEvfWTasiPSxo2xM4evNo8u8pYTeWwDUN5j1K0X0sa9sWviq83j6mLdXAfpnjKvLi59ZNoSAnLCEVRfW05fow1OMXNRycjGvpU/Y+DKCBwR9bhQ9jjmgJQxL/WMaeA9NYtR6yNwhNPvEtnvyINQwBJUNZpRd9O8hqySwAEh2BfLUVuIQOCIpfeVsffxA0UNeeNeyHi1evF7vocjjG+Nslv/vk8H7DTMpY9MWzb3reF20Ap+f6Bv5nDCEcVIW85IvwsAWQgc0Jh8Voc6t+V445iR6iZwhDDeUjjebwQcNtKuWd8w1RM42ht1bx719wLgAIEDgIKGuUFvaIwaChyNjX0MMPZvB0A6gQMa83HNOtS5iTFuzSMYoJICR0szHADM8DsC8JDAAe25+S5NhaE5gQOAIgZ4ChBK7/UUOJqZ51nDPL/pGW7By1FbiEDggCjsiyWoaiu9347H1HVVBQ4IxO6Yl3pCHAJHA9/60qc9ZeA59shcVBJCefH7/vP05f2meLEsf2D130nbHKbZmvvNnk/+4/uDPv+b9S9bD2BMtgrO+4M//XONdIC0ATEJHDnZHshr3Tv1VSJRAyITOM6yGVCa2PGQqAHxeQ/HQVb/A+wK52m8G5oqIG/gqKDHt3E44djHcn/GpXo2icMupZu8FbUQdEfgSDX5+p7XWkx7xhlzJg89A/0SOB6bakGvSezIYobkoUlgAALHloFX8DjEjlyuazhA62oJGIzA8bQB1uu+iB153VSyi3529WFsPqVyq4uleWw2ngqa97mrPCofUammuw+qOOH4WPMlmJXTjgo2yptxIriIwIXA8RFpI5rf/NKnbVdNKDtQgv9a7LJIG1G5LgDDEDjsaqG5OgBjePmi9Qja+g37WXi/+aVP/6FDfoBP6m77nvqEQ9rohSsF0Lt53zRqD+vLbzjngHieWki/9Yl/+rPfrzUWops0cEgbPZI5IIJ96+dnr/KH8DG3SQMHALtkuE+7hA/JY0ozvofD8Ua/XDuo7ze+9OnMU++z3/rEyQdzmDFwAJCoYMqXOSYzXeBwi9w7VxDqyH+wcc9Rx0ymCxwAPFQ12csccxA4APiEBueIMscEBA4APtbsqaXMsccf9vbfpl8EDgAuGr9HSuYYmsABwLI0TxsrmWNc0wUOX1XZO1cQSgiRNlYyx6CmCxwA3AiUNlYyx4hmDBxukfvl2gF06uWL1iOAdNoVsvtPoh1vrD77Lf/Jlef80Z/9eo+L4YwnHMuy/JEb5Q65apBd0LSx8mBlLJMGjsXu1RvXC6Br8waOxR7WD1cKoHdTB47FTtYD1wgKCf08ZeWpyp0/6vA7RlezB47FfhabqwMwBoFjWexqUbkuAMMQOD5ib4vGFYGiOniesvJU5Uq/z1OWZXnZegCBrDtcN5NwXKIGFGJ9oyGB45bY0ZCoAdlZzYbR9fHGInA8R+yoTNSAjKxdBCRwbBE7KhA1IJdhF6v1bRy+6bxzL/7wJ79sPYY+DDuT2xE1IIvpVqcpk0fvz1MWJxzpnHZkJGpAFpOuSA48+uSE46BJ5/k5cgbkYgn6yByxY4DjjcV/nv6wP/7/987/2LR/5FIrzQZZWHY+Nsd/xX6MxfPFHznhyMcqcPHHDjOgAIvMs8aNHX88xPHGInAUMu2iIGdAOdMuLKlGzBzDpI3Fm0YLudl3B14mJAyoY+BlJJs5Hq/0ywlHA10vHBIG1Nf1olHbQJljpOONReCII+CCIltABAEXh+iGyByDpY3FI5U4tnf3QiuOSAHBSRtHeLYSksDRB8kAYB7jHW8sy/Kp1gMA4GmON45bv420T0OmjUXgAIA4Rk0bi8ABAFQgcABACAMfbywCBwBEMHbaWAQOgLB8PO243j4WO3zaWAQOAGhrhrSxCBwAkTnkOKKr441J0sayLC9ftB4BABu++6d//g99IUe6rtLGd//s1+fZhZ1wAET3XecciXpLG62HUJWvNgfogHOOx/pJG7NFjZUTDoA+OOfYIm2E54QDoBtr5nDU8Qn9RI1l4rSxCBwA3fF45WP9pI2Zo8ZK4ADoj6OOjqLGIm0syyJwAPRr0tghavRJ4ADo2+XNpGMnj+/+6Z//w8/+SetR7CNtXHvxxz/5ZesxAJDTSMnj/rM5XcQOUeOewAEwsh7DR8oHgMPGDlHjOQIHwCwih4/D3zISJHnIGQ8JHADzahVBsn+JWcPYIWokEjgAuJUriNT/dtRqyUPO2EvgAGBM2cOHkHHGi+8KHADM4T/aE0H+U/EiK4EDACjOfy0WAChO4AAAihM4AIDiBA4AoDiBAwAoTuAAAIoTOACA4gQOAKA4gQMAKE7gAACKEzgAgOIEDgCgOIEDAChO4AAAinv5ovUIAIDhOeEAAIoTOACA4gQOAKA4gQMAKE7gAACKEzgAgOIEDgCgOIEDAChO4AAAihM4AIDiBA4AoDiBAwAoTuAAAIoTOACA4vzn6QGA4pxwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHH+8/QAQHFOOACA4gQOAKA4gQMAKE7gAACKEzgAgOIEDgCgOIEDAChO4AAAihM4AIDiBA4AoDiBAwAoTuAAAIoTOACA4gQOAKA4gQMAKO7li9YjAACG54QDAChO4AAAihM4AIDiBA4AoDiBAwAoTuAAAIoTOACA4gQOAKA4gQMAKE7gAACKEzgAgOIEDgCgOIEDAChO4AAAivOfpwcAinPCAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcS9ftB4BADA8JxwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnP88PQBQnBMOAKA4gQMAKE7gAACKEzgAgOIEDgCgOIEDAChO4AAghP/tn/6HrYdAQS/+s5/8svUYAJjaddT4t3/tnzQcCeU44QCgpZuDDecco3LCAUAbG9nCOcd4nHAA0MD2SYZzjvE44QCgql1hwlHHMAQOACo5dm4hc4zBIxUAajj8lMTjlTE44QCgrCyJwTlH71785wIHAMX8r/nOJ/6ezNEzgQOAIjJGjQuZo1/ewwFAfiXSRrkfSwVOOADIqUImcM7RI4EDgDxqHj/IHN3xSAWADCo/7PBspTtOOAjnR//st974136v9SiAVG33fkcdvRA4CORH/+y3rv9R7ID4Ipw0yBxdEDiI4iZtrGQOCCtC1LiQOeITOGjvyahxTeyAUEJFjQuZIziBg5YeRo0LmQOCiJk2VjJHZAIHzaSnjQuxAxqKHDUuZI6wBA4aOBA1rokdUF8XaWMlc8QkcFDVyahxIXNANR1FjQuZIyCBg0pyRY1rYgeU1mPaWMkc0bz4LwQOyvunBdLGxa+JHVDA/9Jt1Lj4+zJHJAIHZRWNGhcyB2Q0QNS4JnYEIXBQSp2ocU3sgPMGSxsrmSMCgYMi6qeNlcwBhw0ZNS5kjuYEDjJrFTWuiR2w19hpYyVztCVwkE2EqHFN7IAUM0SNC5mjIYGDPKKljZXMARumihoXMkcrAgdnxYwa18QOuDdn2ljJHE0IHBwXP2pcyBxwMXPUuJA56hM4OKijtHEhdoC0cSFzVCZwsFuPUeOa2MGcRI0niR3VCBzs0HvUuJA5mIqosU3mqEPgIMkwUeOa2MEMpI0UMkcFAgePDZk2LsQORiVq7CJzlCZwsGXsqHEhczAeaeMAmaOoF/+lwMFT/t85osa1f13sYAj/s6hxwr8jcxTzqdYDIKIJ08Yy62/NYKSNkxSwHCccfIJNd3HUQZ/slBk55yhB4OAjosYNsYNeiBolyBzZeaTCskgbT1ETuiBtFKKw2TnhmJ1t9SFHHcRkR6zDUUcuAse8RI10MgfRSBs1yRxZCByTkjYOEDuIQNRoQuY4T+CYjqhxkthBK6JGWzLHSQLHRESNXGQO6pM2IpA5zhA4piBqlCB2UIeoEYrMcZjAMT5poyixg6KkjYBkjmMEjpGJGnXIHJQgakQmcxwgcIxJ1KhP7CAjaSM+mWMvgWNA0kYrMgfniRodkTl2ETiGImpEIHZwjKjRKbEj0Yv/SuAYwv8jagTzb4gd7PFDaaNnb8ocCQSOEUgbMckcpBA1xiBzPCRw9E3UiE/sYIO0MRKZY5vA0StRoyMyB/dEjSHJHBsEji5JGz0SO1iJGmOTOZ4jcHRG1Oid2DE5aWMGMseTBI5uiBrDkDnmJGpMRea4J3B0QNQYktgxFWljQjLHDYEjOmljbGLH8ESNyYkdFwJHXKLGJGSOUYkarGSOlcARkagxIbFjMNIG12SOReAISNqYlswxBlGDJ8kcAkcgogaL2NE5aYMNk2cOgSMEUYMbYkd3RA1SzJw5PtV6AEgbPEFX9EXaINHMrfLiv3bC0c7/bVPhkX/TUUds/9PE+weH/btTnnMIHG2IGqSTOWISNThjwswhcDQgbXCA2BGKtMF5s2UOgaMqUYOTxI7mRA3ymid2CByViBrkInM0JG1QwiSZQ+AoTtSgBLGjMlGDombIHAJHWdIGRYkdFYga1DF85hA4ShE1qEPmKEraoKaxM4fAkZ+oQX1iR3aiBk0MnDl802hm0gZNaLy8pA1aGbj3nHBkY8UnAkcdJw283NORIc85BI4MRA2iETuOkTaIY7zMIXCcJW0Qk8yxi6hBQINlDoHjOFGD+MSOh0QNghsmdggcR4gadETm2CBt0IUxMofAsZu0QY/EjhuiBn0ZIHO8+G8EjmT/l6hB5/4tsWNZlmX5gbRBh77WeeYQOJKIGgxj8swhatC1rjOHwPGAqMGQJowdogZj6DdzCBxbpA3GNk/skDYYSaeZQ+B4mqjBJIbPHKIGQ+oxcwgct0QNJjRq7JA2GFh3mUPg+ARpg2kNljlEDSbRUewQOD4iasAyROwQNZhNL5lD4BA14Fa/sUPaYE5dZI7ZA4e0AU/qLnOIGkwufuaYN3CIGvBQL7FD2oAlfOaYMXCIGpAueOYQNeBa5MwxXeCQNuCAmLFD2oB7YTPHRIFD1ICT4sQOUQM2xMwcUwQOUQNyaZ45RA1IETBzvPhvhw4c/6eoAQX83Uax43+UNiDZvxcsc4wcOKQNKKpm7BA14Jg4sWPMwCFqQB11Moe0AWcEyRyjBQ5RA+orFztEDcgiQuYYKnBIG9BK9swhakBezTPHIIFD1IAIcsUOaQNKaJs5ug8cogZEcyZ2iBpQVMPM8alWL5yFtAEBHZ6Y0gaU1nCW9XrCIWpAfOlHHaIG1NTknKO/wCFqQEdSMoe0AfXVzxydBQ5pA3r0XOwQNaChypmjm8AhakDvrmOHqAFBVIsdHQQOUQOGsWYOaQNCqZM5QgcOUQMG8y//4i9aDwF4QoXMEfdjsdIGDEbagLAqnDtGPOEQNWAwogZ0oeg5x4s/iRQ4/g9RA8YiakBf/v1imSPQIxVpAwYjbUB3/odiz1ZCnHCIGjAYUQO6VuKco3HgEDVgPNIGDCB75mgZOKQNGIyoAYPJGDvaBA5RAwYjasCocmWO2oFD1IDxSBswtiyZo+qnVKQNGMy//Iu/kDZgeFk+ulLphEPUgPGIGjCVk+ccxQOHqAHjETVgTmcyR8HAIWrAkKQNmNnhzFHqPRzSBozHOzaAw+/nyH/CIWrAeOQM4NqBc46cgUPUgCFJG8C9vZkjW+CQNmA8ogawLT12vPjvTgeO/13UgBFJG0CKf5CWOU4FDlEDhiRqALukZI7jn1KRNmA8PocCHPDfJ3x05cgJh6gBQxI1gDO2zzn2BQ5RA4YkagBZbGSOHY9UpA0YkrQB5LLxbCXphEPUgCGJGkAJT55zPAgcogaMStoAyrnPHM8GDlEDRiVqABXcZI6nA4e0AUMSNYDKLrHjNnCIGjAqaQNoYs0cHwcOUQNGJWoAbf2DX/snHwUOaQNGJW0AEbz4xve/0noMAMDgjv+3VAAAEgkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUJzAAQAUJ3AAAMUJHABAcQIHAFCcwAEAFCdwAADFCRwAQHECBwBQnMABABQncAAAxQkcAEBxAgcAUNzL1gOAZVmWz/3g3Wqv9dqrr1R7rfc/+LDaa/m9zvN7nef3Oq/m77Usy7tf+1ydF3LCQXujpg3YYLM8z++Vxed+8G6dRVjggFIq36Zwnjyaxah78/sffFjtV3vt1Vfqx47SLyFw0JjjjSwG/tUGzm2jbsyLXy2TwY46BA5aqpk2YHI25lwq/2rDxA6Bg2Yqp42BlyQyGrtPBv7tKm/MNR+vLC2OMEuszwIHAKVIVLkMcNQhcNCG4w3CGrtb6t8rj/0Ljv3bLVljh8BBA966AQ0N/Bbj1fCZo9MnLAIHtdVPG5bX3g1/YlT/Fxx7S15a/IKOOh4SOBjc8AfIlKBtshs+cyzTHHUcjh0CB1V5mAJBDL8fL37HYo7FDoGDejxMgQ0z7FWT/I4zHHUs+5d0gYNKJjnbGP5gfB6TpNVJMsckv2blV1x2HnUIHAzLhjGSSZKcX7OcSTJH5NghcFCD4w16NEmYa/JrzpM5JjnqWBLW+Zd1xlHNv/o7f+v6H//GP/8XrUYSWeUqNUkb56fcj7/5het//PL3fnbyBw7p59/+4vU/vv6dn7YZR2y7qvT+Bx/W3zBee/WV+vvizW9aZ8ZF+E3PSKzS+nL1f9N1tX/3a5978v8d6oTjZh998k+oXKUx0saTf8LNPvrkn3CgSpPc/S9Xv2nNGdfvic7eKjU86nhy5R8ncDy3a8oc11QpxXNzeHtuz/Y85bldc7DMcXLJnqRKZ7z/wYfHZtwZrTLHmVXiWJVavatjeepuc5DAsb1f2k1X9avU4/HG9uyNds7RainZ3i8L7abdRbozVZrnkGO7DoNljuXolT25LgU56hghcKTslDJH/Sr1+EbRlNUtWuaoL6UC7uBTKhCwSpV3ppQKyBxZ1qW2Rx3rdjBC4CCgVmmjlxWEjszWVJN8NmfVahue8OJ+7gfvdh840m/KZz7kUKUU6TdSMx9ypP/uAW/fq0n/3VUpRekZF/ktHdnXpYZHHd0HDgJyvMFgZmutqQ45Vi5xBQIHmfX41g3ghsxRTcPMUflX7jtw7D3/n/N5Qc0qNUwbRT+ccv7vl1B/fdz7W2d/XtDFYdLe3zrgx1VWRRtsb5XqzLiGmePJC11hXar5K/cdOGDV8G6siy2Q8/TYJCa80NWOOgQOsvEwBQYz4YOVZcrMsVT5rQUO8uj3YQrEN/Y+FFDbzDHqUUfHgePYWw1mextHnSr1frZx7PHwj7/5hanOuo9VaaSPfaasxcd+3+BVyr4JHft9K79xquHHR5fNb3zfdr5K5X7rjgMHLLPefi0T/+JThbxr0/7ibc050QqFLYGDs3o/3oB0c24/y8S/+DLx7579Fxc4OKVt2ph2IWBObQ85Zp5u0/7ueY86BA6OkzagMpmjFb/7eQIHwA4zbzzNyVutZDnq6DVw/Pyv/7XWQ+hA0SoNc7zxw69+JtePqqb+wheqSmHfPvmjr3++wqv0vumerFLvv36iOr2018lf/2WucdSRZQddf8jrf/lX539UTBWqNMAbRbPsoOui8MZb75z/UTGpUoose0NHVXrt1VcO7Pp5q9TwsOHYr58oS5XWafvm2++d/1H31sofq0A3gSP7zfqQsaNOlZqnjZNrTfab9Y62inSqtOGy5WS/DU2s0vsffNj2eH/XpluoSoU21BQlMkf2KpWOHQcq0EHgKPpcYJjYoUopij4XGGZDVaUURU+8VSlF0Q31oTM3+jc6rdKBCkR/D0ed92r0/o6QmlXq93ijzrsQYj55TadKKSJUqfkbWR7OxDpXue27i5q/oyVRuSrtqkDowFEzB/SbOVQpRc1Vqd/dVJVSqNLFxmZTc+T9Zo4xqpT+AZa4gaP+3tbjblp/zG1XwGNzu/56VLRKhR7e91WlVvf3oarU/JBjeaYb668SPWaOwaqUUoSggSNlH333F7868JO3/62+MkerKrXKHOXSxkhVOkaVUgSsUoTMcSPlmpaoUl+ZY8gqPTzqiBg42u76vWSOtuPsZZ9ouwapUgpVShG5Std7TNtx9pI5xq7SRh3CBY4I+32EMWyLMMLKc+bA8UaE76qKvE+sVClF5CpFOORYp2eE6xg/c8xQpeeOOsIFDgC6M/PXfl9Th4v7UsQKHHtv3Pc+4kr/+xGOEJ4Tp0rVonqF441eqpR3Oeu6StXu7ONXKcIhR5wqNT+O2ngrw94+771KN6WIFTgAYACOOi4upQgUOKIdKkQbzyraqCoccnT67o1rEZ7a3lOlFL1Uqe0hR7QqBRnPzdoVrcNrVmk96ggUOI5JP0E69hGjMahSClVKoUopVClF0SpFeMy05DjnGKmXug8cjM2xJCQKssXGEaQgFrGLEQJHSqyLH/1K67FK9Sdq8CoFWbniVCnIjvKkJlWKXJAnla5SkIKcnLlxZtxJIwSO5VGtu7gSFahSClVKoUopVClF6SrNkDl66aVBAsfyfMV7uRJ1dFSlhnfzHVWpIVVKUb9KQfbXXUpXqcea3Btgxo0TOJan6t7RlahGlVKoUgpVSqFKKVQpRe9VevGN73+l9Rg+Fuozn6//5V+1HsLTQlXpjbfeKfFjzx9vBPlc3CpXlbKf+gxQpQonYT1Wqf4BYfwqRXgLVMAq1SzLUCccAPCkMR6sZFezLLECR5xDhTgjuRdnbGGPN5ZlefPt987/kCzCHm8sQ1SpwnLZY5Xqb65dVKl55ohZpfc/+LBOZWIFDohw7AkDaL65xqQsz6lQmXCBI8Lte4QxbIswwkLHGxlFuJlQpRSqlEKVUqRUqW3miFyl0pUJFziW1rtphL08RdtxRn6Ycq3t3I6/Q6xUKUWPVZrtwUrkR07XIlepaGUiBo6l3W7aS9pYtRptLzvEqtXcVqUUqpRClVLsrdKcmSPxBKhQcYIGjqXFbtpX2ljVH3O5ta/cuzfqz+3sVarw1pZ+q1Rz5+iuSk221V6qNFvm2FWlEsWJGziWurtpj2ljVXPkfd1pXas5t1UphSqlUKUUZ6o0T+Y4UKXsxQkdOJZau2m/aWNVZ/xF175h7uD73SFWqpSiryq12lN7qdIMmePMx84z1ifWN41uKPT1mr1HjRuFqlRhe6j5adhCX/bXeyC70VeVWn2aupcqtf20eRdVav6B/OBVylKfbgLHKuOGOljUuJaxSnXuRJtM9YzTe7BAdq2XKg2zofb4HqlE8avUvERL7Cqdr09ngePi8J46cM64d7hKNU+8m0/ywzO8WpWal2hRpTTBqxShREvsKgUp0RK4SmdK1GvguPZwW50qZDznYZVaPVaPM8OXhEnepEqhSrSoUpqAVYpWokWVErz/wYc/+vrnt/9O5SodLtEIgYNEn/vBu62HcCva3F5av4PsSaqUQpVSqNJDSpTiWJWif0oFAKoZZncv6tinVwSOWTjeSBFwraFfOjyFKqV47dVXBiiUwDGFgGkDYDXAVlpH74USOMYXM20EnDkxKVSimDtEQDELFbDPFSpReqEEDvhIzPWFrgXcHkgXc00I2FSJb+kQOAbneAO4YR9Np1bpHtZK4BiZtAE8yT6aTq3SbddK4BhWzLQRVsw1hQHE3BjCilmumOtD2Fo9Vy6Bg6pizpCwlGuXmLtCWMq1S8xyhV0iniyXwDEmxxu7xFxKGEbYXSGmsOWKuVDE/IqO5alyCRwDCps2Ys4KmFbMHXQJvFao2C43j1cEjtGETRsA6WLuoIvMsd+lYgIHlcSfDFCO/h9J2KIFbzOBYyhhjzfCToPIFO2AsDtBZGGLFnkKKNpe73/wocAxjrBpA+CYsNtnZGGLJnAMInLaCNv9S+DbFMZjIhwTtm6KtpfAAQBHyBy7CBwjcLxxTOTFgiGZDseo2zHRvqJD4Ohe5LQBkEWojfNG5MyxRCqdwNG34GkjTqN3R+kOC776Rxa8dJEnhdKlEDiYVPAFglEFWfrJLviSEqHxBI6OOd4A8rJrnqF62wSOXkkbQAl2zTNUb4PA0aXgaSO+4IsCYwu+ZcYXvIDBl5eG1RM4yC/4chCfAp4UfMWPTwFPCl7AViuMwNEfxxsnBV8LmIFMeVL8AgZfZ5p8RYfA0Zn4aSP+QgA8FHy/XHpYatTwhsDRk/hpA6AameO8mjUUOMjJ/IdEJssk4pexWisKHN2If7wRfwHtgjJmEX+V70L8MnYxX5RxJXD0IX7aAGiii8wRX4UyChwd6CJtdDHn499nMBWzJpf4lVTGReAAgApkDoEjOscbQFt2ylwmr6TAEVoXaaMXXUx1ZtPFNtmLLorZxUJU6GvBBA7O6mKS90IxM+piZe+FYmbUSzGzL0cCR1yONzLqZYYzISkzo16K2cuKlLeeAkdQvaSNXqY3cNKce2Q5E9bzZa4fNJV/9Xf+1vU//o1//i/y/vwx0saPv/mF63/88vd+Vng4Xfr5t794/Y+q9KSbKr3+nZ+2GUdsFar0/gcfdrGdv/bqK89t56F6KWw971fvLPHICcduN2njyT/hpl+f/JNqwt5J3Kx9S9MqhXVfpfs/6d35XWeGKp0XsEoBV6cnV+8swUjg2Oe5bJExcwxwvPHcrmk3vfbcSqdK156rUuI+EXA1L+FklXbppaT3C1TNKu0SqqQbq/f5zCFw7LCdKrJkjl7Sxobt/dJuutpe41RptV2l5vtEEKr0nOsNMniVgmSOh6v3ycwhcKRKyRMnM0dHaeO5tkvZKSvvpkFm8rWU1U3mSKlS830io2NLeZMqBZxTz1mr2kUvNa9q4up95is6BA4AaK955kh3LHMIHEnSjy4OH3JMcryx92+eFHACp99IzXzIkV6l5jemGe1dxBtWKeDMek5fvdSqsAdW7wOZQ+AIoaO0AQDL/swhcLTXV9qI+alxeE5H9+J9UdhC+irsrh1B4Hhs71OSgb+W48BHYXP9/QMCztu9Z7ZzPlXZW6UIJ+G5pC/fEaoUcIrd2DuDgvRS5cKeXL3Tm1bgaKyv4w0AKogf5q4lZg6Bo6W+0oaHKcCNvvbFvvRV25QNQuBopq+00Z2+5ipcSPZc9LWOPfyKDoHjgWNvyBjvbRy7/jttiWZ7g8Kxx8OqdP7f6mvVTlGiSoeFLe+xuRPkbRwXpcubffXe2CwEjjYcbxQVdgWEFA45uNbdgvZcAwscDXSXNix/wIbudsTudFfhJ3cNgaM2aQMYT3c7Yne6q/D93iFwMJrupiXcE/S5193idtPGAkdVjjegie5W6h4pcgXdFfl6ExE4tvz8r/+1jD+tu7SR6Idf/UzrIXTgR1//fOshdECVUqhSioHXpYyZo06VLpnjZYUX606WnLH+kNf/8q/Wf+wxbWwfb2Tp1PWHvPn2e+d/1Cpa/M+yN2SvUjRZqrT+kDfeeuf8jwritVdfue7nLqr0/gcftj0WzbIuxe+lk3Wuv3qvoxU4PiHvkcZyFzvGkD0UD7mhZr8NVaX0Hxh5qzhAlVJkX5eCV+lY5mi7egscH8keNW5++M+//vmwjfukJ1u56Pnb+Q01yPFG0RPvYWJH0SoF3yrS9Vil+occRdelYXopwurtPRzLUjhtXPT+5LXO077en7zWucqqFOdVyqlzlVUpRcwqpd9iBVm9BY5KaWMVs2vv3d+g1Nzh+t1Na15fVdr7WkEOwBLVvL7Zr0i1UnddpSxSSh1n9Z49cNRMG6uYXXutbdo4/IrNt5P6V7bHzFG/SvFn3L36V7bHzDFAlbLYLnWo1XvqwJGSNt79xa8O/OTtfytm1z4npV9LVKmv3TTlmqpSqyqZcSn/liql/Fsxq/Rc5oi2es8bOOqfbVyL2bXL3fFG2/2sl9207dVUpfivnq7t1cxbpXKHHCNVKZf7agdcvScNHG3Txipm116LsJMljqHh85QI1zHCldoWoUoRxrAtwnVUpRQxq3S9DEao0v0YJg0cPMkXmTO25m/0mY2CVxa84DMGjr3HG3sfcaX//ZgxebU3IJer0sORdHS80bBKDcWpkhmXQpVShK3S+x98GKdKNyOZMXDwJMcbQHbB77mpabrAEeHdG9dixuRot8vRxrOKdu1UKUXMKkUbVbSrtlKlFNFGdX3Vpgscx6SfIB37iFFzWY43mlSpu/un4XspC1VK0UuV2k7SXqrUVp0qCRx4mAKU1d2NASUIHKlSYt3MAXmlSilUKYUqpVClFKqUokKVBI4dtmvdab9mP96oWaV+b5uG7KXsVClFL1WK/GAlTpXaKl0lgWOf5yquX6+pUgpVSqFKKVQphSqlKFolgWO3+7r326/l3r1RoUr9Hm9cjNRL5ahSii6q1HzOdlGl5spV6cU3vv+VLD+oI6E+GfvGW+80fPWNwBHqE2hvvv3e/R82X7yWYJ9Ae7JKhewqfqgqvfHWOzHfJR1qxpVbl04Wf5IqnRRqxl2vS0445hVz2YXSIkTVaSn+zGYMHK//5V+1HsJHGgbkh2mj5u3ytrDHG0ukW5w41+tenCrFGcm9OFewdJXOTN55qnRGnLHdXK8ZAwcAUNmkgSPCIUfk441VhJuJCGPYFuFmQpV6GcO2CNexTpV6P+SIMIZtEbr9vkqTBo6ldeaI0A0p2s6r5149yPOUi7ZXM/7at2pbJTMuhSqlv3r898AFXJfmDRxLu8wR9pMpT2o1t3vZR1etrqkqHXvdaJn1WqtrWvnqnLwE1qUU0dalqQPH0iJz9HIPca3+HNt4xbBbRf0r29fat6pfJTMuhSodeMX4hxxLsHVp9sCx1M0czWf14RlSc273uI+ual5fVYr2WnnVvL6tqnT+5qH5uiRz3Ni+IgLHstTKHP2ufas6c7vffXRV5yqrUpxXKafOVValk68ic1w8vBYzftPohkJfQhpkSueaGIW+7C9l4Qj7POVeoS/7CxI1cl2IQlVKmXFd7BOrQjPOupTCupQicV0SOJ6QMXYEmdJLgeU14/RO30Q7mtirjNM7SNRY5b0QGau0a8Z1lDmWrDMuzrq0ynghmqxLS29LU6t1SeDYcjh5RJvPS8m19fAMP7CD9jWrrx2e4aFyxkWhC3G4SsdmXF+B4+LwjAu4Lq1KXIia69Kqx9Wp8rokcDzwuR+8u/6Phxcm7GReKi6sDyf5me2zx/l877VXXylapToqXIsKM67TwHHtYS9FXpeuFb0W1WZc12vUwxl3vkoCxwOXwNG1ARbWpfPJfOFaxOFaxOFaxFHuWviUyhZpI44xZjJkZ4LH4VpsEzieNUbaAKAamWODwPG0YdLGGN0/DJcjlDHuqocxzOUYY5qXuBwCx8jG6PtloJUISjDTKSH75RA4njDM8QYA9YmATxI4bg2TNobpeGAewxxyDLMCZ7wiAscnDJM2RjLMAgTlDLO9jWSYi5JrERY4xjRMo4/ERQlInA3IRQkoy0UROD7meCMgSw8kkmgDGuminF+NBY6PjJQ2RmpxYEIj3WmMtCCfvC4Cx7KMlTYACEXmWAkco9HZMC3TnwoOXxqBY6jjjZGWm8G4NGHZ2MIa6dIMtgIcuzSzB46R0gYAYckcUweOwdKGbgasA5ENdnX2mjpwAADH7I2D8wYOxxuRDXZbAzVZDSKb+epMGjgGSxsA9GLazDFj4BgvbQzWvuNxgYIb7B56PONdoMHWhMQLNGPgILjxFheobLD9jPhS1u3pAofjDYDujHcfMt7S/fAazRU4pA2ATskc8W1fo4kCx3hpY0jjrSnQxHib2ZDGu0wba/hEgWM843XqkFymLki6XXCZuvDcZZolcDje6ILVBDISdrsw5GV6cjGfInAMmTaG7FGAbUPelgy5nt9fqfEDx5BpA4CRzJA5xg8cQ5qhNYHzrBW0dX2xBg8cQx5vDLmCjMrF6ohtrCNDXqxRl4vLxRo5cAyZNgAY1aiZYzVs4Bg1bYzajkPer0AEFo2+DHm91os1bOAAAIJ4/4MPxwwcjjf6MuqdCgRh6ejLqNdrwMAxatoAYBJDZo7RAsfAaWPI/hubS9adUe+YBzbwJRtvARktcNCdgdcLiGO83YvuDBU4HG8AzGbgm5bBVv5xAoe0ATAnmaMLL1sPII9L2vj5t794/eevf+en9QcT34+/+YXrf/zy937WaiSRlwm9lEKVUgSZca+9+ooZ16PrC9d1lcY54VjursSTf9Kd7PH2Zu178k8430sj3Zc8Z8gZl31LNuNSnO+lyFkql95n3AiBYz3eeK7ufV2P0p5b6ZqsgGEXCL2UQpVShJpxS9QcrJceeu3VVwaoUveBYzttrDq6Hjfyrg7ba5y7rtWovZSXKqUw41Jk7KWw9zDnbXdLLzOu+8CxpNW6l+tRTsrqZgXUSylS+kSVzLgUZlyKYWZc34Fj4E+mLFEPP3MZ+F4EIrOw0ErHgSPlYcq1LgJgIek3UjPfcumlFOkdokp5/+Z4zLgUI824XgPH2Gcby+h3IcNz+brmLrlrLl9YvQaOsQ2/XVkRoCErDE10GTie+5qvh+KfOJWw98x2zjNevZRib2+oUom/PwYzLsVgM66/wOFhCgDbHHIE1FngGD5tzMBCAM25saG+zgLH8KwCA3ARByAWD8BFjKanwHFzvHHsYVXwR1zZHXs8XO6hcswlQC+lONYVqlTu3zqpYTI241KMN+O6CRwzPExxZwyQUcw7nGn1ETikDQAOkDni6CNwMAYzH0Jxn0NNHQQOxxt0xKUchnw8DJcyiOiBY4a0AQDDCx04NtLGj77++YoDKavcPfEPv/qZQj/5gLA3GSP1UjmheimsHqtU/0yuyYwLu/48p8deeuhl6wHsk6VT1x/yxlvvnP9RMWXp1PWHvPn2e+d/VEx6KUWWXlKl9B9ixqX8EL20LWyVXnzj+19pPYan3Rxv3Dfr5/723zz2k9/9xa8u/7v5Jcl7e3HfrFmqdH4RDHV7UbSXhnkPR6Feaj7jdnl4NcPOuL2KztA4q3fk6TnDjAt6wnGdNoqev4VNgnsVPX8b5t6rQi8NUKWivWTGpf/wAXrJ6p1inhkX8T0c1dJG5Ve5lytu13na1/szxTpXufcq1Rl/L++bee6+34xLEXD1DnXUuppqxkUMHBc1a1T/evSVNs68VoRJXvP69rtP1Bx5kBXwgPgz7oDszxrCrt4RlqOL2WZcuMBxOd6oX50I12Ov+ntbj7tp/SvbY5Xqj9mMi/mK51m9U0w442IFjl1p4/p9Mem2/61q1yPL/URKv5aoUl8rYKte6qtKrXqp+Qq4ixmXIv7qHeGQY84ZFyhwNDzbuNbLCth2DUp/9bZzu+3V7GWfaDtOMy7Iq2e5C7J6p5h2xgUKHKsIHVN6DOcndoSdLMIYtkXopfhVijDCCFfqOWtijlClCGPYFuE6Jo6h4Y1QhOvY6kpFCRy+wnxIEY4ugUSRv6aCAYQIHIcfpux9xJX+98sFwPrHG+WqFCGqPydOL0WuUpxeinBz/Jw4VYrcS3FmXORDjji91GTGtQ8cU51tuIEACMIRbGXtA8dFtFucaONZRbvF2RhPw8kc7dpFu2qraKOKdtVW0UZV+qoduymKVqVo41mZcY0Dx/njjfQTpGMfMcqo4fFGR1VqSJVSqFIKVUoRoUrxDzkiVCmXloFjqocpADCzZoEjY9pIiXXNo1/zd29UrlL8+4YnddFLzalSin6rVHOxilCl+ItVhCplEeg9HGds17qLK1GBKqVQpRSqlEKVUqhSijGq1CZwlHiY8lzFI1yJ5scbF3WqFP+OYVvkXopDlVJ0WqXKS1bzKnWxZDWv0nkNAke5t27c172jK1GNKqVQpRSqlEKVUqhSit6r9OIb3/9KzdfbThuhPsv0xlvvZPk52e8VQn226s2337v/wwi3C6F66ckqRRCql3LNuOzm7KW9szhUlY71UoVznVAz7s2336u8Vg/yHo6w4jxMqSZC2gBOsnaRXdXA8fBhSpxbnDgjuRfndjnOSO7FuYKRqxRnbHGu1704Y4tzve7FqVKckdyLcwXXkVSOlfUCx4TfujHhLQJAvyY85Ki5T1UKHOlpI0I4jTCGbRFicth3b1xEuI4RrtS2CCOMcKW2RRhh/Su1dyuKUKUIY9gWYcbdjKFa5oj4Ho62HRP2vaI32nZthDmTom0v9VKltuOMv0Os9FKKAVbvCndN067eNQLHgYcprbq2l7Vv1apvnnvdUMcbF62uaS87xKrVaM24yK+7HLpxsnqniNZLdQ45igeOw2/dqN89GV+x2glV/a7tax9d1e+lHqtUf8x97RArMy5F16v3UuveKVovVdi2ygaOk28Urdm1Pa59q5pd2+Pat6p5ffutUs2Rm3HRXisvq3eKaL1UOnNEfA/HtTqdlPdV6n84pU7Xbr9KzOcp1+r0Ur87xKrO+PvdIVYRZlw1hxe0Hlfvi2oL2lS9VPCbRvN+DrbQ19hlb9a2H4Ut9DV2Kc0aP3BcFOqlIFM6l0K91HvUuJngDWdcTSdndy+r972a63mcXiq3mJcKHIW+dSNj4xZq1gjfvZGxcdObtaPAscrYS9G2h4wy9lLvUWP15ARvMuNqyjK746/e9+qv50F6qdB6XiRwVPiOr8O9W7RTI6SNa4d7d2+ndpc2rp3ppWhXvJzDvTRGzrjYvuLVZlx9Ged4zNX7Oa3mePNeKrGq9xo4rj1s34HjcLqH7RswDte3t5ciX/FyHvbSYCHjWvoVLzrj6is0x+Os3s+JMMeb9FIfgWPCrzBfRejLJoZJGwe46LOZ9oovLvp8sl/xzJ9SmTZtAMBIsietnIFj5rQxbQSemYs+oWnv8mc280XPu8pF/x6OLsy88cw8FWEqFjpOyhY4Zj7eAIAhZQyaeQLHzGlj5tQPMImZDzlybXMZAsfMaWNyM89AmJD7q2llufTew3GK6Tctl35acva0XPqTzgYOxxvTMvdgQqL2tM5f+lOBY/K0YeIBTGXyG62Tu97xwDF52gCA2ZzJHN7DcdDkxxuTx3yYmdWv9RB6dTBwTH68Mfl8QwNMzpYzuckb4PACeCRwTJ42AGBmxzLH7sAhbbi7nTzdA5ZBy+CBHvAeDgCguH2Bw/GGXC/XA4vF0GK4vwd2BA5pAwC42JU5UgOHtLFI9CzLog1YlsXdLcuyaINlWfYsid7DwQ5mF3AhfLNLUuBwvLGYWgDccRu2JO+PjwOHtLFIGwA8Q+ZY0nbJB4FD2uDCpAJuuBnj4mEzeA/HY2YUF5qBCxGcC82QYitwON7gwnQCniSFc7HdDM8GDmljZS4B8JC7stXGpvl04JA2AIADnssc3sOxxfHGSnIHNlgqV5bKbU8EDscbK1OIG1qCGzYYbmiJ1ZOr5W3gkDYAgJPuM8cnAoe0ceFe9kJgBx6yZl5YMy9uusJ7OACA4j4OHI43LkT1C1EdSGTlvLByXlx3xUeBQ9oAALK7ZI5PLdLGJwnpPElj8CT3sjxJY1xb10/v4eBZJgywi1zOhk853rhmtgCQhXu2a6+9+ooTjo9JGwBkJHNcEzh4mnkCHODOjee8bD2AKHZNkh9/8wvX//jl7/0s93BG8PNvf/H6H1//zk/bjCOHcmuoXkoRvJfe/+DDCLusXkpRv5eCtMcuhXrJCcduN1fiyT/p3fnjjZtZ/eSfMEMvnaeXUoTqpbD7q15KUa6XBI5l2TM9nqu7feLac3PY3L6ml1LopRR6KUXDXuroCXXRXhI4dtiuuLm92p699omVXkqhl1LopRR6KUXpXhI4Uo83Umo9xtw+E8ZT5q25PU8vnaGXUoTtpVBPVSL0UvxDjgq9NHvgCDUriEmT8FD87YTmNMnsgSNReqyb+cY0/RZh5htTvZRCL6XQSyn0Uoo6vTR14HDnek8GB7KwwN6bfIGdOnAAAHXMGzjOfxQ219+Po/TbRc/8/THM00tn6KUUXfRS80OOgL0U8JCjWi/NGzgAgGomDRzNcze90CokCnjnSkzTtsqkgYN7084BoByRnYsZA8eZ/05b0X+rX8cefM726F0vpdBLKfRSisi9FOcGr2YvTRc4xG0AmouTOaqZLnDwpAlbH6jDbR6ruQKHvmcXDcMugju7zNYwcwUOAKCJiQKHu9XnzJaygcosv8+ZavmdKHAc8MOvfqb1EDrwo69/vvUQOqCXUuilFHophV5KUbmXXtZ8sYZ25ess12D9IW++/d75H1XU4XydZT6vP+SNt945/6NimqqXDtNLKXrvpddefaXC3XyPvfT+Bx9WPgFq1UuzBI5E2ePekFtF9luHIbcKvZRCL6XQSyn0Uoq2vTRF4EgJj0VPloaZ3kVPKaNN78P3HHopxai9lPduVS+lGKCXKhxyROil8d/D0TxtVH6VXXadcNZ5Jtr7k9dpe2kXvZRivF4qsacO00tFnzcF6aXxA8dDNedbv/tEzbW7331CL6XQSyn0Ugq9lCJOLw0eOB4G6vozrce5XX+m9Ti39VIKvZRCL6UYr5dKHHKE6qXBA8e2lCvx7i9+deAnb/9bQeZ2YnOnzLESVeprn5i8lxLppRRj91Kupyp6KUW0Xho5cGx3dtuVupd9ou3savjq9T9HfZheivbqZ+5T9VKKgXsp4yFHwF4aOXBsiDCv2o4hpa0jZPkIY9iml1JEuI4RxrAtwnWsMIaThxwRrmOEMWyL2UvDBg7fpAtAdwb+svMxA0fehyl7H3Gl//0IIfQ5eyN8uSpFvpnQSyn0Ugq9lGKSXjqZOcL20piBg20DJ2ggPifQcxowcER+r+i9aONZRbsRrDyexNUw2rWLNp7VnL20N9NHu3bRxrOaqpcO3xZGu3bX4xkwcJSQfoJ07CNGY1ClFKqUQpVSqFIKVUpRp0qjBQ4ndQ95ngI0Z61+aLy1erTAUU5KrJs5IK9UKYUqpVClFKqUQpVSVKjSUIGjdGTernUX/VohMg9QpQpUKYUqpei3SjUPOTqtUuVDjtJVGipwVPBcxcP2axOqlEKVUqhSClVKoUopilZpnMBRLSzf112/3uu3Sm3vunqpUk2dVqn5vWkXVaqsxyrVfydHuSq9+J2vfTHLD2qro//yxY03336v2mvtatxQn0B74613qr2WXkqhl1LopRR6KcUYvTTOCQcAENYIgWPvGXjN8L4tzkju1Qzv2+KM5F6cKxhnJPfiXME4I7kX5wrGGcm9OFew8kh2nQPFuYI3IxkhcJBivI90AwPwhRzz6D5wHGvWCAEwwhi2RbiZqDyGA+0U4TpGGMO2CXtp2Z/yI1zHCGPYNmcvLR0ectyPofvAcVjb61H51Q8fb7Sd2xFWlhRT9dJheinFnL20N+jrpRQBe6nvwHHyLK7V9ehlh1i1ml29zOqVXkqhl1LopRRz9lIvZ2bPvW7HgSPLk7/616OvWb2qP8f62iFWeimFXkqhl1LM2UvxM8fGK3YcOHKpeT2azOosbxetOdMizOpjhu+lLPRSitl66dgNpF5KEaeXeg0ced/YXOd6RJjVZ9SZbw1ndUdnZnopzqtsOxP39VKKeXrp4kBTBemlXr9ptNAnqQp9QVvbKZ39A7GFvuyv+ZTO21RD9tJFrqYatZeune+rsXvp4mRTzdBLF4ebqm0vdRk4Sn9uO+MlaT6ly339RsbpHWRKl+irkXrpWt6+Gq+XruXqq1F76dr5vhq7l66d6atWvSRwbDl8VeLM5wrf93V4hkebz0X7aoBeulaor4bppWvZ+2qwXrqWsa+G7KVrWfqqci/1FzhafS3dwwsTcDLX/3bRh5M88mSOE2QD9tKNCEE2ci9daxtk4/fSjRKtNUwv3aj8FPh8LwkcI/N15rtorXRaK52+2kVrpeuutTr7lEp39aUXWotC7KAU0l1r9RQ4bAm7dNeLANb5Xfpa53sKHABAp7oJHGIvANzo6JCjm8DBLh21IMA1t5ej6iNw6D+K0mAU5QaAonppsD4CB7v00nwAT3IPMKQOAofOA4ANXdxndhA4AIDeRQ8cjjf26iLnAmyz+O8Vf/EPHTg0HBVoMyqIvxkwgOBtFjpwAABjiBs43HceEDzeAqSzCxwQeReIGzgAgGEEDRyC7QGRgy3AAfaCA8LuBUEDBwAwkoiBQ6SlGs1GNWHvOxlPzGYLFzhsAMfEbC+Ak2wKxwTcFMIFDgBgPLEChyQLAFlEO+SIFTg4JlpXAWTkXnQMgQKHlqIyLUdl7g2oLFTLBQocHBOqnwBKcHswgCiBQzMBQHZxbkqjBA4AYGAhAofjjcPiRFeAouwUhwXZKdoHDj1EExqPJoIs/cwmQuO1DxwAwPAaBw53mWdESKwA1dgyzmi+ZTjhAACKaxk4ZNUzmmdVgPpsHGe03TiccAAAxTULHFIqDWk/GnI8SUMN288JR5csWMC03DB0qk3g0C4A0ESrW9YGgUPaAICGmmQOj1T643kKMDk3rj2qHTh0Cc1pQppz20Bz9ZvwZeXXK+3H3/zC9T9++Xs/azWSQrK0yM+//cXrf3z9Oz89/zPHM3wvZaGXUqhSir0z7rVXX5kwt3XdS1VPOErfWd7065N/wk2/Pvkn6KUUeimFKqUw41Jk76XKiW2c93A815269tpz3WkFvKaXUuilFKqUwoxLMUAv1QscRY83tvtymK49mUa3+7Kjri1qkl46SS+l2K6DXlqdmXHzvB+r3IyrechRKXA0TBvpf2dsKR05wz6x3Yp6KUVKBWbopW0pFdBLZlyK0qt3tcwxziMVACCsGoGj+fHG3r8Z05kQmh5+Z74xnaeXzkj/3WfupfTfXS+d/JvDP1Wps3rXOeRwwgEAFFc8cAwfP+uY8OPmACnsMllU2GX6PuHYexo55+nl3nO2OU/C9VKKvb/1nL2097fWSyX+/hgGW73LBg7Bk1A0JMBzSh9y9H3CMQnPUwA2uJfoQsHAoQMAoCNF729LBY4KaePYI73ZHgQee6QX/EFgdnopxbHfd7ZeOvb76qVy/1a/Wq3e5TKHRyrReZ4C8JAz9fiKBA4XnoC0JUCKQje6TjhCc7wBkMhNRXD5A4dLDgBdK3G764QDACguc+Codrzxw69+ps4LNXQ+YP7o65/PMZDBzdBL56lSCjMuRdFeGuaIPUIvZT/keJnxZ1W40lk6df0hb7793vkfFVOWTl1/yBtvvXP+R0Vw35x6KUWWKg3WS/eyzDi9lP5DBq5StNX7/Q8+zLiz5wwcRWUPxUM2bvZQPORWoZdSZK/SkL2UfcbppfQfOFiVZli9X/zO176Y5QeVO954rlk/97f/5rEf+O4vfnXzJwEbd+9Z1nPNmrFKoRp3r7U/5+ylvSpUqeteWlWYcXrpXmKV+vp8X/zVO9f+Hv1No3WeHPf+fLrO074IzxTP0Esp6oy/916qM369FOdVyplq9c4TOAodb9TspH67tmYnBenaA/RSipoj77eXao5cL0V7rbx6Wb1znRjFPeGo30Nxujb96tZftXvcJ+qPOU4vpas/Zr2UQi8deMUuPqsy4eqdIXCUuLQp/Xr/mCrF9r/V19xO6Z4SVWretbu0qlJfvdRqxumllH9LL6X8W31VqbvVO8shR8QTjrZ907xrE69r25W6l32i7Tib91KituPUSyn00t5Xj3zIMe3qfTZwZL+oEeZVhDFsi7BGRxjDtggjjN9LEUYY4UptizDCCFdqW4QRRhjDtgi9dGwM5w85TgWOyBESAMjoZOaI9Uhlbzjd+4gr/e+3iskpl3NvOC1XpQhR/TlxqhT5livOjNNLKfTSrpEEvCWO00tNZtzxwBHwWgIA5Zw55Ah0whEtvEcbzyrajWC08ayijSpmL0UbVbSrtoo2qmhXbRVtVNHGs4rWS/XHczBwxDneSD9BOvYRo5rKfR3vSFUqR5VSqFIKVUpRoUpxtqrDAvbS4a0q0AkHADCqI4EjWmZMiXXxbyNK/9eGxqhSaaqUQpVSqFKKClWKtmEdELCXjm1Yg5xwbNfarF6pUgpVSqFKKVQphSqlGKNKuwNH2LT4XMV7uRJ1qFIKVUqhSilUKYUqpYhWpQOHHPsCR9i0sbqvey/9Wvp5yrV+q1STKqVQpRSqlKJolYLvXOmi9dLenevF73zti+l/u/RlC/VZpjfffq/aa+26bKE+W/XGW++0HsLTQlWpZi/tEmrG6aUUeinFfZVq3tRtCNVLWWbcrlSw44RjmJAIAJy3K8nFetNonPAe9nhjiXQjGGck9+KMLU5X34sztjjX616cscW5XvfijO3JkQS5YY7TS01Gkho4glwtACCO9HvmWCccS4yYHPl4YxUhJkcYw7bZeumYCCOM30sRRhjhSm2LMMKNMQS5bY7QS63GkBQ4Kl+ntl0bYc6kaNu1EeZMCr2Uou04e+mltuPUS/FfPd14q3finfPjwNEkFbbqm176ddWqa3vZIVZ6KUWr0fbVS61Gq5civ+4x463eKZkj3COVi/rdU/8Vz39Sq37X9rVDrGbopfPqj7nHXqo/Zr2U8RWDPFVZTbh6PwgcbS9Pza7tcVavavZQ835Nd9O6eilFzZF31Es3ao5cL0V7rbwGW70f3kLHPeFY1emkfvt1Vadr+90hVnopRZ3x995Ldcavl+K8SjlTrd5b3zQa6vSp0NfYNWzWEt98V+hr7II06y4b3TteL5VQqEo99tKGQjNOL6U4XKUg3zp6Y5jVe2Pt7SZwrDI2bvMpXa7pMzZuv9vDw+4dqZfKyVilfnvpoewzLuDae16cGRczcKwGWL2PBI7gHX+4d4PsDXU6/nDvDrA3pDdw771Ux+EqDdBL6XLNuODL70kRZlzkzLHqevV+roF7DRzXHrZvwI2hfrs/bN8IbZrRsQbusZfqe1ilwXrpmDMzrqPl96RWMy5+4LjW3eq9L3DM0+6t9NXu3dHApWng0vRwURq4tCcb+IlPqWj00vQ6QEO2udKe3OaifywWABjAbeCQ+wCAk+4POZxw1OZ5CkBz7q7r+0TgcAEYgDZmAO5MGMBNGzvhqMoiAhCEm5PKPg4cSg8AZHR9m+2EAwAo7qPA4XijAs9TAEKx91Vw2fs+tag4A9HMDMMtCsNYm9kjFQCguE+5I6zDzQpAQDbBOt7/4EMnHABAcQJHDY43AMJyyFGHwAEAFCdwMA63KQzG4SgjETiKs2QABOd2pQKBAwAoTuAAAIoTOMryPAWgC56qlCZwMAiLBUNy08IwBI6CrBQAHXHfUpTAAQAUJ3AAAMUJHKV4ngLQHU9VyhE4GIE1goG5e2EMAgcAUJzAUYQ7EoBOOTEtROAAAIoTOPJzvAHQNYccJQgcAEBxAgfdcy/C8JybMgCBIzPrAsAA3MlkJ3AAAMUJHABAcQJHTp6nAAzDU5W8BA76ZkVgEu5n6J3AkY3lAGAwbmkyetl6AF368Te/cP2PX/7ez1qNJLKff/uL1//4+nd+2mYcsemlFHophV5KoUopCs04Jxy73fTrk3/CTb8++SfopRR6KYVeSqFKKcrNOIFjn+e6U9dee6477RPX9FIKvZRCL6U4XKWpnqoUnXECxw7bfWkFXG3XIW+V+l0ItnvJPrGq2UtdePKNYnophSqlKD3jBI5UKR054Qp4I6UCqpTSS1ZAvZRCL6VQpRQVZpzAAQBb+j1MDUXgSJIefme+5Ur/3WeuUnovzXzLpZdS6KUUqpSizowTOADgAYcc5wkcAEBxAsdje8/Z5jzj3ftbn69Sjzcce3tpzjPe+r3UkcsHVfRSClVKUW3GCRwA8FiPNzmhCBwAQHECBwBQnMDxwLFHelM9VF6O/r6zVelYL832UFkvpdBLKUpUabynKjVnnMBBl8ab9pDoyS84h/gEDgBI5W7nMIEDAChO4AAAihM4AGAHT1WOETi2/PCrn2k9hA786Oufr/yKPc52vZSifi/1SJVSmHEpKvfSy5ov1ossnbpeyDfeeuf8j4opS6cOX6UsvbT+kDfffu/8j4pJL6XIUqXhe8mMS9Fqxgkcn5A9FA+5CGYPxUNWKXsvDbkI6qUU2as0ZC9VnnGvvfpKj59PbjvjBI6PFD1/G2YRLHr+NkyVivbSMFuFXkpRtErD9JIZlyLCjPMejmWp9bSv9yevdcbfe5Xq9FLvz6f1Uoo64++9lxrOuI7eTBZkxgkcVedbvytgzZH3W6WavdTvPqGXUtQceb+9ZMaliDPjZg8c9XuoxxWw/pg3XjHsXUX9XupxBQzVS2HVH3OPvWTGpQg146YOHCnd8+4vfnXgJ2//W32tgCmjVaVWvdTXCqiXUrSqUl+9FGTGhb3/WUWbcfMGjrazq5cVsO04e6lS217qZZ/QSynajrOXXjLjUgSccZMGjggdE38FjDDCCGPYFqGXIoxhW4TrGGEM2yKMMH4vRRhhhDFsi9BL92OYNHAAwHnBn6qEMmPg2BtO9z7iSv/7EULoc/aOrU6Vos3tOL0U+ZYrZi9FE6dKkXvJjEsRp5duRjJj4ACAXKLdCIU1XeCIFktj3nJFG1W08ayi9VK08ayiXbto41lFG1XMXoo2qmjjWUXrpevxTBc4jkk/QTr2EaMxqFIKVUqhSilUKYUqpahTJYEDAE7xVCWFwJEqJdbNHJBXqpRClVKoUgpVSqFKKSpUSeDYYbvW+nVVrkoj3UPopRSqlEKVUqhSitJVEjj2ea7i+vWaKqVQpRSqlEKVUpSu0hh3REWrJHDsdl93s/qeKqVQpRSqlEKVUqhSinJVevF7/8GXs/ygjoT6LNMbb73TeghPC/XZqrVKAW8gQvXSm2+/V+213v/gw/S/HLCXAgpVpZq9tEvwGbdrXpQTqpeuZ5wTDgDIIOBNUSgzBo444T3szdYSaWxhjzeWSL0UZyT3ovVSTHHGFrmX4owtzkjuxemlm5HMGDgAoISYt0ZBTBo4IoTTOCH0ORFGGGEM2yL0UoQxbItwHSOMYVuEEcbvpQgjjDCGbRF66X4MkwaOpXXHROiGFG3H2UuV2vZS/LVvpZdStB1nL71kxqUIOOPmDRxLu77pZe1btRptX1Vq1Uu9rH0rvZSi1Wj76qXIMy7OU5VoM27qwLG06Nq+1r5V/THfvGKcCbyhfi/1tUOsmvdSF+qPucdeMuNShJpxsweOpW4P9bj2rWqOvN8q1eylHte+lV5KUXPk/faSGZcizowTOJalVif1u/at6oy/9yrV6aV+176VXkpRZ/y991LMGRftUDbIjJvxm0Y3FPoau94XvhuFvsZuo0rRZm+KQr0UZHvI9Y2K9XupR4WqFKSXcok244J86+iNtjNO4Lj1/gcfZrwkgy1812pWqcfAscq4CIbaHvIupmZcioxVCtVLeYWacTEzx9Juxgkct65b5PBVGXjVu1ehSv0GjovD62DMvaHQSmrGpThcpZi9VEiEGRc2cFxUnnECx63nWuThhZlqyXtOiSoNkDZuPFwK428MFVZSMy7FwyrF76UKWs24+IHjWoUZJ3B8Ql/9MYnxAscAzJSAzJSAzJRrPqUCABQncAAAxQkcH3P2BUBGnnNdEzgIzXSFRG6ZCE7g+Ii5CkB27pouBA4AoDiBAwAoTuBYFs9TACjGU5WVwEFcZins4t6JyAQOAKA4gcM9AQBlOa9dBA4AoILZA4fjDQAqcMgxe+AAACoQOAjK3QAc4NSWsKYOHGYmANVMfh81deAAAOoQOACA4uYNHJ6nAFDZzE9V5g0cRDbznIST3E0R06SBw4QEoIlpb6gmDRwAQE0CBwBQ3IyBw/MUABqa86nKjIGD4OacipCR2yoCEjgAgOKmCxyCPwDNTXiUO13gAADqmytwON4AIIjZDjnmChwAQBMCB7HMFvmhEAe6RDNR4DD9AAhlqlusiQIHANCKwAEAFDdL4PA8BYCA5nmqMkvgoAvzTDyowI0WoUwROMw6AMKa5F5risABALQlcAAAxY0fODxPASC4GZ6qjB846MUM8w0qc8dFHAIHAFDc4IFDugegC8Of8g4eOACACEYOHI43AOjI2IccIwcOACAIgYMQxs710JCzXoIYNnCYYwB0Z+C7r2EDBwAQh8ABABQ3ZuDwPAWATo36VGXMwEFfRp1dEIR7MCIYMHCYWgB0bcjbsAEDBwAQjcABABQ3WuDwPAWAAYz3VGW0wEF3xptUEJCbMZoTOACA4oYKHCI8AMMY7AB4qMABAMQ0TuBwvAHAYEY65BgncAAAYQkctDRSeIfgHAPT1iCBw0QCYEjD3JgNEjgAgMgEDgCguBECh+cpAAxsjKcqIwQOOjXGFIKOuD2joe4Dh/kDwPAGuEPrPnAAAPEJHABAcX0HDs9TAJhE709V+g4c9Kv3mQOdcp9GKwIHAFBcx4FDTgdgKl2fDXccOACAXvQaOBxvADChfg85eg0cAEBHBA4a6DehwwCcENNEl4HDbAFgWp3es/1/VIbIRuNCf60AAAAASUVORK5CYII="}; /* hatake-playfix13 assets */
var prodSel={food:"bread",med:"kaze",shopCat:"FOOD",shopItem:"bread",game:null,result:null,bathMsg:"",bathReact:"",eatMsg:"",medMsg:"",shopMsg:"",confirm:null,collCat:"FOOD",setMsg:"",saveText:"",resetArm:false};
var CAT_JP={FOOD:"ごはん",MEDICINE:"おくすり",BATH:"おふろ",EQUIPMENT:"そうび",ROOM:"おへや"};;
var mgTimer=null;
function stopMg(){if(mgTimer){clearInterval(mgTimer);mgTimer=null;}}
function prodHead(title,sub){
 var h=hk(),p=prod(),sv=save(),clock=gameClock();
 var gh=gameHoursBetween(h.placedAtByChar[h.charId]||Date.now(),Date.now());
 var minute=Math.floor((gh%1)*60),ct=clock.hour+":"+(minute<10?"0":"")+minute;
 return '<div class="hk-phud"><div class="hk-plv">Lv.'+levelOf()+'</div>'
 +'<div class="hk-pmeter"><span>❤️ げんき</span><span class="bar"><i style="width:'+Math.round(h.meters.energy)+'%;background:#F04B91"></i></span><b>'+Math.round(h.meters.energy)+'/100</b></div>'
 +'<div class="hk-pmeter"><span>⭐ のうりょく</span><span class="bar"><i style="width:'+abilityOf(h.charId)+'%;background:#D9B66F"></i></span><b>'+abilityOf(h.charId)+'/100</b></div>'
 +'<div class="hk-pwallet"><span>🪙 '+p.gold+'G</span><span>💎 '+(sv&&typeof sv.gems==="number"?sv.gems:0)+'</span><span>🕐 '+ct+'</span></div></div>'
 +'<div class="hk-ptitle">'+esc(title)+'</div>'+(sub?'<div class="hk-psub">'+esc(sub)+'</div>':"");
}
function prodNav(on){
 return '<div class="hk-bottomnav hk-pnav">'
 +'<button data-pnav="home" class="'+(on==="home"?"on":"")+'">🏠<span>ホーム</span></button>'
 +'<button data-pnav="collection" class="'+(on==="collection"?"on":"")+'">📖<span>コレクション</span></button>'
 +'<button data-pnav="settings" class="'+(on==="settings"?"on":"")+'">⚙️<span>設定</span></button></div>';
}
function bindProdNav(b){
 b.querySelectorAll("[data-pnav]").forEach(function(btn){btn.addEventListener("click",function(){
  stopMg();view=btn.dataset.pnav==="home"?"care":btn.dataset.pnav;render();
 });});
 var back=b.querySelector("[data-pback]");
 if(back)back.addEventListener("click",function(){stopMg();view="care";render();});
}
function sceneCharHTML(scene,id,cls){
 var art=sceneArt(scene,id);
 if(art)return '<div class="'+cls+' hk-cut"><div class="hk-ground"></div><div class="hk-shadow"></div><img class="hk-sprite hk-scene-sprite" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-hk-art="'+esc(art)+'" data-hk-fallback="'+esc(sceneArt(scene.split("-")[0],id)||"")+'"></div>';
 return charHTML(id,cls);
}
function itemCard(it,sel,owned){
 var price=it.dia?("💎"+it.dia):("🪙"+it.price+"G");
 return '<button class="hk-pitem'+(sel?" sel":"")+'" data-pitem="'+it.id+'"><span class="ic">'+it.icon+'</span><span class="nm">'+esc(it.name)+'</span><span class="pr">'+price+(owned!==undefined?"　所持 "+owned:"")+'</span></button>';
}
function renderFood(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("ごはん");
 var foods=CATALOG.filter(function(x){return x.cat==="FOOD";});
 var sel=itemOf(prodSel.food)||foods[0];
 var inner=prodHead("🍽️ ごはん","満腹度 "+Math.round(h.meters.hunger)+" / 100　幸福度 "+Math.round(p.happy))
 +(prodSel.eatMsg?sceneCharHTML("eat",id,"hk-pchar"):charHTML(id,"hk-pchar"))
 +(prodSel.eatMsg?'<div class="hk-ptoast">'+esc(prodSel.eatMsg)+'</div>':"")
 +'<div class="hk-pgrid">'+foods.map(function(it){return itemCard(it,it.id===sel.id,p.inv[it.id]||0);}).join("")+'</div>'
 +'<div class="hk-pdetail"><b>'+sel.icon+" "+esc(sel.name)+'</b>　'+esc(sel.desc)+'<br>満腹 +'+sel.full+'　げんき +'+sel.energy+'　幸福 +'+sel.happy+'</div>'
 +'<div class="hk-pactions"><button class="primary" id="hk-eat-btn">食べさせる</button><button data-pback="1">ホームへ戻る</button></div>'
 +prodNav("home");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage hk-food-stage");hydrateArt(b);bindProdNav(b);
 b.querySelectorAll("[data-pitem]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.food=btn.dataset.pitem;prodSel.eatMsg="";renderFood();});});
 b.querySelector("#hk-eat-btn").addEventListener("click",function(){
  tick();
  if(h.meters.hunger>=100){prodSel.eatMsg="おなかいっぱい！もう食べられないよ";renderFood();return;}
  if(!(p.inv[sel.id]>0)){prodSel.eatMsg="持っていないよ。ショップで買ってね";renderFood();return;}
  p.inv[sel.id]--;h.meters.hunger=Math.min(100,h.meters.hunger+sel.full);
  h.meters.energy=Math.min(100,h.meters.energy+sel.energy);p.happy=Math.min(100,p.happy+sel.happy);
  h.aff[id]=clampAffRaw(affRaw(id)+0.5);h.careCount++;addExp(5);p.mission.food++;
  prodSel.eatMsg=sel.react+"（満腹度 "+Math.round(h.meters.hunger)+"）";
  h.metersByChar[id]=h.meters;persist();renderFood();
 });
}
var GAMES=[
{id:"coin",name:"コイン集め",icon:"🪙",time:30,desc:"出現するコインをタップして集める。30秒。報酬10〜100G。"},
{id:"memory",name:"記憶ゲーム",icon:"🃏",time:60,desc:"カードをめくり同じ絵柄を揃える。60秒。報酬20〜150G。"},
{id:"reflex",name:"反射神経ゲーム",icon:"🎯",time:30,desc:"ターゲットを素早くタップ。30秒。報酬10〜120G。"},
{id:"treasure",name:"宝探し",icon:"🧰",time:0,desc:"宝箱から当たりを探す。報酬30〜200G。"},
{id:"janken",name:"じゃんけん",icon:"✊",time:0,desc:"NPCキャラと対戦。報酬10〜80G。"}];
function finishGame(game,score,gold){
 stopMg();var p=prod();
 var got=gainGold(gold);var exp=10+Math.floor(score/10);addExp(exp);
 p.best[game.id]=Math.max(p.best[game.id]||0,score);p.mission.play++;
 p.happy=Math.min(100,p.happy+8);hk().meters.mood=Math.min(100,hk().meters.mood+10);
 prodSel.result={game:game,score:score,gold:got,exp:exp,capped:got<gold};
 persist();view="result";render();
}
function renderPlay(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("あそぶ");
 if(prodSel.game){renderMiniGame();return;}
 var inner=prodHead("🎮 あそぶ","ゴールド "+p.gold+"G　今日の獲得 "+p.daily.earned+" / "+p.cap+"G")
 +'<div class="hk-pgrid hk-pgrid1">'+GAMES.map(function(g){
   return '<button class="hk-pitem hk-pgame" data-pgame="'+g.id+'"><span class="ic">'+g.icon+'</span><span class="nm">'+g.name+'</span><span class="pr">'+esc(g.desc)+(p.best[g.id]?"　ベスト "+p.best[g.id]:"")+'</span></button>';
 }).join("")+'</div>'
 +'<div class="hk-pactions"><button data-pback="1">ホームへ戻る</button></div>'+prodNav("home");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 b.querySelectorAll("[data-pgame]").forEach(function(btn){btn.addEventListener("click",function(){
  prodSel.game=GAMES.find(function(g){return g.id===btn.dataset.pgame;});renderPlay();
 });});
}
function renderMiniGame(){
 var h=hk(),b=body(),g=prodSel.game,id=h.charId;if(!b||!g)return;
 stopMg();
 var head=prodHead(g.icon+" "+g.name,g.desc);
 var foot='<div class="hk-pactions"><button id="hk-mg-quit">やめる</button></div>'+prodNav("home");
 function mount(inner){b.innerHTML=stageHTML(id,head+inner+foot,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
  var q=b.querySelector("#hk-mg-quit");if(q)q.addEventListener("click",function(){stopMg();prodSel.game=null;renderPlay();});}
 if(g.id==="coin"||g.id==="reflex"){
  var score=0,left=g.time;
  mount('<div class="hk-mginfo">スコア <b id="mg-score">0</b>　残り <b id="mg-time">'+left+'</b>秒</div><div class="hk-mgarea" id="mg-area"></div>');
  var area=b.querySelector("#mg-area");
  function spawn(){
   area.innerHTML="";
   var btn=document.createElement("button");btn.className="hk-mgtarget";
   var kinds=[["coin-copper",1,45],["coin-silver",5,30],["coin-gold",10,16],["diamond",20,5],["bomb",-10,4]],roll=Math.random()*100,kind=kinds[0];
   for(var ki=0;ki<kinds.length;ki++){if(roll<kinds[ki][2]){kind=kinds[ki];break;}roll-=kinds[ki][2];}
   btn.innerHTML='<img alt="" src="'+MG_ART[g.id==="coin"?kind[0]:"magic"]+'">';
   btn.style.left=(5+Math.random()*80)+"%";btn.style.top=(5+Math.random()*75)+"%";
   btn.addEventListener("click",function(){score=Math.max(0,score+(g.id==="coin"?kind[1]:10));
    var s=b.querySelector("#mg-score");if(s)s.textContent=score;spawn();});
   area.appendChild(btn);
  }
  spawn();
  mgTimer=setInterval(function(){left--;var t=b.querySelector("#mg-time");if(t)t.textContent=left;
   if(left<=0){var gold=g.id==="coin"?Math.min(100,Math.max(10,score*4)):Math.min(120,Math.max(10,score));
    finishGame(g,score,gold);}},1000);
 }else if(g.id==="memory"){
  var icons=["apple","star","moon","gem","cake","ribbon"],deck=icons.concat(icons).sort(function(){return Math.random()-0.5;});
  var open=[],matched=0,score=0,left=60;
  mount('<div class="hk-mginfo">揃えた <b id="mg-score">0</b>/6　残り <b id="mg-time">60</b>秒</div><div class="hk-memgrid">'
   +deck.map(function(ic,i){return '<button class="hk-memcard" data-mem="'+i+'">？</button>';}).join("")+'</div>');
  mgTimer=setInterval(function(){left--;var t=b.querySelector("#mg-time");if(t)t.textContent=left;
   if(left<=0)finishGame(g,score,Math.min(150,Math.max(20,matched*25)));},1000);
  b.querySelectorAll("[data-mem]").forEach(function(btn){btn.addEventListener("click",function(){
   var i=Number(btn.dataset.mem);
   if(btn.classList.contains("done")||open.indexOf(i)>=0||open.length>=2)return;
   btn.innerHTML='<img alt="" src="'+MG_ART["mem-"+deck[i]]+'">';btn.classList.add("open");open.push(i);
   if(open.length===2){
    var a=open[0],c=open[1];
    if(deck[a]===deck[c]){matched++;score+=20;
     b.querySelectorAll("[data-mem]").forEach(function(x){if(Number(x.dataset.mem)===a||Number(x.dataset.mem)===c)x.classList.add("done");});
     open=[];var s=b.querySelector("#mg-score");if(s)s.textContent=matched;
     if(matched>=6)finishGame(g,score+left,Math.min(150,20+matched*15+left));
    }else setTimeout(function(){
     b.querySelectorAll("[data-mem]").forEach(function(x){if(Number(x.dataset.mem)===a||Number(x.dataset.mem)===c){x.textContent="？";x.classList.remove("open");}});
     open=[];},650);
   }
  });});
 }else if(g.id==="treasure"){
  var win=Math.floor(Math.random()*6);
  mount('<div class="hk-mginfo">宝箱を1つ選んでね</div><div class="hk-treasure">'
   +[0,1,2,3,4,5].map(function(i){return '<button data-chest="'+i+'"><img alt="宝箱" src="'+MG_ART.chest+'"></button>';}).join("")+'</div>'+charHTML(id,"hk-pchar-sm hk-treasure-char"));
  b.querySelectorAll("[data-chest]").forEach(function(btn){btn.addEventListener("click",function(){
   var i=Number(btn.dataset.chest),gold=i===win?150+Math.floor(Math.random()*51):30+Math.floor(Math.random()*40);
   finishGame(g,gold,gold);});});
 }else if(g.id==="janken"){
  mount('<div class="hk-mginfo">じゃんけん！選んでね</div>'+charHTML(id,"hk-pchar-sm hk-janken-char")
   +'<div class="hk-janken"><button data-jk="0">✊ グー</button><button data-jk="1">✌️ チョキ</button><button data-jk="2">✋ パー</button></div>');
  b.querySelectorAll("[data-jk]").forEach(function(btn){btn.addEventListener("click",function(){
   var me=Number(btn.dataset.jk),npc=Math.floor(Math.random()*3);
   var win=(me===0&&npc===1)||(me===1&&npc===2)||(me===2&&npc===0);
   var gold=win?80:(me===npc?40:10);
   finishGame(g,gold,gold);});});
 }
}
function renderResult(){
 var h=hk(),b=body(),r=prodSel.result;if(!b||!r){view="play";renderPlay();return;}
 setSub("リザルト");
 var inner=prodHead("🏆 GAME CLEAR",r.game.name)
 +'<div class="hk-presult"><div>スコア</div><b>'+r.score+'</b><div>獲得ゴールド</div><b>🪙 '+r.gold+'G</b>'
 +(r.capped?'<div class="hk-pnote">1日の獲得上限に達したよ</div>':"")
 +'<div>獲得経験値</div><b>⭐ +'+r.exp+'</b></div>'
 +'<div class="hk-pactions"><button class="primary" id="hk-again">もう一度遊ぶ</button><button data-pback="1">ホームへ戻る</button></div>'
 +prodNav("home");
 b.innerHTML=stageHTML(h.charId,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 b.querySelector("#hk-again").addEventListener("click",function(){view="play";renderPlay();});
}
function renderBath(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("おふろ");
 var inti=Math.round(intimacyOf(id));
 var unlock=inti>=50?"特別なセリフ解放中":inti>=25?"新しいリアクション解放中":"親密度25で新リアクション解放";
 var inner=prodHead("🛁 おふろ","親密度 "+inti+" / 100　清潔度 "+Math.round(h.meters.clean)+"　"+unlock)
 +'<div class="hk-bathwrap" id="hk-bathwrap">'+sceneCharHTML(prodSel.bathReact?("bath-"+prodSel.bathReact):"bath",id,"hk-pchar")
 +'<button class="hk-tapzone" data-bath="head" style="left:38%;top:8%;width:24%;height:20%" aria-label="頭をなでる"></button>'
 +'<button class="hk-tapzone" data-bath="cheek" style="left:30%;top:24%;width:16%;height:14%" aria-label="ほっぺを触る"></button>'
 +'<button class="hk-tapzone" data-bath="hand" style="left:62%;top:34%;width:18%;height:18%" aria-label="手を振る"></button>'
 +'<button class="hk-tapzone" data-bath="body" style="left:40%;top:38%;width:22%;height:24%" aria-label="体を触る"></button>'
 +'<button class="hk-tapzone" data-bath="water" style="left:18%;top:62%;width:64%;height:22%" aria-label="お湯をかける"></button></div>'
 +(prodSel.bathMsg?'<div class="hk-ptoast">'+esc(prodSel.bathMsg)+'</div>':"")
 +'<div class="hk-pgrid hk-pgrid3">'
 +[["head","✋ 頭をなでる"],["cheek","😊 ほっぺ"],["tap","👆 頭タップ"],["wave","👋 手を振る"],["body","🤗 体を触る"],["water","💦 お湯をかける"],["toy","🦆 おもちゃ"]].map(function(x){
   return '<button class="hk-pitem" data-bath="'+x[0]+'"><span class="nm">'+x[1]+'</span></button>';}).join("")
 +'</div>'
 +'<div class="hk-pdetail">入浴剤 所持 '+(p.inv.nyuyoku||0)+'　花びら '+(p.inv.hanabira||0)+'　おもちゃ '+(p.inv.omocha||0)
 +'　<button class="hk-pmini" id="hk-bath-item">入浴アイテムを使う</button></div>'
 +'<div class="hk-pactions"><button class="primary" data-pback="1">おふろを出る</button></div>'+prodNav("home");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 ["laugh","shy","surprise","wave","puff","relax"].forEach(function(r){var a=sceneArt("bath-"+r,id);if(a)loadArt(a,"webp");});
 var reacts={head:"えへへ、なでなで気持ちいい……",cheek:"きゃっ、ほっぺ触られた！照れる……",tap:"ぽん。なあに？",wave:"やっほー！手を振り返すね",water:"わっ、あったかいお湯！",toy:"おもちゃだ！一緒に遊ぼう",body:"あはは、くすぐったい！",hand:"手、つないでくれるの？"};
 b.querySelectorAll("[data-bath]").forEach(function(btn){btn.addEventListener("click",function(){
  var kind=btn.dataset.bath;prodSel.bathReact=bathReactOf(kind);
  p.intimacy[id]=Math.min(100,intimacyOf(id)+2);
  h.meters.clean=Math.min(100,h.meters.clean+12);
  p.fatigue=Math.max(0,p.fatigue-8);p.happy=Math.min(100,p.happy+6);
  h.aff[id]=clampAffRaw(affRaw(id)+0.5);h.careCount++;addExp(3);p.mission.bath++;
  prodSel.bathMsg=reacts[kind]+"（親密度 "+Math.round(intimacyOf(id))+"）";
  h.metersByChar[id]=h.meters;persist();renderBath();
 });});
 b.querySelector("#hk-bath-item").addEventListener("click",function(){
  var used=null;
  ["nyuyoku","hanabira","omocha"].forEach(function(k){if(!used&&p.inv[k]>0)used=k;});
  if(!used){prodSel.bathMsg="入浴アイテムがないよ。ショップで買ってね";renderBath();return;}
  p.inv[used]--;var it=itemOf(used);
  p.happy=Math.min(100,p.happy+(it.happy||0));
  p.intimacy[id]=Math.min(100,intimacyOf(id)+(it.inti||1));
  h.meters.clean=100;prodSel.bathMsg=it.name+"を使った！清潔度MAX";
  persist();renderBath();
 });
}
function renderMedicine(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("おくすり");
 var meds=CATALOG.filter(function(x){return x.cat==="MEDICINE";});
 var sel=itemOf(prodSel.med)||meds[0],cond=conditionOf(id);
 var inner=prodHead("💊 おくすり","健康状態: "+cond+"　疲労度 "+Math.round(p.fatigue))
 +(prodSel.medMsg?sceneCharHTML("medicine",id,"hk-pchar hk-medfx"):charHTML(id,"hk-pchar"))
 +(prodSel.medMsg?'<div class="hk-ptoast">'+esc(prodSel.medMsg)+'</div>':"")
 +'<div class="hk-pgrid">'+meds.map(function(it){return itemCard(it,it.id===sel.id,p.inv[it.id]||0);}).join("")+'</div>'
 +'<div class="hk-pdetail"><b>'+sel.icon+" "+esc(sel.name)+'</b>　'+esc(sel.desc)+'</div>'
 +'<div class="hk-pactions"><button class="primary" id="hk-med-btn">使用する</button><button data-pback="1">ホームへ戻る</button></div>'
 +prodNav("home");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 b.querySelectorAll("[data-pitem]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.med=btn.dataset.pitem;prodSel.medMsg="";renderMedicine();});});
 b.querySelector("#hk-med-btn").addEventListener("click",function(){
  if(!(p.inv[sel.id]>0)){prodSel.medMsg="持っていないよ。ショップで買ってね";renderMedicine();return;}
  p.inv[sel.id]--;
  if(sel.cure===cond||cond==="健康"){
   if(p.cond[id])delete p.cond[id];
   h.meters.energy=Math.min(100,h.meters.energy+25);p.fatigue=Math.max(0,p.fatigue-30);
   prodSel.medMsg="にがい…けど効いてきた！ げんき+25、疲労-30。"+(cond==="健康"?"元気になった！":cond+"が治った！");
  }else{
   prodSel.medMsg="飲んだけど、"+cond+"には効かなかったみたい（げんきは増えていないよ）";
  }
  h.careCount++;addExp(3);p.mission.med++;h.metersByChar[id]=h.meters;persist();renderMedicine();
 });
}
function renderShopProd(){
 var h=hk(),b=body(),p=prod(),id=h.charId,sv=save();if(!b)return;
 setSub("ショップ");
 var cats=["FOOD","MEDICINE","BATH","EQUIPMENT","ROOM"];
 var items=CATALOG.filter(function(x){return x.cat===prodSel.shopCat;});
 var sel=itemOf(prodSel.shopItem);
 if(!sel||sel.cat!==prodSel.shopCat)sel=items[0];
 var price=sel.dia?("💎"+sel.dia):("🪙"+sel.price+"G");
 var inner=prodHead("🛒 ショップ","所持ゴールド "+p.gold+"G　ダイヤ "+(sv&&typeof sv.gems==="number"?sv.gems:0))
 +'<div class="hk-ptabs">'+cats.map(function(c){return '<button data-pcat="'+c+'" class="'+(c===prodSel.shopCat?"on":"")+'">'+CAT_JP[c]+'</button>';}).join("")+'</div>'
 +'<div class="hk-pgrid">'+items.map(function(it){return itemCard(it,it.id===sel.id,p.inv[it.id]||0);}).join("")+'</div>'
 +(prodSel.shopMsg?'<div class="hk-ptoast">'+esc(prodSel.shopMsg)+'</div>':"")
 +'<div class="hk-pdetail"><b>'+sel.icon+" "+esc(sel.name)+'</b>　'+esc(sel.desc)+'<br>価格 '+price+'　所持 '+(p.inv[sel.id]||0)+'</div>'
 +(prodSel.confirm===sel.id
   ?'<div class="hk-pactions"><button class="primary" id="hk-buy-yes">購入を確定する</button><button id="hk-buy-no">やめる</button></div>'
   :'<div class="hk-pactions"><button class="primary" id="hk-buy-btn">購入する</button><button data-pback="1">ホームへ戻る</button></div>')
 +prodNav("home");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 b.querySelectorAll("[data-pcat]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.shopCat=btn.dataset.pcat;prodSel.confirm=null;prodSel.shopMsg="";renderShopProd();});});
 b.querySelectorAll("[data-pitem]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.shopItem=btn.dataset.pitem;prodSel.confirm=null;prodSel.shopMsg="";renderShopProd();});});
 var buy=b.querySelector("#hk-buy-btn");
 if(buy)buy.addEventListener("click",function(){prodSel.confirm=sel.id;renderShopProd();});
 var no=b.querySelector("#hk-buy-no");
 if(no)no.addEventListener("click",function(){prodSel.confirm=null;renderShopProd();});
 var yes=b.querySelector("#hk-buy-yes");
 if(yes)yes.addEventListener("click",function(){
  prodSel.confirm=null;
  if(sel.dia){
   if(!sv||typeof sv.gems!=="number"||sv.gems<sel.dia){prodSel.shopMsg="ダイヤが足りないよ";renderShopProd();return;}
   sv.gems-=sel.dia;
  }else{
   if(p.gold<sel.price){prodSel.shopMsg="ゴールドが足りないよ。あそぶで稼いでね";renderShopProd();return;}
   p.gold-=sel.price;
  }
  p.inv[sel.id]=(p.inv[sel.id]||0)+1;p.newItems[sel.id]=1;prodSel.collCat=sel.cat;p.mission.buy++;
  prodSel.shopMsg="購入完了！"+sel.name+"を手に入れた";
  persist();renderShopProd();
 });
}
function renderCollection(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("コレクション");
 var cats=["FOOD","MEDICINE","BATH","EQUIPMENT","ROOM"];
 var ownedCount=CATALOG.filter(function(it){return (p.inv[it.id]||0)>0;}).length;
 var items=CATALOG.filter(function(it){return it.cat===prodSel.collCat;});
 var inner=prodHead("📖 コレクション","アイテム "+ownedCount+" / "+CATALOG.length+"種")
 +'<div class="hk-pdetail">'+esc(charOf(id)?charOf(id).name:id)+'　好感度 '+affOf(id)+' / 100'+(affOf(id)>=100?"（基礎ステータス+100%）":"")+'　親密度 '+Math.round(intimacyOf(id))+'</div>'
 +'<div class="hk-ptabs">'+cats.map(function(c){return '<button data-ccat="'+c+'" class="'+(c===prodSel.collCat?"on":"")+'">'+CAT_JP[c]+'</button>';}).join("")+'</div>'
 +'<div class="hk-pgrid">'+items.map(function(it){
   var owned=(p.inv[it.id]||0)>0||!!p.newItems[it.id];
   if(!owned)return '<div class="hk-pitem locked"><span class="ic">'+it.icon+'</span><span class="nm">？？？</span><span class="pr">未取得</span></div>';
   return '<button class="hk-pitem" data-coll="'+it.id+'">'+(p.newItems[it.id]?'<span class="new">NEW</span>':"")+'<span class="ic">'+it.icon+'</span><span class="nm">'+esc(it.name)+'</span><span class="pr">所持 '+(p.inv[it.id]||0)+'</span></button>';
 }).join("")+'</div>'
 +'<div class="hk-pdetail">ミニゲームベスト: '+GAMES.map(function(g){return g.name+" "+(p.best[g.id]||0);}).join("　")+'</div>'
 +'<div class="hk-pactions"><button data-pback="1">ホームへ戻る</button></div>'+prodNav("collection");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage");hydrateArt(b);bindProdNav(b);
 b.querySelectorAll("[data-ccat]").forEach(function(btn){btn.addEventListener("click",function(){prodSel.collCat=btn.dataset.ccat;renderCollection();});});
 b.querySelectorAll("[data-coll]").forEach(function(btn){btn.addEventListener("click",function(){delete p.newItems[btn.dataset.coll];persist();renderCollection();});});
}
function renderSettings(){
 var h=hk(),b=body(),p=prod(),id=h.charId;if(!b)return;
 setSub("設定");
 var ms=p.mission;
 var missions=[["ごはんを1回あげる",ms.food,1],["ミニゲームを3回遊ぶ",ms.play,3],["おふろで3回触れ合う",ms.bath,3],["アイテムを1つ購入",ms.buy,1],["薬を1回使用",ms.med,1]];
 var msDone=missions.every(function(x){return x[1]>=x[2];});
 function slider(key,label,val){return '<div class="hk-pdetail">'+label+' <b>'+val+'</b><input class="hk-prange" type="range" min="0" max="100" value="'+val+'" data-pset="'+key+'"></div>';}
 function toggle(key,label,val){return '<div class="hk-pdetail hk-setrow">'+label+' <button class="hk-pmini hk-toggle'+(val?" on":"")+'" data-ptoggle="'+key+'" aria-pressed="'+val+'">'+(val?"● ON":"○ OFF")+'</button></div>';}
 var inner=prodHead("⚙️ 設定","")
 +(prodSel.setMsg?'<div class="hk-ptoast">'+esc(prodSel.setMsg)+'</div>':"")
 +'<div class=\"hk-setgrid\">'
 +slider("vol","音量",p.vol)+slider("bgmVol","BGM音量",p.bgmVol)+slider("seVol","効果音音量",p.seVol)
 +toggle("anim","アニメーション",p.anim)+toggle("fx","画面エフェクト",p.fx)+toggle("eco","省電力モード",p.eco)
 +'<div class="hk-pdetail">文字サイズ<br>'+[[0.9,"小"],[1,"標準"],[1.15,"大"]].map(function(x){return '<button class="hk-pmini'+(p.fontSize===x[0]?" on":"")+'" data-pfont="'+x[0]+'">'+x[1]+'</button>';}).join(" ")+'</div>'
 +'<div class="hk-pdetail">1日のゴールド獲得上限<br>'
 +[500,1000,2000,5000].map(function(n){return '<button class="hk-pmini'+(p.cap===n?" on":"")+'" data-pcap="'+n+'">'+n+'G</button>';}).join(" ")
 +'<br>今日の獲得 '+p.daily.earned+' / '+p.cap+'G</div>'
 +'<div class="hk-pdetail"><b>デイリーミッション</b><br>'+missions.map(function(x){return (x[1]>=x[2]?"✅":"⬜")+" "+x[0]+"（"+Math.min(x[1],x[2])+"/"+x[2]+"）";}).join("<br>")
 +'<br>'+(ms.claimed?"報酬受け取り済み":msDone?'<button class="hk-pmini" id="hk-ms-claim">報酬を受け取る（100G＋経験値20）</button>':"全部達成で報酬100G＋経験値20")+'</div>'
 +'<div class="hk-pdetail">空腹度 '+Math.round(100-h.meters.hunger)+'　満腹度 '+Math.round(h.meters.hunger)+'　清潔度 '+Math.round(h.meters.clean)+'<br>疲労度 '+Math.round(p.fatigue)+'　幸福度 '+Math.round(p.happy)+'　親密度 '+Math.round(intimacyOf(id))+'　経験値 '+p.exp+'</div>'
 +'<div class="hk-pdetail"><b>セーブデータ管理</b><br><button class="hk-pmini" id="hk-save-out">書き出す</button> <button class="hk-pmini" id="hk-save-in">読み込む</button>'
 +'<textarea id="hk-save-text" rows="2" style="width:100%;margin-top:6px;border-radius:10px" placeholder="セーブ文字列">'+esc(prodSel.saveText)+'</textarea></div>'
 +'<div class="hk-pdetail"><b>データリセット</b>（畑の育成データのみ）<br>'
 +(prodSel.resetArm?'<button class="hk-pmini" id="hk-reset-yes">本当にリセットする</button> <button class="hk-pmini" id="hk-reset-no">やめる</button>'
   :'<button class="hk-pmini" id="hk-reset">リセットする</button>')+'</div>'+'</div>'
 +'<div class="hk-pactions">'
 +(canTalk(id)?'<button id="hk-set-talk">💬 かいわ</button>':"")
 +'<button id="hk-set-kokoro">⭐ こころ</button>'
 +'<button id="hk-set-farm">🌱 畑全体</button>'
 +'<button id="hk-set-change">🔁 キャラを替える</button>'
 +'<button data-pback="1">ホームへ戻る</button></div>'+prodNav("settings");
 b.innerHTML=stageHTML(id,inner,"hk-prod-stage hk-settings-stage"+(p.eco||!p.anim?" hk-eco":""));hydrateArt(b);bindProdNav(b);
 var stage=b.querySelector(".hk-stage");if(stage)stage.style.fontSize=Math.round(16*p.fontSize)+"px";
 b.querySelectorAll("[data-pcap]").forEach(function(btn){btn.addEventListener("click",function(){p.cap=Number(btn.dataset.pcap);persist();renderSettings();});});
 b.querySelectorAll("[data-pset]").forEach(function(inp){inp.addEventListener("change",function(){p[inp.dataset.pset]=Number(inp.value);persist();renderSettings();});});
 b.querySelectorAll("[data-ptoggle]").forEach(function(btn){btn.addEventListener("click",function(){var k=btn.dataset.ptoggle;p[k]=!p[k];persist();renderSettings();});});
 b.querySelectorAll("[data-pfont]").forEach(function(btn){btn.addEventListener("click",function(){p.fontSize=Number(btn.dataset.pfont);persist();renderSettings();});});
 var claim=b.querySelector("#hk-ms-claim");
 if(claim)claim.addEventListener("click",function(){ms.claimed=true;var got=gainGold(100);addExp(20);prodSel.setMsg="ミッション報酬 "+got+"G＋経験値20を受け取った！";persist();renderSettings();});
 b.querySelector("#hk-save-out").addEventListener("click",function(){
  prodSel.saveText=btoa(unescape(encodeURIComponent(JSON.stringify({prod:p,aff:h.aff,meters:h.meters}))));
  prodSel.setMsg="セーブ文字列を書き出したよ";renderSettings();});
 b.querySelector("#hk-save-in").addEventListener("click",function(){
  try{var data=JSON.parse(decodeURIComponent(escape(atob(b.querySelector("#hk-save-text").value.trim()))));
   if(data.prod)h.prod=data.prod;if(data.aff)h.aff=data.aff;if(data.meters)h.meters=data.meters;
   prodSel.setMsg="セーブを読み込んだよ";persist();
  }catch(e){prodSel.setMsg="読み込めなかった。文字列を確認してね";}
  renderSettings();});
 var rs=b.querySelector("#hk-reset");if(rs)rs.addEventListener("click",function(){prodSel.resetArm=true;renderSettings();});
 var rn=b.querySelector("#hk-reset-no");if(rn)rn.addEventListener("click",function(){prodSel.resetArm=false;renderSettings();});
 var ry=b.querySelector("#hk-reset-yes");if(ry)ry.addEventListener("click",function(){delete h.prod;prodSel.resetArm=false;prodSel.setMsg="畑の育成データをリセットしたよ";persist();renderSettings();});
 var t=b.querySelector("#hk-set-talk");if(t)t.addEventListener("click",function(){view="talk";render();});
 b.querySelector("#hk-set-kokoro").addEventListener("click",function(){view="kokoro";render();});
 b.querySelector("#hk-set-farm").addEventListener("click",function(){view="farm";render();});
 b.querySelector("#hk-set-change").addEventListener("click",function(){selectedId=id;view="select";render();});
}
function render(){
 var h=hk();if(!h)return;
 var sec=document.getElementById("scr-farm");
 if(sec)sec.classList.toggle("hk-immersive",!!h.charId&&view!=="select");
 document.body.classList.toggle("hk-farm-active",!!sec&&sec.classList.contains("active"));
 var b0=body();if(b0)b0.scrollTop=0;
 if(!h.charId||view==="select")renderSelect();
 else if(view==="talk")renderTalk();
 else if(view==="kokoro")renderKokoro();
 else if(view==="farm")renderFarm();
 else if(view==="shop")renderShopProd();
 else if(view==="food")renderFood();
 else if(view==="play")renderPlay();
 else if(view==="bath")renderBath();
 else if(view==="medicine")renderMedicine();
 else if(view==="result")renderResult();
 else if(view==="collection")renderCollection();
 else if(view==="settings")renderSettings();
 else renderCare();
}
function open(){
 view="care";
 if(window.SG&&SG.goScreen)SG.goScreen("scr-farm");
 else if(typeof showScreen==="function")showScreen("scr-farm");
 render();wasActive=true;
}
var wasActive=false,lastMeterUpdate=0;
setInterval(function(){
 var sec=document.getElementById("scr-farm");
 if(!sec)return;
 var active=sec.classList.contains("active");
 document.body.classList.toggle("hk-farm-active",active);
 if(active&&!wasActive)render();
 document.querySelectorAll("#scr-farm [data-hk-gif]").forEach(function(img){
  if(active&&!document.hidden){if(img.dataset.hkGifSrc&&img.src!==img.dataset.hkGifSrc)img.src=img.dataset.hkGifSrc;}
  else if(img.src)img.removeAttribute("src");
 });
 if(active&&view==="care"&&Date.now()-lastMeterUpdate>30000){
  lastMeterUpdate=Date.now();tick();
  var h=hk();
  if(h)document.querySelectorAll("#scr-farm [data-hk-meter]").forEach(function(el){
   el.style.width=Math.round(h.meters[el.dataset.hkMeter])+"%";
  });
 }
 wasActive=active;
},600);
window.__HATAKE={open:open,render:render,hk:hk,affOf:affOf,affRaw:affRaw,canTalk:canTalk,statMulFor:statMulFor,
 decayMeters:decayMeters,gameHoursBetween:gameHoursBetween,pickTalk:pickTalk,clampAff:clampAff,
 cardArtFor:cardArtFor,bgFor:bgFor,TIME_MUL:TIME_MUL};
}catch(e){if(window.console)console.warn("hatake",e);}
})();
