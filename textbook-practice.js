// Additional standalone practice only. Normal lessons retain their existing builders.
// Source rows retain IDs/pages; identical displayed questions are merged, not repeated.
const textbookByKanji = new Map();
for (const r of TEXTBOOK_PRACTICE) {
 if(!textbookByKanji.has(r.kanji))textbookByKanji.set(r.kanji,[]);
 textbookByKanji.get(r.kanji).push(r);
}
function practiceTextKey(q){const c=q.context;return JSON.stringify([q.answer,c.before,c.word,c.after,c.gap||'',c.reading]);}
function mergePracticeReadings(questions){
 const seen=new Map();
 for(const q of questions){const key=practiceTextKey(q);if(!seen.has(key))seen.set(key,q);else if(q.sourceIds)seen.get(key).sourceIds=[...new Set([...(seen.get(key).sourceIds||[]),...q.sourceIds])];}
 return [...seen.values()];
}
function knownReadingForms(char){
 const k=KANJI.find(k=>k.char===char), forms=new Set([k?.reading,k?.cue,...(COMMON_READINGS[char]||[]),...(ALT_READINGS[char]||[])]);
 for(const e of READING_EXAMPLES[char]?.examples||[])if(e.quiz.word===char&&!e.quiz.gap)forms.add(e.quiz.reading);
 for(const r of textbookByKanji.get(char)||[]){if(r.type==='kanji_selection')forms.add(r.reading);else if(r.word===char&&!r.gap)forms.add(r.answer);}
 return [...forms].filter(x=>x&&/^[ぁ-ゖー]+$/.test(x));
}
// Generated distractors are additional teaching content, not source transcription.
// A reading gap asks for exactly the missing kana, so don't offer whole readings there.
function textbookReadingDistractors(r){return safeContextDistractors(r.kanji,{before:r.before||'',word:r.word,after:r.after||'',reading:r.answer,gap:r.gap,distractors:r.choices?.filter(v=>v!==r.answer)||[]});}
function textbookReadingQuestions(index){
 const k=KANJI[index];
 const examples=(READING_EXAMPLES[k.char]?.examples||[]).map(e=>({kind:'context',answer:index,context:revisedContext(k.char,e.quiz),practiceOrigin:'example'}));
 const source=(textbookByKanji.get(k.char)||[]).filter(r=>r.type.startsWith('reading_')).map(r=>({kind:'context',answer:index,context:{before:r.before||'',word:r.word,after:r.after||'',reading:r.answer,distractors:textbookReadingDistractors(r),...(r.gap?{gap:r.gap}:{}),...TEXTBOOK_READING_NOTATION_V7[r.id]},practiceOrigin:'textbook',sourceIds:[r.id]}));
 // Keep all source/lesson examples; preserve old standalone-only questions too.
 return mergePracticeReadings([...examples,...source,...readingQuestions(index)]);
}
function textbookStrokeQuestions(index){
 const k=KANJI[index],paths=k.id==='ichi'?null:STROKES[k.id];if(!paths)return [];
 const byTarget=new Map();
 for(const r of textbookByKanji.get(k.char)||[]){if(r.type!=='stroke_order'||r.stroke>paths.length)continue;const target=r.stroke-1;
  if(byTarget.has(target))byTarget.get(target).sourceIds.push(r.id);
  else byTarget.set(target,{kind:'stroke',answer:index,paths,target,practiceOrigin:'textbook',sourceIds:[r.id]});
 }
 const remaining=paths.map((_,i)=>i).filter(i=>!byTarget.has(i));
 // Keep a random supplemental stroke for each character, as before.
 if(remaining.length){const target=remaining[Math.floor(Math.random()*remaining.length)];byTarget.set(target,{kind:'stroke',answer:index,paths,target});}
 return [...byTarget.values()];
}
function textbookKanjiQuestions(index){
 return (textbookByKanji.get(KANJI[index].char)||[]).filter(r=>r.type==='kanji_selection').map(r=>({kind:'kanji-choice',answer:index,exercise:r,sourceIds:[r.id]}));
}
function textbookWritingQuestions(){
 return KANJI.flatMap((k,i)=>profile().unlocked.includes(k.id)&&STROKES[k.id]&&k.id!=='ichi'?textbookKanjiQuestions(i).map(q=>({...q,kind:'textbook-dictation'})):[]);
}
function textbookChoiceOptions(q){
 const correct=KANJI[q.answer].char,reading=q.exercise.reading;
 // Avoid distractors known to share the supplied reading; use learned characters first.
 const candidates=KANJI.filter(k=>k.char!==correct&&!knownReadingForms(k.char).includes(reading)&&!SAME_SOUND_GROUPS.some(g=>g.includes(correct)&&g.includes(k.char)));
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const learned=new Set(profile().unlocked);
 const others=[...shuffle(candidates.filter(k=>learned.has(k.id))),...shuffle(candidates.filter(k=>!learned.has(k.id)))];
 return shuffle([correct,...others.slice(0,store.settings.choices-1).map(k=>k.char)]);
}
function renderTextbookKanjiChoice(q){
 const correct=KANJI[q.answer].char,r=q.exercise;
 const instruction=document.createElement('span');instruction.className='context-instruction';instruction.textContent=(r.relation?(r.relation==='はんたい'?'はんたいの ことば。':'なかまの ことば。'):'')+'□に はいる かんじを えらんでね。';
 const sentence=document.createElement('span');sentence.className='context-sentence';
 const ruby=document.createElement('ruby'),rt=document.createElement('rt');rt.textContent=r.reading;ruby.append('□',rt);appendStudySentence(sentence,r.before,ruby,r.after,correct,q.answer);
 $('#quizPrompt').replaceChildren(instruction,sentence);$('#quizType').textContent='かんじを えらぶ';
 const options=textbookChoiceOptions(q);$('#choices').style.gridTemplateColumns=`repeat(${options.length},1fr)`;
 $('#choices').replaceChildren(...options.map(option=>{const b=document.createElement('button');b.className='choice';b.textContent=option;b.onclick=()=>answer(option===correct?q.answer:-1,b);return b;}));
 state.quizLine=instruction.textContent;repeatQuizLine(state.quizIndex);
}
function startTextbookDictation(){
 const questions=textbookWritingQuestions();
 // Preserve old dictation for characters without source questions.
 const covered=new Set(questions.map(q=>q.answer));
 KANJI.forEach((k,i)=>{if(profile().unlocked.includes(k.id)&&STROKES[k.id]&&k.id!=='ichi'&&!covered.has(i)&&WRITING_PROMPTS[k.id]){const [before,reading,after]=WRITING_PROMPTS[k.id];questions.push({kind:'textbook-dictation',answer:i,exercise:{id:'legacy-'+k.id,before,reading,after}});}});
 if(!questions.length){$('#practiceStatus').textContent='この れんしゅうが できる かんじを、さきに おぼえよう。';return;}
 for(let i=questions.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[questions[i],questions[j]]=[questions[j],questions[i]];}
 const rec=profile().questions||{};questions.sort((a,b)=>(rec[qkey(a)]?.seq||0)-(rec[qkey(b)]?.seq||0));
 const q=questions[0];const index=KANJI.filter(k=>STROKES[k.id]&&k.id!=='ichi'&&profile().unlocked.includes(k.id)).indexOf(KANJI[q.answer]);
 noteAsked(q);openWriting(index,'dictation','dictation',null,{prompt:[q.exercise.before,q.exercise.reading,q.exercise.after],next:startTextbookDictation,relation:q.exercise.relation});
}
