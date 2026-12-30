// One source example at a time, followed immediately by its contextual reading quiz.
let readingExamplePage = null;
let readingExamplePromptToken = 0;
// Use the exact introduced sentence for each immediate quiz. Suppress old
// normal context questions testing the same target and reading in this lesson;
// keep gaps and distinct readings. Standalone practice data is unchanged.
function sequenceReadingQuestions(index, originalQuestions){
  const character = KANJI[index].char;
  const data = READING_EXAMPLES[character];
  if(!data) return originalQuestions;
  const remaining = originalQuestions.filter(q => !(q.kind === 'context' && !q.context.gap &&
    data.examples.some(example => q.context.word === example.quiz.word && q.context.reading === example.quiz.reading)));
  // Group only identical written sentences AND full readings within this lesson.
  // Preserve all question data and the first-occurrence order of the introductions.
  const groups = new Map();
  data.examples.forEach((example,j)=>{
    const key=JSON.stringify([example.text,example.reading]);
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key).push({kind:'context',answer:index,context:revisedContext(character,example.quiz),readingExampleIndex:j});
  });
  const introductions=[...groups.values()];
  const questions=introductions.flatMap((group,i)=>group.map((q,j)=>({
    ...q,readingIntroductionIndex:i,readingIntroductionCount:introductions.length,readingExampleContinuation:j>0
  })));
  return [...questions, ...remaining];
}

function openQueuedReadingExample(question){
  const character=KANJI[question.answer].char;
  openReadingExamples(character,READING_EXAMPLES[character],question.readingExampleIndex);
}

function openReadingExamples(character, data, exampleIndex){
  show('readingExamples');
  const run = lessonRun;
  readingExamplePage = {lesson:state.lesson, exampleIndex, run};
  $('#progressFill').style.width = `${45+(state.quizIndex/state.quiz.length)*45}%`;
  $('#readingExamplesCharacter').textContent = character;
  const question=state.quiz[state.quizIndex];
  $('#readingExamplesCounter').textContent = `${(question.readingIntroductionIndex ?? exampleIndex)+1} / ${question.readingIntroductionCount ?? data.examples.length}`;
  const image = $('#readingExamplesImage');
  image.src = data.image;
  image.alt = character + 'の イラスト';
  const list = $('#readingExamplesList');
  list.replaceChildren();
  const example = data.examples[exampleIndex];
  const row = document.createElement('div');
  row.className = 'reading-example-row';
  const reading = document.createElement('div');
  reading.className = 'reading-example-kana';
  reading.textContent = example.reading;
  const phrase = document.createElement('div');
  phrase.className = 'reading-example-phrase';
  // Show exactly the sentence and target occurrence the quiz will test.
  const target = document.createElement('span');
  target.className = 'reading-example-target';
  target.textContent = example.quiz.word;
  appendStudySentence(phrase,example.quiz.before,target,example.quiz.after,example.quiz.word,state.lesson);
  row.append(reading, phrase);
  const variant = exampleReadingVariant(example);
  if(variant){const note=document.createElement('div');note.className='reading-example-variant';note.textContent=variant+' とも よむよ。';row.append(note);}
  list.appendChild(row);
  void narrateReadingExample(example, row, run);
}

function exampleReadingVariant(example){
  if(example.text.includes('八こ')&&example.reading.includes('はちこ'))return 'はっこ';
  if(example.text.includes('十こ')&&example.reading.includes('じっこ'))return 'じゅっこ';
  return '';
}
async function narrateReadingExample(example, row, run){
  const current = () => state.step === 'readingExamples' && lessonRun === run;
  if(!current() || !await recordedVoice('hachupin_reading_intro.mp3','このかんじの よみかた',true) || !current()) return;
  await wait(550);
  while(current()){
    row.classList.add('is-reading');
    if(!await speak(example.reading,true) || !current()) return;
    const variant=exampleReadingVariant(example);
    if(variant&&(!await speak(variant+'とも よむよ。',true)||!current()))return;
    row.classList.remove('is-reading');
    await wait(2800);
  }
}

function startReadingExampleQuiz(){
  const page = readingExamplePage;
  if(!page || state.step !== 'readingExamples' || page.run !== lessonRun || page.lesson !== state.lesson) return;
  const question = state.quiz[state.quizIndex];
  if(!question || question.answer !== page.lesson || question.readingExampleIndex !== page.exampleIndex) return;
  noteAsked(question);
  readingExamplePage = null;
  renderQuiz();
}
