(() => {
'use strict';
if(globalThis.__tecMallaInstalled) return;
globalThis.__tecMallaInstalled=true;
let source=null,host=null,shadow=null,model=null,signature='',selected=null,enhanced=false,timer,originalDisplay='';
const nodes=new Map();
const css = ':host{display:block!important;color:#172b44;font:14px system-ui,sans-serif;margin:18px 0}*{box-sizing:border-box}button{font:inherit;cursor:pointer}button:focus-visible{outline:3px solid #0277bd;outline-offset:3px}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;border:1px solid #d7e2ee;border-radius:14px;background:#f5f9ff}.title{font-weight:750;font-size:18px}small{display:block;color:#536780;margin-top:5px}.toggle{background:#123f69;color:white;border:0;border-radius:9px;padding:12px 18px}.panel{padding:22px 0}.legend{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.badge{padding:4px 8px;background:#eef3f8;border-radius:6px;font-size:12px}.layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px}.viewport{overflow:auto;max-height:78vh;border:1px solid #d7e2ee;border-radius:12px;background:#f8fafc}.board{display:flex;position:relative;gap:22px;padding:24px;width:max-content;min-height:300px}.semester{width:230px;position:relative}.semester h3{font-size:14px;color:#536780;margin:0 0 18px}.course{display:block;text-align:left;width:100%;padding:13px;margin-bottom:18px;border:1px solid #cbd5e1;border-left:5px solid #94a3b8;border-radius:10px;background:#fff;color:#172b44;position:relative;z-index:1;min-height:145px;transition:opacity .15s,box-shadow .15s}.course strong{display:block;font-size:12px;color:#536780}.course .name{display:block;font-weight:700;font-size:14px;line-height:1.3;margin:8px 0;min-height:36px}.course[data-status="aprobada"]{background:#e5f4e8;border-color:#79b98a;border-left-color:#21813d}.course[data-status="aprobada"] .badge{background:#c7e8cf;color:#185c2c}.course[data-status="en curso"]{background:#e4f1fb;border-color:#7bb4dc;border-left-color:#1674b8}.course[data-status="en curso"] .badge{background:#c6e2f6;color:#0d568b}.course[data-status="pendiente"]{background:#fff;border-left-color:#94a3b8}.course[data-status="reprobada"]{background:#fde9e9;border-color:#e4a0a0;border-left-color:#b91c1c}.course[data-status="incompleta"]{background:#fff3d7;border-color:#dfbd72;border-left-color:#a16207}.course[data-status="retirada"]{background:#f3e9fb;border-color:#c6a1df;border-left-color:#7e22ce}.course[data-relation="req"]{outline:3px solid #d97706}.course[data-relation="coreq"]{outline:3px solid #7c3aed}.course[data-relation="next"]{outline:3px solid #0891b2}.course[aria-pressed="true"]{outline:3px solid #153e75;box-shadow:0 5px 14px #153e7530}.course.dim{opacity:.38}.availability{display:block;font-size:11px;margin-top:6px;color:#475569}.available{color:#15803d}.conditional{color:#92400e}.detail{border:1px solid #d7e2ee;border-radius:12px;padding:18px;align-self:start;position:sticky;top:12px;overflow-wrap:anywhere}.detail h3{margin-top:0}.detail h4{margin-bottom:6px}.detail p{line-height:1.55}.detail ul{padding-left:20px}.link{border:0;background:transparent;color:#164d80;text-decoration:underline;padding:3px}svg{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:visible}.note{line-height:1.6;color:#536780;font-size:12px}[hidden]{display:none!important}@media(max-width:850px){.layout{grid-template-columns:1fr}.detail{position:static}.toolbar{align-items:flex-start;flex-direction:column}}';
const responsiveCss = '.course[data-availability="blocked"]{background:#e5e9ee;border-color:#b8c1cc;color:#64748b;opacity:.72}.course[data-availability="blocked"] .badge{background:#d9dee5;color:#596575}.course[data-availability="projected"]{box-shadow:inset 0 0 0 2px #38a9d1}.projected{color:#036b91;font-weight:700}.course.dim{opacity:.5}@media(max-width:850px){:host{font-size:12px;margin:10px 0}.panel{padding:12px 0}.legend{gap:5px;margin:8px 0}.legend .badge{padding:4px 6px;font-size:11px}.layout{grid-template-columns:1fr;gap:10px}.viewport{max-height:76vh}.board{gap:12px;padding:12px}.semester{width:165px}.semester h3{font-size:12px;margin-bottom:10px}.course{padding:10px;min-height:118px;margin-bottom:12px;border-radius:8px}.course strong{font-size:10px}.course .name{font-size:12px;line-height:1.25;min-height:30px;margin:6px 0}.course .badge{padding:3px 6px;font-size:10px}.availability{font-size:10px;margin-top:4px}.detail{padding:12px}}@media(max-width:430px){.board{gap:8px;padding:8px}.semester{width:150px}.course{padding:8px;min-height:108px;margin-bottom:8px}.course .name{font-size:11px;min-height:28px}.panel>h2{font-size:19px}.toolbar{padding:12px}.toggle{padding:9px 12px}}';
const compactCss = '.toolbar{padding:10px 14px;gap:10px}.title{font-size:16px}.toggle{padding:8px 12px}.panel{padding:12px 0}.panel h2{font-size:18px;margin:0 0 4px}.panel>p{margin:4px 0 8px}.legend{margin:6px 0}.badge{padding:2px 5px;font-size:10px}.layout{grid-template-columns:minmax(0,1fr);gap:10px}.layout.has-selection{grid-template-columns:minmax(0,1fr) minmax(200px,240px)}.viewport{max-height:none}.board{width:100%;min-width:max-content;gap:5px;padding:8px;min-height:0}.semester{width:auto;min-width:94px;flex:1}.semester h3{font-size:11px;margin:0 0 6px;white-space:nowrap}.course{min-height:68px;padding:6px;margin-bottom:5px;border-radius:6px;border-left-width:4px}.course strong{font-size:11px;color:inherit}.course .badge{display:block;width:max-content;max-width:100%;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.availability{font-size:9px;line-height:1.15;margin-top:3px}.detail{padding:12px;max-height:78vh;overflow:auto}.detail h3{font-size:14px}.detail p,.detail li{font-size:12px;line-height:1.35}.detail h4{margin:10px 0 4px}@media(max-width:850px){.layout.has-selection{grid-template-columns:1fr}.board{gap:4px;padding:6px}.semester{min-width:88px}.course{min-height:64px;padding:5px;margin-bottom:4px}.detail{max-height:none}}@media(max-width:430px){.semester{min-width:84px}.course{min-height:62px}}';
function el(tag,text,cls) {const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function sourceAvailable(c) {
  if(!c?.isConnected) return false;
  for(let p=c;p;p=p.parentElement) {const style=getComputedStyle(p);if((p!==c || !enhanced) && (style.display==='none' || p.hidden)) return false;if(style.visibility==='hidden')return false;}
  return true;
}
function teardown() {
  if(source && enhanced) source.style.display=originalDisplay;
  host?.remove();host=shadow=source=null;model=null;signature='';selected=null;enhanced=false;nodes.clear();
}
function mount(c) {
  source=c;originalDisplay=c.style.display;
  host=el('section');host.id='tec-malla-extension';source.before(host);shadow=host.attachShadow({mode:'open'});
  const style=el('style',css+responsiveCss+compactCss);shadow.append(style);
  const toolbar=el('div',undefined,'toolbar'),heading=el('div');heading.append(el('div','Tu plan, conectado','title'),el('small','Datos del TEC Digital · Procesamiento local'));
  const toggle=el('button','Vista mejorada','toggle');toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.addEventListener('click',()=>{
    enhanced=!enhanced;source.style.display=enhanced?'none':originalDisplay;
    toggle.textContent=enhanced?'Volver a la vista original':'Vista mejorada';toggle.setAttribute('aria-expanded',String(enhanced));
    shadow.querySelector('.panel').hidden=!enhanced;if(enhanced) requestAnimationFrame(draw);
  });toolbar.append(heading,toggle);shadow.append(toolbar);
}
function choose(code,{reveal=false}={}) {
  selected=selected===code && !reveal ? null : code;
  render(reveal?selected:null);
}
function render(revealCode=null) {
  const previousViewport=shadow.querySelector('.viewport');
  const previousPosition={left:previousViewport?.scrollLeft || 0,top:previousViewport?.scrollTop || 0};
  shadow.querySelector('.panel')?.remove();nodes.clear();
  const panel=el('section',undefined,'panel');panel.hidden=!enhanced;
  panel.append(el('h2',[model.career,model.plan].filter(Boolean).join(' · ') || 'Plan de Estudios'));
  panel.append(el('p',model.courses.length+' materias · Los estados corresponden al TEC Digital.'));
  const legend=el('div',undefined,'legend');for(const label of ['Aprobada','En curso','Pendiente','Reprobada','Incompleta','Retirada'])legend.append(el('span',label,'badge'));panel.append(legend);
  const layout=el('div',undefined,'layout'),viewport=el('div',undefined,'viewport'),board=el('div',undefined,'board');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('aria-hidden','true');board.append(svg);
  const current=model.courses.find(c=>c.code===selected);
  layout.classList.toggle('has-selection',!!current);
  const req=new Set(current?.req.codes),coreq=new Set(current?.coreq.codes);
  const next=new Set(current?[...current.requiredBy,...model.courses.filter(c=>c.req.codes.includes(current.code)).map(c=>c.code)]:[]);
  const groups=new Map();for(const c of model.courses){if(!groups.has(c.semester)) groups.set(c.semester,[]);groups.get(c.semester).push(c);}
  for(const [semester,courses] of [...groups].sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true}))) {
    const column=el('section',undefined,'semester');column.append(el('h3',semester==='Sin identificar'?'Semestre sin identificar':'Semestre '+semester));
    for(const c of courses) {
      const button=el('button',undefined,'course');button.type='button';button.dataset.status=c.status;button.setAttribute('aria-pressed',String(selected===c.code));
      const rel=req.has(c.code)?'req':coreq.has(c.code)?'coreq':next.has(c.code)?'next':'';button.dataset.relation=rel;
      if(selected && selected!==c.code && !rel)button.classList.add('dim');
      button.append(el('strong',c.code),el('span',c.status,'badge'));
      button.title=c.code+' · '+c.name+' · '+c.status;
      button.setAttribute('aria-label',button.title);
      const a=TecMalla.availability(c,model.courses);button.dataset.availability=a.kind;if(a.kind!=='official')button.append(el('span',a.label,'availability '+a.kind));
      button.addEventListener('click',()=>choose(c.code));column.append(button);nodes.set(c.code,button);
    }board.append(column);
  }
  viewport.addEventListener('click',event=>{if(selected && !event.target.closest('.course'))choose(null);});
  viewport.append(board);const detail=el('aside',undefined,'detail');detail.hidden=!current;detail.setAttribute('aria-live','polite');
  if(!current) {detail.append(el('h3','Explora las conexiones'),el('p','Selecciona una materia para ver sus requisitos, correquisitos y cursos que la requieren.'),el('p','Naranja: requisitos · Morado: correquisitos · Celeste: dependencias.','note'));}
  else {
    detail.append(el('h3',current.code+' · '+current.name),el('p','Estado oficial: '+current.status));
    for(const [label,codes,raw] of [['Requisitos',current.req.codes,current.req.text],['Correquisitos',current.coreq.codes,current.coreq.text],['La requieren',[...next],''],['Equivalencias',current.equivalences,'']]) {
      detail.append(el('h4',label));
      if(!codes.length) detail.append(el('p',raw || 'Sin datos reportados'));
      else {const ul=el('ul');for(const code of codes){const li=el('li'),target=model.courses.find(c=>c.code===code);if(target){const b=el('button',code+' · '+target.name,'link');b.type='button';b.addEventListener('click',()=>choose(code,{reveal:true}));li.append(b);}else li.textContent=code+' (fuera de esta malla)';ul.append(li);}detail.append(ul);if(raw)detail.append(el('small',raw));}
    }
  }
  layout.append(viewport,detail);panel.append(layout,el('p','La disponibilidad es orientativa: se calcula con los requisitos visibles. Una materia en curso no cuenta como aprobada. La matrícula conjunta requiere verificar también los requisitos del correquisito. Condiciones especiales, cupos y autorización de matrícula se consultan en el TEC.','note'));shadow.append(panel);
  requestAnimationFrame(()=>{
    if(revealCode) nodes.get(revealCode)?.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
    else {viewport.scrollLeft=previousPosition.left;viewport.scrollTop=previousPosition.top;}
    draw();
  });
}
function draw() {
  if(!enhanced || !shadow) return;
  const board=shadow.querySelector('.board'),svg=board?.querySelector('svg');if(!svg)return;svg.replaceChildren();svg.setAttribute('width',board.scrollWidth);svg.setAttribute('height',board.scrollHeight);
  const current=model.courses.find(c=>c.code===selected);if(!current)return;
  const edges=[...current.req.codes.map(code=>[code,current.code,'#d97706',false]),...current.coreq.codes.map(code=>[code,current.code,'#7c3aed',true]),...[...new Set([...current.requiredBy,...model.courses.filter(c=>c.req.codes.includes(current.code)).map(c=>c.code)])].map(code=>[current.code,code,'#0891b2',false])];
  const base=board.getBoundingClientRect();for(const [from,to,color,dashed] of edges) {if(from===to || !nodes.has(from)||!nodes.has(to))continue;const a=nodes.get(from).getBoundingClientRect(),b=nodes.get(to).getBoundingClientRect();const right=b.left>=a.left;const x1=(right?a.right:a.left)-base.left,x2=(right?b.left:b.right)-base.left,y1=a.top+a.height/2-base.top,y2=b.top+b.height/2-base.top;const p=document.createElementNS(svg.namespaceURI,'path');const bend=Math.max(30,Math.abs(x2-x1)/2);p.setAttribute('d','M '+x1+' '+y1+' C '+(x1+(right?bend:-bend))+' '+y1+', '+(x2+(right?-bend:bend))+' '+y2+', '+x2+' '+y2);p.setAttribute('stroke',color);p.setAttribute('stroke-width','3');p.setAttribute('fill','none');if(dashed)p.setAttribute('stroke-dasharray','6 5');svg.append(p);}
}
function sync() {
  const c=document.querySelector('#Contenedor_padre');
  if(source && (c!==source || !sourceAvailable(source)))teardown();
  if(!c || !sourceAvailable(c))return;
  const data=TecMalla.extract(c);if(!data.courses.length){if(host)teardown();return;}
  if(!host)mount(c);
  const next=JSON.stringify(data);if(next===signature)return;signature=next;model=data;if(!model.courses.some(c=>c.code===selected))selected=null;render();
}
function schedule() {clearTimeout(timer);timer=setTimeout(sync,120);}
new MutationObserver(records=>{if(records.some(r=>r.target!==host && !host?.contains(r.target)))schedule();}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','id','style','hidden','selected','aria-hidden']});
document.addEventListener('change',schedule,true);window.addEventListener('hashchange',schedule);window.addEventListener('popstate',schedule);window.addEventListener('resize',draw);document.fonts?.ready.then(draw);sync();
})();
