const COMMON_READINGS = Object.fromEntries(`山:やま,さん,ざん 川:かわ,がわ,せん 木:き,こ,もく,ぼく 日:ひ,び,か,にち,じつ,にっ 月:つき,げつ,がつ 火:ひ,び,ほ,か 水:みず,すい 土:つち,ど,と 人:ひと,にん,じん,ひとり,ふたり 口:くち,ぐち,こう,く 目:め,ま,もく,ぼく 耳:みみ,じ 手:て,で,た,しゅ,ず 足:あし,そく,た,たりる,たす 田:た,だ,でん 雨:あめ,あま,う 石:いし,せき,しゃく,こく 竹:たけ,ちく 犬:いぬ,けん 林:はやし,りん 森:もり,しん 休:やす,やすむ,きゅう 本:ほん,ぼん,ぽん,もと 草:くさ,ぐさ,そう 花:はな,ばな,か 虫:むし,ちゅう 糸:いと,し 車:くるま,ぐるま,しゃ 天:てん,あま,あめ 気:き,け 赤:あか,あかい,せき,しゃく 白:しろ,しろい,しら,はく,びゃく 一:いち,いっ,ひと,ひとつ 二:に,じ,ふた,ふたつ 三:さん,み,みっ,みっつ 四:し,よ,よん,よっ,よっつ 五:ご,いつ,いつつ 六:ろく,ろっ,む,むっ,むい,むっつ 七:しち,なな,なの 八:はち,はっ,や,やっ,よう 九:きゅう,く,ここの 十:じゅう,じっ,じゅっ,とお,と 百:ひゃく,ひゃっ,びゃく,ぴゃく,お 千:せん,ぜん,ち 円:えん,まる,まるい 玉:たま,だま,ぎょく 王:おう 金:かね,がね,かな,きん,こん 上:うえ,うわ,かみ,あ,あげる,あがる,のぼ,のぼる,じょう,しょう 下:した,しも,もと,さ,さげる,さがる,くだ,くだる,お,おろす,おりる,か,げ 左:ひだり,さ 右:みぎ,う,ゆう 中:なか,ちゅう,じゅう 大:おお,おおきい,だい,たい 小:ちい,ちいさい,こ,お,しょう 入:はい,はいる,い,いる,いれる,にゅう 出:で,でる,だ,だす,しゅつ,しゅっ 立:た,たつ,たてる,だ,だち,りつ,りゅう 力:ちから,りょく,りき 男:おとこ,だん,なん 女:おんな,め,じょ,にょ,にょう 子:こ,ご,し,す,じ 生:せい,しょう,い,いきる,いかす,う,うまれる,うむ,お,は,はえる,はやす,き,なま 先:さき,せん 早:はや,はやい,そう,さっ 年:とし,ねん 正:ただ,ただしい,ただす,まさ,せい,しょう 名:な,めい,みょう 字:じ,あざ 文:ぶん,もん,ふみ 学:がく,がっ,まな,まなぶ 校:こう 村:むら,そん 町:まち,ちょう 音:おと,ね,おん,いん 青:あお,あおい,せい,しょう 空:そら,ぞら,くう,あ,あく,あける,から 見:み,みる,みえる,みせる,けん 貝:かい,がい 夕:ゆう 赤:あか,あかい,せき,しゃく` .split(/\s+/).map(x=>{const [k,v]=x.split(':');return [k,v.split(',')]}));
function validKana(s){return /^[ぁ-ゖー]+$/.test(s)&&!/^[んっゃゅょぁぃぅぇぉー]/.test(s)&&!/(?:[^きぎしじちぢにひびぴみり][ゃゅょ]|[んっ][んっ]|[ゃゅょ][ゃゅょ])/.test(s);}
// Only context-compatible, curated reading candidates; never fill with unrelated words.
function readingVariants(c){
 if(c.word==='八'&&c.after.startsWith('こ')&&['はち','はっ'].includes(c.reading))return ['はち','はっ'];
 if(c.word==='八こ'&&!c.gap&&['はちこ','はっこ'].includes(c.reading))return ['はちこ','はっこ'];
 if(c.word==='十'&&c.after.startsWith('こ')&&['じっ','じゅっ'].includes(c.reading))return ['じっ','じゅっ'];
 if(c.word==='十こ'&&!c.gap&&['じっこ','じゅっこ'].includes(c.reading))return ['じっこ','じゅっこ'];
 return [c.reading];
}
function safeContextDistractors(char,c){
 const correct=c.reading, invalid=new Set(readingVariants(c));
 if(correct==='じっ')invalid.add('じゅっ');if(correct==='じゅっ')invalid.add('じっ');
 if(c.word==='上手'){invalid.add('うわて');invalid.add('じょうず');}
 if(c.word==='草'&&c.after.startsWith('木'))invalid.add('くさ');
 if(c.word==='円'&&c.after.startsWith('を かく'))invalid.add('まる');
 if(c.word.length>1&&!c.gap){for(const e of READING_EXAMPLES[char]?.examples||[])if(e.quiz.word===c.word)invalid.add(e.quiz.reading);for(const r of textbookByKanji.get(char)||[])if(r.word===c.word&&!r.gap)invalid.add(r.answer);}
 const valid=v=>typeof v==='string'&&!invalid.has(v)&&(c.gap?validKana(c.gap.replace('□',v)):validKana(v))&&(!c.gap||v.length===correct.length);
 const override=CONTEXT_DISTRACTOR_OVERRIDES[JSON.stringify([char,c.before||'',c.word,c.after||'',correct,c.gap||''])];
 if(override)return override.filter(valid);
 const key=JSON.stringify([c.gap||c.word,correct]);
 const curated=c.gap?GAP_DISTRACTORS[key]:c.word.length>1?COMPOUND_DISTRACTORS[key]:SINGLE_DISTRACTORS[c.word];
 const fixed=(c.distractors||[]).filter(v=>!['ちゃう','きゅ','ちっ','むじ','ぱく'].includes(v));
 // Preserve textbook spelling contrast, and explicitly authored alternatives for single characters.
 const spelling=new Set(['いう','がつ','じょお','きゆう','ひち','しよう','ちゆう','せえ','しや','じんめえ','みつか','おおじ','しょがつ','げこお']);
 const spellingPair=(c.word==='王'&&correct==='おう')||(c.word==='大'&&correct==='おお')||(c.word==='一'&&correct==='いっ');
 const orthographic=c.distractors?.length===1&&(spelling.has(c.distractors[0])||spellingPair);
 const surrounding=new Set([...c.before+c.after].filter(ch=>ch!==c.word&&/[一-龯]/.test(ch)).flatMap(ch=>knownReadingForms(ch)));
 const primary=c.word.length>1||c.gap?(curated||[]):fixed;
 const fallback=c.word.length===1&&!c.gap?(curated||[]).filter(v=>!surrounding.has(v)):[];
 const options=[...new Set([...(orthographic?fixed:primary),...fallback,...(c.word.length===1&&!c.gap?(curated||[]):[])])].filter(valid);
 return options.slice(0,orthographic?1:2);
}
function revisedContext(char,c){const key=JSON.stringify([char,c.before,c.word,c.after,c.reading,c.gap||'']);const revised=LEGACY_REVISIONS[key]||c;return {...revised,distractors:safeContextDistractors(char,revised)};}
function appendReadingAid(parent,text,full,offset,index){
 const target=KANJI[index]?.char,learned=new Set(profile().unlocked);let last=0;
 for(const m of text.matchAll(/[一-龯々]+/g)){
  parent.append(text.slice(last,m.index));const chunk=m[0];const needs=[...chunk].some(ch=>{const k=KANJI.find(k=>k.char===ch);return ch!==target&&(!k||!learned.has(k.id));});const reading=READING_AIDS[JSON.stringify([full,offset+m.index,chunk])];
  if(needs&&reading){const ruby=document.createElement('ruby'),rt=document.createElement('rt');ruby.className='study-aid';rt.textContent=reading;ruby.append(chunk,rt);parent.append(ruby);}else parent.append(chunk);last=m.index+chunk.length;
 }parent.append(text.slice(last));
}
function appendStudySentence(parent,before,target,after,word,index){const full=before+word+after;appendReadingAid(parent,before,full,0,index);parent.append(target);appendReadingAid(parent,after,full,before.length+word.length,index);}
