function officeIllustration(state, view='floor', phase=0) {
  const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const plant=(x,y)=>r(x+2,y+7,8,6,'#b2946c')+r(x+5,y,3,10,'#749e76')+r(x,y+3,7,4,'#91b58b')+r(x+7,y+1,5,4,'#5e8c6e');
  const staff=(x,y)=>r(x+2,y,7,6,'#c4a282')+r(x+2,y,7,2,'#303b46')+r(x,y+6,11,9,'#8eafb5')+r(x+2,y+15,3,6,'#24313d')+r(x+7,y+15,3,6,'#24313d');
  if(view==='building') {
    let floors='';
    for(let i=0;i<3;i++) {
      const y=36+i*52, open=i===2;
      floors+=r(89,y,223,47,open?'#758b85':'#354653')+r(96,y+7,208,33,open?'#b0b4a1':'#253642')+r(87,y+43,228,5,'#c0ba9d');
      floors+=`<text x="104" y="${y+22}" font-size="8" fill="${open?'#283d42':'#9baebe'}" font-family="monospace">${open?'ANDAR 01 / ESCRITÓRIO':'EXPANSÃO FUTURA'}</text>`;
      if(open)floors+=r(221,y+19,42,4,'#8a7252')+r(229,y+7,21,12,'#344c5a')+r(232,y+9,15,7,'#a6c4bf')+staff(276,y+20);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" shape-rendering="crispEdges" aria-hidden="true">${r(69,191,262,8,'#192d3b')}${r(81,25,239,169,'#526b74')}${r(78,20,245,7,'#edce68')}${floors}${r(294,27,7,146,'#5b757b')}<text x="90" y="214" class="map-label">CORTE DO PRÉDIO / SOMENTE O ANDAR 01 ESTÁ DISPONÍVEL</text></svg>`;
  }
  const p={...state.purchases,...state.equipped}, count=state.completed.length;
  let objects=r(71,65,114,5,'#7b8e93')+r(71,70,114,41,'#a6c4c4')+r(75,74,48,32,'#719ba9')+r(129,74,50,32,'#86afba')+r(123,70,5,41,'#e0d4ad');
  // Fixed furniture anchors; purchases replace the model in the same position.
  objects+=r(89,132,103,11,'#a3835a')+r(93,143,7,24,'#675e4c')+r(181,143,7,24,'#675e4c');
  if(count>=1) {
    const tier=p.chair??-1;
    const color=tier<0?'#718388':tier===0?'#94a6a2':tier===1?'#8fa6bc':'#d0b86f';
    objects+=r(124,156,26,8,color)+r(125,168,24,22,color)+r(127,164,20,10,'#2c4148')+r(135,189,4,9,'#263c43')+r(126,196,22,3,'#78908d');
    if(tier>=1)objects+=r(120,172,4,10,color)+r(151,172,4,10,color);
    objects+=staff(164,166);
  }
  if((p.computer??-1)>=0) {
    objects+=r(124,109,32,22,'#283e4b')+r(127,112,26,15,p.computer>=1?'#a5cabc':'#87b3bd')+r(137,131,5,6,'#334c53')+r(130,137,19,2,'#354e56');
    if(p.computer>=2)objects+=r(157,109,27,22,'#283e4b')+r(160,112,21,15,'#a5cabc');
  }
  if((p.desk??-1)>=0)objects+=plant(97,120);
  if((p.desk??-1)>=1)objects+=r(171,114,3,17,'#d5c388')+r(165,112,12,4,'#edce68');
  if((p.desk??-1)>=2)objects+=r(109,127,11,4,'#b88a6c');
  if((p.lounge??-1)>=0) {
    const color=p.lounge===0?'#9c8764':p.lounge===1?'#89a2a1':'#b5a479';
    objects+=r(246,151,65,11,color)+r(246,166,65,14,color)+r(241,158,8,22,color)+r(309,158,8,22,color);
    if(p.lounge>=2)objects+=r(263,187,32,5,'#aa9372')+plant(321,165);
  } else objects+=`<path d="M244 151h71v32h-71Z" fill="none" stroke="#71878d" stroke-dasharray="3 4"/>`;
  if(count>=2)objects+=r(254,69,47,25,'#334e59')+r(258,73,39,17,'#9bbdb5');
  if(count>=3)objects+=plant(315,91)+r(214,131,27,4,'#c1bda0');
  if(count>=4)objects+=r(219,127,4,48,'#adb7a0')+staff(278,119);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" shape-rendering="crispEdges" aria-hidden="true">${r(46,50,309,156,'#102330')}${r(41,41,309,159,'#667d7d')}${r(49,49,293,142,'#bdbea9')}${r(49,49,293,66,'#819a96')}${r(49,115,293,76,'#aaa98f')}<path d="M49 135h293M49 157h293M49 178h293m-255-63v76m48-76v76m48-76v76m48-76v76m48-76v76" stroke="#969c86" stroke-width="1"/>${objects}<text x="53" y="216" class="map-label">ANDAR 01 / POSIÇÕES FIXAS / ${count} MISSÕES CONCLUÍDAS</text></svg>`;
}
