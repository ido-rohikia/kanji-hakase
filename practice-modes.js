// Original exercises using Grade 10 characters.
const WORD_PAIRS = [
 {words:['上','下'], readings:['うえ','した'], relation:'はんたい'},
 {words:['左','右'], readings:['ひだり','みぎ'], relation:'はんたい'},
 {words:['大','小'], readings:['おおきい','ちいさい'], endings:['きい','さい'], relation:'はんたい'},
 {words:['入','出'], readings:['はいる','でる'], endings:['る','る'], relation:'はんたい'},
 {words:['男','女'], readings:['おとこ','おんな'], relation:'はんたい'},
 {words:['手','足'], readings:['て','あし'], relation:'なかま'},
];

const READING_GAPS = {
 hi: {before:'きょうは ',word:'日',after:'よう日。',gap:'□ち',reading:'に',distractors:['ひ','び']},
 tsuki: {before:'',word:'月',after:'よう日に あそぶ。',gap:'□つ',reading:'げ',distractors:['が','つ']},
 mizu: {before:'プールで ',word:'水',after:'えいを する。',gap:'□い',reading:'す',distractors:['み','し']},
 hito: {before:'',word:'一人',after:'で ほんを よむ。',gap:'□とり',reading:'ひ',distractors:['ふ','に']},
};

function readingQuestions(index){
 const id=KANJI[index].id;
 const questions=[];
 if(CONTEXT_READINGS[id])questions.push(CONTEXT_READINGS[id]);
 for(const [before,word,after,reading,...distractors] of MORE_CONTEXT_READINGS[id]||CONTEXT_READINGS_76[id]||[]){
  questions.push({before,word,after,reading,distractors});
 }
 if(READING_GAPS[id])questions.push(READING_GAPS[id]);
 return questions.filter(context=>contextKanjiLearned(context,index)).map(context=>({kind:'context',answer:index,context:revisedContext(KANJI[index].char,context)}));
}

// N07/N08: 文の中の漢字は、そのレッスンの字か、学習済みの字だけにする。
// 学習済み = 並び順が前の字、または解放済み(アルバム)の字。未学習の字を含む問題は出さない。
function contextKanjiLearned(context,index){
 const text=(context.before||'')+(context.word||'')+(context.after||'');
 const unlocked=(typeof profile==='function'&&profile().unlocked)||[];
 const target=KANJI[index].char;
 for(const ch of text){
  if(!/[\u4e00-\u9fff]/.test(ch)||ch===target)continue;
  const at=KANJI.findIndex(k=>k.char===ch);
  if(at<0)return false;
  // 熟語など他の漢字がまじる問題は、その字を先に習っている(並び順が前、または解放済み)時だけ出す。
  if(at<index||unlocked.includes(KANJI[at].id))continue;
  return false;
 }
 return true;
}

function strokeQuestions(index){
 const paths=KANJI[index].id==='ichi'?null:STROKES[KANJI[index].id]; // C06: 一(1画)は書き順問題を出さない
 return paths?[{kind:'stroke',answer:index,paths,target:Math.floor(Math.random()*paths.length)}]:[];
}

function pairQuestions(index){
 const character=KANJI[index].char;
 const learned=profile().unlocked;
 return WORD_PAIRS.flatMap(pair=>{
  const side=pair.words.indexOf(character);
  if(side<0)return [];
  const other=1-side;
  const partner=KANJI.find(k=>k.char===pair.words[other]);
  if(!partner||!learned.includes(partner.id))return [];
  return [{kind:'pair',answer:index,pair,side}];
 });
}

function startPractice(kind){
 const build={pair:pairQuestions,context:textbookReadingQuestions,stroke:textbookStrokeQuestions,'kanji-choice':textbookKanjiQuestions}[kind];
 const learned=profile().unlocked;
 const questions=KANJI.flatMap((k,index)=>learned.includes(k.id)?build(index):[]);
 if(!questions.length){
  $('#practiceStatus').textContent=kind==='pair'
   ?'たいに なる かんじを ふたつ おぼえると、れんしゅう できるよ。'
   :'この れんしゅうが できる かんじを、さきに おぼえよう。';
  return;
 }
 for(let i=questions.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [questions[i],questions[j]]=[questions[j],questions[i]];
 }
 // 前回までに出した問題は後ろへ回し、まだ出ていない・しばらく出ていない問題を先に選ぶ(同順位はランダム)。
 const rec=profile().questions||{};
 questions.sort((a,b)=>{
  // Source strokes not yet seen get priority; afterwards keep the usual least-recent ordering.
  const priority=q=>kind==='stroke'&&q.practiceOrigin==='textbook'&&!rec[qkey(q)]?.asked?0:1;
  return priority(a)-priority(b)||(rec[qkey(a)]?.seq||0)-(rec[qkey(b)]?.seq||0);
 });
 const picked=questions.slice(0,10);
 picked.forEach(noteAsked);
 $('#practiceStatus').textContent='';
 state.practice=true;
 startQuestions(picked);
}

function renderPairQuestion(question){
 const {pair,side}=question;
 const other=1-side;
 const prompt=$('#quizPrompt'), choices=$('#choices');
 const correct=pair.words[other];
 const ending=pair.endings?.[other]||'';
 const instruction=document.createElement('span');
 instruction.className='context-instruction';
 instruction.textContent='□に はいる かんじを えらんでね。';
 const reading=document.createElement('ruby');
 reading.append('□');
 const annotation=document.createElement('rt');
 annotation.textContent=pair.readings[other].slice(0,pair.readings[other].length-ending.length);
 reading.append(annotation);
 const words=document.createElement('span');
 words.className='context-sentence';
 words.append(pair.words[side]+(pair.endings?.[side]||'')+'　…　',reading,ending);
 prompt.replaceChildren(instruction,words);
 $('#quizType').textContent=pair.relation==='はんたい'?'はんたいの ことば':'なかまの ことば';
 state.quizLine=pair.readings[side]+'。'+instruction.textContent;/* N09: 答えの読みは言わない */
 const learned=profile().unlocked;
 const extras=KANJI.filter(k=>learned.includes(k.id)&&!pair.words.includes(k.char));
 const extra=extras[Math.floor(Math.random()*extras.length)];
 const options=[correct,pair.words[side],...(extra?[extra.char]:[])].slice(0,store.settings.choices);
 const position=Math.floor(Math.random()*options.length);
 [options[0],options[position]]=[options[position],options[0]];
 choices.style.gridTemplateColumns='repeat('+options.length+',1fr)';
 choices.replaceChildren(...options.map(option=>{
  const button=document.createElement('button');
  button.className='choice';
  button.textContent=option;
  button.onclick=()=>answer(option===correct?question.answer:-1,button);
  return button;
 }));
 repeatQuizLine(state.quizIndex);
}


// 問題ごとの記録(あとで「にがてもんだいしゅう」を作るための土台)。
// profile().questions[キー] = {kind,id,text,asked,correct,wrong,firstTry,seq,last,lastResult}
function qkey(q){
 const id=KANJI[q.answer].id;
 if(q.kind==='kanji-choice'||q.kind==='textbook-dictation')return q.kind+'|'+q.exercise.id;
 if(q.kind==='context'&&q.practiceOrigin==='textbook')return 'ct|'+q.sourceIds[0];
 if(q.kind==='context'){const c=q.context;return 'c|'+id+'|'+(c.before||'')+c.word+(c.after||'')+(c.gap?'|'+c.gap:'');}
 if(q.kind==='pair')return 'p|'+q.pair.words.join('')+'|'+q.side;
 if(q.kind==='stroke')return 's|'+id+'|'+q.target;
 return q.kind+'|'+id;
}
function qtext(q){
 if(q.kind==='kanji-choice'||q.kind==='textbook-dictation')return q.exercise.before+'['+q.exercise.reading+']'+q.exercise.after;
 if(q.kind==='context'){const c=q.context;return (c.before||'')+'['+c.word+']'+(c.after||'');}
 if(q.kind==='pair')return q.pair.words.join('・')+'('+q.side+')';
 if(q.kind==='stroke')return KANJI[q.answer].char+' '+(q.target+1)+'画め';
 return KANJI[q.answer].char;
}
function questionRecord(q){
 const p=profile();p.questions=p.questions||{};
 const key=qkey(q);
 return p.questions[key]||(p.questions[key]={kind:q.kind,id:KANJI[q.answer].id,text:qtext(q),asked:0,correct:0,wrong:0,firstTry:0,seq:0,last:'',lastResult:''});
}
function noteAsked(q){
 try{const p=profile();p.seq=(Number(p.seq)||0)+1;const r=questionRecord(q);r.asked++;r.seq=p.seq;save();}catch(e){}
}
function noteAnswer(q,ok){
 try{const r=questionRecord(q);
  if(ok){r.correct++;if(!q.wrongNow)r.firstTry++;r.lastResult=q.wrongNow?'miss':'ok';}
  else{r.wrong++;q.wrongNow=true;r.lastResult='miss';}
  r.last=new Date().toISOString();save();}catch(e){}
}
