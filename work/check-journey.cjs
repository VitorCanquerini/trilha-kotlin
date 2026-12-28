const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const base=fs.readFileSync('app.js','utf8');
const src=fs.readFileSync('game.js','utf8')+'\n'+fs.readFileSync('galpao-missions.js','utf8')+'\n'+fs.readFileSync('novas-missoes.js','utf8')+'\n'+base.split('const codeKey')[0]+'\n'+base.match(/const phases=\[[^\n]+/)[0]+'\n'+base.match(/function phaseFor\(state\)\{[^\n]+/)[0]+'\n({FintechGame,exercises,phases,phaseFor})';
const {FintechGame:g,exercises:ms,phases,phaseFor}=vm.runInNewContext(src);
assert.equal(ms.length,44);assert.equal(new Set(ms.map(m=>m.id)).size,44);
assert.deepEqual(Array.from(phases,p=>[p.start,p.end]),[[0,4],[4,8],[8,20],[20,32],[32,44]]);
for(const p of phases){for(const scene of ['exterior',...Array.from({length:5},(_,i)=>'nivel-'+(i+1))])assert.ok(fs.statSync(path.join(p.path,scene+'.png')).size>0);}
for(const [i,m] of ms.entries()){assert.ok(m.title&&m.description&&m.lesson&&m.starter.includes('TODO(')&&m.tests.length>=3,'missão '+i);assert.equal(m.expected,m.tests.map(t=>t[1]).join('\n'));}
const state=g.fresh();for(let i=0;i<ms.length;i++){
 assert.equal(g.nextIndex(state,ms),i);assert.equal(phaseFor(state).path,phases.find(p=>i>=p.start&&i<p.end).path);
 if(i+1<ms.length)assert.throws(()=>g.begin(state,ms[i+1],ms));
 const before=state.balance;g.begin(state,ms[i],ms);const first=g.settle(state,ms[i],ms,'passed');
 assert.equal(first.amount,g.maximum(ms[i]));assert.equal(state.balance,before+first.amount);
 g.begin(state,ms[i],ms);assert.equal(g.settle(state,ms[i],ms,'passed').amount,0);
}
assert.equal(state.completed.length,44);assert.equal(phaseFor(state).path,'orbita');
let saved;g.save(state,{setItem:(k,v)=>saved=v});const restored=g.load({getItem:k=>k===g.key?saved:null},ms);
assert.equal(restored.completed.length,44);assert.equal(restored.balance,state.balance);assert.equal(restored.next,43);
console.log('OK: 44 missões únicas e sequenciais, 5 cenários, bloqueios, prêmios e persistência.');
