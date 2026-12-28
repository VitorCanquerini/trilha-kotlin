const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync('game.js','utf8')+'\nthis.game=FintechGame;',ctx);const g=ctx.game;
const missions=[{id:'a',phaseLevel:1,multiplier:1},{id:'b',phaseLevel:1,multiplier:1.2},{id:'c',phaseLevel:1,multiplier:1.6},{id:'d',phaseLevel:1,multiplier:2.4}];
for(const [attempts,expected] of [[1,100],[2,80],[3,65],[4,65]]) {
  const s=g.fresh();for(let n=1;n<=attempts;n++){g.begin(s,missions[0],missions);g.settle(s,missions[0],missions,n===attempts?'passed':'failed');}
  assert.equal(s.balance,expected);assert.equal(s.attempts.a,attempts);
  g.begin(s,missions[0],missions);g.settle(s,missions[0],missions,'passed');assert.equal(s.balance,expected);
  g.settle(s,missions[0],missions,'passed');assert.equal(s.balance,expected);
}
const s=g.fresh();assert.throws(()=>g.begin(s,missions[1],missions));g.begin(s,missions[0],missions);assert.throws(()=>g.begin(s,missions[0],missions));g.settle(s,missions[0],missions,'infrastructure');assert.equal(s.attempts.a,0);assert.equal(s.balance,0);
assert.throws(()=>g.buy(s,'chair',0));s.completed=['a','b','c','d'];s.balance=1000;
assert.throws(()=>g.buy(s,'chair',1));g.buy(s,'chair',0);assert.equal(s.balance,960);assert.throws(()=>g.buy(s,'chair',0));g.buy(s,'chair',1);assert.equal(s.balance,880);assert.throws(()=>g.buy(s,'chair',2,1));g.equip(s,'chair',0);assert.equal(s.purchases.chair,1);assert.equal(s.balance,880);g.buy(s,'chair',2,2);assert.equal(s.balance,720);
s.balance=0;const before=JSON.stringify(s);assert.throws(()=>g.buy(s,'computer',0));assert.equal(JSON.stringify(s),before);
const store={value:null,getItem(key){return key===g.key?this.value:JSON.stringify({completed:['a','b','c']});},setItem(key,value){this.value=value;}};
const legacy=g.load(store,missions);assert.equal(legacy.balance,0);assert.equal(legacy.next,3);assert.equal(legacy.rewards.a.legacy,true);g.begin(legacy,missions[3],missions);g.save(legacy,store);const restored=g.load(store,missions);assert.equal(restored.attempts.d,1);assert.equal(restored.pending,null);
assert.equal(g.prize(missions[3],3),156);
console.log('OK: prêmios 100/80/65, repetição sem pagamento, bloqueios, concorrência, falha de infraestrutura, compras sequenciais, modelos permanentes, saldo insuficiente e persistência.');
