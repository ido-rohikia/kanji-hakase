// Each path represents one uninterrupted stroke, in writing order.
const STROKES={
 ...STROKES_76,
 hi:['M29 23v60','M30 23h43v60','M30 50h42','M30 79h42'],
 tsuki:['M34 20v32Q34 75 23 88','M34 20h44v62q0 7-5 7l-8-6','M35 41h42','M34 61h43'],
 mizu:['M51 14v69q0 6-5 6l-8-6','M17 40h22Q32 62 15 75','M79 29Q70 40 59 46','M54 41Q65 65 87 79'],
 hito:['M55 20Q49 62 19 83','M49 44Q61 69 83 83'],
};

async function animateStrokePaths(paths, isCurrent){
 const counts=['いち','に','さん','し','ご','ろく','しち','はち','きゅう','じゅう','じゅういち','じゅうに'];
 paths.forEach(path=>{path.style.visibility='hidden'});
 for(const [i,path] of paths.entries()){
  if(!isCurrent())return;
  const length=path.getTotalLength();
  path.style.visibility='';
  path.style.strokeDasharray=length+' '+length;
  // Retain the 700ms drawing and 300ms minimum pause, but do not cut long count clips.
  const countVoice=counts[i]?recordedVoice('hachupin_stroke_count_'+String(i+1).padStart(2,'0')+'.mp3',counts[i]):speak(String(i+1));
  await Promise.all([countVoice,(async()=>{
   await path.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration:700}).finished;
   path.style.strokeDasharray='';
   await wait(300);
  })()]);
 }
}

async function renderStrokeQuestion(question,animate){
 const prompt=$('#quizPrompt'),choices=$('#choices'),run=lessonRun;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 100 100');
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label',KANJI[question.answer].char+'の かきじゅん');
 svg.classList.add('stroke-diagram');
 const paths=question.paths.map(d=>{
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',d);
  if(animate)path.style.visibility='hidden';
  svg.append(path);
  return path;
 });
 const instruction=document.createElement('span');
 instruction.className='context-instruction';
 instruction.textContent='かきじゅんを みよう';
 prompt.replaceChildren(instruction,svg);
 $('#quizType').textContent='かきじゅん';
 choices.replaceChildren();
 if(animate)await animateStrokePaths(paths,()=>lessonRun===run);
 if(lessonRun!==run)return;
 const target=question.target;
 paths[target].classList.add('stroke-target');
 instruction.textContent='ふとい せんは、なんかくめ？';
 state.quizLine=instruction.textContent;
 repeatQuizLine(state.quizIndex); // C01: 「ふとい せんは、なんかくめ？」を読み上げる
 // C07: 正解に近い画(±1,±2…)を誤答にする。数えないと当たらないようにする。
 const numbers=[target,...paths.map((_,i)=>i).filter(i=>i!==target)
  .sort((a,b)=>Math.abs(a-target)-Math.abs(b-target)||a-b)]
  .slice(0,store.settings.choices).sort((a,b)=>a-b);
 choices.style.gridTemplateColumns='repeat('+(numbers.length+1)+',1fr)';
 for(const i of numbers){
  const button=document.createElement('button');
  button.className='choice reading';
  button.textContent=(i+1)+'かくめ';
  button.onclick=()=>answer(i===target?question.answer:-1,button);
  choices.append(button);
 }
 const replay=document.createElement('button');
 replay.className='secondary';
 replay.textContent='もういちど みる';
 replay.onclick=()=>renderQuiz(true);
 choices.append(replay);
}
