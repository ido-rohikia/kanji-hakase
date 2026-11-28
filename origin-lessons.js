// Original vector artwork. Diagrams simplify concepts; they are not facsimiles of ancient glyphs.
// Per-character research notes and references are kept in origin-sources.md.
const ORIGIN_LESSONS = (() => {
 const ink='#30445b',green='#498c66',brown='#98704e',pink='#df7894',blue='#64a8ce',gold='#e6b14c';
 const path=(d,c=ink,w=15,cls='')=>`<path class="${cls}" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const circle=(x,y,r,fill,stroke='',w=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${stroke?`stroke="${stroke}" stroke-width="${w}"`:''}/>`;
 const rect=(x,y,w,h,fill,stroke='',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${stroke?`stroke="${stroke}" stroke-width="9"`:''}/>`;
 const text=(s,x=350,y=245,size=135,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${color}">${s}</text>`;
 const group=(body,x=0,y=0,s=1,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${body}</g></g>`;
 const tree=(x,y,s=1,cls='')=>group(path('M0 20V220M0 80L-85 190M0 80L85 190',brown,21)+`<g fill="#88bd86" stroke="${green}" stroke-width="4">${[-54,0,54].map((v,i)=>circle(v,65-(i===1?30:0),52,'#8fc58f')).join('')}</g>`+path('M0 65V215M0 125L-52 175M0 125L52 175',brown,15),x,y,s,cls);
 const wood=(x,y,s=1)=>group(path('M0 5V245M-100 85H100M0 90L-100 230M0 90L100 230',green,19),x,y,s);
 const person=(x,y,s=1,pose='stand',cls='')=>group(circle(0,24,26,'#ffd5b8',brown,4)+path('M0 61V150',pink,37)+(pose==='kneel'?path('M0 144L65 199H-10M-6 87L45 123L-20 123',blue,22):path('M0 142L-54 222M0 142L54 222M-4 83L-75 103M4 83L75 103',blue,22)),x,y,s,cls);
 const sprout=(x,y,s=1,cls='')=>group(path('M0 215V65',green,16)+`<path d="M0 120Q-100 115-83 48Q-5 45 0 120M0 153Q92 142 88 78Q10 75 0 153" fill="#8fc58f" stroke="${green}" stroke-width="5"/>`+path('M-110 225H110',brown,13),x,y,s,cls);
 const moon=(x=350,y=175,s=1)=>group(`<path d="M-35-125C150-80 150 120-35 135C45 60 45-50-35-125Z" fill="#f8d785" stroke="${gold}" stroke-width="9"/>`+circle(49,-12,12,'#dab765'),x,y,s,'moon-drift');
 const field=(x=350,y=175,s=1)=>group(rect(-140,-90,280,195,'#bbd8a0',green)+path('M0-85V100M-135 10H135','#f2d499',14)+[-70,70].map(a=>[-35,65].map(b=>group(path('M0 15V-15M0 0L-15-13M0 0L15-13',green,6),a,b)).join('')).join(''),x,y,s);
 const foot=(x=350,y=190,s=1)=>group(`<path d="M-35-120H25V40L102 78Q127 100 97 114H-95Q-125 100-98 80L-36 35Z" fill="#f2c6ab" stroke="${brown}" stroke-width="10"/>`+path('M-38 20H24',pink,12),x,y,s,'foot-step');
 const hut=(x=350,y=175,s=1)=>group(`<path d="M-160-45L0-145L160-45V125H-160Z" fill="#e6cfab" stroke="${brown}" stroke-width="10"/>`+`<path d="M-70 125V-10Q0-75 70-10V125Z" fill="#6a6460"/>`+path('M-170-45L0-150L170-45',brown,18),x,y,s);
 const baby=(x=350,y=180,s=1)=>group(circle(0,-70,52,'#ffd7bd',brown,5)+circle(-16,-76,4,ink)+circle(16,-76,4,ink)+path('M-13-52Q0-39 13-52',pink,5)+`<path d="M-48-15Q-100 38 0 130Q95 35 48-15Z" fill="#a8c7e0" stroke="${blue}" stroke-width="9"/>`+path('M-45 5L-110 20M45 5L110 20',brown,13),x,y,s,'baby-rock');
 const plow=(x=350,y=175,s=1)=>group(path('M0-120L-25 65M-90-70H90',brown,19)+`<path d="M-25 40L70 90L-80 130Z" fill="#879caf" stroke="${ink}" stroke-width="9"/>`,x,y,s,'plow-dig');
 const eye=(x=350,y=150,s=1)=>group(`<path d="M-130 0Q0-100 130 0Q0 100-130 0Z" fill="white" stroke="${ink}" stroke-width="10"/>`+circle(0,0,40,blue)+circle(0,0,19,ink)+circle(-10,-13,7,'white'),x,y,s,'eye-look');
 const mouth=(x=350,y=220,s=1)=>group(`<ellipse rx="90" ry="58" fill="#874b65" stroke="${pink}" stroke-width="16"/>`+path('M-57 18Q0 5 57 18','#f2abbc',13),x,y,s,'mouth-talk');
 const hand=(x=350,y=170,s=1,flip=1)=>group(`<g transform="scale(${flip} 1)"><path d="M-42 130Q-95 70-72-10L-62-85Q-55-110-40-85L-42-20L-16-125Q-6-148 7-121L-7-22L30-110Q46-127 51-102L25-10L67-70Q91-81 88-55L55 20L102-3Q127 2 107 24L55 86Q30 135-42 130Z" fill="#f4cfb6" stroke="${brown}" stroke-width="8"/></g>`,x,y,s);
 const wheat=(x=350,y=135,s=1)=>group(path('M0 140V-100',brown,10)+[-70,-35,0,35,70].map(v=>`<ellipse cx="-24" cy="${v}" rx="24" ry="12" transform="rotate(28 -24 ${v})" fill="${gold}"/><ellipse cx="24" cy="${v}" rx="24" ry="12" transform="rotate(-28 24 ${v})" fill="${gold}"/>`).join(''),x,y,s);
 const shell=()=>`<path d="M350 45Q210 55 230 220Q250 315 350 315Q450 315 470 220Q490 55 350 45Z" fill="#edd4ad" stroke="${brown}" stroke-width="10"/>`+path('M350 65V292M320 80L350 100L380 80M313 124L350 145L387 124M310 174L350 192L390 174M318 225L350 244L382 225',brown,9);
 const flames=()=>`<path class="flame-rise" d="M350 35Q250 130 290 185Q200 155 230 265Q350 360 465 265Q495 170 415 155Q430 225 370 215Q410 145 350 35Z" fill="#f6a04f" stroke="#da7750" stroke-width="8"/><path d="M350 165Q280 260 350 307Q420 260 350 165" fill="#f8d785"/>`;
 const coin=()=>circle(350,180,118,'#f8d785',gold,12)+circle(350,180,91,'none',gold,5)+text('円',350,219,96,brown);
 const components=(parts,layout='lr',sound=-1)=>parts.map((part,i)=>{
  const pos=layout==='tb'?{x:350,y:145+i*150,size:142}:layout==='forest'?(i===0?{x:350,y:127,size:130}:{x:260+(i-1)*180,y:282,size:146}):{x:245+i*210,y:245,size:180};
  return `<g class="origin-piece piece-${i}" style="--piece-x:${layout==='lr'?(i===0?-95:95):0}px;--piece-y:${layout==='tb'?(i===0?-65:65):0}px">${text(part,pos.x,pos.y,pos.size,i===sound?blue:green)}</g>`;
 }).join('');
 const lineModel=(d)=>`<g class="origin-trace">${path(d,green,18)}</g>`;
 const notes={};
 function add(char,kind,description,scene,model,detail='',labels){notes[char]={kind,description,scene,model,detail,labels};}
 add('林','くみあわせ','きが ふたつ ならんで、はやし。',tree(225,65,.95,'tree-left')+tree(475,65,.95,'tree-right'),wood(245,65,.85)+wood(455,65,.85));
 add('森','くみあわせ','きが みっつ。きが たくさんの、もり。',tree(350,15,.7,'tree-top')+tree(230,135,.7,'tree-left')+tree(470,135,.7,'tree-right'),components(['木','木','木'],'forest'));
 add('休','くみあわせ','ひとと き。きかげで ひとやすみ。',person(230,105,.85,'stand','person-lean')+tree(440,50,1.15),components(['亻','木']));
 add('本','しるし','きの ねもとに しるしを つけたよ。',tree(350,40,1.18)+path('M260 300H440',pink,20,'root-mark'),wood(350,45,1)+path('M275 260H425',pink,22,'root-mark'));
 add('花','いみと おと','くさの なかまの しるしと、おとの ぶひん「化」。',sprout(350,90,1)+`<g class="flower-open">${[0,60,120,180,240,300].map(a=>`<ellipse cx="350" cy="85" rx="30" ry="60" transform="rotate(${a} 350 125)" fill="#eb9db4" stroke="${pink}" stroke-width="4"/>`).join('')}${circle(350,125,26,'#f6d276')}</g>`,components(['艹','化'],'tb',1),'花は艸（植物）と化（音を示す部分）から構成。化を「花が変化する意味」とは説明しない。');
 add('草','いみと おと','くさの しるしと、おとの ぶひん「早」。',sprout(225,80,1,'grass-grow')+sprout(475,80,1,'grass-grow'),components(['艹','早'],'tb',1));
 add('虫','ものの かたち','むかしの ちいさな いきものの かたち。',`<path class="snake-sway" d="M350 105C290 160 415 185 350 240Q300 290 385 305" fill="none" stroke="#83b783" stroke-width="40" stroke-linecap="round"/>`+`<g class="snake-sway">${circle(350,90,49,'#a6cd95',green,7)}${circle(333,83,6,ink)}${circle(367,83,6,ink)}${path('M350 110V127',pink,5)}</g>`,lineModel('M315 45H385V125H315ZM350 125V265Q285 320 415 280M290 205H410'));
 add('貝','ものの かたち','かいがらの かたちから できたよ。',shell(),lineModel('M285 45H415V250H285ZM290 110H410M290 180H410M320 250L275 305M380 250L425 305'));
 add('糸','ものの かたち','いとを よりあわせて、たばに した かたち。',`<g class="thread-twist">${[-30,0,30].map(o=>path(`M${350+o} 45Q${230+o} 100 ${350+o} 165Q${470+o} 230 ${350+o} 290`,o===0?pink:'#eeb6c6',12)).join('')}</g>`+path('M320 288L280 325M350 290V330M380 288L420 325',pink,11),lineModel('M360 35L280 120L390 160L280 220H425M350 225V315M290 260L260 310M410 260L445 310'));
 add('車','ものの かたち','むかしの くるまを、うえから みた かたち。',rect(260,100,180,150,'#c6d9e2',blue)+path('M350 35V315M160 175H540',brown,16)+`<g class="cart-wheels">${rect(145,80,40,190,'#93a4b7',ink)}${rect(515,80,40,190,'#93a4b7',ink)}${path('M150 120H180M150 175H180M150 230H180M520 120H550M520 175H550M520 230H550',ink,7)}</g>`,lineModel('M350 35V320M210 80H490M245 130H455V250H245ZM245 190H455M210 295H490'));
 add('空','いみと おと','あなの いみの ぶひんと、おとの ぶひん「工」。',hut(350,180,1.1),components(['穴','工'],'tb',1),'空は穴と工。最初の絵は空洞の意味を示す。青空の絵が直接字になったとは説明しない。');
 add('夕','ものの かたち','ゆうがたに みえる、つきの かたち。',moon(350,180,1),lineModel('M380 40Q235 95 230 185M320 90H445Q420 235 260 315M320 160L370 205'));
 add('天','しるし','ひとの あたまを めだたせた かたち。',person(350,85,1.05)+circle(350,110,51,'none',gold,10),lineModel('M240 55H460M205 130H495M350 130Q350 250 220 315M350 130Q370 250 480 315'));
 add('気','むかしの じから','むかしの「氣」を、かんたんな かたちに したよ。',`<g class="steam-rise">${[275,350,425].map(x=>path(`M${x} 230Q${x-40} 170 ${x} 115Q${x+40} 60 ${x} 30`,blue,12)).join('')}</g>`+rect(225,245,250,65,'#e3c398',brown),text('氣',350,285,290,green),'氣の略体。湯気の絵は現在の意味の導入で、米から湯気が出るためこの字ができたとは述べない。',['いまの いみ：くうき','むかしの じ「氣」','いまの かんじ']);
 add('赤','くみあわせ','おおきい「大」と「火」を あわせた かたち。',flames()+text('大',350,110,82,brown),components(['大','火'],'tb'));
 add('青','おとの ぶひん','むかしは「生」などの、おとの ぶひんを あわせたよ。',sprout(245,90,.8)+path('M470 90V260M410 135H530M410 220H530M430 90V260M510 90V260',blue,13)+circle(470,178,15,blue),components(['生','丼'],'tb',1),'字源の栞の生・丼の分析に沿う。月の形は現在の字体の一部であり、月の色が青いという説明はしない。');
 add('白','なりたちの せつ','むかしの かまの かたち、という せつが あるよ。',`<path d="M220 120Q350 65 480 120L450 265Q350 320 250 265Z" fill="#eee6d8" stroke="${brown}" stroke-width="11"/>`+path('M210 120Q350 165 490 120M350 70V40M260 270L230 310M440 270L470 310',brown,12),lineModel('M350 35L290 85H435V290H265V85M270 185H430'),'白の起源は諸説があるため釜説を一説として提示。');
 // Numbers keep a large counting scene as well as a distinct structural stage.
 const nums=[['一',1],['二',2],['三',3],['四',4],['五',5],['六',6],['七',7],['八',8],['九',9],['十',10]];
 const dots=n=>Array.from({length:n},(_,i)=>{
  const columns=Math.min(n,5),rows=Math.ceil(n/5),x=350+(i%5-(columns-1)/2)*95;
  return circle(x,rows===1?180:115+Math.floor(i/5)*130,n<=3?44:34,pink);
 }).join('');
 const models={一:lineModel('M200 180H500'),二:lineModel('M230 120H470M200 250H500'),三:lineModel('M220 80H480M250 180H450M200 285H500'),四:text('亖',350,285,280,green),五:lineModel('M240 55H460M240 300H460M260 60L440 290M440 60L260 290'),六:hut(350,180,1),七:lineModel('M210 180H490M350 60V295'),八:lineModel('M310 80L210 290M390 80L490 290'),九:components(['十','㇈'],'lr'),十:lineModel('M350 50V300')};
 const explanations={一:'ひとつを、いっぽんの せんで あらわしたよ。',二:'ふたつを、にほんの せんで あらわしたよ。',三:'みっつを、さんぼんの せんで あらわしたよ。',四:'むかしは よんほんの せん。のちに「四」を つかったよ。',五:'なわを まく どうぐの かたちを、かずに つかったよ。',六:'むかしの すまいの かたちを、かずに つかったよ。',七:'せんを きる しるしを、かずに つかったよ。',八:'ふたつに わかれる かたちを、かずに つかったよ。',九:'「十」に ひとつ たりない かずを あらわす、という せつ。',十:'むかしは たての せんで、とおを あらわしたよ。'};
 nums.forEach(([char,n])=>add(char,n<4?'かずの しるし':char==='九'?'なりたちの せつ':'むかしの かたち',explanations[char],dots(n),models[char],'数の導入（丸）と字源を分けて示す。丸の個数から現在の漢字が直接できたとは示さない。',['かずを かぞえよう','むかしの しるし','いまの かんじ']));
 add('百','くみあわせ','「一」と、おとに かかわる「白」を あわせたよ。',Array.from({length:100},(_,i)=>circle(185+(i%10)*36,35+Math.floor(i/10)*30,8,gold)).join(''),components(['一','白'],'tb',1));
 add('千','くみあわせ','むかしの「人」に「一」を くわえた かたち。',person(350,70,1)+path('M260 200H440',pink,20,'root-mark'),components(['一','人'],'tb',1));
 add('円','むかしの じから','まるい いみの「圓」を、かんたんな じに したよ。',coin(),text('圓',350,285,290,green),'円は圓の略体。硬貨の絵が直接円になったとは説明しない。',['いまの いみ：おかね','むかしの じ「圓」','いまの かんじ']);
 add('玉','ものの かたち','たからものの たまを、ひもで つないだ かたち。',path('M350 25V325',brown,9)+[85,175,265].map(y=>`<ellipse class="jade-bead" cx="350" cy="${y}" rx="95" ry="32" fill="#8dcbb9" stroke="${green}" stroke-width="8"/>`).join(''),lineModel('M350 35V315M235 65H465M250 175H450M230 290H470')+circle(440,245,12,pink));
 add('王','ものの かたち','おうさまの ちからを しめす、おおきな おのの かたち。',path('M350 35V315M270 60H430',brown,24)+`<path d="M350 135Q410 230 485 270Q350 340 215 270Q290 230 350 135Z" fill="#98acba" stroke="${ink}" stroke-width="10"/>`,lineModel('M245 55H455M350 55V305M270 170H430M215 305H485'));
 add('金','おとの ぶひん','きんぞくの かたちや、おとの ぶひんから できたよ。',`<path d="M240 85L365 65L445 140L390 250L255 260L195 170Z" fill="#e4ba69" stroke="${brown}" stroke-width="10"/>`+path('M240 85L285 170L255 260M285 170L445 140M285 170L390 250','#f7dc9b',11)+circle(470,275,24,gold),components(['今','冫'],'tb',0),'複雑な形成過程の概念図。今と金属を示す点画に注目し、現代の分解式として断定しない。');
 add('上','しるし','ながい せんの うえに、みじかい しるし。',path('M170 250H530',brown,17)+path('M290 100H410',pink,20,'above-mark'),lineModel('M180 290H520M350 65V290M350 155H455'));
 add('下','しるし','ながい せんの したに、みじかい しるし。',path('M170 90H530',brown,17)+path('M290 245H410',pink,20,'below-mark'),lineModel('M180 65H520M350 65V305M350 155L450 210'));
 add('左','ての かたち','ひだりての かたちに「工」が くわわったよ。',hand(350,170,1.1,1),components(['𠂇','工'],'tb'));
 add('右','ての かたち','みぎての かたちに「口」が くわわったよ。',hand(350,170,1.1,-1),components(['又','口'],'tb'));
 add('中','しるし','ぼうの まんなかに、しるしを つけたよ。',path('M350 25V325',brown,20)+circle(350,175,75,'#f6d5df',pink,12),lineModel('M350 25V325M225 110H475V240H225Z'));
 add('大','ひとの かたち','てあしを ひろげた、ひとの かたち。',person(350,55,1.15,'stand','person-stretch'),lineModel('M205 115H495M350 50V160L220 310M350 160L480 310'));
 add('小','しるし','ちいさな みっつの てんで、ちいさい ことを あらわしたよ。',[250,350,450].map((x,i)=>circle(x,145+(i===1?25:0),17,pink)).join(''),lineModel('M350 65V290Q350 325 310 300M255 155L205 255M445 155L495 255'));
 add('入','いみと かたち','なかに はいる。なりたちは、まだ はっきりしないよ。',hut(440,175,.9)+person(225,115,.7,'stand','enter-person'),lineModel('M305 60Q350 200 205 310M305 60Q390 230 495 310'),'構形未詳のため、入る動作は意味の説明として明示。',['いみ：なかに はいる','いまの かたちを みよう','いまの かんじ']);
 add('出','くみあわせ','むかしの すまいから、あしが そとに でる かたち。',path('M190 155V305H510V155',brown,18)+foot(350,170,.8),lineModel('M350 30V305M235 70V180H465V70M205 220V305H495V220'));
 add('立','ひとの かたち','ひとが じめんの うえに たっている かたち。',person(350,60,1.05)+path('M180 310H520',brown,16),lineModel('M350 35V70M230 90H470M265 135L300 270M435 135L400 270M190 305H510'));
 add('見','ひとの かたち','めを おおきく かいた、ひとの すがた。',person(350,140,.7,'kneel')+eye(350,100,.8),lineModel('M275 35H425V200H275ZM280 90H420M280 145H420M310 205Q305 280 235 315M390 205V300H475V260'));
 add('力','ものの かたち','つちを たがやす、すきという どうぐの かたち。',plow(),lineModel('M220 115H460L425 300H365M350 45Q350 240 210 310'));
 add('男','くみあわせ','たんぼの「田」と、たがやす どうぐの「力」。',field(295,105,.7)+plow(445,220,.65),components(['田','力'],'tb'));
 add('女','ひとの かたち','ひざを つき、てを そろえた ひとの すがた。',person(350,65,1.15,'kneel'),lineModel('M335 40L260 195L465 290M220 120H495M430 90Q400 270 225 315'));
 add('子','ひとの かたち','あたまが おおきい、こどもの かたち。',baby(),lineModel('M260 45H430L350 120V290Q350 320 300 295M205 170H495'));
 add('生','ものの かたち','じめんから めが はえてくる かたち。',sprout(350,75,1.15,'grass-grow'),lineModel('M285 50L240 125M260 100H470M350 35V305M240 205H470M200 305H510'));
 add('先','くみあわせ','すすむ しるしと、ひと。さきに すすむよ。',person(430,105,.85,'stand','walk-ahead')+foot(240,180,.8),components(['之','人'],'tb'));
 add('早','いみと おと','じかんに かかわる「日」と、おとの ぶひんから できたよ。',circle(350,145,78,'#f7d275',gold,8)+wheat(520,200,.65),components(['日','棗'],'tb',1),'字源の栞の音符棗説による概念図。導入の絵は太陽とナツメの実、構成図は日と棗を示す。');
 add('年','いみと おと','こくもつの しるしと、ひとの かたちを あわせたよ。',person(350,135,.8)+wheat(350,80,.8),components(['禾','人'],'tb',1));
 add('正','いみと おと','あしの かたちと、おとの ぶひんから できたよ。',foot(350,185,1.1)+path('M215 45H485',gold,17),components(['丁','止'],'tb',0));
 add('名','くみあわせ','つきの「夕」に、「口」の しるしを くわえたよ。',moon(350,115,.65)+mouth(350,270,.65),components(['夕','口'],'tb'),'夜に名乗ったからという通俗説ではなく、夕と口の構成を提示。');
 add('字','いみと おと','いえの しるしと「子」。もとは、こを そだてる いみ。',hut(350,175,1.05)+baby(350,200,.55),components(['宀','子'],'tb',1));
 add('文','ひとの かたち','からだに もようを かいた、ひとの すがた。',person(350,55,1.1)+`<path class="body-pattern" d="M325 165L350 145L375 165L350 185Z" fill="${gold}" stroke="${brown}" stroke-width="5"/>`,lineModel('M350 30V55M210 95H490M265 130Q310 245 485 310M435 130Q390 245 215 310'));
 add('学','むかしの じから','まなぶ こどもなどの しるしから「學」、そして「学」に。',baby(350,215,.6)+hand(225,80,.55)+hand(475,80,.55,-1)+path('M290 110L410 170M410 110L290 170',brown,12),text('學',350,285,290,green),'學の複雑な構成は手・教えるしるし・子の概念図で表示。屋根の下に子がいるだけで学ができたとは説明しない。');
 add('校','いみと おと','きの しるしと、おとの ぶひん「交」を あわせたよ。',tree(245,55,1)+person(465,80,.85),components(['木','交'],'lr',1),'校は木と交（音）。学校の建物からできた字としない。');
 add('村','いみと おと','きの しるしと、おとの ぶひん「寸」を あわせたよ。',tree(245,55,1)+hand(475,185,.85),components(['木','寸'],'lr',1));
 add('町','いみと おと','たんぼの しるしと、おとの ぶひん「丁」を あわせたよ。',field(305,185,.8)+path('M470 65V300M420 70H520',brown,17),components(['田','丁'],'lr',1));
 add('音','むかしの じから','「言」に しるしを くわえて、おとを あらわしたよ。',mouth(350,205,1.2)+`<g class="sound-rings">${[120,150,180].map(r=>path(`M${350-r} 150Q${330-r} 205 ${350-r} 260M${350+r} 150Q${370+r} 205 ${350+r} 260`,blue,7)).join('')}</g>`,text('言',350,285,290,green)+circle(350,245,11,pink));
 // Replace one introductory tree-fruit scene with actual jujube-like fruit artwork.
 notes['早'].scene=circle(245,150,85,'#f7d275',gold,8)+path('M440 280V60M440 140L510 100M440 190L375 150',brown,12)+[ [510,100],[375,150],[440,90] ].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="29" fill="#b87d61" stroke="${brown}" stroke-width="5"/>`).join('');
 function animation(char,lesson){
  const labels=lesson.labels||['えを みてみよう',lesson.kind,'いまの かんじ'];
  return `<svg class="origin-film" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 410" role="img" aria-label="${char}の なりたち：${lesson.description}">
   <ellipse cx="350" cy="335" rx="215" ry="15" fill="#d9d3c5" opacity=".22"/>
   <g class="film-picture">${lesson.scene}</g>
   <g class="film-model">${lesson.model}</g>
   <g class="film-character">${text(char,350,316,330)}</g>
   <g class="film-label film-label-picture">${text('1　'+labels[0],350,392,24,brown)}</g>
   <g class="film-label film-label-model">${text('2　'+labels[1],350,392,24,green)}</g>
   <g class="film-label film-label-character">${text('3　'+labels[2],350,392,24,ink)}</g>
  </svg>`;
 }
 return Object.fromEntries(Object.entries(notes).map(([char,lesson])=>[char,{...lesson,animation:animation(char,lesson),source:'https://jigennoshiori.jp/'+encodeURIComponent(char)}]));
})();
EXTRA_KANJI.forEach(item=>{
 const lesson=ORIGIN_LESSONS[item.char];
 if(!lesson)throw new Error('Missing origin animation: '+item.char);
 item.originAnimation=lesson.animation;item.meaning=lesson.description;
 item.narration=`${item.char}。${item.reading}。${lesson.description}`;
 item.art=lesson.animation;item.parts=null;item.originSource=lesson.source;
});
