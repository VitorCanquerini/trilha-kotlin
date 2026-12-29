const exercises = [
  {
    id: "decisao", title: "Decisões no código", lead: "Use uma condição para decidir se uma compra pode ser aprovada com base no saldo disponível.", challenge: "Aprovar uma compra", description: "Implemente aprovarCompra. A compra só pode ser aprovada quando o saldo for suficiente para cobrir o valor. Devolva true quando aprovada e false caso contrário.", expected: "true\nfalse\ntrue", examples: [["ENTRADA", "saldo = 250.0\nvalor = 180.0"], ["SAÍDA", "true"], ["ENTRADA", "saldo = 75.0\nvalor = 120.0"], ["SAÍDA", "false"]],
    concept: 'Contratos de função',
    lesson: `<p>Em Kotlin, o tipo aparece depois do nome: <code class="inline-code">codigo: Int</code>. Na assinatura de uma função, o tipo depois dos parênteses declara o retorno. Os parâmetros são somente leitura; não podem receber outro valor dentro da função.</p><pre class="code-sample">fun criarReferencia(codigo: Int): String {\n    return "REF-" + codigo\n}\n\nval referencia = criarReferencia(42)</pre><p>Nesse exemplo, a entrada é <code class="inline-code">Int</code> e o retorno é <code class="inline-code">String</code>. Já a variável local tem seu tipo inferido. O compilador exige que o valor devolvido seja compatível com o contrato da função.</p><p>Na missão, você receberá uma assinatura diferente. <code class="inline-code">Double</code> representa números de ponto flutuante e <code class="inline-code">Boolean</code> representa um resultado lógico. Sua implementação deve respeitar esses tipos e a regra descrita no enunciado.</p>`,
    starter: `fun aprovarCompra(saldo: Double, valor: Double): Boolean {\n    // Escreva sua lógica aqui\n    TODO("Implemente a regra da missão")\n}`,
    tests: [["aprovarCompra(250.0, 180.0)", "true"], ["aprovarCompra(75.0, 120.0)", "false"], ["aprovarCompra(100.0, 100.0)", "true"]],
    runOutput: "true\nfalse\ntrue", expectedOutput: "true\nfalse\ntrue", sampleOutput: "true\nfalse\ntrue"
  },
  {
    id: "faixa", title: "Classificar uma transação", lead: "Transforme regras de negócio simples em decisões claras usando condições em Kotlin.", challenge: "Identificar compras de alto valor", description: "Implemente ehAltoValor. Uma compra é considerada de alto valor quando seu total é igual ou superior a R$ 1.000,00.", expected: "false\ntrue\ntrue", examples: [["ENTRADA", "total = 320.0"], ["SAÍDA", "false"], ["ENTRADA", "total = 1_000.0"], ["SAÍDA", "true"]],
    concept: 'Funções como expressões',
    lesson: `<p>Uma função Kotlin com um único resultado pode usar um corpo de expressão: o sinal <code class="inline-code">=</code> substitui o bloco com chaves. Nesse formato, o resultado da expressão é o retorno da função.</p><pre class="code-sample">fun normalizarCanal(canal: String): String =\n    canal.trim().uppercase()\n\nval canal = normalizarCanal(" app ")\n// canal contém "APP"</pre><p>O tipo de retorno pode ser inferido em corpos de expressão. Em corpos com bloco, funções que devolvem um valor precisam declarar o tipo de retorno explicitamente. Nos exercícios, a assinatura já define esse contrato.</p><p>Escolha a forma que deixa sua intenção clara. Uma implementação com bloco e outra com corpo de expressão podem produzir o mesmo comportamento; a validação considera o resultado, não o estilo escolhido.</p>`,
    starter: `fun ehAltoValor(total: Double): Boolean {\n    // Escreva sua lógica aqui\n    TODO("Implemente a regra da missão")\n}`,
    tests: [["ehAltoValor(320.0)", "false"], ["ehAltoValor(1_000.0)", "true"], ["ehAltoValor(2_400.0)", "true"]],
    runOutput: "false\ntrue\ntrue", expectedOutput: "false\ntrue\ntrue", sampleOutput: "false\ntrue\ntrue"
  },
  {
    id: "limite", title: "Validar parcelas", lead: "Combine condições para proteger uma operação financeira contra valores inválidos.", challenge: "Validar uma quantidade de parcelas", description: "Implemente parcelasValidas. Uma compra pode ser dividida em 1 a 12 parcelas, inclusive. Retorne false para qualquer quantidade fora desse intervalo.", expected: "true\nfalse\ntrue\nfalse", examples: [["ENTRADA", "parcelas = 1"], ["SAÍDA", "true"], ["ENTRADA", "parcelas = 15"], ["SAÍDA", "false"]],
    concept: 'Pertencimento e intervalos',
    lesson: `<p>Kotlin usa <code class="inline-code">in</code> para consultar pertencimento e <code class="inline-code">!in</code> para consultar ausência. O resultado dessas expressões é um <code class="inline-code">Boolean</code>. Veja um uso com uma coleção de canais:</p><pre class="code-sample">val canais = setOf("APP", "WEB")\nval viaAplicativo = "APP" in canais\nval viaTelefone = "TELEFONE" in canais</pre><p><code class="inline-code">setOf</code> cria um conjunto sem elementos repetidos. Nesse exemplo, a primeira consulta produz verdadeiro e a segunda, falso.</p><p>O pertencimento também funciona com intervalos. A sintaxe <code class="inline-code">inicio..fim</code> inclui os dois extremos. Ela é uma alternativa disponível na linguagem; comparações combinadas continuam válidas. Na missão, cabe a você transformar a especificação do produto em uma regra.</p>`,
    starter: `fun parcelasValidas(parcelas: Int): Boolean {\n    // Escreva sua lógica aqui\n    TODO("Implemente a regra da missão")\n}`,
    tests: [["parcelasValidas(1)", "true"], ["parcelasValidas(0)", "false"], ["parcelasValidas(12)", "true"], ["parcelasValidas(15)", "false"]],
    runOutput: "true\nfalse\ntrue\nfalse", expectedOutput: "true\nfalse\ntrue\nfalse", sampleOutput: "true\nfalse\ntrue\nfalse"
  }
];

exercises.push({
  id:'integrador',title:'Entrega final: autorização de compra',concept:'Desafio integrador',
  lead:'Reúna contratos de função, resultados lógicos e validação de regras em uma única entrega.',
  challenge:'Autorizar uma compra parcelada',
  description:'Implemente autorizarCompra(saldo, valor, parcelas). Autorize somente quando o valor for maior que zero, houver saldo suficiente e a quantidade de parcelas estiver entre 1 e 12, inclusive. Retorne um Boolean. Todas as regras precisam ser satisfeitas. Não é necessário calcular juros ou o valor das parcelas.',
  lesson:'<p>Esta entrega reúne os conceitos das três missões anteriores. A assinatura define as entradas e o tipo de retorno; o enunciado define o comportamento esperado.</p><p>Escreva uma implementação própria que trate as combinações de entradas. Você pode usar um corpo com bloco ou um corpo de expressão. A avaliação considera somente os resultados.</p><p>Aprovar esta missão conclui a primeira fase de aprendizagem e completa a garagem.</p>',
  starter:'fun autorizarCompra(saldo: Double, valor: Double, parcelas: Int): Boolean {\n    // Combine as regras da missão\n    TODO("Implemente a autorização")\n}',
  expected:'true\nfalse\nfalse\nfalse\nfalse\ntrue',
  tests:[['autorizarCompra(300.0, 200.0, 4)','true'],['autorizarCompra(100.0, 200.0, 4)','false'],['autorizarCompra(300.0, 0.0, 4)','false'],['autorizarCompra(300.0, 200.0, 0)','false'],['autorizarCompra(300.0, 200.0, 13)','false'],['autorizarCompra(200.0, 200.0, 12)','true']],
  examples:[['ENTRADA','saldo = 300.0\nvalor = 200.0\nparcelas = 4'],['SAÍDA','true'],['ENTRADA','saldo = 300.0\nvalor = 0.0\nparcelas = 4'],['SAÍDA','false']]
});
exercises.push(
  {id:'sala_lista',title:'Localizar uma transação',concept:'Listas em Kotlin',lead:'Consulte uma lista de identificadores de transações.',challenge:'Verificar transação existente',description:'Implemente transacaoExiste. Retorne true quando o identificador informado estiver na lista, e false caso contrário.',lesson:'<p>Uma <code class="inline-code">List&lt;String&gt;</code> guarda uma sequência de textos. Seus elementos podem ser consultados com <code class="inline-code">in</code> ou percorridos com um laço.</p><pre class="code-sample">val canais = listOf("APP", "WEB")\nval disponivel = "WEB" in canais</pre><p>Uma lista pode estar vazia e conter elementos repetidos. A ordem é preservada.</p>',starter:'fun transacaoExiste(ids: List<String>, id: String): Boolean {\n    TODO("Implemente a consulta")\n}',tests:[['transacaoExiste(listOf("A", "B"), "B")','true'],['transacaoExiste(listOf("A"), "C")','false'],['transacaoExiste(emptyList(), "A")','false'],['transacaoExiste(listOf("A", "A"), "A")','true']],examples:[['ENTRADA','ids = [A, B], id = B'],['SAÍDA','true']]},
  {id:'sala_pendentes',title:'Encontrar pagamentos pendentes',concept:'Consultas com any',lead:'Identifique uma condição em uma coleção de status.',challenge:'Verificar pendências',description:'Implemente temPendente. Retorne true se houver pelo menos um status exatamente igual a "PENDENTE"; caso contrário, false.',lesson:'<p>A função <code class="inline-code">any</code> verifica se ao menos um elemento satisfaz uma condição. Em uma lista vazia, o resultado é false.</p><pre class="code-sample">val canais = listOf("APP", "WEB")\nval temWeb = canais.any { canal -> canal == "WEB" }</pre><p>Também é possível percorrer os elementos com um laço. Observe a comparação exata de textos.</p>',starter:'fun temPendente(status: List<String>): Boolean {\n    TODO("Implemente a consulta")\n}',tests:[['temPendente(listOf("PAGO", "PENDENTE"))','true'],['temPendente(listOf("PAGO", "CANCELADO"))','false'],['temPendente(emptyList())','false'],['temPendente(listOf("pendente"))','false']],examples:[['ENTRADA','status = [PAGO, PENDENTE]'],['SAÍDA','true']]},
  {id:'sala_validacao',title:'Validar valores do lote',concept:'Consultas com all',lead:'Confira uma regra para cada valor de uma coleção.',challenge:'Validar lote de pagamentos',description:'Implemente loteValido. Retorne true somente se a lista não estiver vazia e todos os valores forem maiores que zero.',lesson:'<p>A função <code class="inline-code">all</code> verifica se todos os elementos satisfazem uma condição. Em uma lista vazia, ela retorna true.</p><pre class="code-sample">val codigos = listOf("APP", "WEB")\nval preenchidos = codigos.all { it.isNotBlank() }</pre><p>Quando a regra também exige pelo menos um elemento, verifique essa condição separadamente.</p>',starter:'fun loteValido(valores: List<Int>): Boolean {\n    TODO("Implemente a validação")\n}',tests:[['loteValido(listOf(10, 1, 50))','true'],['loteValido(listOf(10, 0))','false'],['loteValido(listOf(-1))','false'],['loteValido(emptyList())','false']],examples:[['ENTRADA','valores = [10, 1, 50]'],['SAÍDA','true']]},
  {id:'sala_integrador',title:'Entrega final: liberar lote',concept:'Desafio integrador',lead:'Combine consultas em listas para liberar um lote.',challenge:'Liberar lote de pagamentos',description:'Implemente liberarLote. Retorne true quando a lista de valores não estiver vazia, todos os valores forem maiores que zero e nenhum status for exatamente "BLOQUEADO". As listas são independentes e não precisam ter o mesmo tamanho.',lesson:'<p>Combine as condições do enunciado e considere coleções vazias. Para negar a presença de um elemento, Kotlin oferece o operador <code class="inline-code">!</code>.</p><p>Escolha como consultar as listas. A avaliação considera os resultados produzidos.</p>',starter:'fun liberarLote(valores: List<Int>, status: List<String>): Boolean {\n    TODO("Implemente a liberação")\n}',tests:[['liberarLote(listOf(10, 20), listOf("PENDENTE"))','true'],['liberarLote(emptyList(), emptyList())','false'],['liberarLote(listOf(10, 0), emptyList())','false'],['liberarLote(listOf(10), listOf("BLOQUEADO"))','false'],['liberarLote(listOf(10), emptyList())','true'],['liberarLote(listOf(-1), listOf("BLOQUEADO"))','false']],examples:[['ENTRADA','valores = [10, 20], status = [PENDENTE]'],['SAÍDA','true']]}
);
exercises.forEach((mission,i)=>{mission.phaseLevel=i<4?1:2;mission.multiplier=[1,1.2,1.6,2.4][i%4];mission.expected=mission.tests.map(t=>t[1]).join('\n');});

exercises.push(...galpaoMissions, ...novasMissoes);
[...galpaoMissions,...novasMissoes].forEach(m=>{m.expected=m.tests.map(t=>t[1]).join('\n');});

const codeKey = "trilha-kotlin-codigo-v1";
let progress = readProgress();
let current = Math.min(progress.next ?? 0, exercises.length - 1);
let playgroundInstance = null;
let mountedExerciseId = null;
let editorReady = false;
let toastTimer;
let constructionPreview = null;
let demoGame = null;
let exploreGame = null;
let exploreCode = Object.create(null);
let editorWasExploration = false;

let insideGarage = false;
let activeRun = null;
let runTimer;
let outputObserver;
let editorGeneration = 0;
const activeGame = () => constructionPreview !== null ? demoGame : exploreGame || progress;
let miniCelebrationTimer;
function mountFloatingSpace() {
  const mini=document.createElement('aside');
  mini.id='floating-space';
  mini.className='floating-space';
  mini.setAttribute('aria-label','Seu espaço atual');
  mini.innerHTML='<span class="floating-space-label"></span><img alt=""><span class="floating-space-level"></span><span class="floating-confetti" aria-hidden="true"></span>';
  document.body.append(mini);
  const scene=document.getElementById('city-map');
  const updateVisibility=()=>{
    mini.classList.toggle('scrolled',scene.getBoundingClientRect().bottom<=0);
  };
  window.addEventListener('scroll',updateVisibility,{passive:true});
  window.addEventListener('resize',updateVisibility,{passive:true});
  updateVisibility();
}
function celebrateFloatingSpace() {
  const mini=document.getElementById('floating-space');
  const confetti=mini.querySelector('.floating-confetti');
  clearTimeout(miniCelebrationTimer);
  confetti.replaceChildren();
  const colors=['#ff6b67','#ffd365','#50d4bb','#a497ff','#f49ac5','#ffffff'];
  for(let i=0;i<36;i++) {
    const piece=document.createElement('i');
    const angle=(i/36)*Math.PI*2;
    const distance=25+(i%4)*9;
    piece.style.setProperty('--x',Math.round(Math.cos(angle)*distance)+'px');
    piece.style.setProperty('--y',Math.round(Math.sin(angle)*distance)+'px');
    piece.style.setProperty('--spin',((i%2?1:-1)*(180+(i*53)%450))+'deg');
    piece.style.setProperty('--delay',((i%4)*25)+'ms');
    piece.style.backgroundColor=colors[i%colors.length];
    confetti.append(piece);
  }
  mini.classList.add('celebrating');
  miniCelebrationTimer=setTimeout(()=>{mini.classList.remove('celebrating');confetti.replaceChildren();},2400);
}
const phases=[{start:0,end:4,path:'garage',name:'Garagem',title:'Garagem de casa',topic:'Regras de compra',detail:'Decisões que aprovam, classificam e validam uma compra.'},{start:4,end:8,path:'sala',name:'Sala alugada',title:'Sala alugada',topic:'Listas de pagamentos',detail:'Consulte transações e valide lotes com coleções Kotlin.'},{start:8,end:20,path:'galpao',name:'Galpão',title:'Galpão 03',topic:'Operações da fintech',detail:'Cadastros, pagamentos, transferências e lançamento.'},{start:20,end:32,path:'ipe',name:'Campus Ipê',title:'Campus Ipê',topic:'Análise de transações',detail:'Buscas, contagens e análise de sequências.'},{start:32,end:44,path:'orbita',name:'Torre Órbita',title:'Torre Órbita',topic:'Operações em escala',detail:'Buscas em dados ordenados, janelas e conciliação.'}];
function phaseFor(state){for(let i=phases.length-1;i>0;i--)if(exercises.slice(0,phases[i].start).every(m=>state.completed.includes(m.id)))return phases[i];return phases[0];}
function renderConstruction() {
  const preview = constructionPreview !== null;

  const map = document.getElementById('city-map');
  const state=activeGame();

  const phase=exploreGame && !preview ? phases.find(p=>current>=p.start && current<p.end) : phaseFor(state), phaseMissions=exercises.slice(phase.start,phase.end);
  const count=phaseMissions.filter(m=>state.completed.includes(m.id)).length;
  const perLevel=(phase.end-phase.start)/4;
  const level=1+Math.floor(count/perLevel);
  const local=phase.path, nome=phase.name;
  const action=insideGarage?'Ver exterior':'Entrar no espaço';
  map.setAttribute('aria-label',nome+', nível '+level);
  map.innerHTML = `<button type="button" class="garage-toggle" aria-label="${action}"><img src="/${local}/${insideGarage?'nivel-'+level:'exterior'}.png" alt="${nome} · ${insideGarage?'interior nível '+level:'exterior'}"></button>`;
  const mini=document.getElementById('floating-space');
  mini.querySelector('img').src=`/${local}/nivel-${level}.png`;
  mini.querySelector('img').alt=nome+' · interior nível '+level;
  mini.querySelector('.floating-space-label').textContent=nome;
  mini.querySelector('.floating-space-level').textContent='Nível '+level;

  document.getElementById('construction-mode').textContent = preview ? 'Demonstração · progresso separado' : exploreGame ? 'Exploração · progresso separado' : 'Construção ligada ao seu aprendizado';

  const exitButton=document.getElementById('construction-exit');
  if(exitButton)exitButton.hidden = !preview;

  document.querySelector('.territory-board').classList.toggle('preview-active',preview);
  document.querySelector('.delivery-id').textContent=preview?'Seu percurso real':'Entrega 01';

  const panel=map.closest('.map-panel');

  panel.querySelector('.map-panel-top span').lastChild.textContent=nome;
  panel.querySelector('.map-coordinates').textContent='Nível '+level+' / 5';

  document.getElementById('construction-title').textContent=phase.title;
  document.getElementById('construction-description').textContent=perLevel===3?'A cada três missões, o espaço ganha uma melhoria. Clique para entrar ou sair.':'Cada missão concluída transforma o interior. Clique no espaço para entrar ou sair.';
  document.getElementById('construction-group').textContent='Nível '+level+' de 5';
  document.getElementById('construction-addition').textContent=(insideGarage?'Interior':'Exterior')+(perLevel>1&&level<5?' · '+(count%perLevel)+'/'+perLevel+' missões para a próxima melhoria':'');
  document.getElementById('open-building').textContent=action;
  const testButton=document.getElementById('construction-next');
  if(testButton){testButton.textContent=preview?(state.completed.length===exercises.length?'Recomeçar teste':'Concluir missão de teste'):'Testar percurso';testButton.disabled=!!exploreGame;}
  const exploreButton=document.getElementById('explore-toggle');
  if(exploreButton){exploreButton.textContent=exploreGame?'Sair da exploração':'Explorar todas as fases';exploreButton.setAttribute('aria-pressed',String(!!exploreGame));exploreButton.disabled=preview||!!activeRun;}
  const track=document.getElementById('construction-timeline');
  track.innerHTML=Array.from({length:5},(_,i)=>'<span class="'+(i<level?'built':'')+(i===level-1?' active':'')+'"></span>').join('');
  track.setAttribute('aria-label','Nível '+level+' de 5');

  renderMissionEconomy();
}
function advanceConstructionPreview() {

  insideGarage=true;
  if(constructionPreview!==null && demoGame.completed.length<exercises.length){
    const mission=exercises.find(m=>!demoGame.completed.includes(m.id));
    FintechGame.begin(demoGame,mission,exercises);
    FintechGame.settle(demoGame,mission,exercises,'passed');
    renderConstruction();
    celebrateFloatingSpace();
    showToast('Missão de teste concluída. Seu percurso real não mudou.');
    return;
  }


  demoGame=FintechGame.fresh(); demoGame.balance=1500;
  constructionPreview=0;
  renderConstruction();
}

function mountTerritory() {
  const territory = document.createElement('section');
  territory.id = 'garagem'; territory.className = 'territory';
  territory.setAttribute('aria-labelledby','territory-title');
  territory.innerHTML = `<div class="territory-heading"><div><p class="section-overline">Seu primeiro produto</p><h1 id="territory-title">Do primeiro <span>if</span><br>à primeira entrega.</h1></div><p class="territory-intro">Sua fintech começa nas regras de compra. Escreva Kotlin, valide a lógica e melhore sua garagem.</p></div><div class="territory-board"><div class="map-panel garage-active"><div class="map-panel-top"><span><i class="map-location-dot"></i>Garagem</span><span class="map-coordinates">Kotlin / Setor 01</span></div><div id="city-map" class="city-map" role="group"></div></div><div class="delivery-panel"><div class="delivery-header"><span class="delivery-id">Entrega 01</span><span class="delivery-state" id="delivery-state"></span></div><h3>Regras de compra</h3><p>O primeiro bloco da sua fintech: decisões que aprovam, classificam e validam uma compra.</p><div class="delivery-count"><strong id="delivery-count"></strong><span>missões<br>concluídas</span></div><div class="delivery-track" id="delivery-track" role="progressbar" aria-label="Progresso da entrega" aria-valuemin="0" aria-valuemax="3"></div><div class="delivery-reward" id="delivery-reward"></div><a class="mission-cta" href="#bancada" id="mission-cta">Ir para a missão <span aria-hidden="true">→</span></a></div></div><nav class="mission-strip" id="mission-strip" aria-label="Missões da entrega"></nav>`;
  const bench = document.querySelector('.workspace');
  const construction = document.createElement('section');
  construction.className = 'construction-control';
  construction.setAttribute('aria-label', 'Evolução da garagem');
  construction.innerHTML = `<div class="construction-copy" aria-live="polite"><p id="construction-mode"></p><div class="construction-title-row"><h2 id="construction-title"></h2><span id="construction-group"></span></div><p id="construction-description"></p></div>${window.TRILHA_TEST_MODE === true ? '<div class="construction-actions"><button id="explore-toggle" type="button" aria-pressed="false">Explorar todas as fases</button><button id="construction-next" type="button">Testar construção</button><button id="construction-exit" type="button" hidden>Voltar ao meu progresso</button></div>' : ''}`;
  territory.querySelector('.territory-board').before(construction);
  const mapPanel = territory.querySelector('.map-panel');

  const timeline = document.createElement('div');
  timeline.className = 'construction-map-footer';
  timeline.innerHTML = '<p><strong id="construction-addition"></strong></p><div id="construction-timeline" class="construction-timeline" role="img"></div><button type="button" id="open-building">Entrar na garagem</button>';
  function toggleGarage(){
    insideGarage=!insideGarage;
    renderConstruction();
  }
  mapPanel.querySelector('#city-map').addEventListener('click',event=>{
    if(event.target.closest('.garage-toggle')){
      toggleGarage();
      mapPanel.querySelector('.garage-toggle').focus({preventScroll:true});
    }
  });
  timeline.querySelector('#open-building').addEventListener('click',toggleGarage);
  mapPanel.append(timeline);
  construction.querySelector('#construction-next')?.addEventListener('click',advanceConstructionPreview);
  construction.querySelector('#explore-toggle')?.addEventListener('click',()=>{
    if(activeRun||constructionPreview!==null)return;
    if(playgroundInstance?.getCode && mountedExerciseId) saveCode(mountedExerciseId,playgroundInstance.getCode(),editorWasExploration);
    playgroundInstance=null;
    exploreGame=exploreGame?null:FintechGame.fresh();
    exploreCode=Object.create(null);
    if(!exploreGame)current=Math.min(progress.next,exercises.length-1);
    insideGarage=false;
    renderExercise();
    showToast(exploreGame?'Exploração ativa. As missões de teste não alteram seu percurso.':'De volta ao seu percurso.');
  });
  construction.querySelector('#construction-exit')?.addEventListener('click',()=>{constructionPreview=null;demoGame=null;renderConstruction();});
  bench.before(territory);
  const heading = document.createElement('div'); heading.className = 'bench-heading';
  heading.innerHTML = '<h2>Bancada de desenvolvimento</h2><p>Fundamentos de lógica · Fácil</p>';
  bench.before(heading);
  const footer = document.createElement('footer'); footer.className = 'page-footer';
  footer.innerHTML = '<span>Trilha · Lógica aplicada, em Kotlin</span><span>O produto cresce com o que você aprende</span>';
  bench.after(footer);
}
function renderTerritory() {
  const viewState=exploreGame || progress;
  const phase=exploreGame ? phases.find(p=>current>=p.start && current<p.end) : phaseFor(progress);
  const phaseExercises=exercises.slice(phase.start,phase.end);
  const count=phaseExercises.filter(e=>viewState.completed.includes(e.id)).length;
  const complete=count===phaseExercises.length;
  renderConstruction();
  document.querySelector('.delivery-panel h3').textContent=phase.topic;
  document.querySelector('.delivery-panel > p').textContent=phase.detail;
  document.getElementById('delivery-state').textContent = complete ? 'Fase concluída' : 'Fase '+String(phases.indexOf(phase)+1).padStart(2,'0')+' · Fácil';
  document.getElementById('delivery-state').classList.toggle('complete',complete);
  document.getElementById('delivery-count').innerHTML = `${count}<span>/ ${phaseExercises.length}</span>`;
  document.getElementById('delivery-track').setAttribute('aria-valuemax',String(phaseExercises.length));
  document.getElementById('delivery-track').innerHTML = phaseExercises.map((e,i)=>`<i class="${i<count?'done':''}"></i>`).join('');
  document.getElementById('delivery-track').setAttribute('aria-valuenow',String(count));
  document.getElementById('delivery-reward').textContent = complete ? 'Torre completa. Próximas fases em planejamento.' : phase.path==='orbita'||phase.path==='ipe'||phase.path==='galpao'?'Cada três missões entregam uma melhoria no espaço.':phase.path==='sala'?'A entrega final libera o galpão.':'A entrega final libera a sala alugada.';
  document.getElementById('mission-cta').innerHTML = `${complete?'Revisar missões':'Ir para a missão'} <span aria-hidden="true">→</span>`;
  const names=phaseExercises.map(e=>e.challenge);
  document.getElementById('mission-strip').innerHTML = phaseExercises.map((e,j)=>{
    const i=j+phase.start; const done=viewState.completed.includes(e.id), locked=!exploreGame&&i>progress.next;
    return `<button class="mission-step ${i===current?'selected':''} ${done?'done':''}" type="button" data-mission="${i}" ${locked?'disabled':''} ${i===current?'aria-current="step"':''}><span class="step-number">${String(j+1).padStart(2,'0')}</span><span class="step-copy"><strong>${names[j]}</strong><small>${done?'Concluída':locked?'Conclua a missão anterior':'Disponível'}</small></span></button>`;
  }).join('');
  document.querySelectorAll('[data-mission]:not(:disabled)').forEach(button=>button.addEventListener('click',()=>{selectExercise(Number(button.dataset.mission));document.getElementById('bancada').scrollIntoView({block:'start'});}));
}

function renderMissionEconomy() {
  const run=document.getElementById('run-button');
  run.disabled=!!activeRun||!editorReady||constructionPreview!==null;
  run.textContent=activeRun?'Validando…':'Executar e validar';
  document.getElementById('reset-button').disabled=!!activeRun;
  const exploreButton=document.getElementById('explore-toggle');
  if(exploreButton)exploreButton.disabled=!!activeRun||constructionPreview!==null;
}

function readProgress() {
  return FintechGame.load(localStorage,exercises);
}
function persist() { FintechGame.save(progress,localStorage); }
function removeLegacyTestMain(code) {
  if (typeof code !== 'string') return code;
  // Migrate only the generated harness from the first prototype.
  return code.replace(/\n+fun main\(\) \{\s*val casos = listOf\([\s\S]*?val esperado = listOf\([\s\S]*?casos\.forEachIndexed \{ i, atual ->\s*println\("\$\{atual\} \| esperado: \$\{esperado\[i\]\}"\)\s*\}\s*\}\s*$/, '').trimEnd();
}
function savedCode(id, exploration=false) {
  if(exploration)return exploreCode[id];
  try {
    const all = JSON.parse(localStorage.getItem(codeKey)) || {};
    const code = removeLegacyTestMain(all[id]);
    if (code !== all[id]) { all[id] = code; localStorage.setItem(codeKey, JSON.stringify(all)); }
    return code;
  }
  catch { return undefined; }
}
function saveCode(id, code, exploration=false) {
  if(exploration){exploreCode[id]=code;return;}
  try { const all = JSON.parse(localStorage.getItem(codeKey)) || {}; all[id] = code; localStorage.setItem(codeKey, JSON.stringify(all)); }
  catch { /* Local storage may be unavailable in private browsing. */ }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function revealCurrentMission() {
  const sidebar=document.querySelector('.sidebar');
  const selected=document.querySelector('.lesson-link[aria-current="step"]');
  if(!sidebar || !selected || !sidebar.getClientRects().length || !selected.getClientRects().length) return;
  const panel=sidebar.getBoundingClientRect(), item=selected.getBoundingClientRect();
  if(item.top<panel.top) sidebar.scrollTop+=item.top-panel.top-16;
  else if(item.bottom>panel.bottom) sidebar.scrollTop+=item.bottom-panel.bottom+16;
}
function renderNav() {
  const list = document.getElementById("lesson-list");
  list.innerHTML = exercises.map((exercise, index) => {
    const phaseIndex=phases.findIndex(phase=>phase.start===index);
    const phaseNames=['Fundamentos','Listas e pagamentos','Operações da fintech','Campus Ipê','Torre Órbita'];
    const phase=phases[phaseIndex];
    const active=phase && current>=phase.start && current<phase.end;
    const group=phase ? `<div class="phase-heading ${active?'phase-heading-active':''}"><span class="phase-heading-number" aria-hidden="true">${String(phaseIndex+1).padStart(2,'0')}</span><span class="phase-heading-copy"><span class="phase-heading-label">Fase ${String(phaseIndex+1).padStart(2,'0')}${active?' · selecionada':''}</span><strong>${phaseNames[phaseIndex]}</strong></span></div>` : '';
    const complete = (exploreGame || progress).completed.includes(exercise.id);
    const locked = !exploreGame && index > progress.next;
    return group+`<button class="lesson-link ${index === current ? "current" : ""} ${complete ? "completed" : ""}" data-index="${index}" type="button" ${index === current ? 'aria-current="step"' : ''} ${locked ? "disabled" : ""}><span class="lesson-number" aria-hidden="true">${complete ? "✓" : String(index + 1).padStart(2, "0")}</span><span>${escapeHtml(exercise.title)}</span><span class="sr-only"> · missão ${index+1} de ${exercises.length}${complete?' · concluída':locked?' · bloqueada':''}</span></button>`;
  }).join("");
  list.querySelectorAll(".lesson-link:not(:disabled)").forEach(button => button.addEventListener("click", () => {
    selectExercise(Number(button.dataset.index));
    if (window.matchMedia('(max-width: 850px)').matches) setMissionMenu(false);
  }));
  document.getElementById("progress-label").textContent = `${progress.completed.length} de ${exercises.length}`;
  if (!window.matchMedia('(max-width: 850px)').matches) revealCurrentMission();
  renderTerritory();
}
function renderExercise() {
  const exercise = exercises[current];
  const exercisePhase=phases.find(phase=>current>=phase.start && current<phase.end);
  document.querySelector('.bench-heading p').textContent=exercisePhase.topic+' · Fácil';
  document.querySelector('.editor-footer > span').textContent=exploreGame?'Código temporário na exploração':'Salvo neste navegador';
  document.getElementById("lesson-title").textContent = exercise.title;
  document.getElementById("lesson-lead").textContent = exercise.lead;
  document.getElementById("lesson-copy").innerHTML = exercise.lesson;
  document.getElementById('lesson-kicker').textContent = exercise.concept;
  document.getElementById("challenge-title").textContent = exercise.challenge;
  document.getElementById("challenge-description").textContent = exercise.description;
  document.getElementById("examples").innerHTML = exercise.examples.map(([label, content]) => `<div class="example"><div class="example-label">${label}</div><pre>${escapeHtml(content)}</pre></div>`).join("");
  document.getElementById("expected-output").textContent = exercise.expected;
  document.getElementById("challenge-position").textContent = String(current + 1).padStart(2, "0");
  document.getElementById('challenge-total').textContent=String(exercises.length).padStart(2,'0');
  document.getElementById("previous-button").disabled = current === 0;
  document.getElementById('mission-small-id').textContent = `Missão ${String(current+1).padStart(2,'0')}`;
  document.getElementById("next-button").textContent = current === exercises.length - 1 ? (progress.completed.includes(exercise.id) ? 'Trilha concluída' : 'Última missão') : 'Próxima missão';
  document.getElementById("next-button").disabled = (!exploreGame && !progress.completed.includes(exercise.id)) || current === exercises.length - 1;
  document.getElementById("next-button").style.opacity = document.getElementById("next-button").disabled ? ".48" : "1";
  document.getElementById("result-panel").classList.remove("visible");
  renderNav();
  mountEditor();
}
function mountEditor() {
  const exercise = exercises[current];
  const mount = document.getElementById("playground-mount");
  if (playgroundInstance?.getCode && mountedExerciseId) saveCode(mountedExerciseId, playgroundInstance.getCode(),editorWasExploration);
  editorReady = false;
  outputObserver?.disconnect();
  const generation=++editorGeneration;
  playgroundInstance = null;
  const isExploration=!!exploreGame;
  editorWasExploration=isExploration;
  const code = savedCode(exercise.id,isExploration) || exercise.starter;
  mountedExerciseId = exercise.id;
  const testCode = exercise.tests.map(([expression, expected], i) => `    @Test fun caso${i}() {\n        val atual = ${expression}\n        assertEquals("Saída atual: $atual; saída esperada: ${expected}", ${expected}, atual)\n    }`).join("\n");
  const hiddenTests = `import org.junit.Test\nimport org.junit.Assert.assertEquals\n\nclass VerificacaoDoDesafio {\n${testCode}\n}`;
  mount.innerHTML = `<div><code class="kotlin-snippet" data-target-platform="junit" lines="true" auto-indent="true">${escapeHtml(code)}<textarea class="hidden-dependency">${escapeHtml(hiddenTests)}</textarea></code></div>`;
  if (window.KotlinPlayground) {
    window.KotlinPlayground(".kotlin-snippet", {
      onChange: changed => saveCode(exercise.id, changed,isExploration),
      onTestPassed: () => finishRun('passed',generation),
      onTestFailed: () => finishRun('failed',generation),
      getInstance: instance => { playgroundInstance = instance; editorReady = true;renderMissionEconomy(); }
    });
  } else {
    showToast("O editor Kotlin não carregou. Confira sua conexão e atualize a página.");
  }
  outputObserver=new MutationObserver(()=>{
    if(!activeRun||activeRun.generation!==generation)return;
    const text=mount.querySelector('.code-output')?.textContent.trim()||'';
    if(!text||text===activeRun.previousOutput)return;
    if(/failed to fetch|network.?error|service unavailable|bad gateway|gateway timeout|too many requests|internal server error|ERR_NETWORK|server is unavailable/i.test(text))finishRun('infrastructure',generation);
    else if(mount.querySelector('.console-icon.attention'))finishRun('compile',generation);
  });
  outputObserver.observe(mount,{childList:true,subtree:true,characterData:true});
  renderMissionEconomy();
}
function selectExercise(index) {
  if(activeRun){showToast('Aguarde a validação atual antes de trocar de missão.');return;}
  if (!exploreGame && index > progress.next) return;
  current = index;
  renderExercise();
}
function finishRun(outcome,generation) {
  if(!activeRun||activeRun.generation!==generation)return;
  const mission=exercises.find(e=>e.id===activeRun.id);
  const runState=activeRun.state, isExploration=activeRun.exploration;
  const result=FintechGame.settle(runState,mission,isExploration?[mission]:exercises,outcome==='passed'?'passed':outcome==='infrastructure'?'infrastructure':'failed');
  clearTimeout(runTimer);activeRun=null;
  if(!isExploration)try {persist();} catch {showToast('O navegador não conseguiu salvar. Mantenha esta página aberta.');}
  renderNav();renderMissionEconomy();
  if(outcome==='infrastructure') {
    document.getElementById('result-title').textContent='Serviço indisponível';
    document.getElementById('result-count').textContent='Tente novamente';
    document.getElementById('actual-output').textContent='Não foi possível obter a execução. Tente novamente.';
    // Discard late callbacks from the request that could not be confirmed.
    mountEditor();
    return;
  }
  markResult(outcome==='passed',outcome==='compile');
  if(outcome==='passed')celebrateFloatingSpace();
  document.getElementById('next-button').disabled=(!isExploration&&!progress.completed.includes(mission.id))||current===exercises.length-1;
  document.getElementById('next-button').style.opacity=document.getElementById('next-button').disabled?'.48':'1';
  if(result.first) {
    if(current===exercises.length-1)document.getElementById('next-button').textContent='Torre completa';
    showToast(isExploration?'Missão aprovada na exploração. Seu percurso real não mudou.':`${current===exercises.length-1?'Torre completa':'Missão concluída'}. ${current===exercises.length-1?'Você chegou ao nível 5 da torre.':current===3?'A sala alugada foi desbloqueada.':current===7?'O galpão foi desbloqueado.':current===19?'O Campus Ipê foi desbloqueado.':current===31?'A Torre Órbita foi desbloqueada.':'Seu percurso avançou.'}`);
  }
}
function markResult(passed,compile=false) {
  const exercise = exercises[current];
  const generation=editorGeneration;
  const panel = document.getElementById("result-panel");
  const dot = document.getElementById("result-dot");
  panel.classList.add("visible");
  dot.className = `result-status-dot ${passed ? "pass" : "fail"}`;
  document.getElementById("result-title").textContent = passed ? "Todos os testes passaram" : compile?'O código não compilou':"Os testes não passaram";
  document.getElementById("result-count").textContent = passed ? "Casos aprovados" : "Revise a saída atual";
  setTimeout(() => {
    if(generation!==editorGeneration)return;
    const text=document.querySelector('#playground-mount .code-output')?.textContent||'';
    const values=exercise.tests.map(([,expected],i)=>{
      if(text.includes(`Passed: caso${i}`))return expected;
      const match=text.match(new RegExp(`caso${i}:.*?Saída atual: (true|false|-?\\d+)`));
      return match?match[1]:'Sem saída';
    });
    document.getElementById('actual-output').textContent=passed?exercise.expected:compile?'Sem saída: o código não compilou.':values.join('\n');
  },100);
}
function showToast(message) {
  const toast = document.getElementById("toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function runSolution() {
  if(activeRun||constructionPreview!==null||!editorReady||!playgroundInstance?.execute)return;
  const mission=exercises[current];
  const state=exploreGame || progress, isExploration=!!exploreGame;
  if(playgroundInstance.getCode)saveCode(mission.id,playgroundInstance.getCode(),isExploration);
  try {FintechGame.begin(state,mission,isExploration?[mission]:exercises);if(!isExploration)persist();}
  catch(error){if(state.pending)FintechGame.settle(state,mission,isExploration?[mission]:exercises,'infrastructure');showToast('Não foi possível iniciar a validação. Confira o armazenamento do navegador.');return;}
  document.querySelector('#playground-mount .code-output')?.replaceChildren();
  activeRun={id:mission.id,generation:editorGeneration,previousOutput:'',state,exploration:isExploration};
  document.getElementById('result-panel').classList.add('visible');
  document.getElementById('result-title').textContent='Executando testes…';
  document.getElementById('result-dot').className='result-status-dot';
  document.getElementById('result-count').textContent='Aguardando resultado';
  document.getElementById('actual-output').textContent='Aguardando execução…';
  renderMissionEconomy();
  const generation=editorGeneration;
  runTimer=setTimeout(()=>finishRun('infrastructure',generation),60000);
  try {const result=playgroundInstance.execute();if(result?.catch)result.catch(()=>finishRun('infrastructure',generation));}
  catch {finishRun('infrastructure',generation);}
}
document.getElementById('run-button').addEventListener('click',runSolution);
document.querySelector('.editor-panel').addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&['F9','Enter','r','R'].includes(event.key)) {event.preventDefault();event.stopImmediatePropagation();runSolution();}
},true);
document.getElementById("previous-button").addEventListener("click", () => selectExercise(Math.max(0, current - 1)));
document.getElementById("next-button").addEventListener("click", () => { if ((exploreGame||progress.completed.includes(exercises[current].id)) && current < exercises.length - 1) selectExercise(current + 1); });
document.getElementById("reset-button").addEventListener("click", () => {
  playgroundInstance = null;
  if(exploreGame)delete exploreCode[exercises[current].id];else {const all = JSON.parse(localStorage.getItem(codeKey) || "{}"); delete all[exercises[current].id]; localStorage.setItem(codeKey, JSON.stringify(all));} mountEditor(); showToast("Código inicial restaurado.");
});
function toggleExpanded(force) {
  const panel = document.querySelector('.editor-panel');
  const expanded = force === undefined ? panel.classList.toggle('expanded') : panel.classList.toggle('expanded', force);
  document.body.classList.toggle('editor-expanded', expanded);
  const button = document.getElementById('expand-button');
  button.setAttribute('aria-label', expanded ? 'Recolher editor' : 'Expandir editor');
  button.setAttribute('aria-pressed', String(expanded));
  button.title = expanded ? 'Recolher editor (Esc)' : 'Expandir editor';
  requestAnimationFrame(() => playgroundInstance?.codemirror?.refresh());
}
document.getElementById('expand-button').addEventListener('click', () => toggleExpanded());
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  toggleExpanded(false);
  if (document.body.classList.contains('mission-menu-open')) {
    setMissionMenu(false);
    missionMenuToggle.focus();
  }
});
document.querySelector('.help-button').addEventListener('click', () => showToast('Complete a função e execute os testes. Passe em todos para avançar. Use Esc para sair do editor expandido.'));
const courseToggle = document.querySelector('.nav-course');
const missionMenuToggle = document.querySelector('.mission-menu-toggle');
function setMissionMenu(open) {
  document.body.classList.toggle('mission-menu-open',open);
  missionMenuToggle.setAttribute('aria-expanded',String(open));
  missionMenuToggle.textContent=open?'Fechar missões':'Missões';
  if(open) revealCurrentMission();
}
missionMenuToggle.addEventListener('click',()=>setMissionMenu(!document.body.classList.contains('mission-menu-open')));
courseToggle.setAttribute('aria-expanded', 'true');
courseToggle.setAttribute('aria-controls', 'lesson-list');
courseToggle.addEventListener('click', () => {
  const list = document.getElementById('lesson-list');
  list.hidden = !list.hidden;
  courseToggle.setAttribute('aria-expanded', String(!list.hidden));
  document.querySelector('.nav-chevron').textContent = list.hidden ? '+' : '−';
});
mountTerritory();
mountFloatingSpace();
renderExercise();

