// Stable IDs and selected readings. Origin artwork and narration: origin-lessons.js.
const EXTRA_KANJI = [
  {
    "id": "hayashi",
    "char": "林",
    "reading": "はやし",
    "cue": "はやし"
  },
  {
    "id": "mori",
    "char": "森",
    "reading": "もり",
    "cue": "もり"
  },
  {
    "id": "kyuu",
    "char": "休",
    "reading": "きゅう",
    "cue": "やすむ いみの きゅう"
  },
  {
    "id": "hon",
    "char": "本",
    "reading": "ほん",
    "cue": "ほん"
  },
  {
    "id": "hana",
    "char": "花",
    "reading": "はな",
    "cue": "はな"
  },
  {
    "id": "kusa",
    "char": "草",
    "reading": "くさ",
    "cue": "くさ"
  },
  {
    "id": "mushi",
    "char": "虫",
    "reading": "むし",
    "cue": "むし"
  },
  {
    "id": "kai",
    "char": "貝",
    "reading": "かい",
    "cue": "かい"
  },
  {
    "id": "ito",
    "char": "糸",
    "reading": "いと",
    "cue": "いと"
  },
  {
    "id": "kuruma",
    "char": "車",
    "reading": "くるま",
    "cue": "くるま"
  },
  {
    "id": "sora",
    "char": "空",
    "reading": "そら",
    "cue": "そら"
  },
  {
    "id": "yuu",
    "char": "夕",
    "reading": "ゆう",
    "cue": "ゆう"
  },
  {
    "id": "ten",
    "char": "天",
    "reading": "てん",
    "cue": "てん"
  },
  {
    "id": "ki_air",
    "char": "気",
    "reading": "き",
    "cue": "き"
  },
  {
    "id": "aka",
    "char": "赤",
    "reading": "あか",
    "cue": "あか"
  },
  {
    "id": "ao",
    "char": "青",
    "reading": "あお",
    "cue": "あお"
  },
  {
    "id": "shiro",
    "char": "白",
    "reading": "しろ",
    "cue": "しろ"
  },
  {
    "id": "ichi",
    "char": "一",
    "reading": "いち",
    "cue": "いち"
  },
  {
    "id": "ni",
    "char": "二",
    "reading": "に",
    "cue": "に"
  },
  {
    "id": "san",
    "char": "三",
    "reading": "さん",
    "cue": "さん"
  },
  {
    "id": "yon",
    "char": "四",
    "reading": "よん",
    "cue": "よん"
  },
  {
    "id": "go",
    "char": "五",
    "reading": "ご",
    "cue": "ご"
  },
  {
    "id": "roku",
    "char": "六",
    "reading": "ろく",
    "cue": "ろく"
  },
  {
    "id": "nana",
    "char": "七",
    "reading": "なな",
    "cue": "なな"
  },
  {
    "id": "hachi",
    "char": "八",
    "reading": "はち",
    "cue": "はち"
  },
  {
    "id": "kyuu_number",
    "char": "九",
    "reading": "きゅう",
    "cue": "かずの きゅう"
  },
  {
    "id": "juu",
    "char": "十",
    "reading": "じゅう",
    "cue": "じゅう"
  },
  {
    "id": "hyaku",
    "char": "百",
    "reading": "ひゃく",
    "cue": "ひゃく"
  },
  {
    "id": "sen",
    "char": "千",
    "reading": "せん",
    "cue": "せん"
  },
  {
    "id": "en",
    "char": "円",
    "reading": "えん",
    "cue": "えん"
  },
  {
    "id": "tama",
    "char": "玉",
    "reading": "たま",
    "cue": "たま"
  },
  {
    "id": "ou",
    "char": "王",
    "reading": "おう",
    "cue": "おう"
  },
  {
    "id": "kane",
    "char": "金",
    "reading": "かね",
    "cue": "かね"
  },
  {
    "id": "ue",
    "char": "上",
    "reading": "うえ",
    "cue": "うえ"
  },
  {
    "id": "shita",
    "char": "下",
    "reading": "した",
    "cue": "した"
  },
  {
    "id": "hidari",
    "char": "左",
    "reading": "ひだり",
    "cue": "ひだり"
  },
  {
    "id": "migi",
    "char": "右",
    "reading": "みぎ",
    "cue": "みぎ"
  },
  {
    "id": "naka",
    "char": "中",
    "reading": "なか",
    "cue": "なか"
  },
  {
    "id": "dai",
    "char": "大",
    "reading": "だい",
    "cue": "だい"
  },
  {
    "id": "shou",
    "char": "小",
    "reading": "しょう",
    "cue": "しょう"
  },
  {
    "id": "nyuu",
    "char": "入",
    "reading": "にゅう",
    "cue": "にゅう"
  },
  {
    "id": "shutsu",
    "char": "出",
    "reading": "しゅつ",
    "cue": "しゅつ"
  },
  {
    "id": "tatsu",
    "char": "立",
    "reading": "たつ",
    "cue": "たつ"
  },
  {
    "id": "miru",
    "char": "見",
    "reading": "みる",
    "cue": "みる"
  },
  {
    "id": "chikara",
    "char": "力",
    "reading": "ちから",
    "cue": "ちから"
  },
  {
    "id": "otoko",
    "char": "男",
    "reading": "おとこ",
    "cue": "おとこ"
  },
  {
    "id": "onna",
    "char": "女",
    "reading": "おんな",
    "cue": "おんな"
  },
  {
    "id": "ko",
    "char": "子",
    "reading": "こ",
    "cue": "こ"
  },
  {
    "id": "sei",
    "char": "生",
    "reading": "せい",
    "cue": "せい"
  },
  {
    "id": "saki",
    "char": "先",
    "reading": "さき",
    "cue": "さき"
  },
  {
    "id": "hayai",
    "char": "早",
    "reading": "はやい",
    "cue": "はやい"
  },
  {
    "id": "toshi",
    "char": "年",
    "reading": "とし",
    "cue": "とし"
  },
  {
    "id": "tadashii",
    "char": "正",
    "reading": "ただしい",
    "cue": "ただしい"
  },
  {
    "id": "na",
    "char": "名",
    "reading": "な",
    "cue": "な"
  },
  {
    "id": "ji",
    "char": "字",
    "reading": "じ",
    "cue": "じ"
  },
  {
    "id": "bun",
    "char": "文",
    "reading": "ぶん",
    "cue": "ぶん"
  },
  {
    "id": "manabu",
    "char": "学",
    "reading": "まなぶ",
    "cue": "まなぶ"
  },
  {
    "id": "kou",
    "char": "校",
    "reading": "こう",
    "cue": "こう"
  },
  {
    "id": "mura",
    "char": "村",
    "reading": "むら",
    "cue": "むら"
  },
  {
    "id": "machi",
    "char": "町",
    "reading": "まち",
    "cue": "まち"
  },
  {
    "id": "oto",
    "char": "音",
    "reading": "おと",
    "cue": "おと"
  }
];
