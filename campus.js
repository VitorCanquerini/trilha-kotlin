// Campus scenery is not a catalog of unlocked lessons. Only the central construction
// is coupled to learning progress; all other buildings establish the game's world.
const CampusView={
  light:'day',zoom:1,x:0,y:0,moving:!matchMedia('(prefers-reduced-motion: reduce)').matches,
  draw(phase,progress=0,preview=false){
    const completedCount=preview?phase+1:phase;
    phase=11; // Completed headquarters model; visibility is controlled per building below.
    const night=this.light==='night',dusk=this.light==='dusk';
    const c=night?{grass:'#345950',pave:'#667d80',road:'#253c50',front:'#607d8b',side:'#344e64',roof:'#81999b',glass:'#426c82',tree:'#416f5b',top:'#638975'}:dusk?{grass:'#8c9970',pave:'#d9ba91',road:'#4e5863',front:'#d8b58b',side:'#8b8890',roof:'#efd0a2',glass:'#b1c0c4',tree:'#648063',top:'#aaa976'}:{grass:'#8fab7b',pave:'#d9d2b5',road:'#52616a',front:'#dbdbc1',side:'#91aaa7',roof:'#eee4c7',glass:'#8ebbc7',tree:'#538366',top:'#87aa76'};
    const P=(u,v,z=0)=>[Math.round(550+(u-v)*24),Math.round(135+(u+v)*12-z)];
    const poly=(a,color)=>'<polygon points="'+a.map(p=>p.join(',')).join(' ')+'" fill="'+color+'"/>';
    const plane=(u,v,w,d,z,color)=>poly([P(u,v,z),P(u+w,v,z),P(u+w,v+d,z),P(u,v+d,z)],color);
    const box=(u,v,w,d,h,color=c.roof,z=0)=>poly([P(u,v+d,z),P(u+w,v+d,z),P(u+w,v+d,z+h),P(u,v+d,z+h)],c.front)+poly([P(u+w,v,z),P(u+w,v+d,z),P(u+w,v+d,z+h),P(u+w,v,z+h)],c.side)+plane(u,v,w,d,z+h,color);
    const line=(a,b,color,width=2)=>'<path d="M'+a.join(',')+'L'+b.join(',')+'" stroke="'+color+'" stroke-width="'+width+'" fill="none"/>';
    const ellipse=(u,v,z,rx,ry,color)=>{const p=P(u,v,z);return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'"/>';};
    const text=(u,v,z,s,color='#e7e2c3',size=10)=>{const p=P(u,v,z);return '<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'" font-family="monospace">'+s+'</text>';};
    const tree=(u,v)=>box(u+.4,v+.4,.18,.18,10,'#a18b64')+box(u,v,1,1,13,c.tree,10)+box(u+.2,v+.2,.6,.6,9,c.top,23);
    const person=(u,v,color)=>{const p=P(u,v);return '<path d="M'+p[0]+' '+p[1]+'v-7m-2 10v-4m4 4v-4" stroke="'+color+'" stroke-width="3"/><rect x="'+(p[0]-2)+'" y="'+(p[1]-12)+'" width="4" height="4" fill="#c7a17d"/>';};
    function windows(u,v,w,d,h){
      let out='';
      for(let row=0;row<Math.floor(h/18);row++)for(let col=0;col<Math.floor(w*2);col++){
        const x=u+.15+col*.5,z=9+row*18,lit=(night&&(row+col)%3!==0)||(dusk&&(row+col)%4===0);
        out+=poly([P(x,v+d+.01,z),P(x+.3,v+d+.01,z),P(x+.3,v+d+.01,z+9),P(x,v+d+.01,z+9)],lit?'#f2d995':c.glass);
      }
      for(let row=0;row<Math.floor(h/18);row++)for(let col=0;col<Math.floor(d*2);col++){
        const y=v+.15+col*.5,z=9+row*18;
        out+=poly([P(u+w+.01,y,z),P(u+w+.01,y+.3,z),P(u+w+.01,y+.3,z+9),P(u+w+.01,y,z+9)],night&&(row+col)%2?'#ead69b':c.glass);
      }return out;
    }
    const bench=(u,v)=>box(u,v,1,.3,4,'#bd9d70',3)+box(u,v+.25,1,.07,5,'#cdb17a',7);
    let ground=box(-.5,-.5,20,20,10,c.grass,-10),objects=[];
    ground+=plane(0,15.8,18.8,1.8,.2,c.road)+plane(16.8,.3,1.8,17,.2,c.road)+plane(0,15.1,16.8,.45,.3,'#79a395');
    for(let a=0;a<19;a+=.85)ground+=plane(a,16.65,.4,.07,.4,'#d1d1b8');
    for(let a=1;a<16;a+=.85)ground+=plane(17.65,a,.07,.4,.4,'#d1d1b8');
    ground+=plane(4.7,0,.8,15,.3,c.pave)+plane(.3,5.1,16,.8,.3,c.pave)+plane(.3,10,16,.75,.3,c.pave)+plane(10.7,.4,.8,15,.3,c.pave)+plane(5.4,9.5,5.3,3.4,.3,c.pave);
    for(let i=0;i<8;i++)ground+=plane(8+i*.2,15.85,.1,1.65,.5,'#e0deca');
    const add=(depth,html)=>objects.push({depth,html});
    const addBuilding=(id,depth,html,u,v,w,d)=>{
      let model=html;
      if(id>=completedCount){
        const active=id===completedCount;
        model=plane(u,v,w,d,.5,active?'#8d805e':c.grass);
        const corners=[P(u,v,1),P(u+w,v,1),P(u+w,v+d,1),P(u,v+d,1),P(u,v,1)];
        model+='<polyline points="'+corners.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+(active?'#edce68':c.side)+'" stroke-width="2" stroke-dasharray="5 5"/>';
        if(active){
          const step=preview?0:Math.min(progress,3);
          for(let i=0;i<step;i++)model+=box(u+.15+i*w/3,v+.15,.18,d-.3,8+step*12,'#d1bd87');
          model+=text(u+w/2,v+d/2,5,step?'EM OBRA':'PRÓXIMA OBRA','#f3d68a');
          if(step>=2)model+=box(u+w+.2,v,.12,.12,74,'#d5b65c')+box(u+w-1,v,2,.12,4,'#edce68',72);
        }
      }
      add(depth,'<g data-campus-building="'+id+'" data-built="'+(id<completedCount)+'">'+model+'</g>');
    };
    // The data works: three industrial silos, exposed ducts, a turbine hall.
    let data=box(1,1,3,3,34,'#79b8b1')+windows(1,1,3,3,34);
    for(let i=0;i<3;i++){const u=1.4+i*.95,v=2.2;data+=box(u,v,.65,.8,42,'#81b4b2',34)+ellipse(u+.32,v+.4,80,13,7,'#bfd5bd')+ellipse(u+.32,v+.4,81,8,4,c.side);}
    data+=box(.7,1.5,.3,2,9,'#dcba6e',12)+box(1.3,1.2,1,.55,12,c.glass,34)+text(2.4,4.1,24,'DADOS',night?'#e0dba4':'#2b5559');
    addBuilding(1,8,data,1,1,3,3);
    // Observatory: stepped pedestal, large geodesic-like dome and satellite dish.
    let observ=box(6.2,.8,2.6,2.6,35,'#bdab86')+box(6.5,1.1,2,2,17,c.glass,35);
    const dome=P(7.5,2.1,53);observ+='<path d="M'+(dome[0]-32)+' '+dome[1]+'Q'+dome[0]+' '+(dome[1]-58)+' '+(dome[0]+32)+' '+dome[1]+'Z" fill="'+(night?'#87afbc':'#c4d9d1')+'"/>';
    observ+=line([dome[0],dome[1]],[dome[0],dome[1]-29],c.side)+line([dome[0]-25,dome[1]-6],[dome[0]+25,dome[1]-6],c.side)+box(8.2,1,.12,.12,28,'#d9be77',38)+text(7.5,3.5,20,'LAB');
    addBuilding(3,11.4,observ,6.2,.8,2.6,2.6);
    // Card atelier: three offset card-shaped volumes, chip and magnetic stripe.
    let cards=box(12,.8,3.5,3.2,28,'#d89a7c');
    for(let i=0;i<3;i++)cards+=box(12+i*.18,1+i*.12,3.1,2.7,7,['#cc987f','#a6c4ba','#edcf81'][i],28+i*14)+plane(12.4+i*.18,1.5+i*.12,.55,.55,36+i*14,'#b39a5f')+plane(12.1+i*.18,2.8+i*.12,2.9,.2,36+i*14,c.side);
    cards+=text(13.7,4.3,17,'CARTÕES',night?'#f5d996':'#624734');
    addBuilding(2,19,cards,12,.8,3.5,3.2);
    // Coffee house: tiny warm building, striped awning and oversized roof mug.
    let cafe=box(.8,6.7,2.5,2.1,24,'#ae7456')+windows(.8,6.7,2.5,2.1,18);
    for(let i=0;i<8;i++)cafe+=box(.65+i*.35,8.7,.35,.8,2,i%2?'#e5d5b1':'#bc7c5b',18);
    cafe+=box(1.5,7.2,.9,.9,18,'#eadbb9',24)+ellipse(1.95,7.65,43,16,8,'#ede0bd')+ellipse(1.95,7.65,44,11,5,'#73523f')+box(2.4,7.4,.35,.5,9,'#d5c4a0',29)+bench(.7,9.2)+person(2.8,9.4,'#d7bb8c');
    addBuilding(4,12,cafe,.8,6.7,2.5,2.1);
    // Greenhouse: a transparent pitched roof, raised beds and water tank.
    let greenhouse=box(.8,11.4,3.4,2.3,19,c.glass);
    greenhouse+=poly([P(.8,11.4,19),P(4.2,11.4,19),P(4.2,12.55,37),P(.8,12.55,37)],night?'#6ca39e':'#b2d4c6')+poly([P(.8,12.55,37),P(4.2,12.55,37),P(4.2,13.7,19),P(.8,13.7,19)],night?'#477e7c':'#87b9b4');
    for(let i=0;i<6;i++)greenhouse+=line(P(1+i*.55,11.4,19),P(1+i*.55,12.55,37),'#e0d5ab',2)+line(P(1+i*.55,12.55,37),P(1+i*.55,13.7,19),'#d0cbb0',2);
    greenhouse+=box(.8,14,3.3,.5,4,c.tree)+text(2.5,13.9,6,'ESTUFA');
    addBuilding(5,18,greenhouse,.8,11.4,3.4,2.3);
    // Main learning construction: each phase changes the core, not the rest of the city.
    let hq='';const u=6,v=6,w=4,d=3;
    if(phase===0){hq=plane(u,v,w,d,.5,'#8e805f');for(let i=0;i<Math.min(progress,3);i++)hq+=box(u+.25+i*1.2,v+.3,.7,2.4,4,c.side);hq+=text(8,8.7,5,'SUA OBRA','#f6d77e');}
    else if(phase===1){hq=box(u,v,w,d,8,'#d9c9a1');for(let i=0;i<4;i++)hq+=box(u+.2+i,v+.2,.18,2.6,5,'#eee2b9',8);}
    else if(phase===2){for(let i=0;i<5;i++)hq+=box(u+i*.9,v,.2,3,55,'#d6c5a0');hq+=box(u,v,4,3,5,'#edce68',54);}
    else{
      const h=phase===3?38:phase===4?72:110;
      hq=box(u,v,w,d,h,'#d8bd75')+windows(u,v,w,d,h)+box(u-.2,v-.2,4.4,3.4,5,'#edce68',h);
      if(phase>=5)hq+=box(6.4,6.4,3.2,2.2,5,c.grass,h+5)+box(7,6.8,.8,.7,8,c.tree,h+10);
      if(phase>=6)hq+=box(9.5,6.2,.5,2,10,c.glass,h+5)+box(10.1,6,.5,.8,24,'#8fb0ac')+box(10,6.3,.3,.3,38,c.side);
      // Monumental gateway and roof beacon distinguish the headquarters silhouette.
      if(phase>=7)hq+=box(6.5,9.1,.35,1,38,'#edce68')+box(9.1,9.1,.35,1,38,'#edce68')+box(6.5,9.1,2.95,1,7,'#edce68',36);
      if(phase>=8)hq+=box(8.7,6.4,.3,.3,29,'#edce68',h+5)+text(8,9.1,65,'TRILHA',night?'#f9db83':'#3b574f',12);
      if(phase>=9)hq+=box(5.2,6.6,.65,2.2,32,'#84b8b2')+windows(5.2,6.6,.65,2.2,30);
      if(phase>=10)hq+=box(9.8,6.8,2.2,.6,4,c.glass,26)+box(10.5,6.8,.13,.6,26,c.side);
      if(phase>=11)hq+=box(6.2,9.8,3.4,.6,5,'#d4bf84')+box(7.5,10,.6,.6,17,'#edce68',5);
    }
    if(phase<8){hq+=box(10.2,5.6,.18,.18,120,'#d9b85e')+box(8.2,5.5,4,.2,4,'#edce68',118)+line(P(11.5,5.5,118),P(11.5,5.5,74),'#a7afb1',1);for(let i=0;i<4;i++)hq+=box(5.5,6+i*.8,.1,.6,12,i%2?'#edce68':'#46545b');}
    addBuilding(0,19.4,hq,6,6,4,3);
    // Mobility depot: open columns, solar saw-tooth canopy, bicycle docks.
    let depot='';for(let i=0;i<4;i++)depot+=box(12+i*.9,6,.12,2.2,27,c.side);
    depot+=box(11.8,5.8,3.4,2.6,4,'#b3c4c1',27);
    for(let i=0;i<3;i++)depot+=box(12+i,6,.75,2.1,3,'#467785',32);
    for(let i=0;i<5;i++){const p=P(12+i*.55,8.8);depot+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="none" stroke="#c9b67e" stroke-width="2"/>';}
    depot+=text(13.3,8.4,16,'MOBILIDADE');addBuilding(6,24,depot,11.8,5.8,3.4,2.6);
    // Workshop: saw-tooth roof, roll-up doors, delivery yard and crates.
    let workshop=box(12,10.5,3.6,2.8,28,'#b98667')+windows(12,10.5,3.6,2.8,20);
    for(let i=0;i<4;i++)workshop+=poly([P(12+i*.9,10.5,28),P(12+i*.9+.85,10.5,42),P(12+i*.9+.85,13.3,42),P(12+i*.9,13.3,28)],i%2?c.glass:c.roof);
    for(let i=0;i<5;i++)workshop+=box(12.3+i*.55,13.7,.4,.4,6,'#bfa474');
    workshop+=person(14.9,14.4,'#e8c66d')+person(13.6,14.2,'#9dc0bf')+text(13.8,13.4,17,'OFICINA');addBuilding(7,29,workshop,12,10.5,3.6,2.8);
    // Library / academy: stair-like terraces and oversized book spines.
    let library=box(6.3,13,3,2,24,'#d5b17c')+box(6.3,13,2.7,1.5,13,c.pave,24)+box(6.3,13,2.3,1,10,c.grass,37);
    for(let i=0;i<6;i++)library+=box(6.5+i*.35,14.6,.23,.15,17,['#bd806c','#7d9fa7','#c2ab72'][i%3],6);
    library+=text(7.7,15.1,8,'ACADEMIA');addBuilding(8,25,library,6.3,13,3,2);
    // Amphitheater: a genuinely open, circular-ish civic space.
    let theater='';for(let i=0;i<4;i++)theater+=box(.5+i*.2,9.1+i*.2,3-i*.4,1.5-i*.25,4,'#c8b695',i*4);
    add(17,theater);
    // Central plaza: fountain, pennants, seating, planters and sculpture.
    let plaza=box(6.5,10.6,2,1.3,5,c.roof)+plane(6.65,10.75,1.7,1,5.2,night?'#5da2b6':'#8cc7cc')+box(7.35,11.15,.25,.25,19,'#a1c5bd',5);
    plaza+=bench(5.5,12)+bench(9.3,11.4)+person(8.5,12,'#be9b75')+tree(10,12.5);
    for(let i=0;i<7;i++){const a=P(5.5+i*.7,10.4,25);plaza+=poly([a,[a[0]+7,a[1]+3],[a[0]+2,a[1]+10]],i%2?'#dfab84':'#edce68');}
    add(23,plaza);
    // Entrance gate and covered bus stop, not just a road stripe.
    addBuilding(9,21,box(.3,17.8,1.2,.9,18,'#bd8e6b')+windows(.3,17.8,1.2,.9,16)+box(.2,17.7,1.4,1.1,4,'#edce68',18),.2,17.7,1.4,1.1);
    addBuilding(10,33,box(12.6,17.9,2.1,.9,16,'#7da39b')+box(12.8,18,.5,.5,8,c.side,16)+box(13.6,18,.5,.5,8,c.side,16)+line(P(13.4,18.3,24),P(13.4,18.3,40),'#c8b47b',2),12.6,17.9,2.1,.9);
    let reservoir='';for(const a of [15.8,16.3])reservoir+=box(a,11.6,.1,.8,52,c.side);
    reservoir+=box(15.65,11.45,.9,1.1,16,'#87b9bc',47)+ellipse(16.1,12,64,19,10,'#accdc3')+ellipse(16.1,12,66,12,6,c.roof);addBuilding(11,29,reservoir,15.65,11.45,.9,1.1);
    add(24,box(2,17.9,.18,.18,30,'#edce68')+box(4.5,17.9,.18,.18,30,'#edce68')+box(2,17.9,2.7,.18,5,'#edce68',28)+text(3.3,18,32,'TRILHA','#283c47'));
    add(24,box(.8,15.4,2.3,.12,22,c.glass)+box(.6,15.15,2.8,.8,3,'#e3c36d',22)+bench(1,15.3));
    const trees=[[.1,.4],[4.6,.2],[9.7,.3],[16,.2],[19,.5],[19,3],[19,5],[19,7],[19,9],[19,11],[19,13],[.1,5],[.1,10],[.1,14.5],[2,18.5],[5,18.5],[9,18.5],[12,18.5],[15,18.5],[3.7,10],[10,3],[15.8,9],[10,14]];
    trees.forEach(([a,b])=>add(a+b+1,tree(a,b)));
    for(const[a,b]of [[5,5],[10.5,5.5],[5,10],[10.6,10],[5,15],[10,15],[15,15],[16.3,3],[16.3,9]]){
      const q=P(a,b,33),base=P(a,b);add(a+b+1,line(base,q,c.side,3)+'<rect x="'+(q[0]-4)+'" y="'+(q[1]-2)+'" width="9" height="4" fill="'+(night||dusk?'#f4d798':'#dcd6b7')+'"/>'+((night||dusk)?'<ellipse cx="'+base[0]+'" cy="'+base[1]+'" rx="17" ry="8" fill="#edcb8a" opacity=".18"/>':''));
    }
    const vehicle=(u,v,w,color)=>{let out=box(u,v,w,.65,12,color)+plane(u+.1,v+.1,w-.2,.45,12.1,c.glass);for(const a of [u+.2,u+w-.2]){const q=P(a,v+.66,1);out+='<circle cx='+q[0]+' cy='+q[1]+' r=3 fill='+c.road+'/>'; }return out;};
    const bike=(u,v)=>{const a=P(u-.2,v),b=P(u+.3,v);return person(u,v,'#a9c0b9')+'<circle cx='+a[0]+' cy='+a[1]+' r=3 fill=none stroke='+c.side+' stroke-width=2/><circle cx='+b[0]+' cy='+b[1]+' r=3 fill=none stroke='+c.side+' stroke-width=2/>'+line(a,P(u,v,6),'#d6b979',2)+line(P(u,v,6),b,'#d6b979',2);};
    objects.sort((a,b)=>a.depth-b.depth);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 690" shape-rendering="crispEdges" aria-hidden="true"><g class="campus-camera">'+ground+objects.map(o=>o.html).join('')+'<g>'+vehicle(8,16.3,2,'#edce68')+'<animateTransform attributeName="transform" type="translate" values="-168 -84;168 84;-168 -84" dur="38s" repeatCount="indefinite"/></g><g>'+vehicle(17.2,7,1.1,'#c5c9b5')+'<animateTransform attributeName="transform" type="translate" values="72 -36;-72 36;72 -36" dur="28s" repeatCount="indefinite"/></g><g>'+bike(8,15.2)+'<animateTransform attributeName="transform" type="translate" values="-156 -78;156 78;-156 -78" dur="30s" repeatCount="indefinite"/></g></g></svg>';
  },
  mount(host){
    const svg=host.querySelector('svg'),camera=host.querySelector('.campus-camera');if(!camera)return;
    const update=()=>camera.setAttribute('transform','translate('+(550+this.x)+' '+(345+this.y)+') scale('+this.zoom+') translate(-550 -345)');
    update();if(!this.moving)svg.pauseAnimations?.();
    let drag=null;
    svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ox:this.x,oy:this.y};svg.setPointerCapture(e.pointerId);});
    svg.addEventListener('pointermove',e=>{if(!drag)return;const factor=1100/svg.getBoundingClientRect().width;this.x=Math.max(-400,Math.min(400,drag.ox+(e.clientX-drag.x)*factor));this.y=Math.max(-260,Math.min(260,drag.oy+(e.clientY-drag.y)*factor));update();});
    svg.addEventListener('pointerup',()=>drag=null);svg.addEventListener('pointercancel',()=>drag=null);
  }
};


