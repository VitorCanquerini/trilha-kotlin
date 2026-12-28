// Personal, browser-local game state. Credits are cosmetic and have no real value.
const FintechGame = (() => {
  const key = 'trilha-fintech-game-v2';
  const slots = [
    { id:'chair', name:'Cadeira da estação', unlock:1, items:[{name:'Cadeira de trabalho',price:40,level:1},{name:'Cadeira ergonômica',price:80,level:1},{name:'Cadeira executiva',price:160,level:2}] },
    { id:'computer', name:'Computador da estação', unlock:2, items:[{name:'Monitor compacto',price:60,level:1},{name:'Monitor amplo',price:100,level:1},{name:'Estação dupla',price:180,level:2}] },
    { id:'desk', name:'Decoração da mesa', unlock:3, items:[{name:'Planta de mesa',price:30,level:1},{name:'Planta e luminária',price:60,level:1},{name:'Kit de escritório',price:100,level:2}] },
    { id:'lounge', name:'Espaço de convivência', unlock:4, items:[{name:'Banco de madeira',price:60,level:1},{name:'Sofá de dois lugares',price:100,level:1},{name:'Lounge completo',price:180,level:2}] }
  ];
  const fresh = () => ({version:2,completed:[],next:0,attempts:{},rewards:{},balance:0,purchases:{},equipped:{},pending:null});
  const nextIndex = (state, missions) => { const i=missions.findIndex(m=>!state.completed.includes(m.id)); return i<0?missions.length-1:i; };
  const maximum = mission => Math.round(100 * [1,1.5,2,3,4][Math.max(0,Math.min(4,(mission.phaseLevel||1)-1))] * mission.multiplier);
  const prize = (mission, attempt) => Math.round(maximum(mission) * (attempt<=1?1:attempt===2?.8:.65));
  function load(storage,missions) {
    let state=fresh();
    try {
      const saved=JSON.parse(storage.getItem(key));
      if(saved?.version===2 && Number.isSafeInteger(saved.balance) && saved.balance>=0 && Array.isArray(saved.completed)) {
        state={...state,...saved};
        state.completed=[...new Set(state.completed.filter(id=>missions.some(m=>m.id===id)))];
        for(const field of ['attempts','rewards','purchases','equipped']) if(!state[field]||typeof state[field]!=='object'||Array.isArray(state[field]))state[field]={};
        // A reload never refunds an attempt whose outcome is unknown.
        state.pending=null;
      } else {
        const old=JSON.parse(storage.getItem('trilha-kotlin-progresso-v1'));
        state.completed=missions.filter(m=>old?.completed?.includes(m.id)).map(m=>m.id);
        for(const id of state.completed)state.rewards[id]={amount:0,legacy:true};
      }
    } catch { /* Missing or invalid storage starts a usable personal game. */ }
    state.next=nextIndex(state,missions);
    return state;
  }
  function save(state,storage) { storage.setItem(key,JSON.stringify(state)); }
  function begin(state,mission,missions) {
    if(state.pending)throw Error('Aguarde a execução atual');
    if(missions.indexOf(mission)>nextIndex(state,missions))throw Error('Conclua a missão anterior');
    const before=Number.isSafeInteger(state.attempts[mission.id])?state.attempts[mission.id]:0;
    state.attempts[mission.id]=before+1;
    state.pending={id:mission.id,before,attempt:before+1};
    return {...state.pending};
  }
  function settle(state,mission,missions,outcome) {
    const pending=state.pending;
    if(!pending||pending.id!==mission.id)return {amount:0,first:false};
    if(outcome==='infrastructure') { state.attempts[mission.id]=pending.before; state.pending=null; return {amount:0,first:false,refunded:true}; }
    state.pending=null;
    if(outcome!=='passed'||state.completed.includes(mission.id))return {amount:0,first:false};
    const amount=prize(mission,pending.attempt);
    state.completed.push(mission.id);
    state.rewards[mission.id]={amount,attempt:pending.attempt};
    state.balance+=amount;
    state.next=nextIndex(state,missions);
    return {amount,first:true};
  }
  function itemState(state,slot,index,level=1) {
    const owned=Number.isInteger(state.purchases[slot.id])?state.purchases[slot.id]:-1;
    const equipped=state.equipped?.[slot.id]??owned;
    if(index<=owned)return {status:index===equipped?'installed':'owned',label:index===equipped?'Instalado':'Instalar modelo adquirido'};
    if(state.completed.length<slot.unlock)return {status:'locked',label:`Conclua ${slot.unlock} ${slot.unlock===1?'missão':'missões'}`};
    if(slot.items[index].level>level)return {status:'locked',label:`Disponível no nível ${slot.items[index].level}`};
    if(index!==owned+1)return {status:'locked',label:`Compre ${slot.items[index-1].name.toLowerCase()} antes`};
    if(state.balance<slot.items[index].price)return {status:'poor',label:`Faltam ${slot.items[index].price-state.balance} créditos`};
    return {status:'available',label:'Comprar e instalar'};
  }
  function buy(state,slotId,index,level=1) {
    const slot=slots.find(s=>s.id===slotId);
    if(!slot||!slot.items[index])throw Error('Item inválido');
    const info=itemState(state,slot,index,level);
    if(info.status!=='available')throw Error(info.label);
    state.balance-=slot.items[index].price;
    state.purchases[slotId]=index;
    state.equipped[slotId]=index;
    return slot.items[index];
  }
  function equip(state,slotId,index) {
    if(!slots.some(s=>s.id===slotId)||!Number.isInteger(index)||index<0||index>(state.purchases[slotId]??-1))throw Error('Modelo não adquirido');
    state.equipped[slotId]=index;
  }
  return {key,slots,fresh,load,save,maximum,prize,begin,settle,buy,equip,itemState,nextIndex};
})();
