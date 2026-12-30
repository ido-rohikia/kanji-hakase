// Endings assessed separately from the overall trace.
// 2026-11-28: はね・はらいの個別判定は外した（子どもが大まかに合っていれば正解にする）。
// 判定関数 matchesWritingEnding は残してあるが、下の表が空なので呼ばれない。
const WRITING_ENDINGS = {};

function matchesWritingEnding(points, guide, type){
 const length=guide.getTotalLength();
 const end=guide.getPointAtLength(length);
 const tail=guide.getPointAtLength(length-Math.min(9,length*.2));
 const dx=end.x-tail.x,dy=end.y-tail.y;
 const size=Math.hypot(dx,dy),ux=dx/size,uy=dy/size;
 const last=points.at(-1);
 if(Math.hypot(last.x-end.x,last.y-end.y)>(type==='hook'?8:10))return false;
 if(type==='sweep'){
  const previous=points.slice(0,-1).findLast(p=>Math.hypot(last.x-p.x,last.y-p.y)>=7);
  if(!previous)return false;
  const x=last.x-previous.x,y=last.y-previous.y;
  return (x*ux+y*uy)/Math.hypot(x,y)>=.7;
 }
 // The upward return must occur after the bottom of the hook.
 const bottom=points.findLast(p=>p.y>=end.y+3);
 return Boolean(bottom&&bottom.x>=last.x+3&&bottom.y>=last.y+3
  && Math.hypot(bottom.x-tail.x,bottom.y-tail.y)<=9);
}

function writingPath(svg, tag, className){
 const shape=document.createElementNS(svg.namespaceURI,tag);
 shape.classList.add(className);
 svg.append(shape);
 return shape;
}

// Compare points at the same fraction of each stroke's travelled distance.
function matchesWritingStroke(points, guide){
 const distances=[0];
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i];
  distances.push(distances[i-1]+Math.hypot(b.x-a.x,b.y-a.y));
 }
 const total=distances.at(-1), expected=guide.getTotalLength();
 if(total<expected*.65||total>expected*1.65)return false;
 let error=0, segment=1;
 const last=16;
 for(let i=0;i<=last;i++){
  const distance=total*i/last;
  while(segment<points.length-1&&distances[segment]<distance)segment++;
  const a=points[segment-1],b=points[segment];
  const length=distances[segment]-distances[segment-1];
  const t=length?(distance-distances[segment-1])/length:0;
  const target=guide.getPointAtLength(expected*i/last);
  const deviation=Math.hypot(a.x+(b.x-a.x)*t-target.x,a.y+(b.y-a.y)*t-target.y);
  if(deviation>((i===0||i===last)?13:18))return false;
  error+=deviation;
 }
 return error/(last+1)<=9;
}

const WRITING_PROMPTS={
 ...Object.fromEntries(Object.entries(CONTEXT_READINGS_76).map(([id,[[before,,after,reading]]])=>
  [id,[before,reading,after]])),
 hi: ['よく はれた ','ひ','に そとで あそぶ。'],
 tsuki: ['よるの そらに ','つき','が みえる。'],
 mizu: ['コップに ','みず','を いれる。'],
 hito: ['こうえんに ','ひと','が あつまる。'],
 en:['ひゃく','えん','の パンを かう。'],
 tama:['ビー','だま','が ころがる。'],
 kane:['お','かね','を さいふに いれる。'],
 kou:['がっ','こう','へ いく。'],
};

Object.assign(WRITING_PROMPTS,{
  "tsuki": [
    "よるの 空に ",
    "つき",
    "が 見える。"
  ],
  "hi_fire": [
    "たきびの ",
    "ひ",
    "が 見える。"
  ],
  "mizu": [
    "コップに ",
    "みず",
    "を 入れる。"
  ],
  "hayashi": [
    "",
    "はやし",
    "の 中を あるく。"
  ],
  "hana": [
    "赤い ",
    "はな",
    "が さく。"
  ],
  "sora": [
    "青い ",
    "そら",
    "を みあげる。"
  ],
  "hyaku": [
    "",
    "ひゃく",
    "円を 入れる。"
  ],
  "sen": [
    "",
    "せん",
    "円さつを つかう。"
  ],
  "en": [
    "百",
    "えん",
    "の パンを かう。"
  ],
  "tama": [
    "ビー",
    "だま",
    "が ころがる。"
  ],
  "kane": [
    "お",
    "かね",
    "を さいふに いれる。"
  ],
  "ue": [
    "つくえの ",
    "うえ",
    "に 本を おく。"
  ],
  "hidari": [
    "",
    "ひだり",
    "の 手を あげる。"
  ],
  "migi": [
    "",
    "みぎ",
    "の 手を あげる。"
  ],
  "naka": [
    "はこの ",
    "なか",
    "を 見る。"
  ],
  "dai": [
    "",
    "おお",
    "きい 犬が いる。"
  ],
  "otoko": [
    "",
    "おとこ",
    "の 子が はしる。"
  ],
  "onna": [
    "",
    "おんな",
    "の 子が わらう。"
  ],
  "manabu": [
    "学校で ",
    "まな",
    "ぶ。"
  ],
  "kou": [
    "学",
    "こう",
    "へ いく。"
  ],
  "mura": [
    "山に 小さな ",
    "むら",
    "が ある。"
  ]
});
// Third audit: grade-1 kanji notation in selected legacy writing prompts.
Object.assign(WRITING_PROMPTS,{
  "kawa": [
    "",
    "かわ",
    "で さかなを 見る。"
  ],
  "kuchi": [
    "大きく ",
    "くち",
    "を あける。"
  ],
  "sora": [
    "青い ",
    "そら",
    "を 見上げる。"
  ],
  "yuu": [
    "",
    "ゆう",
    "やけを 見る。"
  ],
  "ao": [
    "",
    "あお",
    "い 空が ひろがる。"
  ],
  "ashi": [
    "くつに ",
    "あし",
    "を 入れる。"
  ],
  "kane": [
    "お",
    "かね",
    "を さいふに 入れる。"
  ]
});


function writingTraceFeedback(strokes, guides, endings){
 if(strokes.length!==guides.length)return guides.length+'かく かいてみよう。';
 const traces=strokes.map(stroke=>stroke.points);
 const mismatch=guides.findIndex((guide,i)=>!matchesWritingStroke(traces[i],guide));
 if(mismatch>=0)return (mismatch+1)+'かくめを おてほんで みてみよう。';
 const endingMismatch=guides.findIndex((guide,i)=>endings[i]&&!matchesWritingEnding(traces[i],guide,endings[i]));
 if(endingMismatch<0)return '';
 const ending=endings[endingMismatch]==='hook'?'はね':'はらい';
 return (endingMismatch+1)+'かくめの '+ending+'を みてみよう。';
}

function openWriting(index=0,phase='trace',mode=phase,onComplete=null,exercise=null){
 const dictation=phase==='dictation';
 const characters=KANJI.filter(k=>STROKES[k.id]&&k.id!=='ichi'
  && (onComplete || profile().unlocked.includes(k.id)));
 if(!characters.length){
  $('#practiceStatus').textContent='この れんしゅうが できる かんじを、さきに おぼえよう。';
  return;
 }
 const character=characters[index];
 show('writing');
 const run=lessonRun;
 const current=()=>lessonRun===run;
 const model=$('#writingModel'), pad=$('#writingPad'), feedback=$('#writingFeedback');
 const prompt=$('#writingPrompt'), padLabel=$('#writingPadLabel');
 $('#writingTitle').hidden=dictation;
 $('#writingInstruction').hidden=!dictation;
 $('#writingInstruction').textContent=(exercise?.relation?(exercise.relation==='はんたい'?'はんたいの ことば。':'なかまの ことば。'):'')+'□のかんじをかいてみよう';
 padLabel.hidden=dictation;
 const modelPanel=model.parentElement;
 const panels=pad.closest('.writing-panels');
 const checkButton=$('#writingCheck'), nextButton=$('#writingNext');
 nextButton.hidden=true;
 nextButton.textContent=onComplete?'けっかを みる':'つぎの かんじ';
 nextButton.onclick=null;
 const undoButton=$('#writingUndo'), clearButton=$('#writingClear');
 const skipButton=$('#writingSkip');
 skipButton.textContent=onComplete?'つぎへ すすむ':'つぎのもんだいへ';
 skipButton.hidden=Boolean(onComplete);
 const proceed=()=>{
  if(exercise)openWriting(index,'dictation',mode,onComplete,exercise);
  else if(mode==='dictation')openWriting((index+1)%characters.length,'dictation');
  else openWriting(index,'dictation',mode,onComplete);
 };
 let checking=false;
 let quietUntil=0;
 checkButton.hidden=false;
 checkButton.disabled=false;
 undoButton.disabled=false;
 clearButton.disabled=false;
 undoButton.hidden=false;
 clearButton.hidden=false;
 panels.classList.remove('writing-comparison');
 modelPanel.hidden=dictation;
 panels.classList.toggle('writing-dictation',dictation);
 pad.classList.toggle('writing-guide-hidden',dictation);
 padLabel.textContent=dictation?'□の かんじを かこう':'なぞって かこう';
 prompt.hidden=!dictation;
 prompt.replaceChildren();
 if(dictation){
  const [before,reading,after]=exercise?.prompt||WRITING_PROMPTS[character.id];
  const ruby=document.createElement('ruby'),rt=document.createElement('rt');
  rt.textContent=reading;
  ruby.append('□',rt);
  appendStudySentence(prompt,before,ruby,after,character.char,KANJI.findIndex(k=>k.char===character.char));
 }
 model.setAttribute('aria-label',character.char+'の おてほん');
 model.replaceChildren();
 pad.replaceChildren();
 feedback.textContent='';
 const guides=STROKES[character.id].map(d=>{
  writingPath(model,'path','writing-example').setAttribute('d',d);
  const guide=writingPath(pad,'path','writing-guide');
  guide.setAttribute('d',d);
  return guide;
 });
 const modeButton=$('#writingModeToggle');
 modeButton.hidden=!dictation||mode!=='dictation';
 modeButton.disabled=false;
 modeButton.textContent='なぞりがきへ';
 modeButton.onclick=()=>openWriting(index,'trace','dictation',null,exercise);
 const strokes=[];
 let active=null;
 function addPoint(event){
  const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(pad.getScreenCTM().inverse());
  const previous=active.points.at(-1);
  if(!previous||Math.hypot(point.x-previous.x,point.y-previous.y)>.15)active.points.push(point);
  const first=active.points[0];
  // The tiny segment makes a tap visible without counting it as a valid stroke.
  active.line.setAttribute('points',active.points.length===1
   ? first.x+','+first.y+' '+(first.x+.01)+','+first.y
   : active.points.map(p=>p.x+','+p.y).join(' '));
 }
 pad.onpointerdown=event=>{
  if(checking||active||event.button!==0)return;
  feedback.textContent='';
  active={id:event.pointerId, points:[], line:writingPath(pad,'polyline','writing-ink')};
  pad.setPointerCapture(event.pointerId);
  addPoint(event);
 };
 pad.onpointermove=event=>{
  if(active?.id===event.pointerId)addPoint(event);
 };
 pad.onpointerup=event=>{
  if(active?.id!==event.pointerId)return;
  addPoint(event);
  strokes.push(active);
  active=null;
 };
 function cancel(event){
  if(active?.id!==event.pointerId)return;
  // A browser may cancel a drag or release capture before pointerup.
  // Keep ink already drawn; discard only a cancelled tap with no movement.
  if(active.points.length>1)strokes.push(active);
  else active.line.remove();
  active=null;
 }
 pad.onpointercancel=cancel;
 pad.onlostpointercapture=cancel;
 undoButton.onclick=()=>{
  if(!active)strokes.pop()?.line.remove();
  feedback.textContent='';
 };
 clearButton.onclick=()=>{
  if(active)return;
  strokes.splice(0).forEach(stroke=>stroke.line.remove());
  feedback.textContent='';
 };
 checkButton.onclick=async ()=>{
  if(active||checking)return;
  if(dictation&&!strokes.length){
   feedback.textContent='マスに かんじを かいてみよう。';
   return;
  }
  if(dictation){
   modelPanel.hidden=false;
   panels.classList.add('writing-comparison');
   padLabel.hidden=false;
   padLabel.textContent='かいた かんじ';
   feedback.textContent='ただしく かけたかな？';
   checkButton.hidden=true; // お手本を見たあとの「できた」は不要
   nextButton.hidden=!(onComplete||exercise);
   nextButton.onclick=exercise?.next||onComplete||(()=>openWriting((index+1)%characters.length,mode));
   await play('writing-compare-long.wav');
   if(current())recordedVoice('hachupin_dictation_compare.mp3','ただしく かけたかな？');
   return;
  }

  checking=true;
  checkButton.disabled=true;
  undoButton.disabled=true;
  clearButton.disabled=true;
  modeButton.disabled=true;

  const hint=writingTraceFeedback(strokes,guides,WRITING_ENDINGS[character.id]||{});
  feedback.textContent=hint||'よく できました！';
  if(hint){
   // 「だいじょうぶ、いっしょに みてみよう」は待たずに、すぐ操作できる。次に鳴る音が前の音を止める。
   play(COMMON.retry);
   quietUntil=Date.now()+3800;
   checking=false;
   checkButton.disabled=false;
   undoButton.disabled=false;
   clearButton.disabled=false;
   modeButton.disabled=false;
   skipButton.hidden=false; // 判定が通らないときの「つぎへ すすむ」
   return;
  }
  // 正解は録音音声（効果音＋「よくできたね」）を使う
  await play(COMMON.correct);
  if(!current())return;
  await wait(350);
  if(!current())return;
  proceed();
 };
 skipButton.onclick=()=>{
  if(active||checking)return;
  if(onComplete){proceed();return;}
  if(exercise){exercise.next();return;}
  openWriting((index+1)%characters.length,mode);
 };
 // 不正解の声(約3.6秒)が、お手本の数え上げ音声で切られないよう、その間はお手本の再生を待つ
 const animating=()=>current()&&!checking&&Date.now()>=quietUntil;
 // Let the model settle briefly before repeating the same stroke sequence.
 async function repeat(){
  while(current()){
   if(animating())await animateStrokePaths([...model.children],animating);
   if(current())await wait(checking?250:1500);
  }
 }
 // C03: なぞり開始時に「かんじを かいてみよう。なぞって かこう」を読み上げてから、お手本をくり返す
 // 書き取り開始時: 「□の かんじを かいてみよう」を「しかくの かんじを かいてみよう」と読む
 if(dictation)recordedVoice('hachupin_dictation_prompt.mp3','しかくの かんじを かいてみよう。');
 if(!dictation){Promise.race([recordedVoice('hachupin_trace_prompt.mp3','かんじを かいてみよう。なぞって かこう。'),wait(6000)]).then(()=>{if(current())repeat()})}
}
