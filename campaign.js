// Cada fase entrega um edifício diferente; conteúdo futuro ainda em planejamento.
const buildingPhases = [
  { name: 'Sede de operações', group: 'Edifício 1', detail: 'Esta fase constrói sede de operações. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Sede de operações entregue' },
  { name: 'Centro de dados', group: 'Edifício 2', detail: 'Esta fase constrói centro de dados. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Centro de dados entregue' },
  { name: 'Ateliê de cartões', group: 'Edifício 3', detail: 'Esta fase constrói ateliê de cartões. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Ateliê de cartões entregue' },
  { name: 'Observatório de inovação', group: 'Edifício 4', detail: 'Esta fase constrói observatório de inovação. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Observatório de inovação entregue' },
  { name: 'Cafeteria', group: 'Edifício 5', detail: 'Esta fase constrói cafeteria. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Cafeteria entregue' },
  { name: 'Estufa e jardins', group: 'Edifício 6', detail: 'Esta fase constrói estufa e jardins. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Estufa e jardins entregue' },
  { name: 'Terminal de mobilidade', group: 'Edifício 7', detail: 'Esta fase constrói terminal de mobilidade. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Terminal de mobilidade entregue' },
  { name: 'Oficina de produtos', group: 'Edifício 8', detail: 'Esta fase constrói oficina de produtos. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Oficina de produtos entregue' },
  { name: 'Academia', group: 'Edifício 9', detail: 'Esta fase constrói academia. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Academia entregue' },
  { name: 'Portaria', group: 'Edifício 10', detail: 'Esta fase constrói portaria. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Portaria entregue' },
  { name: 'Casa de máquinas', group: 'Edifício 11', detail: 'Esta fase constrói casa de máquinas. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Casa de máquinas entregue' },
  { name: 'Reservatório', group: 'Edifício 12', detail: 'Esta fase constrói reservatório. As missões fazem pequenas melhorias; a entrega final conclui este edifício e abre a próxima obra.', addition: 'Reservatório entregue' }
];

function campaignIllustration(phase, foundationProgress = 0) {
  const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const tree=(x,y)=>r(x+4,y+12,3,7,'#866c51')+r(x+1,y+5,9,10,'#506d63')+r(x+3,y+1,5,13,'#6d9078')+r(x,y+9,11,4,'#506d63');
  const crate=(x,y)=>r(x,y,10,9,'#af8b55')+r(x+1,y+1,8,1,'#e3bb71')+r(x+4,y+2,1,6,'#785d3e');
  const building=(x,base,w,h,color)=>r(x+4,base-h+4,w,h,'#182833')+r(x,base-h,w,h,'#566e72')+r(x,base-h,w-6,h,'#9aa59e')+r(x-3,base-h-4,w+6,5,color);
  const worker=(x,y)=>r(x,y,4,3,'#edce68')+r(x,y+3,4,5,'#a2bdc5')+r(x,y+8,1,3,'#1a2a35')+r(x+3,y+8,1,3,'#1a2a35');
  let main='',windows='',annexes='',extras='';
  const baseY=158, x=157, w=72;
  if (phase===0) {
    main=`<path d="M154 118h80v48h-80Z" fill="#35434a" stroke="#baa875" stroke-dasharray="4 4"/>`;
    for(let i=0;i<foundationProgress;i++)main+=r(161+i*22,127,14,22,'#897859')+r(163+i*22,129,10,18,'#24333d');
    main+=r(167,113,2,12,'#c2ab78')+r(167,113,20,8,'#dabd69');
  } else if(phase===1) {
    main=r(153,123,82,40,'#697c7d')+r(157,126,74,33,'#a6aba0')+r(164,132,60,21,'#3e535a');
    for(let i=0;i<4;i++)main+=r(159+i*21,125,5,35,'#c6c9b7');
  } else if(phase===2) {
    main=r(153,151,82,12,'#89968e');
    for(let i=0;i<4;i++)main+=r(158+i*22,101,5,53,'#bac0ae');
    main+=r(154,99,80,5,'#d6c8a1')+r(154,124,80,4,'#b9bdaa');
    extras+=`<path d="M149 102v56m88-56v56m-88-42h88m-88 24h88m-88-38 88 56m-88 0 88-56" stroke="#c6a969" stroke-width="1" fill="none"/>`;
  } else {
    const height=phase===3?28:phase===4?62:94;
    main=building(x,baseY,w,height,'#e3c064');
    if(phase>=4)for(let row=0;row<(phase===4?3:5);row++) {
      windows+=r(x,baseY-height+11+row*16,w-6,3,'#737f79');
      for(let col=0;col<5;col++)windows+=r(x+6+col*12,baseY-height+5+row*16,7,8,phase>=8?'#efdc98':phase>=7?'#a1c8cd':'#344b56');
    }
    main+=windows+r(184,143,17,15,'#29454f')+r(184,143,2,15,'#8bafb0')+r(180,158,25,3,'#c2bea5');
    if(phase>=5)main+=r(164,baseY-height-9,55,6,'#c9bda0')+r(174,baseY-height-13,28,4,'#9aab9f');
    if(phase>=7)main+=r(179,138,31,4,'#edce68')+r(175,158,35,3,'#ceccba')+r(173,161,39,2,'#abb4a8');
    if(phase>=8)main+=r(211,baseY-height-37,2,24,'#d1c9a6')+r(213,baseY-height-37,16,10,'#a5d1a6');
  }
  if(phase>=6) {
    extras+=r(242,133,17,18,'#687c7f')+r(244,132,13,3,'#a7b9b1')+r(245,138,10,2,'#243b44')+r(245,143,10,2,'#243b44')+r(231,150,11,3,'#b3b38c');
    if(phase>=7)extras+=r(174,46,13,5,'#657e84')+r(175,45,11,2,'#9faea9');
  }
  if(phase>=9) {
    annexes+=building(65,105,37,39,'#819c9e');
    for(let i=0;i<3;i++)annexes+=r(70+i*10,77,6,18,'#2a404e')+r(71+i*10,80,4,2,'#accfb0')+r(71+i*10,87,4,2,'#accfb0');
    annexes+=r(69,61,27,3,'#adc6bd');
  } else annexes+=`<path d="M61 76h43v32H61Z" fill="#293a46" stroke="#627583" stroke-dasharray="3 4"/>`;
  if(phase>=10) {
    annexes+=building(271,94,39,47,'#d4bd7b');
    for(let row=0;row<3;row++)for(let col=0;col<3;col++)annexes+=r(277+col*9,55+row*11,5,6,'#b0d0cf');
    annexes+=r(289,24,2,18,'#a9b8ad')+r(285,29,10,2,'#a9b8ad');
    extras+=`<path d="M100 114h58m70 9h38V99" fill="none" stroke="#c4bd79" stroke-width="2" stroke-dasharray="4 3"/>`;
  } else annexes+=`<path d="M265 57h49v40h-49Z" fill="#293a46" stroke="#627583" stroke-dasharray="3 4"/>`;
  if(phase<8&&phase>0)extras+=`<path d="M238 40h4v115h-4ZM214 40h61v5h-61Z" fill="#d7b558"/><path d="m239 50 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6" fill="none" stroke="#8c753d"/>${r(267,45,1,24,'#9daaad')}${r(264,69,7,3,'#d7b558')}`;
  if(phase<8)extras+=crate(132,155)+crate(121,157)+crate(132,145)+worker(147,167)+worker(222,169);
  if(phase===0&&foundationProgress>=1)extras+=r(91,141,17,5,'#d4be83')+r(93,146,2,9,'#667878')+r(104,146,2,9,'#667878');
  if(phase===0&&foundationProgress>=2)extras+=r(274,136,25,15,'#78978d')+r(277,139,19,6,'#b4c9ac');
  if(phase===0&&foundationProgress>=3)extras+=r(256,160,12,13,'#baa77e')+tree(258,148);
  if(phase>=8)extras+=r(132,151,16,3,'#b9ad84')+r(134,154,2,4,'#21323b')+r(144,154,2,4,'#21323b')+tree(124,139)+tree(266,152)+worker(200,174);
  if(phase===11)extras+=`<path d="M111 167h58m56 0h54" stroke="#a9c1b5" stroke-width="3"/>`+r(275,139,38,22,'#738b7f')+r(278,142,32,16,'#547364')+tree(282,139)+tree(297,143)+r(183,178,25,5,'#bdba99')+r(188,173,15,5,'#7cabb6');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" shape-rendering="crispEdges" aria-hidden="true"><path d="M36 66h32V50h48V34h180v16h40v16h28v104h-28v16h-40v18H108v-16H64v-16H36Z" fill="#101b26" transform="translate(0 8)"/><path d="M36 66h32V50h48V34h180v16h40v16h28v104h-28v16h-40v18H108v-16H64v-16H36Z" fill="#344552"/><path d="M44 70h32V56h44V40h172v16h36v16h28v92h-28v16h-36v16H112v-16H72v-16H44Z" fill="#3c4f5a"/><path d="M110 58h14v56h34v16h-34v43h-14v-43H60v-16h50Zm119 56h91v16h-91Z" fill="#26333f"/><path d="M117 64v44m-51 14h40m18 0h28m88 0h73m-196 16v29" stroke="#84908e" stroke-width="1" stroke-dasharray="5 6"/>${annexes}${main}${tree(44,96)}${tree(77,153)}${tree(87,160)}${tree(325,84)}${tree(334,127)}${tree(306,168)}${tree(138,48)}${extras}<text x="152" y="190" class="map-label map-label-primary">01 / SEDE DE OPERAÇÕES</text><text x="58" y="60" class="map-label map-label-muted">02 / DADOS</text><text x="263" y="40" class="map-label map-label-muted">03 / PRODUTOS</text></svg>`;
}

