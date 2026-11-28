// Parent-reviewed changes, 2026-11-03.
// Keep origins, visual mnemonics, and picture/meaning pairs explicitly separate.
(() => {
 const ink='#30445b',green='#498c66',pink='#df7894',blue='#64a8ce',gold='#e6b14c';
 const t=(s,x,y,size=100,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${color}">${s}</text>`;
 const p=(d,color=ink,w=12,cls='')=>`<path class="${cls}" d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const c=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
 const reuse=(id,x,y,width,height)=>SHARED_LESSON_ART[id].replace('<svg ',`<svg x="${x}" y="${y}" width="${width}" height="${height}" `);
 const photo=(x=20,y=40,w=305,h=285)=>`<image href="assets/images/yen-coin.jpg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
 function pair(char,art,caption='えと かんじを いっしょに おぼえよう'){
  return `<svg class="origin-film reviewed-pair" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 410" role="img" aria-label="${char}の いみと かたち"><g class="pair-picture">${art}</g><path d="M350 50V330" stroke="#eee2d6" stroke-width="3"/>${t(char,525,280,235)}${t(caption,350,390,22,'#98704e')}</svg>`;
 }
 function film(char,scene,model,kind){
  return `<svg class="origin-film" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 410" role="img" aria-label="${char}の ${kind}"><g class="film-picture">${scene}</g><g class="film-model">${model}</g><g class="film-character">${t(char,350,315,330)}</g><g class="film-label film-label-picture">${t('1　えを みよう',350,390,24)}</g><g class="film-label film-label-model">${t('2　'+kind,350,390,24,green)}</g><g class="film-label film-label-character">${t('3　いまの かんじ',350,390,24)}</g></svg>`;
 }
 function set(char,description,animation,mode='origin',detail=''){
  const lesson=ORIGIN_LESSONS[char];
  Object.assign(lesson,{description,animation,mode,detail});
  if(mode!=='origin')lesson.source=null;
  const item=EXTRA_KANJI.find(k=>k.char===char);
  Object.assign(item,{meaning:description,narration:`${char}。${item.reading}。${description}`,originAnimation:animation,art:animation,teachingMode:mode,originSource:lesson.source});
 }
 const restScene=reuse('hito',95,95,280,225)+reuse('ki',305,35,355,295);
 set('休','「人」の ひとと、「木」の き。きの そばで ひとやすみ。',film('休',restScene,t('亻',240,275,215,green)+t('木',470,275,215,green),'ひとと き'),'origin','人・木の既存教材と同一のSVGを共有して使用。新しい人物・樹木へ描き換えない。');
 const bookScene=reuse('ki',120,15,460,320)+p('M285 304H415',pink,18,'root-mark')+t('ねもと',535,302,29,pink)+p('M480 295H430',pink,5);
 set('本','きの ねもとに、よこの しるしを つけて「もと」を あらわしたよ。',film('本',bookScene,p('M350 40V315M230 120H470M350 120L235 285M350 120L465 285',green,19)+p('M285 255H415',pink,21,'root-mark'),'ねもとの しるし'),'origin','漢字ペディア「本」参照。木の根元に線を加える指事。書物そのものの絵からできたとは説明しない。');
 ORIGIN_LESSONS['本'].source='https://www.kanjipedia.jp/kanji/0006505700';
 EXTRA_KANJI.find(k=>k.char==='本').originSource=ORIGIN_LESSONS['本'].source;
 const car=ORIGIN_LESSONS['車'];
 set('車','むかしの くるまを うえから みて、むきを かえると「車」に にているね。',film('車',`<g class="review-car-turn">${car.scene}</g>`,car.model,'むきを かえて みよう'),'origin','車の絵を90度回転し、車輪が字の上側・下側にそろう向きへ。');
 for(const [char,bottom] of [['花','化'],['草','早']]){
  const lesson=ORIGIN_LESSONS[char];
  const model=t('艹',350,145,145,green)+t(bottom,350,310,165)+t('くさかんむり',135,85,29,green)+p('M180 105H265L295 95',green,5)+t('うえの みどりの ぶぶん',350,350,24,green);
  const at=char==='花'?550:350;
  const scene=lesson.scene+t('艹',at,100,90,green)+t('くさかんむり',at,35,24,green);
  let animation=film(char,scene,model,'くさかんむりを みつけよう');
  animation=animation.replace(`<g class="film-character">${t(char,350,315,330)}</g>`,`<defs><clipPath id="grass-top-${char}"><rect x="100" y="15" width="500" height="115"/></clipPath></defs><g class="film-character">${t(char,350,315,330)}<g clip-path="url(#grass-top-${char})">${t(char,350,315,330,green)}</g></g>`);
  set(char,`「${char}」の うえの みどりは、くさかんむり。くさや きに かかわる しるしだよ。`,animation,'origin','艹を緑色で強調し、名称と指示線を併記。下の部品との意味の物語を作らない。');
 }
 // Concrete meaning pairs, without an invented historical derivation.
 const red=`<path d="M160 120Q70 80 55 180Q50 275 165 315Q280 275 275 180Q260 80 160 120" fill="#df565c" stroke="#a9444e" stroke-width="8"/>`+p('M165 122Q140 65 185 45',green,13)+`<ellipse cx="210" cy="75" rx="42" ry="20" fill="#86b87c" transform="rotate(-25 210 75)"/>`;
 set('赤','あかい りんご。「赤」は、あか。',pair('赤',red),'pair','色のイラストと字の対提示。成り立ちの説明は行わない。');
 const sky=`<rect x="20" y="40" width="305" height="280" rx="24" fill="#72b8e5"/><path d="M45 140Q15 90 70 90Q90 40 130 90Q195 70 185 130Z" fill="white"/><path d="M175 255Q150 210 200 205Q225 165 255 210Q315 200 310 255Z" fill="white"/>`;
 set('青','あおい そら。「青」は、あお。',pair('青',sky),'pair','青空と字を並べる。生・丼などの難しい字源の説明を省く。');
 const shell=`<path d="M175 315L45 170Q20 110 80 95Q65 40 130 55Q175 5 220 55Q280 40 270 95Q330 110 305 170Z" fill="#efd7b0" stroke="#a67c58" stroke-width="9"/>`+p('M175 305V65M175 300L85 100M175 300L265 100M175 300L45 165M175 300L305 165','#be956d',8);
 set('貝','これは かいがら。「貝」は、かい。えと かんじを いっしょに おぼえよう。',pair('貝',shell),'pair','見分けやすい扇形の貝殻と字を対提示。古代の貝と同形であるとは説明しない。');
 const bug=p('M150 115L125 75M200 115L225 75',ink,8)+[100,140,180,220].map((x,i)=>c(x,220-i*16,33,i%2?'#8cbf78':'#a4ce8b')).join('')+c(230,145,43,'#8cbf78')+c(218,137,5,ink)+c(245,137,5,ink)+p('M90 250L80 270M140 235L130 255M185 215L175 235M225 190L215 210',ink,7);
 set('虫','あおむしも、むし。「虫」は、むし。えと かんじを いっしょに おぼえよう。',pair('虫',bug),'pair','現在の虫の意味を絵と字で学ぶ。ヘビ風の絵から現代字へ変わる説明を取りやめる。');
 const shape=(parts)=>parts.map(([label,x,y,size,color])=>t(label,x,y,size,color)).join('');
 const sora=shape([['ウ',170,100,90,pink],['ハ',170,200,85,blue],['エ',170,305,90,green]])+t('ウ → ハ → エ',170,350,24);
 set('空','かたちで おぼえよう。うえから、カタカナの ウ、ハ、エ。',pair('空',sora,'かたちの おぼえかた'),'mnemonic','字源ではなく、字形を覚えるための見立て。実際の構成（穴＋工）と混同させない。');
 for(const [char,number] of [['一','1'],['二','2'],['三','3'],['四','4'],['五','5'],['六','6'],['七','7'],['八','8'],['九','9'],['十','10'],['千','1000']]){
  const item=EXTRA_KANJI.find(k=>k.char===char);
  set(char,`${number}は、かんじで「${char}」。${item.reading}。`,pair(char,t(number,170,270,number.length>2?100:180,blue),'すうじと かんじを いっしょに おぼえよう'),'pair','算用数字と漢数字を対提示。百は変更しない。');
 }
 set('円','おかねの「円」。いちえん、じゅうえんの、えん。',pair('円',photo()),'pair','旧字「圓」は出さない。円は教材に残す。');
 const air=sky.replace('width="305"','width="305"')+p('M55 215Q120 170 180 215T300 215M65 260Q130 215 190 260T310 260','#e6f5ff',10);
 set('気','くうきの「気」。めに みえない くうきが、まわりに あるよ。',pair('気',air),'pair','旧字「氣」は出さない。気は教材に残す。');
 const king=`<path d="M65 300Q65 235 170 235Q275 235 275 300" fill="#a578b5" stroke="#70597e" stroke-width="8"/>`+`<circle cx="170" cy="165" r="78" fill="#f5cfb4" stroke="#9b775b" stroke-width="6"/>`+`<path d="M100 110L80 35L135 70L170 20L205 70L260 35L240 110Z" fill="#edc45e" stroke="#a98339" stroke-width="6"/>`+c(145,163,6,ink)+c(195,163,6,ink)+p('M145 195Q170 220 195 195',pink,6)+c(170,70,10,'#e7859d');
 set('王','おうさまの「王」。おうさまを みて、おぼえよう。',pair('王',king),'pair','王様のイラストと漢字。斧の成り立ちの説明は省く。');
 set('金','おかねの「金」。おかねの しゃしんと いっしょに おぼえよう。',pair('金',photo()),'pair','CC0の1円硬貨の写真と字を対提示。素材の金色や鉱石の説明は省く。');
 const arrow=(up)=>p('M175 70H525','#98704e',14)+p(up?'M350 280V110M315 150L350 110L385 150':'M350 110V280M315 240L350 280L385 240',pink,15);
 // Put the reference bar below an upward arrow and above a downward arrow.
 const upScene=p('M175 290H525','#98704e',14)+p('M350 265V75M310 125L350 75L390 125',pink,16);
 set('上','よこの ぼうより、うえ。やじるしは、うえへ。',film('上',upScene,upScene,'ぼうから うえへ'),'mnemonic','基準線と上向き矢印による位置の学習。矢印自体を古文字だとは説明しない。');
 set('下','よこの ぼうより、した。やじるしは、したへ。',film('下',arrow(false),arrow(false),'ぼうから したへ'),'mnemonic','基準線と下向き矢印による位置の学習。');
 for(const [char,part] of [['右','ロ'],['左','エ']]){
  const art=t('ナ',170,145,130,pink)+t(part,170,300,130,green);
  set(char,`かたちで おぼえよう。カタカナの ナと${part}で、${char==='右'?'みぎ':'ひだり'}。`,pair(char,art,'かたちの おぼえかた'),'mnemonic','手の左右の説明を省き、ナとロ／エという字形の見立てを使う。字源とは区別。');
 }
 const entrance=`<path d="M170 55V320H390V55Z" fill="#d7c9b8"/><path d="M205 320V170H355V320Z" fill="#655f5d"/>`+p('M150 325H620','#98704e',10)+`<g class="ducking-entry"><g class="ducking-body">${c(0,-110,19,'#ffd5b8')}${p('M0-85V-15M0-65L-48-20M0-65L40-40M0-15L-43 65M0-15L43 65',blue,12)}</g></g>`+t('ひくい いりぐち',270,35,25);
 set('入','ひくい いりぐちに、あたまを かがめて はいる。入、はいる。',film('入',entrance,entrance,'かがんで はいる'),'meaning','右から左へ、低い入口に頭を下げて入る動作。成り立ちの説明にはしない。');
 const enter=EXTRA_KANJI.find(k=>k.char==='入');
 enter.reading='はいる';enter.cue='はいる';enter.narration='入。はいる。ひくい いりぐちに、あたまを かがめて はいる。';
})();
