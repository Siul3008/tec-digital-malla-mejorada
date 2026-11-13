(() => {
'use strict';
const clean = value => (value || '').replace(/\s+/g, ' ').trim();
const normalize = value => clean(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const codePattern = /^[A-Z]{1,5}\d{3,6}$/;
const statuses = {materiaGanada:'aprobada',materiaCurso:'en curso',materiaPendiente:'pendiente',materiaReprobada:'reprobada',materiaIncompleta:'incompleta',materiaRetirada:'retirada'};
const statusSelector = Object.keys(statuses).map(name=>'.'+name).join(',');
function relation(card, suffix) {
  const el = card.ownerDocument.getElementById(card.id + suffix);
  if (!el || !card.contains(el)) return {codes:[],text:'',known:false};
  const text = clean(el.textContent);
  const codes = [...new Set((text.toUpperCase().match(/[A-Z]{1,5}\s*\d{3,6}/g) || []).map(x=>x.replace(/\s/g,'')))];
  // Text with logical operators or non-code conditions needs institutional interpretation.
  const remainder = text.toUpperCase().replace(/[A-Z]{1,5}\s*\d{3,6}/g,'').replace(/[\s,;•·\-]/g,'');
  return {codes,text,known:remainder === ''};
}
function semester(card, container) {
  for(let el=card; el && el!==container.parentElement; el=el.parentElement) {
    const direct = el.getAttribute('data-semester') ?? el.getAttribute('data-semestre');
    if (direct !== null && /^\d+$/.test(direct)) return direct;
    const id = (el.id || '').match(/(?:semestre|semester|nivel)[_\-]?(\d+)/i);
    if(id) return id[1];
    if(el !== container && el !== card) {
      const section=el.cloneNode(true);section.querySelectorAll('.window_pg').forEach(n=>n.remove());
      const labels=[...clean(section.textContent).matchAll(/(?:semestre|nivel)\s*:?\s*(\d+)/gi)];
      if(labels.length===1) return labels[0][1];
    }
    const headings = [...el.children].filter(x=>x.matches('h1,h2,h3,h4,h5,h6,legend,header,.semestre,.semester,.titulo_semestre'));
    for(const heading of headings) { const m=clean(heading.textContent).match(/(?:semestre|nivel)\s*:?\s*(\d+)/i); if(m) return m[1]; }
  }
  return 'Sin identificar';
}
function elementValue(el) {
  if(!el) return '';
  return clean(el.textContent || el.getAttribute('value') || el.getAttribute('title') || el.getAttribute('aria-label'));
}
function field(card, selectors) {
  for(const s of selectors) {
    const value=elementValue(card.querySelector(s));
    if(value) return value;
  }
  return '';
}
function statusInfo(card) {
  const elements=[card,...card.querySelectorAll('[class]')];
  const ancestor=card.closest(statusSelector);
  if(ancestor && !elements.includes(ancestor)) elements.push(ancestor);
  for(const el of elements) {
    const statusClass=[...el.classList].find(name=>statuses[name]);
    if(statusClass) return {statusClass,element:el};
  }
  return {statusClass:'',element:null};
}
function cleanName(value, code) {
  let name=clean(value);
  if(!name) return '';
  name=name.replace(new RegExp('\\b'+code+'\\b','ig'),' ')
    .replace(/\b(?:c[oó]digo|cr[eé]ditos?|credits?|horas?|hours?)\s*:?\s*\d+(?:[.,]\d+)?\b/gi,' ')
    .replace(/\b\d+(?:[.,]\d+)?\s*(?:cr|hrs?)\b/gi,' ')
    .replace(/\b(?:aprobada|aprobado|en curso|pendiente|reprobada|reprobado|incompleta|incompleto|retirada|retirado)\b/gi,' ');
  name=clean(name.replace(/^[\s·|,:;\-]+|[\s·|,:;\-]+$/g,''));
  if(!name || codePattern.test(name.toUpperCase()) || /^\d+(?:[.,]\d+)?$/.test(name)) return '';
  return name;
}
function courseName(card, copy, lines) {
  const semanticSelectors=[
    '[data-field="nombre"]','[data-nombre]','[data-name]','[data-course-name]',
    '.nombre_materia','.nombreMateria','.nombreCurso','.course-name','.courseName','.nombre',
    '[ng-bind*="nombre"]','[ng-bind*="name"]','[ng-bind*="course"]','h3','h4'
  ];
  for(const selector of semanticSelectors) {
    const el=card.querySelector(selector);
    if(!el) continue;
    const values=[elementValue(el),el.getAttribute('data-nombre'),el.getAttribute('data-name'),el.getAttribute('data-course-name'),el.getAttribute('title'),el.getAttribute('aria-label')];
    for(const value of values) {const name=cleanName(value,card.id);if(name)return name;}
  }
  for(const el of [card,...card.querySelectorAll('[title],[data-original-title],[aria-label]')]) {
    for(const attr of ['data-original-title','title','aria-label']) {const name=cleanName(el.getAttribute?.(attr),card.id);if(name && !/^(?:ver|mostrar|informaci[oó]n|detalle|seleccionar|materia)$/i.test(name))return name;}
  }
  for(const line of lines) {const name=cleanName(line,card.id);if(name)return name;}
  return cleanName(copy.textContent,card.id) || 'Nombre no identificado';
}
function extractCourse(card, container) {
  const copy=card.cloneNode(true);
  copy.querySelectorAll('[id$="_req"],[id$="_coreq"],[id$="_req_by"],[id$="_equiv"],script,style').forEach(el=>el.remove());
  const lines=(copy.innerText || copy.textContent || '').split(/\n/).map(clean).filter(Boolean);
  const text=clean(copy.textContent);
  const {statusClass,element:statusElement}=statusInfo(card);
  const explicit=clean(card.getAttribute('data-status') || field(card,'[data-field="estado"],.estado'.split(',')));
  const recognized=Object.values(statuses).find(s=>normalize(explicit)===normalize(s));
  const req=relation(card,'_req'), coreq=relation(card,'_coreq');
  const name=courseName(card,copy,lines);
  const number = label => { const m=text.match(new RegExp('(?:'+label+')\\s*:?\\s*(\\d+(?:[.,]\\d+)?)|(\\d+(?:[.,]\\d+)?)\\s*(?:'+label+')','i')); const value=m?.[1] ?? m?.[2]; return value===undefined ? null : Number(value.replace(',','.')); };
  return {code:card.id,name,semester:semester(card,container),credits:number('cr[eé]ditos?|cr'),hours:number('horas?|hrs?'),status:statusClass?statuses[statusClass]:(recognized || 'sin identificar'),statusClass:statusClass || '',officialClasses:[...new Set([...card.classList,...(statusElement?[...statusElement.classList]:[])])],officialText:text,req,coreq,requiredBy:relation(card,'_req_by').codes,equivalences:relation(card,'_equiv').codes};
}
function metadata(doc) {
  const values={career:'',plan:''};
  for(const select of doc.querySelectorAll('select')) {
    const label=[select.id,select.name,select.getAttribute('aria-label'), ...[...doc.querySelectorAll('label')].filter(l=>l.htmlFor===select.id && select.id).map(l=>l.textContent)].join(' ');
    const key=/carrera|career|escuela/i.test(label)?'career':/plan/i.test(label)?'plan':null;
    if(key && select.selectedOptions?.[0]) values[key]=clean(select.selectedOptions[0].textContent);
  }
  for(const [key,selectors] of Object.entries({career:['[data-field="carrera"]','#nombreCarrera','#nombre_carrera'],plan:['[data-field="plan"]','#nombrePlan','#nombre_plan']})) {
    for(const s of selectors) {const el=doc.querySelector(s); if(el && clean(el.textContent)) {values[key]=clean(el.textContent); break;}}
  }
  return values;
}
function extract(container) {
  const courses=[...container.querySelectorAll('.window_pg[id]')].filter(c=>codePattern.test(c.id)).map(c=>extractCourse(c,container));
  return {...metadata(container.ownerDocument),courses};
}
function availability(course, courses) {
  if(course.status==='aprobada' || course.status==='en curso') return {kind:'official',label:course.status};
  if(!course.req.known || !course.coreq.known) return {kind:'unknown',label:'Revisar condiciones'};
  const byCode=new Map(courses.map(c=>[c.code,c]));
  const hasStatus=(code,statusesAllowed)=> {const c=byCode.get(code); return !!c && (statusesAllowed.includes(c.status) || c.equivalences.some(eq=>statusesAllowed.includes(byCode.get(eq)?.status)));};
  const passed=code=>hasStatus(code,['aprobada']);
  const passedOrCurrent=code=>hasStatus(code,['aprobada','en curso']);
  const missingRequirements=course.req.codes.filter(code=>!passed(code));
  if(missingRequirements.length) {
    if(missingRequirements.every(passedOrCurrent)) return {kind:'projected',label:'Posible si apruebas las actuales'};
    return {kind:'blocked',label:'Requisitos pendientes'};
  }
  if(course.coreq.codes.some(code=>!passed(code))) return {kind:'conditional',label:'Requiere matrícula conjunta'};
  return {kind:'available',label:'Requisitos satisfechos'};
}
globalThis.TecMalla=Object.freeze({extract,availability});
})();
