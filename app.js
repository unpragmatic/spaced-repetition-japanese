import {words,wordsById,lists,addons,grades,nextPrompt,recordAttempt,radicalNote} from './core.js';
const panel=document.getElementById('panel'),status=document.getElementById('status');
const cardKey='kotoba.fieldbook.v1',settingsKey='kotoba.words.settings.v1';
let cards={},settings={list:'everyday',prefs:{}},tab='library',detail=null,focusWord=null,search='';
function el(tag,text='',cls=''){const e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
function button(text,fn,cls){const b=el('button',text,cls);b.onclick=fn;return b}
function link(text,href){const a=el('a',text);a.href=href;a.target='_blank';a.rel='noopener';return a}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){status.textContent=`Progress is session-only: ${e.message}`}}
function go(t){tab=t;detail=null;focusWord=null;render()}
function settingsFor(w){
  const field=el('fieldset');field.append(el('legend','Practice for this word'),el('p','Reading → Meaning is always included.'));
  for(const k of addons){
    const label=el('label'),box=el('input');box.type='checkbox';box.checked=!!settings.prefs[w.id]?.[k];
    box.onchange=()=>{settings.prefs[w.id]={...settings.prefs[w.id],[k]:box.checked};save(settingsKey,settings)};
    label.append(box,`Reading → Recall ${k==='etymology'?'etymology':'radicals'}`);field.append(label);
  }return field;
}
function wordDetail(w){
  panel.append(button('← Word list',()=>go('library')),el('p',w.topic,'badge'),el('h2',w.form,'glyph'),
    el('p',`${w.reading} · ${w.meaning}`),settingsFor(w),
    button('Study this word',()=>{tab='study';detail=null;focusWord=w.id;render()},'primary'));
  const notes=el('details');notes.append(el('summary','Word origin & radical breakdown'),el('p',w.etymology),
    link('Japanese dictionary entry',w.reference),el('p',radicalNote(w.form)),el('small','Indexing radicals, not every visible component. Source: Unicode Unihan 17.'));
  panel.append(notes);
  const related=words.filter(other=>other!==w && [...w.form].some(c=>/\p{Script=Han}/u.test(c)&&other.form.includes(c)));
  if(related.length){const bar=el('div','','bar');panel.append(el('h3','Shares a kanji with'),bar);
    for(const n of related)bar.append(button(n.form,()=>{detail=n.id;render()}));}
}
function library(){
  if(detail)return wordDetail(wordsById.get(detail));
  const select=el('select');select.setAttribute('aria-label','Vocabulary list');
  for(const [id,l] of Object.entries(lists))select.add(new Option(`${l.name} · ${l.ids.length}`,id));
  select.value=settings.list;select.onchange=()=>{settings.list=select.value;search='';save(settingsKey,settings);render()};
  const list=lists[settings.list], members=list.ids.map(id=>wordsById.get(id));
  const counter=el('p','', 'muted'),results=el('div'),query=el('input');query.type='search';query.value=search;
  query.placeholder='Search Japanese, kana or meaning';query.setAttribute('aria-label',query.placeholder);
  function filter(){
    results.replaceChildren();let topic='';
    const matches=members.filter(w=>[w.form,w.reading,w.meaning].some(v=>v.toLowerCase().includes(search.trim().toLowerCase())));
    counter.textContent=`${matches.length} of ${members.length} words`;
    for(const w of matches){
      if(w.topic!==topic){topic=w.topic;results.append(el('h3',topic,'section'))}
      const b=button('',()=>{detail=w.id;render()},'entry');b.append(el('strong',w.form),el('span',`${w.reading} · ${w.meaning}`));results.append(b);
    }if(!matches.length)results.append(el('p','No matches. Try a kana reading or an English meaning.'));
  }
  query.oninput=()=>{search=query.value;filter()};
  panel.append(select,el('p',list.description),button('Study this list',()=>go('study'),'primary'),
    el('h2','Browse words'),query,counter,results);filter();
}
function study(){
  const isChar=tab==='characters',s=nextPrompt(cards,settings.prefs,{list:settings.list,wordId:focusWord,mode:isChar?'Characters':'Vocab'});
  panel.append(el('small',isChar?'CHARACTER PRACTICE':lists[settings.list].name.toUpperCase()));
  if(!s){panel.append(el('h2','Caught up'),el('p','No more prompts due in this selection.'),
    button(focusWord?'Continue with this list':'Browse word lists',()=>go(focusWord?'study':'library')));return}
  const {word:w,kind}=s;
  panel.append(el('p',`${s.review?'Review':'New'} · ${kind}`,'badge'),el('h2',w.form,'glyph'),
    el('h3',kind==='meaning'?(w.character&&['み','ず'].includes(w.form)?'What sound does this kana make?':'What does this mean?'):
      kind==='etymology'?'What is the word’s origin or formation?':'What is the indexing radical of each kanji?'));
  const reveal=button('Reveal answer',()=>{
    reveal.remove();const answer=el('div','','answer');answer.append(el('p',s.answer));
    if(w.reading)answer.append(el('small',w.reading));
    panel.append(answer,el('p','How well did you recall it?'));
    const bar=el('div','','bar');panel.append(bar);
    for(const g of grades)bar.append(button(g,()=>{
      cards=recordAttempt(cards,s.id,g);status.textContent=`${w.form} · ${kind} · Next review ${new Date(cards[s.id].due).toLocaleDateString()}`;
      save(cardKey,cards);render();
    }));
    if(!isChar)panel.append(settingsFor(w));
  },'primary');panel.append(reveal);
}
function render(){panel.replaceChildren();for(const t of ['library','study','characters'])document.getElementById(t).setAttribute('aria-pressed',String(t===tab));if(tab==='library')library();else study()}
for(const t of ['library','study','characters'])document.getElementById(t).onclick=()=>go(t);
try{const c=localStorage.getItem(cardKey),s=localStorage.getItem(settingsKey);if(c)cards=JSON.parse(c);if(s)settings=JSON.parse(s);render()}
catch(e){if(e.name==='SecurityError'){status.textContent='Storage unavailable. Progress lasts for this session.';render()}else{panel.textContent=`Could not load your library: ${e.message}`}}
