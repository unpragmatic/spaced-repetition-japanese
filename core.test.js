import test from 'node:test';
import assert from 'node:assert/strict';
import {nextPrompt,recordAttempt,words,lists,radicalNote} from './core.js';
const t=new Date('2026-01-01T10:00:00Z'), target={wordId:'電車'};
test('everyday catalog is 100 distinct complete entries with radical coverage',()=>{
  assert.equal(words.length,100);
  assert.equal(new Set(words.map(w=>w.form)).size,100);
  assert.deepEqual(new Set(lists.everyday.ids),new Set(words.map(w=>w.id)));
  for(const w of words){
    for(const k of ['reading','meaning','etymology','topic'])assert.ok(w[k]?.trim());
    for(const kanji of w.form.match(/\p{Script=Han}/gu)??[])assert.ok(radicalNote(w.form).includes(kanji+' →'));
  }
  assert.match(radicalNote('トイレ'),/kana only/);
});
test('all four per-word configurations independently schedule only enabled skills',()=>{
  for(const etymology of [false,true])for(const radicals of [false,true]){
    const prefs={'電車':{etymology,radicals}},kinds=[];let cards={},s;
    while((s=nextPrompt(cards,prefs,target,t))){
      kinds.push(s.kind);cards=JSON.parse(JSON.stringify(recordAttempt(cards,s.id,'Good',t)));
    }
    assert.deepEqual(kinds,['meaning',...(etymology?['etymology']:[]),...(radicals?['radicals']:[])]);
    assert.equal(nextPrompt(cards,prefs,{wordId:'mizu'},t).kind,'meaning');
    const future=new Date('2027-01-01');
    if(radicals){
      cards=recordAttempt(cards,'電車:meaning','Good',future);
      assert.equal(nextPrompt(cards,{},target,future),null);
      assert.equal(nextPrompt(cards,{'電車':{radicals:true}},target,future).id,'電車:radicals');
    }
  }
});
test('exam list is a subset sharing meaning progress with everyday; characters separate',()=>{
  const cards={};const seen=[];
  let s;while((s=nextPrompt(cards,{},{list:'beginner'},t))){
    seen.push(s.word.id);Object.assign(cards,recordAttempt(cards,s.id,'Good',t));
  }
  assert.equal(seen.length,40);assert.ok(seen.every(id=>lists.everyday.ids.includes(id)));
  assert.ok(!seen.includes(nextPrompt(cards,{},{list:'everyday'},t).word.id));
  assert.ok(nextPrompt(cards,{},{mode:'Characters'},t).word.character);
});
