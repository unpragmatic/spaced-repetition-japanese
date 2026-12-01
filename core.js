import {fsrs, createEmptyCard, Rating} from 'ts-fsrs';
import {words, lists} from './vocabulary.js';
import radicals from './radicals.json' with {type:'json'};
export {words, lists};

const scheduler=fsrs({request_retention:0.9, enable_fuzz:false, enable_short_term:false});
export const grades=['Again','Hard','Good','Easy'];
export const addons=['etymology','radicals'];
export const characters=[
  ['water','水','water'],['day','日','day; sun'],['moon','月','moon; month'],['now','今','now'],
  ['weekday','曜','day of the week'],['sea','海','sea'],['mi','み','mi'],['zu','ず','zu']
].map(([id,form,meaning])=>({id,form,meaning,character:true}));
export function radicalNote(form){
  return [...new Set(form)].filter(c=>radicals[c]).map(c=>{
    const [glyph,name]=radicals[c];return `${c} → ${glyph} (${name})`;
  }).join(' · ') || 'No kanji radicals: this spelling uses kana only.';
}
const skillId=(word,kind)=>`${word.id}:${word.character && ['み','ず'].includes(word.form)?'sound':kind}`;
export function nextPrompt(cards,prefs,{list='everyday',wordId,mode='Vocab'}={},now=new Date()){
  let pool=mode==='Characters'?characters:lists[list].ids.map(id=>wordsById.get(id));
  if(wordId)pool=(mode==='Characters'?characters:words).filter(w=>w.id===wordId);
  const skills=pool.flatMap(word=>['meaning',...addons.filter(k=>!word.character && prefs[word.id]?.[k])].map(kind=>({
    id:skillId(word,kind),word,kind,answer:kind==='radicals'?radicalNote(word.form):word[kind]
  })));
  const due=skills.filter(s=>cards[s.id] && new Date(cards[s.id].due)<=now)
    .sort((a,b)=>new Date(cards[a.id].due)-new Date(cards[b.id].due));
  if(due.length)return {...due[0],review:true};
  const familiar=new Set(pool.filter(w=>cards[skillId(w,'meaning')]?.lastPassed).flatMap(w=>[...w.form].filter(c=>radicals[c])));
  const score=s=>s.kind!=='meaning'&&cards[skillId(s.word,'meaning')] ? Infinity :
    [...new Set(s.word.form)].filter(c=>familiar.has(c)).length;
  return skills.filter(s=>!cards[s.id]).sort((a,b)=>score(b)-score(a))[0]??null;
}
export const wordsById=new Map(words.map(w=>[w.id,w]));
const validSkills=new Set([...words,...characters].flatMap(w=>(w.character?['meaning']:['meaning',...addons]).map(k=>skillId(w,k))));
export function recordAttempt(cards,id,grade,now=new Date()){
  if(!validSkills.has(id)||!grades.includes(grade))throw new Error('Invalid attempt');
  if(cards[id] && now<new Date(cards[id].last_review))throw new Error('Review precedes last attempt');
  const card=scheduler.next(cards[id]??createEmptyCard(now),now,Rating[grade]).card;
  return {...cards,[id]:{...card,lastPassed:grade!=='Again'}};
}
