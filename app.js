const A='assets/audio/';
const KANJI=[
 {id:'yama',char:'山',reading:'やま',meaning:'たかく もりあがった、やまの かたち',audio:'07_kanji_yama.mp3',art:`<svg class="mountain" viewBox="0 0 500 260"><path class="peak" d="M10 225L105 78l80 147L265 28l92 197 70-130 68 130z" fill="#83c78f"/><path d="M91 100l14-22 17 27-14-5zM247 67l18-39 22 47-19-9zM415 118l12-23 15 29-13-7z" fill="#fff"/><circle cx="465" cy="46" r="22" fill="#ffd36a"/></svg>`},
 {id:'kawa',char:'川',reading:'かわ',meaning:'みずが ながれる、かわの かたち',audio:'08_kanji_kawa.mp3',art:`<svg class="river" viewBox="0 0 500 260"><path class="stream" d="M70 20C150 95 40 160 140 245M235 15c80 80-35 150 70 235M390 10c70 95-50 145 50 235" fill="none" stroke="#72bde5" stroke-width="48" stroke-linecap="round"/></svg>`},
 {id:'ki',char:'木',reading:'き',meaning:'みきと えだが ひろがる、きの かたち',audio:'09_kanji_ki.mp3',art:SHARED_LESSON_ART.ki},
 {id:'hi',char:'日',reading:'ひ',cue:'おひさまの ひ',meaning:'しかくい おひさまと、まんなかの ひかり',narration:'日。ひ。しかくい おひさまと、まんなかの ひかりから できた かんじだよ。',art:`<svg class="sun-origin" viewBox="0 0 500 280"><g class="sun-rays" stroke="#f3b33f" stroke-width="14" stroke-linecap="round"><path d="M250 10v40M250 230v40M110 140H55M445 140h-55M145 38l30 34M355 38l-30 34M145 242l30-34M355 242l-30-34"/></g><rect x="150" y="42" width="200" height="196" rx="38" fill="#ffd45f" stroke="#e99a32" stroke-width="18"/><path d="M160 140h180" stroke="#fff0a5" stroke-width="30" stroke-linecap="round"/><path d="M158 140h184" stroke="#e99a32" stroke-width="14" stroke-linecap="round"/></svg>`},
 {id:'tsuki',char:'月',reading:'つき',meaning:'みかづきと、なかの ふたつの もよう',narration:'月。つき。みかづきと、なかの ふたつの もようから できた かんじだよ。',art:`<svg class="moon-origin" viewBox="0 0 500 300"><rect width="500" height="300" rx="34" fill="#6572a3"/><g class="stars" fill="#fff5c5"><circle cx="90" cy="60" r="8"/><circle cx="415" cy="55" r="10"/><circle cx="405" cy="235" r="7"/></g><path class="moon-crescent" d="M195 28C360 55 360 245 195 274C270 222 270 80 195 28Z" fill="#ffe59a"/><g class="moon-spots" fill="#d6ad58"><ellipse cx="280" cy="120" rx="18" ry="12"/><ellipse cx="285" cy="188" rx="20" ry="13"/></g></svg>`},
 {id:'hi_fire',char:'火',reading:'ひ',cue:'もえる ひ',meaning:'まんなかと りょうがわに ひろがる、ほのお',narration:'火。ひ。まんなかと りょうがわに ひろがる、ほのおの かたちから できた かんじだよ。',art:`<svg class="fire-origin" viewBox="0 0 500 290"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M252 22C205 86 285 111 250 177C226 220 213 245 194 270" stroke="#f36f45" stroke-width="48"/><path d="M238 170L105 260" stroke="#f07a45" stroke-width="40"/><path d="M267 168L400 260" stroke="#ee6541" stroke-width="40"/><path d="M165 82C123 126 157 151 130 184" stroke="#ffb240" stroke-width="31"/><path d="M340 75C385 119 350 148 385 183" stroke="#ffb240" stroke-width="31"/></g><path d="M250 84C227 119 265 139 247 171" fill="none" stroke="#ffd45f" stroke-width="22" stroke-linecap="round"/></svg>`},
 {id:'mizu',char:'水',reading:'みず',meaning:'みずの えと「水」を いっしょに おぼえよう',narration:'水。みず。みずの えと、かんじを いっしょに おぼえよう。',art:`<svg viewBox="0 0 500 280"><path d="M250 25v230M235 110L90 225M265 105l145 120M180 88l-85 55M320 82l85 55" fill="none" stroke="#58b9e8" stroke-width="34" stroke-linecap="round"/><g fill="#bcecff"><circle cx="90" cy="64" r="25"/><circle cx="410" cy="55" r="19"/><circle cx="55" cy="190" r="14"/></g></svg>`},
 {id:'tsuchi',char:'土',reading:'つち',meaning:'じめんに つちが もられた かたち',narration:'土。つち。じめんに つちが もられた かたちから できた かんじだよ。',art:`<svg viewBox="0 0 500 280"><rect y="205" width="500" height="75" fill="#8bc77a"/><path d="M80 220c35-100 110-140 170-140s135 40 170 140z" fill="#a66e43"/><path d="M250 48v188M145 125h210M70 232h360" fill="none" stroke="#815234" stroke-width="27" stroke-linecap="round"/></svg>`},
 {id:'hito',char:'人',reading:'ひと',meaning:'ひとが よこを むいて たつ すがた',narration:'人。ひと。ひとが よこを むいて たつ すがたから できた かんじだよ。',art:SHARED_LESSON_ART.hito},
 {id:'kuchi',char:'口',reading:'くち',meaning:'ひらいた くちを、しかくく した かたち',narration:'口。くち。ひらいた くちを、しかくく した かたちから できた かんじだよ。',art:`<svg class="mouth-origin" viewBox="0 0 500 280"><path class="upper-lip" d="M115 132Q185 58 250 92Q315 58 385 132Q318 110 250 118Q182 110 115 132Z" fill="#ee879b"/><path class="lower-lip" d="M115 140Q182 170 250 164Q318 170 385 140Q318 225 250 211Q182 225 115 140Z" fill="#f3a0af"/><rect class="mouth-opening" x="145" y="112" width="210" height="105" rx="34" fill="#81384d"/><rect class="square-guide" x="151" y="106" width="198" height="117" rx="8" fill="none" stroke="#b94f68" stroke-width="14"/></svg>`},
 {id:'me',char:'目',reading:'め',meaning:'よこながの めを、たてにした ふるい かたち',narration:'目。め。よこながの めを、たてにした ふるい かたちから できた かんじだよ。',art:`<svg class="eye-origin" viewBox="0 0 500 300"><path d="M250 25Q342 92 250 275Q158 92 250 25Z" fill="#fff" stroke="#7c6385" stroke-width="20"/><ellipse cx="250" cy="150" rx="43" ry="62" fill="#76528a"/><circle cx="250" cy="150" r="20" fill="#292237"/><path d="M190 105h120M188 195h124" stroke="#9b83a5" stroke-width="14" stroke-linecap="round"/></svg>`},
 {id:'mimi',char:'耳',reading:'みみ',meaning:'みみの えと「耳」を いっしょに おぼえよう',narration:'耳。みみ。みみの えと、かんじを いっしょに おぼえよう。',art:`<svg class="ear-origin" viewBox="0 0 500 300"><path d="M185 35H330C350 35 350 65 330 65H210V265" fill="none" stroke="#d88980" stroke-width="24" stroke-linecap="round"/><path d="M205 72h135M205 130h110M205 188h125M205 250h145" fill="none" stroke="#b96e72" stroke-width="18" stroke-linecap="round"/><path d="M300 70c55 24 52 105 8 123-32 13-42-34-10-42" fill="none" stroke="#f0ac9d" stroke-width="20" stroke-linecap="round"/></svg>`},
 {id:'te',char:'手',reading:'て',meaning:'ての えと「手」を いっしょに おぼえよう',narration:'手。て。ての えと、かんじを いっしょに おぼえよう。',art:`<svg class="hand-origin" viewBox="0 0 500 300"><g fill="none" stroke="#d98c7b" stroke-width="25" stroke-linecap="round"><path d="M250 28v244"/><path d="M250 72L150 42M250 72l100-30"/><path d="M250 122L125 105M250 122l125-17"/><path d="M250 178L138 183M250 178l112 5"/></g><circle cx="250" cy="180" r="48" fill="#ffd1b5" opacity=".55"/></svg>`},
 {id:'ashi',char:'足',reading:'あし',meaning:'ひざと すねと つまさきの ふるい かたち',narration:'足。あし。ひざと すねと つまさきを かいた ふるい かたちから できた かんじだよ。',art:`<svg class="foot-origin" viewBox="0 0 500 310"><path d="M200 30h120v80H200Z" fill="#f3b0b5" stroke="#c8737d" stroke-width="18"/><path d="M260 110v95L175 275M260 205h100M175 275h205" fill="none" stroke="#66779d" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><path d="M320 205l55 55" stroke="#66779d" stroke-width="30" stroke-linecap="round"/></svg>`},
 {id:'ta',char:'田',reading:'た',meaning:'しかくく わけた、たんぼの かたち',narration:'田。た。しかくく わけた たんぼの かたちから できた かんじだよ。',art:`<svg class="field-origin" viewBox="0 0 500 300"><rect x="90" y="35" width="320" height="230" rx="12" fill="#a6d38a" stroke="#6d9b63" stroke-width="18"/><path d="M250 45v210M100 150h300" stroke="#f1d590" stroke-width="20"/><g fill="#6bad62"><path d="M140 90l14-28 14 28M325 90l14-28 14 28M140 225l14-28 14 28M325 225l14-28 14 28"/></g></svg>`},
 {id:'ame',char:'雨',reading:'あめ',meaning:'そらを あらわす わくと、よっつの あまつぶ',narration:'雨。あめ。そらを あらわす わくと、よっつの あまつぶから できた かんじだよ。',art:`<svg class="rain-origin" viewBox="0 0 500 300"><path d="M80 45h340M110 55v220M390 55v220M110 92h280" fill="none" stroke="#7083a8" stroke-width="21" stroke-linecap="round"/><path d="M145 92q35-45 70 0q35-50 75 0q35-45 70 0" fill="#dce8f3" stroke="#8da2bc" stroke-width="15"/><g fill="#62b9e6"><path d="M175 130q-24 40 0 55q24-15 0-55M320 130q-24 40 0 55q24-15 0-55M175 205q-24 40 0 55q24-15 0-55M320 205q-24 40 0 55q24-15 0-55"/></g></svg>`},
 {id:'ishi',char:'石',reading:'いし',meaning:'がけの したに、しかくい いしが ある ふるい かたち',narration:'石。いし。がけの したに、しかくい いしが ある ふるい かたちから できた かんじだよ。',art:`<svg class="stone-origin" viewBox="0 0 500 300"><path d="M78 42h300L265 130" fill="#b9a999" stroke="#88796d" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M205 115L105 260" fill="none" stroke="#88796d" stroke-width="28" stroke-linecap="round"/><rect x="220" y="150" width="180" height="115" rx="14" fill="#9f9690" stroke="#68625f" stroke-width="20"/><path d="M250 178h120M250 225h120" stroke="#c6beb8" stroke-width="10" stroke-linecap="round"/></svg>`},
 {id:'take',char:'竹',reading:'たけ',meaning:'ならんだ ふたつの たけの かたち',narration:'竹。たけ。ならんだ ふたつの たけの かたちから できた かんじだよ。',art:`<svg class="bamboo-origin" viewBox="0 0 500 300"><g stroke="#63a866" stroke-width="29" stroke-linecap="round"><path d="M165 30v240M335 30v240"/><path d="M120 92h90M290 92h90M120 180h90M290 180h90"/></g><g fill="#82c47d"><path d="M160 75Q85 42 85 120Q130 118 160 75M170 145Q235 112 230 183Q195 180 170 145M330 75Q405 42 415 118Q368 120 330 75M325 150Q258 118 265 188Q300 183 325 150"/></g></svg>`},
 {id:'inu',char:'犬',reading:'いぬ',meaning:'いぬの えと「犬」を いっしょに おぼえよう',narration:'犬。いぬ。いぬの えと、かんじを いっしょに おぼえよう。',art:`<svg class="dog-origin" viewBox="0 0 500 300"><g fill="none" stroke="#9e633f" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"><path d="M240 35v230"/><path d="M235 115L110 260M250 120l128 130"/><path d="M240 70l80-50 12 82"/><path d="M335 105q95-70 83 25"/></g><circle cx="330" cy="82" r="9" fill="#30252b"/><path d="M315 45l20-40 24 54" fill="#c98a5b"/></svg>`},
];

const KANJI_AUDIO = [
  '07_kanji_yama.mp3', '08_kanji_kawa.mp3', '09_kanji_ki.mp3',
  '10_kanji_hi.mp3', '11_kanji_tsuki.mp3', '12_kanji_hi_fire.mp3',
  '13_kanji_mizu.mp3', '14_kanji_tsuchi.mp3', '15_kanji_hito.mp3',
  '16_kanji_kuchi.mp3', '17_kanji_me.mp3', '18_kanji_mimi.mp3',
  '19_kanji_te.mp3', '20_kanji_ashi.mp3', '21_kanji_ta.mp3',
  '22_kanji_ame.mp3', '23_kanji_ishi.mp3', '24_kanji_take.mp3',
  '25_kanji_inu.mp3'
];
KANJI.forEach((item, index) => { item.audio = KANJI_AUDIO[index]; });
KANJI.push(...EXTRA_KANJI);
// v8: all 61 additional kanji have dedicated origin narration recordings.
EXTRA_KANJI.forEach(item => { item.audio = `hachupin_origin_${item.id}.mp3`; });
const ORIGIN_STAGES={
 me:{object:`<svg viewBox="0 0 500 300"><path d="M70 150Q250 20 430 150Q250 280 70 150Z" fill="#fff" stroke="#8d718d" stroke-width="20"/><ellipse cx="250" cy="150" rx="72" ry="92" fill="#9670b2"/><circle cx="250" cy="150" r="38" fill="#2f2840"/><circle cx="225" cy="120" r="14" fill="#fff"/></svg>`,old:`<svg viewBox="0 0 500 300"><path d="M250 25Q350 150 250 275Q150 150 250 25Z" fill="#fff" stroke="#806287" stroke-width="22"/><ellipse cx="250" cy="150" rx="42" ry="62" fill="#806287"/><path d="M185 100h130M182 200h136" stroke="#806287" stroke-width="18" stroke-linecap="round"/></svg>`},
 mimi:{object:`<svg viewBox="0 0 500 300"><path d="M175 28C90 50 82 245 190 274C305 305 392 230 377 110C366 24 270 3 175 28Z" fill="#ffd4c2"/><path d="M280 68C370 50 398 132 355 181C330 210 341 255 285 257C228 260 220 212 250 190C280 169 326 172 329 128C332 91 294 91 278 113C263 135 267 165 243 173" fill="none" stroke="#d9817d" stroke-width="23" stroke-linecap="round"/></svg>`,old:`<svg viewBox="0 0 500 300"><path d="M175 32H335M195 35v232M195 78h145M195 135h118M195 195h132M195 258h158" fill="none" stroke="#b86d72" stroke-width="22" stroke-linecap="round"/><path d="M310 75c62 32 47 116 2 126-28 6-40-29-15-48" fill="none" stroke="#df9389" stroke-width="18" stroke-linecap="round"/></svg>`},
 te:{object:`<svg viewBox="0 0 500 320"><g fill="#ffd1b5" stroke="#d8897a" stroke-width="12" stroke-linejoin="round"><path d="M190 292C155 254 145 220 151 175L158 73C160 44 200 46 201 75V142L206 35C208 5 250 7 250 38V137L258 28C261 0 301 6 299 36L294 143L310 57C316 29 354 38 348 67L332 158L355 103C367 76 403 93 391 119L352 210C332 260 304 292 250 306Z"/></g><path d="M184 184q65 35 145 0" fill="none" stroke="#e7a18d" stroke-width="12" stroke-linecap="round"/></svg>`,old:`<svg viewBox="0 0 500 300"><g fill="none" stroke="#bd756b" stroke-width="25" stroke-linecap="round"><path d="M250 25v248"/><path d="M250 74L150 43M250 74l100-31"/><path d="M250 125L120 106M250 125l260-38" transform="scale(.75 1) translate(84 0)"/><path d="M250 180L135 188M250 180l115 8"/></g></svg>`},
 ashi:{object:`<svg viewBox="0 0 500 320"><path d="M222 18h105v62c0 44-10 91-24 132 34 14 70 27 114 37 27 6 25 47-3 52H146c-35 0-50-38-19-55l103-55c13-36 20-75 16-111h-24Z" fill="#ffd1b5" stroke="#c87973" stroke-width="17" stroke-linejoin="round"/><path d="M222 18h105v65H222Z" fill="#6686ad"/><path d="M229 194q42 28 77 18M145 275h270" fill="none" stroke="#dd9181" stroke-width="12" stroke-linecap="round"/><circle cx="385" cy="264" r="12" fill="#edaa98"/><circle cx="354" cy="257" r="11" fill="#edaa98"/></svg>`,old:`<svg viewBox="0 0 500 320"><path d="M205 30h125v82H205Z" fill="none" stroke="#b97878" stroke-width="21"/><path d="M268 112v92L198 278M268 202h105M198 278h190M331 204l58 58" fill="none" stroke="#69799a" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
 ame:{object:`<svg viewBox="0 0 500 300"><path d="M112 135C87 84 143 47 194 65C229 12 326 24 338 83C402 76 430 151 384 183H120C71 177 66 143 112 135Z" fill="#c7d4df" stroke="#8296a8" stroke-width="16"/><g fill="#62b9e6"><path d="M165 195q-27 43 0 64q27-21 0-64M275 195q-27 43 0 64q27-21 0-64M220 225q-27 43 0 64q27-21 0-64M330 225q-27 43 0 64q27-21 0-64"/></g></svg>`,old:`<svg viewBox="0 0 500 300"><path d="M85 45h330M110 55v220M390 55v220M110 95h280" fill="none" stroke="#7083a8" stroke-width="22" stroke-linecap="round"/><g fill="#62b9e6"><path d="M175 128q-22 38 0 55q22-17 0-55M320 128q-22 38 0 55q22-17 0-55M175 205q-22 38 0 55q22-17 0-55M320 205q-22 38 0 55q22-17 0-55"/></g></svg>`},
 ishi:{object:`<svg viewBox="0 0 500 300"><path d="M55 30h290L250 105L185 270H55Z" fill="#b89b7b" stroke="#806a55" stroke-width="16"/><path d="M255 158q77-62 164 5l22 76q-74 45-182 10Z" fill="#92969d" stroke="#63676e" stroke-width="18"/><path d="M285 186l42-18M348 232l56-24" stroke="#cdd0d4" stroke-width="12" stroke-linecap="round"/></svg>`,old:`<svg viewBox="0 0 500 300"><path d="M75 42h305L265 128M205 112L105 267" fill="none" stroke="#89776a" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><rect x="220" y="155" width="180" height="108" rx="10" fill="none" stroke="#68625f" stroke-width="24"/></svg>`},
 inu:{object:`<svg viewBox="0 0 500 300"><ellipse cx="245" cy="165" rx="135" ry="74" fill="#c98a5b" stroke="#8f5a3b" stroke-width="15"/><circle cx="382" cy="112" r="66" fill="#d29462" stroke="#8f5a3b" stroke-width="15"/><path d="M359 62Q310 38 315 111Q322 164 365 132" fill="#8f5a3b" stroke="#70452f" stroke-width="12" stroke-linejoin="round"/><ellipse cx="428" cy="132" rx="49" ry="32" fill="#e3ad80" stroke="#8f5a3b" stroke-width="12"/><circle cx="455" cy="125" r="11" fill="#30252b"/><circle cx="400" cy="96" r="8" fill="#30252b"/><path d="M368 165h58" stroke="#e95568" stroke-width="15"/><circle cx="397" cy="165" r="9" fill="#ffd45f"/><path d="M121 147Q48 100 67 38" fill="none" stroke="#8f5a3b" stroke-width="27" stroke-linecap="round"/><path d="M175 216v63M310 216v63M151 280h55M286 280h55" stroke="#8f5a3b" stroke-width="26" stroke-linecap="round"/></svg>`,old:`<svg viewBox="0 0 500 300"><g fill="none" stroke="#98603e" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"><path d="M242 30v242"/><path d="M238 114L105 265M252 119l125 139"/><path d="M245 69l78-49 14 80"/><path d="M332 105q96-66 84 27"/></g><circle cx="327" cy="77" r="9" fill="#30252b"/></svg>`},
};
const PAIR_STAGES={
 mimi:ORIGIN_STAGES.mimi.object,
 te:ORIGIN_STAGES.te.object,
 inu:ORIGIN_STAGES.inu.object,
 mizu:`<svg viewBox="0 0 500 320"><path d="M145 52h210l-22 230H167Z" fill="#eaf8ff" stroke="#6f9fba" stroke-width="18" stroke-linejoin="round"/><path d="M165 151q85-35 170 0l-14 119H179Z" fill="#62b9e6"/><path d="M165 151q85-35 170 0" fill="none" stroke="#d9f4ff" stroke-width="12"/><path d="M397 56q-42 61 0 91q42-30 0-91" fill="#62b9e6"/><circle cx="220" cy="200" r="13" fill="#bdeaff"/><circle cx="270" cy="228" r="9" fill="#bdeaff"/></svg>`
};

// C02: 正解音(ピンポン)のあとに続けて読む一言。録音音声ができたら play() に差し替える。空文字で無効。
const CORRECT_PRAISE=''; // 04_common_correct.mp3 の声が「よくできたね」なので、クイズでは足さない（重なるため）
const COMMON={intro:'01_intro.mp3',question:'03_common_question.mp3',correct:'04_common_correct.mp3',retry:'05_common_retry.mp3',review:'06_common_review.mp3'};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let sessionCompleted=0,celebrationTimer=null,celebrationAudio=null;
let previewMode=false,previewReturn="settings",previewMuted=true,lessonRun=0;
let state={lesson:0,step:'home',quiz:[],quizIndex:0,score:0,mistakes:0,currentAudio:null,audioToken:0,answering:false,quizLine:''};
let store=loadStore();
let homeIntroDone=false,homeIntroPromise=null;
function blankProfile(){return{unlocked:[],history:[],stats:{},questions:{},seq:0}}
function normalizeProfile(value={}){return{unlocked:Array.isArray(value.unlocked)?[...new Set(value.unlocked)].filter(id=>KANJI.some(k=>k.id===id)):[],history:Array.isArray(value.history)?value.history:[],stats:value.stats&&typeof value.stats==='object'?value.stats:{},questions:value.questions&&typeof value.questions==='object'?value.questions:{},seq:Number(value.seq)||0}}
function loadStore(){try{const raw=JSON.parse(localStorage.getItem('kanjiHakase')||'{}'),legacy=normalizeProfile({unlocked:raw.unlocked,history:raw.history}),profiles=raw.profiles&&typeof raw.profiles==='object'?raw.profiles:{tama:legacy,mado:blankProfile()};return{activeProfile:['tama','mado'].includes(raw.activeProfile)?raw.activeProfile:'tama',profiles:{tama:normalizeProfile(profiles.tama),mado:normalizeProfile(profiles.mado)},settings:{choices:Math.max(1,Math.min(3,Number(raw.settings?.choices)||3)),autoVoice:raw.settings?.autoVoice!==false}}}catch{return{activeProfile:'tama',profiles:{tama:blankProfile(),mado:blankProfile()},settings:{choices:3,autoVoice:true}}}}
function profile(){return store.profiles[store.activeProfile]}
function save(){localStorage.setItem('kanjiHakase',JSON.stringify(store))}
function show(name){lessonRun++;if(name!=="learn")previewMode=false;$(".brand").hidden=name==="home";$("#previewControls").hidden=!previewMode;$("#nextButton").hidden=previewMode;clearTimeout(celebrationTimer);if(name!=='quiz')state.practice=false;if(name==='home'){updateHomeProfiles();sessionCompleted=0;state.practice=false;$('#practiceStatus').textContent=''}state.audioToken++;stopCurrentAudio();if('speechSynthesis'in window)speechSynthesis.cancel();$$('.view').forEach(v=>v.classList.remove('active'));$('#'+name+'View').classList.add('active');state.step=name;$('#progressFill').style.width=name==='learn'?'30%':name==='quiz'?`${45+(state.quizIndex/state.quiz.length)*45}%`:name==='result'?'100%':'0%';const nav=$('#topNavigation');nav.hidden=name==='home';nav.textContent='はじめにもどる';nav.dataset.action='home'}
function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
// Resolve an interrupted recording as cancellation, not a playback failure.
let cancelRecording=null;
function stopCurrentAudio(){
 if(cancelRecording){cancelRecording();return;}
 if(state.currentAudio){state.currentAudio.pause();state.currentAudio=null;}
}
function play(file,{continueOnFailure=false,timeoutMs=0}={}){
 const token=++state.audioToken;stopCurrentAudio();
 if('speechSynthesis'in window)speechSynthesis.cancel();
 return new Promise(resolve=>{
  let audio=null,settled=false,timer=null;
  const done=(result)=>{
   if(settled)return;settled=true;clearTimeout(timer);
   if(cancelRecording===cancel)cancelRecording=null;
   if(state.currentAudio===audio)state.currentAudio=null;
   if(result!=='ended'&&audio)audio.pause();
   resolve(token===state.audioToken&&(result==='ended'||(result==='failed'&&continueOnFailure)));
  };
  const cancel=()=>done('cancelled');
  try{
   audio=new Audio(A+file);state.currentAudio=audio;cancelRecording=cancel;
   audio.addEventListener('ended',()=>done('ended'),{once:true});
   audio.addEventListener('error',()=>done('failed'),{once:true});
   if(timeoutMs)timer=setTimeout(()=>done('failed'),timeoutMs);
   Promise.resolve(audio.play()).catch(()=>done('failed'));
  }catch(e){done('failed');}
 });
}
function speak(text,force=false){text=String(text).replace(/□に はいる/g,'しかくに あてはまる').replace(/□/g,'しかく');if((!force&&!store.settings.autoVoice)||!('speechSynthesis'in window))return Promise.resolve(true);const token=++state.audioToken;stopCurrentAudio();speechSynthesis.cancel();return new Promise(resolve=>{const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=.82;u.pitch=1.25;u.onend=u.onerror=()=>resolve(token===state.audioToken);speechSynthesis.speak(u)})}
// v7: recorded fixed prompts with the same autoVoice/force semantics as speak().
// Only a real playback failure falls back to browser speech; navigation or another
// sound invalidates the token and must never restart the old prompt.
async function recordedVoice(file,text,force=false){
 if(!force&&!store.settings.autoVoice)return true;
 const expectedToken=state.audioToken+1;
 const completed=await play(file,{timeoutMs:15000});
 if(completed)return true;
 if(state.audioToken!==expectedToken)return false;
 return speak(text,force);
}
async function speakQuizPrompt(index,current){
 const q=state.quiz[index],line=state.quizLine;
 if(q.kind==='reading')return recordedVoice('hachupin_reading_quiz.mp3',line,true);
 if(q.kind==='context')return recordedVoice(q.context.gap?'hachupin_reading_gap.mp3':'hachupin_reading_underlined.mp3',line,true);
 if(q.kind==='stroke')return recordedVoice('hachupin_stroke_quiz.mp3',line,true);
 if(q.kind==='kanji-choice'){
  const r=q.exercise.relation;
  return recordedVoice(r?(r==='はんたい'?'hachupin_opposite_kanji_gap.mp3':'hachupin_related_kanji_gap.mp3'):'hachupin_kanji_gap.mp3',line,true);
 }
 if(q.kind==='pair'){
  // Preserve the variable word (not the answer) before the fixed instruction.
  if(!await speak(q.pair.readings[q.side]+'。',true)||!current())return false;
  return recordedVoice('hachupin_kanji_gap.mp3','□に はいる かんじを えらんでね。',true);
 }
 return speak(line,true);
}
function firstNewIndex(){const i=KANJI.findIndex(k=>!profile().unlocked.includes(k.id));return i<0?0:i}
function reviewScore(id){const p=profile(),s=p.stats[id],rows=p.history.filter(h=>h.id===id),latest=rows[0];if(!s&&!latest)return 10000;const lastTime=Date.parse(s?.lastPracticed||latest?.date)||0,days=lastTime?Math.max(0,(Date.now()-lastTime)/86400000):30,attempts=Math.max(1,Number(s?.attempts)||rows.length||1),mistakes=Number(s?.mistakes)||rows.reduce((sum,h)=>sum+(Number(h.mistakes)||0),0),lastMistakes=Number(s?.lastMistakes??latest?.mistakes)||0,cleanStreak=Number(s?.cleanStreak)||0;return lastMistakes*120+(mistakes/attempts)*80+Math.min(days,30)*7-cleanStreak*10}
function nextReviewIndex(current){const p=profile(),candidates=p.unlocked.map(id=>KANJI.findIndex(k=>k.id===id)).filter(i=>i>=0&&i!==current);if(!candidates.length)return current;return candidates.sort((a,b)=>reviewScore(KANJI[b].id)-reviewScore(KANJI[a].id)||a-b)[0]}
async function playHomeIntro(){if(homeIntroDone)return true;if(homeIntroPromise)return homeIntroPromise;homeIntroPromise=play(COMMON.intro).then(completed=>{if(completed)homeIntroDone=true;homeIntroPromise=null;return completed});return homeIntroPromise}
async function start(){prepareCelebrationAudio();if(!isIPad)await playHomeIntro();state.lesson=firstNewIndex();renderLesson()}
async function renderLesson(){show('learn');const run=lessonRun;updatePreviewControls();const k=KANJI[state.lesson],lesson=state.lesson,stages=ORIGIN_STAGES[k.id],pair=PAIR_STAGES[k.id];$('#lessonCount').textContent=`${(previewMode?state.lesson+1:Math.min(profile().unlocked.length+1,KANJI.length))}こめ`;$('#teacherText').textContent=k.teachingMode==="pair"?"えや すうじと、かんじを いっしょに おぼえよう！":k.teachingMode==="mnemonic"?"かたちの おぼえかたを みてみよう！":k.teachingMode==="meaning"?"うごきを みて、いみを おぼえよう！":k.originAnimation?"えと ぶひんが、かんじに かわるよ。":k.parts?'くみあわせと かんじを いっしょに みよう！':pair?'えと かんじを いっしょに みて、おぼえよう！':'ものの かたちが、むかしの かたち、いまの かんじへ かわるよ。';$('#objectArt').innerHTML=stages?.object||k.art;$('#meaningArt').innerHTML=stages?.old||k.art;$('#bigKanji').textContent=k.char;$('#pairArt').innerHTML=pair||'';$('#pairKanji').textContent=k.char;$('#reading').textContent=k.reading;$('#meaning').textContent=k.meaning;$('#nextButton').textContent='もんだいへ';const stage=$('.meaning-stage');stage.classList.remove('sequence-playing','pair-mode','origin-lesson');$("#originAnimation").innerHTML=k.originAnimation||'';void stage.offsetWidth;if(k.originAnimation)stage.classList.add('origin-lesson');else if(pair)stage.classList.add('pair-mode');else stage.classList.add('sequence-playing');const replay = $('#lessonNarration');
replay.hidden = previewMode;
replay.onclick = () => renderLesson();
if (!isIPad) await wait(1000);
if(previewMode&&previewMuted)return;while(state.step==='learn'&&state.lesson===lesson&&lessonRun===run){const completed=k.audio?(k.audio.startsWith('hachupin_origin_')?await recordedVoice(k.audio,k.narration,true):await play(k.audio)):await speak(k.narration,true);if(!completed||state.step!=='learn'||state.lesson!==lesson||lessonRun!==run)break;await wait(5000)}}
// Original practice sentences for common readings in context.
const CONTEXT_READINGS = {
 hi: {before:'げつよう', word:'日', after:'に がっこうへ いく。', reading:'び', distractors:['ひ','にち']},
 tsuki: {before:'さん', word:'月', after:'に さくらが さく。', reading:'がつ', distractors:['つき','げつ']},
 mizu: {before:'プールで', word:'水', after:'えいを する。', reading:'すい', distractors:['みず','み']},
 hito: {before:'きょうしつに なん', word:'人', after:' いるかな？', reading:'にん', distractors:['ひと','じん']},
};

const MORE_CONTEXT_READINGS={
 hi:[['','日','が のぼる。','ひ','にち','び'],['きょうは ','日','よう日。','にち','ひ','び'],['三','日',' まつ。','か','ひ','にち'],['おたんじょう','日','に ケーキを たべる。','び','ひ','にち']],
 tsuki:[['よるに ','月','が でる。','つき','がつ','げつ'],['','月','よう日に あそぶ。','げつ','つき','がつ']],
 mizu:[['','水','を のむ。','みず','すい','み']],
 hito:[['しらない ','人','が いる。','ひと','にん','じん'],['にほん','人','の ともだちが いる。','じん','にん','ひと'],
  ['','一人','で ほんを よむ。','ひとり','ふたり','さんにん'],['','二人','で おにごっこを する。','ふたり','ひとり','さんにん']],
};

function startQuestions(questions){
 prepareCelebrationAudio();
 state.quiz=questions;
 state.quizIndex=0;
 state.score=0;
 state.mistakes=0;
 renderQuiz();
}
function beginQuiz(){
 if(previewMode)return;
 const index=state.lesson;
 startQuestions([
  {kind:'sound',answer:index},{kind:'reading',answer:index},
  ...sequenceReadingQuestions(index,readingQuestions(index)),...strokeQuestions(index),...pairQuestions(index),
 ]);
}
async function repeatQuizLine(index){const run=lessonRun,mini=state.quiz[index]?.readingExampleIndex!==undefined,token=mini?++readingExamplePromptToken:0;const current=()=>state.step==='quiz'&&lessonRun===run&&state.quizIndex===index&&!state.answering&&(!mini||token===readingExamplePromptToken);await wait(700);while(current()){const completed=await speakQuizPrompt(index,current);if(!completed||!current())break;await wait(3800)}}
// K11: 誤答の選択肢に「別の正しい読み」「同じ読みで読める別の字」を入れない。
const ALT_READINGS={'一':['ひと'],'口':['こう'],'先':['せん'],'正':['せい'],'生':['しょう'],'天':['あめ'],'二':['じ'],'足':['た']};
const SAME_SOUND_GROUPS=[['三','山'],['人','一'],['千','先','川'],['生','正','青'],['小','生','正','青','上'],['校','口'],['雨','天'],['字','耳','二'],['夕','右'],['虫','中']];
function confusableChoice(q,i){
 const answer=KANJI[q.answer],other=KANJI[i];
 if(q.kind==='reading')return knownReadingForms(answer.char).includes(other.reading);
 return knownReadingForms(other.char).includes(answer.reading)||SAME_SOUND_GROUPS.some(g=>g.includes(answer.char)&&g.includes(other.char));
}
function renderQuiz(replayStroke=false){show('quiz');$('#quizSkip').hidden=!state.practice;state.answering=false;const q=state.quiz[state.quizIndex],k=KANJI[q.answer],index=state.quizIndex,cue=k.cue||k.reading;$('#quizView').classList.toggle('reading-example-quiz',q.readingExampleIndex!==undefined);$('#quizCounter').textContent=`${state.quizIndex+1} / ${state.quiz.length}`;$('#quizType').classList.toggle('pair-quiz-type',q.kind==='pair');$('#quizType').textContent=q.kind==='sound'?'よみ → かんじ':'かんじ → よみ';$('#quizPrompt').textContent=q.kind==='sound'?`「${cue}」は、どの かんじ？`:`「${k.char}」は、なんと よむ？`;$('#quizSound').style.display='none';$('#quizFeedback').textContent='';
 if(q.kind==='pair'){renderPairQuestion(q);return}
 if(q.kind==='stroke'){renderStrokeQuestion(q,!state.practice||replayStroke);return}
 if(q.kind==='context'){renderContextChoices(q,index);return}
 if(q.kind==='kanji-choice'){renderTextbookKanjiChoice(q);return}
 const count=Number(store.settings.choices),other=KANJI.map((_,i)=>i).filter(i=>i!==q.answer&&KANJI[i].reading!==k.reading&&!confusableChoice(q,i)).sort(()=>Math.random()-.5);const unique=q.kind==='reading'?other.filter((i,j)=>other.findIndex(n=>KANJI[n].reading===KANJI[i].reading)===j):other;let ids=[q.answer,...unique.slice(0,count-1)].sort(()=>Math.random()-.5);const box=$('#choices');box.style.gridTemplateColumns=`repeat(${count},1fr)`;box.innerHTML='';ids.forEach(i=>{const b=document.createElement('button');b.className='choice '+(q.kind==='reading'?'reading':'');b.textContent=q.kind==='sound'?KANJI[i].char:KANJI[i].reading;b.onclick=()=>answer(i,b);box.appendChild(b)});const options=ids.map(i=>KANJI[i].reading).join('、');state.quizLine=q.kind==='sound'?`${cue}は、どのかんじでしょうか？ただしいものをえらんでね。`:`このかんじは、なんとよむ？ただしいものをえらんでね。`;/* N09: 選択肢は読み上げない */repeatQuizLine(index)}
function renderContextChoices(question,index){
 const {before,word,after,reading,distractors,gap}=question.context;
 $('#quizType').textContent=gap?'よみがなを たそう':'ぶんの なかの よみ';
 const target=document.createElement('u');
 target.textContent=word;
 const instruction=document.createElement('span');
 instruction.className='context-instruction';
 instruction.textContent=gap?'□に はいる ひらがなを えらんでね。':'せんの ところは、なんと よむ？';
 const sentence=document.createElement('span');
 sentence.className='context-sentence';
 appendStudySentence(sentence,before,target,after,word,question.answer);
 if(gap){
  const fragment=document.createElement('span');
  fragment.className='reading-gap';
  fragment.textContent=gap;
  sentence.append(fragment);
 }
 $('#quizPrompt').replaceChildren(instruction,sentence);
 const options=[reading,...safeContextDistractors(KANJI[question.answer].char,question.context).slice(0,store.settings.choices-1)];
 const position=Math.floor(Math.random()*options.length);
 [options[0],options[position]]=[options[position],options[0]];
 const box=$('#choices');
 box.style.gridTemplateColumns=`repeat(${options.length},1fr)`;
 box.replaceChildren(...options.map(option=>{
  const button=document.createElement('button');
  button.className='choice reading';
  button.textContent=option;
  button.onclick=()=>answer(readingVariants(question.context).includes(option)?question.answer:-1,button);
  return button;
 }));
 state.quizLine=instruction.textContent;/* N09: 選択肢は読み上げない */
 repeatQuizLine(index);
}
function advanceQuiz(){
 state.quizIndex++;
 if(state.quizIndex<state.quiz.length){
  const next=state.quiz[state.quizIndex];
  if(next.readingExampleIndex!==undefined){
   if(!next.readingExampleContinuation){openQueuedReadingExample(next);return;}
   // The preceding quiz used the same introduced sentence. Keep the quiz, skip only the repeat introduction.
   noteAsked(next);
  }
  renderQuiz();
 } else finishQuiz();
}
$('#quizSkip').onclick=()=>{if(state.practice&&state.step==='quiz')advanceQuiz();};
async function answer(i,button){const run=lessonRun;if(state.answering)return;state.answering=true;const q=state.quiz[state.quizIndex],k=KANJI[q.answer],ok=i===q.answer;if(q.readingExampleIndex!==undefined)readingExamplePromptToken++;noteAnswer(q,ok);if(ok){$$('#choices button').forEach(b=>b.disabled=true);button.classList.add('correct');state.score++;$('#quizFeedback').textContent='せいかい！ よくできたね。';const completed=await play(COMMON.correct,{continueOnFailure:true,timeoutMs:12000});if(!completed||lessonRun!==run)return;if(CORRECT_PRAISE){const said=await speak(CORRECT_PRAISE);if(!said||state.step!=='quiz')return}await wait(350);if(lessonRun===run)advanceQuiz()}else{button.disabled=true;button.classList.add('wrong');state.mistakes++;$('#quizFeedback').textContent=q.kind==='sound'?`ヒント：「${k.reading}」の かたちは どれかな？`:(q.kind==='pair'||q.kind==='kanji-choice')?'ヒント：□の うえの よみを みてみよう。':q.kind==='stroke'?'ヒント：かきじゅんを おもいだそう。':q.kind==='context'?'ヒント：まえと うしろの ことばも みてみよう。':'ヒント：えを おもいだして、もういちど えらぼう。';state.answering=false;const completed=await play(COMMON.retry);if(completed&&lessonRun===run&&!state.answering){$('#quizFeedback').textContent='もういちど えらんでね。';button.classList.remove('wrong');repeatQuizLine(state.quizIndex)}}}
function finishQuiz(){
 if(!state.practice){
  const character=KANJI[state.lesson];
  if(STROKES[character.id]&&WRITING_PROMPTS[character.id]&&character.id!=='ichi'){ // C06: 一はなぞり・書き取りを省く
   const index=KANJI.filter(k=>STROKES[k.id]&&k.id!=='ichi').indexOf(character);
   openWriting(index,'trace','trace',()=>finish(2));
   return;
  }
 }
 finish();
}
function finish(writingCount=0){if(state.practice){
 const count=state.score;
 if(count===10){celebrateSession('10もん がんばったね。');return}
 show('home');
 $('#practiceStatus').textContent=count?count+'もん れんしゅうしたよ！':'れんしゅうを おわったよ。';
 return;
}const p=profile(),k=KANJI[state.lesson],isNew=!p.unlocked.includes(k.id),now=new Date();if(isNew)p.unlocked.push(k.id);p.history.unshift({date:now.toISOString(),kanji:k.char,id:k.id,mistakes:state.mistakes});p.history=p.history.slice(0,60);const previous=p.stats[k.id]||{attempts:0,mistakes:0,cleanStreak:0};p.stats[k.id]={attempts:previous.attempts+1,mistakes:previous.mistakes+state.mistakes,lastMistakes:state.mistakes,cleanStreak:state.mistakes===0?(previous.cleanStreak||0)+1:0,lastPracticed:now.toISOString()};save();show('result');$('#resultTitle').textContent=isNew?'あたらしい かんじを おぼえたよ！':'もういちど できたね！';$('#resultSummary').textContent=`「${k.char}（${k.reading}）」を ${state.quiz.length+writingCount}もん れんしゅうしたよ。`;$('#resultBadges').innerHTML=`<div class="badge">${k.char}</div>`;sessionCompleted++;if(sessionCompleted>=10){celebrateSession();return}const hasNext=KANJI.some(x=>!p.unlocked.includes(x.id)),next=$('#nextNewButton');next.hidden=false;next.textContent=hasNext?'つぎの かんじ':'べつの かんじへ';next.dataset.action=hasNext?'next-new':'review-other';const line=isNew?(hasNext?'あたらしいかんじをおぼえたよ！つぎのかんじにいく？':'あたらしいかんじをおぼえたよ！べつのかんじも、れんしゅうする？'):'もういちどできたね！つぎは、べつのかんじをれんしゅうする？';if(isNew&&hasNext)recordedVoice('stampin_new_kanji_next_preview.mp3','たいへんよくできました。新しい漢字をおぼえたよ、あたらしい漢字に行く？',true);else if(!isNew)recordedVoice('stampin_review_other_preview.mp3','もういちどできたね。たいへんよくできました。別の漢字を練習する？',true);else speak(line,true)}
function renderAlbum(){show('album');const learned=profile().unlocked.map(id=>KANJI.find(k=>k.id===id)).filter(Boolean);$('#albumGrid').innerHTML=learned.length?learned.map(k=>`<button class="album-card" data-replay="${k.id}" aria-label="${k.char}、${k.reading}を ふくしゅう"><span class="kanji">${k.char}</span><small>${k.reading}</small></button>`).join(''):'<p class="empty-album">まだ かんじは ありません。ひとつ おぼえると ここに ならぶよ。</p>';$$('[data-replay]').forEach(b=>b.onclick=()=>{state.lesson=KANJI.findIndex(k=>k.id===b.dataset.replay);renderLesson()})}
function renderSettings(){show('settings');$('#profileSelect').value=store.activeProfile;$('#choiceCount').value=store.settings.choices;$('#autoVoice').checked=store.settings.autoVoice;updateProfileStatus();renderLearnedFlags()}
function updateProfileStatus(){const p=profile(),name=store.activeProfile==='tama'?'たまちゃん':'まどちゃん';$('#profileStatus').textContent=`${name}：${p.unlocked.length}もじ がくしゅうずみ`}
function setLearnedFlag(p, id, checked){
 if(checked && !p.unlocked.includes(id))p.unlocked.push(id);
 if(!checked)p.unlocked=p.unlocked.filter(learnedId=>learnedId!==id);
}
function renderLearnedFlags(){
 const active=store.activeProfile,p=profile();
 const labels=KANJI.map(({id,char})=>{
  const label=document.createElement('label');
  const input=document.createElement('input');
  input.type='checkbox';
  input.checked=p.unlocked.includes(id);
  input.onchange=()=>{
   if(store.activeProfile!==active || profile()!==p)return;
   setLearnedFlag(p,id,input.checked);
   save();
   updateProfileStatus();
  };
  label.append(char,input);
  return label;
 });
 $('#learnedKanjiFlags').replaceChildren(...labels);
}
function resetProfile(){const name=store.activeProfile==='tama'?'たまちゃん':'まどちゃん';if(!confirm(`${name}の がくしゅうきろくを すべて けしますか？`))return;store.profiles[store.activeProfile]=blankProfile();save();updateProfileStatus();renderLearnedFlags();alert(`${name}の きろくを リセットしました`)}
function exportData(){const blob=new Blob([JSON.stringify(store,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kanji-hakase-backup.json';a.click();URL.revokeObjectURL(a.href)}
function action(name){({'practice-writing':()=>openWriting(),'practice-dictation':startTextbookDictation,'practice-kanji-choice':()=>startPractice('kanji-choice'),'practice-pair':()=>startPractice('pair'),'practice-context':()=>startPractice('context'),'practice-stroke':()=>startPractice('stroke'),'parent-preview':()=>openPreview('settings'),'preview-voice':()=>{if(previewMode){previewMuted=!previewMuted;renderLesson()}},'preview-next':()=>movePreview(1),'preview-previous':()=>movePreview(-1),'preview-first':()=>{if(previewMode){state.lesson=0;renderLesson()}},'preview-close':()=>{if(previewReturn==='settings')renderSettings();else show('home')},home:()=>show('home'),album:renderAlbum,settings:renderSettings,start,freeplay:renderAlbum,next:beginQuiz,'reading-examples-quiz':startReadingExampleQuiz,'next-new':()=>{state.lesson=firstNewIndex();renderLesson()},'review-other':()=>{state.lesson=nextReviewIndex(state.lesson);renderLesson()},'repeat-char':renderLesson,'reset-profile':resetProfile,export:exportData}[name]||(()=>{}))()}
$$('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
function updateHomeProfiles(){
 for(const button of $$('[data-home-profile]')){
  button.setAttribute('aria-pressed',String(button.dataset.homeProfile===store.activeProfile));
 }
}
function selectProfile(id){
 if(id!=='tama'&&id!=='mado')return;
 store.activeProfile=id;
 save();
 updateHomeProfiles();
}
for(const button of $$('[data-home-profile]')){
 button.onclick=()=>{
  selectProfile(button.dataset.homeProfile);
  $('#practiceStatus').textContent='';
 };
}
$('#profileSelect').onchange=e=>{
 selectProfile(e.target.value);
 updateProfileStatus();
 renderLearnedFlags();
};
$('#choiceCount').onchange=e=>{store.settings.choices=Number(e.target.value);save()};$('#autoVoice').onchange=e=>{store.settings.autoVoice=e.target.checked;save()};$('#importFile').onchange=e=>{const r=new FileReader();r.onload=()=>{try{const parsed=JSON.parse(r.result);if(!parsed||typeof parsed!=='object')throw Error();localStorage.setItem('kanjiHakase',JSON.stringify(parsed));store=loadStore();renderSettings();alert('履歴を読み込みました')}catch{alert('読み込めませんでした')}};if(e.target.files[0])r.readAsText(e.target.files[0])};
window.addEventListener('keydown',e=>{if(e.ctrlKey&&!e.metaKey&&e.shiftKey&&e.key.toLowerCase()==='s'){e.preventDefault();renderSettings()}},{capture:true});
// Keep accidental dragging, long presses and double clicks from selecting content.
const adultControl = target => target instanceof Element && !!target.closest('#settingsView');
for (const eventName of ['selectstart', 'dragstart', 'contextmenu']) {
 window.addEventListener(eventName, e => {
  if (!adultControl(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); }
 }, {capture:true, passive:false});
}
// Precision touchpads normally report a two-finger tap as a secondary mouse press.
for (const eventName of ['pointerdown', 'mousedown', 'auxclick']) {
 window.addEventListener(eventName, e => {
  if (e.button !== 0 && !adultControl(e.target)) {
   e.preventDefault(); e.stopImmediatePropagation();
  }
 }, {capture:true, passive:false});
}
window.addEventListener('keydown', e => {
 if (!adultControl(e.target) && (e.key === 'ContextMenu' ||
     (e.shiftKey && e.key === 'F10') ||
     ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a'))) {
  e.preventDefault(); e.stopImmediatePropagation();
 }
}, {capture:true});
document.addEventListener('pointerdown', e => {
 if (!adultControl(e.target)) window.getSelection()?.removeAllRanges();
});
document.addEventListener('wheel', e => {
 if (e.ctrlKey && !adultControl(e.target)) e.preventDefault();
}, {passive:false});
const fullscreenButton = $('#fullscreenButton');
const standalone = navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
const isIPad = /iPad/.test(navigator.userAgent) ||
 (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function updateFullscreenButton() {
 fullscreenButton.hidden = standalone || !!document.fullscreenElement;
}
updateFullscreenButton();
if (isIPad) fullscreenButton.textContent = 'ホーム画面に追加するには';
fullscreenButton.onclick = async () => {
 if (isIPad) {
  window.alert('Safariの共有ボタンから「ホーム画面に追加」を選んでね。次からはホーム画面のアイコンでひらけるよ。');
  return;
 }
 try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen(); }
 catch { fullscreenButton.textContent = '全画面は F11キー'; }
};
document.addEventListener('fullscreenchange', updateFullscreenButton);
show('home');
playHomeIntro();

function prepareCelebrationAudio(){
 try {
  if(!celebrationAudio)celebrationAudio=new (window.AudioContext||window.webkitAudioContext)();
  if(celebrationAudio.state==='suspended')celebrationAudio.resume().catch(()=>{});
 } catch {}
}
function celebrateSession(message='10この かんじを がんばったね。'){
 $('#celebrationMessage').textContent=message;
 show('celebration');
 $('#topNavigation').hidden=true;
 try {
  if(celebrationAudio&&celebrationAudio.state==='running'){
   const now=celebrationAudio.currentTime;
   [523.25,659.25,783.99,1046.5].forEach((frequency,i)=>{
    const tone=celebrationAudio.createOscillator(),volume=celebrationAudio.createGain();
    const at=now+i*.22,duration=i===3?.9:.2;
    tone.type='triangle';tone.frequency.value=frequency;
    volume.gain.setValueAtTime(0,at);volume.gain.linearRampToValueAtTime(.12,at+.025);
    volume.gain.exponentialRampToValueAtTime(.001,at+duration);
    tone.connect(volume);volume.connect(celebrationAudio.destination);
    tone.start(at);tone.stop(at+duration+.05);
   });
  }
 } catch {}
 /* N11: 自動でトップへ戻さない。「はじめに もどる」ボタンで戻る */
}

function openPreview(returnTo){
 previewReturn=returnTo;previewMuted=returnTo==='settings';previewMode=true;state.lesson=0;renderLesson();
}
function movePreview(offset){
 if(!previewMode)return;
 state.lesson=Math.max(0,Math.min(KANJI.length-1,state.lesson+offset));
 renderLesson();
}
function updatePreviewControls(){
 if(!previewMode)return;
 $('#previewVoice').textContent=previewMuted?'おとを だす':'おとを とめる';
 $('#lessonCount').textContent=`${state.lesson+1} / ${KANJI.length}`;
 $('#previewPosition').textContent=`${state.lesson+1} / ${KANJI.length}　${KANJI[state.lesson].char}（${KANJI[state.lesson].reading}）`;
 $('#previewPrevious').disabled=state.lesson===0;
 $('#previewNext').disabled=state.lesson===KANJI.length-1;
 $('#topNavigation').textContent='みるのを おわる';
 $('#topNavigation').dataset.action='preview-close';
 $('#progressFill').style.width=`${(state.lesson+1)/KANJI.length*100}%`;
}
$('#celebrationHome').onclick=()=>show('home');
