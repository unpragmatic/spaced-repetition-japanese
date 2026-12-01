// Each line is a distinct learning target, not a spelling variant or a sense count.
const sections = {
  'People & introductions': `人|ひと|person|Hito is a native Japanese word. The same kanji also has Sino-Japanese readings, as in 日本人 (にほんじん).
私|わたし|I; me|Watashi is a shortened form of watakushi, the more formal first-person pronoun.
名前|なまえ|name|Built from 名 (な, name) and 前 (まえ). Learn the whole noun; it does not mean “in front of a name.”
家族|かぞく|family|A Sino-Japanese compound: 家 (household) + 族 (clan or group).
友達|ともだち|friend|友 (とも, companion) + 達 (たち, group suffix), voiced to だち. The whole word can now refer to one friend.
子供|こども|child|子 (こ, child) + the old collective suffix ども. The modern noun can be singular; 子ども is another spelling.
母|はは|mother (one’s own)|Haha is a native kinship term, distinct from the respectful address お母さん.
父|ちち|father (one’s own)|Chichi is a native kinship term; 父 also has the Sino-Japanese reading ふ in 父母.
先生|せんせい|teacher|先 (before) + 生 (birth): “born before” became a title of respect, not only for schoolteachers.
学生|がくせい|student|A Sino-Japanese compound: 学 (study) + 生 (student, as in 留学生).`,
  'Food & drink': `水|みず|water|Mizu is the native word; すい is the Sino-Japanese reading of the same character in compounds.
ご飯|ごはん|cooked rice; a meal|Polite ご + 飯 (はん, cooked rice). The word also names a meal, as in 朝ご飯.
パン|パン|bread|Borrowed from Portuguese pão, not from English “pan.”
卵|たまご|egg|Tamago developed from tama no ko, literally a “jewel-like child.”
魚|さかな|fish|Sakana originally named food served with sake (酒 + 菜); the word came to mean fish in particular.
肉|にく|meat|Niku is the Sino-Japanese reading of 肉, used as an independent noun as well as in 牛肉.
野菜|やさい|vegetables|野 (field) + 菜 (edible greens), both read in their Sino-Japanese forms.
果物|くだもの|fruit|An older くだ (associated with trees) + もの (thing); the modern kanji spelling is not a reading of 果 as くだ in general.
牛乳|ぎゅうにゅう|cow’s milk|牛 (cow) + 乳 (milk), read ぎゅう + にゅう.
お茶|おちゃ|tea|Polite お + 茶 (ちゃ), a Chinese-derived word for tea.`,
  'At home': `家|いえ|house; home|Ie is a native word; the same kanji has the Sino-Japanese reading か in 家族.
部屋|へや|room|へや is written with 部 (part or division) and 屋 (house or room); 屋 also occurs in the word 小屋 (hut).
台所|だいどころ|kitchen|Shortened from 台盤所, a place for preparing or serving food. 所 (ところ, place) voices to どころ.
玄関|げんかん|entrance hall|Originally a Buddhist term for a gateway into the teachings; it later came to denote a building’s entrance.
窓|まど|window|A traditional analysis connects ま (space) and と (door or opening), voiced to ど; treat this as a proposed origin.
机|つくえ|desk|Tsukue is the native Japanese noun written 机; it is not formed by reading its graphic parts as two words.
椅子|いす|chair|A Chinese-derived noun written 椅子. 子 is a noun suffix here, not a child sitting on a chair.
鍵|かぎ|key; lock|Kagi is the native word for a locking device or its key. The metal radical is a writing clue, not the word’s origin.
電話|でんわ|telephone|電 (electricity) + 話 (speech): literally “electric speech.”
トイレ|トイレ|toilet; restroom|A shortening of トイレット, borrowed from English “toilet.”`,
  'Time & routines': `今日|きょう|today|A native whole-word reading written 今 (now) + 日 (day). Do not assign きょ and う to separate kanji.
明日|あした|tomorrow|Ashita formerly meant morning; the sense shifted to the following day. 明日 is a whole-word spelling.
昨日|きのう|yesterday|Kinō is the native whole-word reading of 昨日; the Sino-Japanese reading of the same spelling is さくじつ.
朝|あさ|morning|Asa is the native word, also heard in 朝ご飯 (morning meal).
昼|ひる|daytime; noon|Hiru is the native word for the light part of the day and, more narrowly, midday.
夜|よる|night|Yoru and the shorter よ are related native forms; よ appears in 夜中 (よなか, middle of the night).
今|いま|now|Ima is the native word; the kanji is read こん in 今月 (this month).
時間|じかん|time; duration|時 (time or hour) + 間 (interval), hence a span of time.
毎日|まいにち|every day|毎 (each) + 日 (day), both using Sino-Japanese readings.
週末|しゅうまつ|weekend|週 (week) + 末 (end): the end of the week.`,
  'Around town': `駅|えき|station|駅 once referred to a post station for relay horses; the word now commonly denotes a railway station.
電車|でんしゃ|electric train|電 (electricity) + 車 (vehicle).
車|くるま|car; wheeled vehicle|The native word kuruma referred to wheels and wheeled vehicles before the motorcar.
バス|バス|bus|Borrowed from English “bus,” itself shortened from “omnibus.”
道|みち|road; way|Michi is the native word for a path; it also developed the figurative sense of a way of doing something.
学校|がっこう|school|学 (learning) + 校 (school): がく + こう becomes がっこう.
病院|びょういん|hospital|病 (illness) + 院 (institution).
店|みせ|shop|Mise is connected to 見せる (to show): a place where goods are displayed for sale.
銀行|ぎんこう|bank|銀 (silver or money) + 行 (a business establishment in this compound).
公園|こうえん|public park|公 (public) + 園 (garden or grounds).`,
  'Everyday actions': `食べる|たべる|to eat|The modern verb continues the older たぶ, used of receiving or partaking of something.
飲む|のむ|to drink|Nomu is the native verb; its stem のみ forms 飲み物 (something to drink).
行く|いく|to go|Iku and yuku are variant forms of this native verb of motion.
来る|くる|to come|The native irregular verb had the classical dictionary form く; the modern form is くる.
帰る|かえる|to return home|Kaeru is a native verb of returning; the spelling 帰 distinguishes this sense from other verbs read かえる.
見る|みる|to see; to look|Miru is a native verb; its stem み also occurs in 見方 (a way of seeing).
聞く|きく|to hear; to ask|The native verb kiku covers hearing something and asking someone for information.
話す|はなす|to speak|The noun 話 (はなし, a story or talk) uses the continuative stem of 話す.
読む|よむ|to read|The native verb yomu has also been used for counting or composing verse; the writing 読む specifies reading.
書く|かく|to write|The native verb kaku is also written 描く for drawing; 書く selects the writing sense.`,
  'Getting things done': `買う|かう|to buy|The older kana spelling was かふ; the modern spelling かう reflects the sound change.
使う|つかう|to use|The older spelling つかふ developed into modern つかう. Its stem appears in 使い方 (how to use).
待つ|まつ|to wait|Matsu is the native verb; 待ち (まち), its stem, forms 待ち時間 (waiting time).
持つ|もつ|to hold; to have|Motsu is a native verb. 持ち物 combines its stem with 物 to mean possessions.
入る|はいる|to enter|Hairu developed from はひいる, a compound with いる (to enter).
出る|でる|to go out; to leave|Deru developed from the older verb いづ; 出口 (でぐち) combines its stem with “opening.”
寝る|ねる|to sleep; to go to bed|Modern ねる continues the classical native verb ぬ (to sleep).
起きる|おきる|to get up; to wake up|The older verb おく developed into おきる; 起こす is its transitive counterpart.
働く|はたらく|to work|Hataraku formerly had the broader sense of moving or being active, not only paid work.
休む|やすむ|to rest; to take time off|Yasumu belongs with 安い in its older sense “at ease.” 休み (a rest or holiday) is the verb stem.`,
  'Describing things': `大きい|おおきい|big|Modern おおきい continues the older adjectival form おほきなり; 大きな is still used before nouns.
小さい|ちいさい|small|Related to older ちひさし; 小さな is a related form used directly before a noun.
新しい|あたらしい|new|Older あらたし changed by a rearrangement of sounds; the order あらた survives in 新た.
古い|ふるい|old (not new)|The native adjective continues classical ふるし. The stem ふる appears in 古本 (used book).
良い|いい|good|いい is a spoken variant of よい; its inflected forms keep よ, as in よかった.
悪い|わるい|bad|The modern native adjective continues classical わるし; わる remains the stem.
高い|たかい|high; expensive|A native adjective continuing たかし; high price and physical height share the same stem.
安い|やすい|inexpensive|The older adjective やすし meant easy or at ease as well as inexpensive.
暑い|あつい|hot (weather)|The native adjective あつい is written 暑い for hot weather, but 熱い for a hot object.
寒い|さむい|cold (weather)|The native adjective continues classical さむし; 寒さ turns the stem into “coldness.”`,
  'Questions & conversation': `何|なに|what|Nani is a native question word; なん is its contracted form in expressions such as 何時.
誰|だれ|who|Dare developed from older たれ, still seen in literary language.
どこ|どこ|where|The question member of the native place series ここ・そこ・あそこ・どこ.
いつ|いつ|when|A native interrogative for time, also written 何時. The kana spelling avoids confusion with なんじ.
いくら|いくら|how much|Built from the old interrogative element いく (how many) and ら.
これ|これ|this (thing)|The こ form of the native これ・それ・あれ・どれ series; こ marks the speaker’s side.
それ|それ|that (thing)|The そ form of the native demonstrative series; compare これ near the speaker and あれ away from both.
ありがとう|ありがとう|thank you|From ありがたく, an inflected form of ありがたい: ある (exist) + かたい (difficult), hence rare or precious.
すみません|すみません|excuse me; I’m sorry|Polite negative of 済む (to be settled): literally the matter is not settled.
ください|ください|please give me; please do|The request form of 下さる, the respectful verb for someone giving to the speaker.`,
  'Health & essentials': `体|からだ|body|Karada is the native word; the same character has the Sino-Japanese reading たい in 体温 (body temperature).
頭|あたま|head|Atama is a native word; 頭 is read とう in the compound 頭痛 (headache).
手|て|hand|Te is the native word, used literally and figuratively as an element in words like 手助け (help).
目|め|eye|Me is the native word for an eye. It also names an opening or division, as in 網の目 (mesh).
口|くち|mouth|The native word kuchi also came to denote an opening, as in 入口 (entrance).
薬|くすり|medicine|Kusuri is the native word; its combining form can voice to ぐすり, as in 目薬 (eye drops).
病気|びょうき|illness|病 (illness) + 気 (state or condition), read with Sino-Japanese readings.
お金|おかね|money|Polite お + 金 (かね), a native word meaning metal and, by extension, money.
財布|さいふ|wallet|財 (wealth) + 布 (cloth), a compound associated with a cloth purse.
助ける|たすける|to help; to rescue|Modern たすける continues the classical native verb たすく (to help).`
};
const legacyIds = {水:'mizu',今日:'today'};
export const words = Object.entries(sections).flatMap(([topic, rows])=>rows.split('\n').map(line=>{
  const [form,reading,meaning,etymology]=line.split('|');
  return {id:legacyIds[form]??form,form,reading,meaning,etymology,topic,
    reference:`https://en.wiktionary.org/wiki/${encodeURIComponent(form)}#Japanese`};
}));
export const lists = {
  everyday:{name:'Everyday essentials',description:'100 words chosen for ordinary conversations, errands and daily life.',ids:words.map(w=>w.id)},
  beginner:{name:'JLPT N5 practice',description:'An editorial practice selection for beginners, not an official JLPT word list.',
    ids:'人 名前 母 父 先生 学生 水 ご飯 魚 肉 卵 家 机 電話 今日 明日 昨日 朝 昼 夜 今 毎日 駅 車 電車 学校 店 道 食べる 飲む 行く 来る 見る 聞く 話す 読む 書く 買う 高い 安い'.split(' ').map(f=>legacyIds[f]??f)}
};
