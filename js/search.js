import { MEDICAMENTOS } from './data/medicamentos.js';
import { PROCEDIMIENTOS } from './data/procedimientos.js';
import { NOMS } from './data/nom.js';
import { MATERIAL } from './data/material.js';
import { MATERIAS } from './data/academia.js';
import { CALCULADORAS } from './data/calculadoras.js';
import { SIGNOS_VITALES, LABORATORIO, ABREVIATURAS, TERMINOLOGIA, ESCALAS, HERIDAS, GUIAS } from './data/referencias.js';
import { getAll } from './db.js';

export const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

let baseIndex = null;
function buildBase(){
  if (baseIndex) return baseIndex;
  const idx = [];
  MEDICAMENTOS.forEach(m => idx.push({
    type:'med', kind:'Medicamento', id:m.id, title:m.generico, sub:m.grupo,
    route:`/medicamentos/${m.id}`, icon:'pill', color:'violet',
    keywords:[m.generico, ...m.comerciales, m.grupo, m.categoria, ...m.indicaciones].join(' ')
  }));
  PROCEDIMIENTOS.forEach(p => idx.push({
    type:'proc', kind:'Procedimiento', id:p.id, title:p.nombre, sub:p.categoria,
    route:`/procedimientos/${p.id}`, icon:'clipboard', color:'blue',
    keywords:[p.nombre, p.categoria, p.objetivo, ...p.indicaciones].join(' ')
  }));
  NOMS.forEach(n => idx.push({
    type:'nom', kind:'NOM', id:n.id, title:n.numero, sub:n.titulo,
    route:`/nom/${n.id}`, icon:'scale', color:'amber',
    keywords:[n.numero, n.titulo, n.tema, n.objetivo].join(' ')
  }));
  MATERIAL.forEach(m => idx.push({
    type:'mat', kind:'Material', id:m.id, title:m.nombre, sub:m.categoria,
    route:`/material/${m.id}`, icon:m.icon || 'image', color:'coral',
    keywords:[m.nombre, m.categoria, m.funcion].join(' ')
  }));
  MATERIAS.forEach(m => {
    idx.push({ type:'academia', kind:'Academia', id:m.id, title:m.nombre, sub:m.descripcion, route:`/academia/${m.id}`, icon:m.icon, color:m.color, keywords:[m.nombre, m.descripcion, ...m.temas.map(t => t.titulo)].join(' ') });
    m.temas.forEach((t, i) => idx.push({
      type:'academia', kind:'Tema', id:`${m.id}-${i}`, title:t.titulo, sub:`${m.nombre} · ${t.resumen}`,
      route:`/academia/${m.id}?tema=${i}`, icon:'bookOpen', color:m.color, keywords:[t.titulo, t.resumen, ...t.puntos].join(' ')
    }));
  });
  CALCULADORAS.forEach(c => idx.push({
    type:'calc', kind:'Calculadora', id:c.id, title:c.nombre, sub:c.desc,
    route:`/calculadoras/${c.id}`, icon:c.icon, color:c.color,
    keywords:[c.nombre, c.desc, c.formula].join(' ')
  }));
  SIGNOS_VITALES.forEach(s => idx.push({
    type:'ref', kind:'Referencia', id:'sv', title:'Signos vitales · ' + s.grupo, sub:`FC ${s.fc} · FR ${s.fr}`,
    route:'/referencias?seccion=signos', icon:'activity', color:'coral', keywords:['signos vitales', s.grupo, s.fc, s.fr, s.ta, s.temp, s.spo2].join(' ')
  }));
  LABORATORIO.forEach(g => {
    idx.push({ type:'ref', kind:'Referencia', id:'lab-' + g.grupo, title:'Laboratorio · ' + g.grupo, sub:g.items.map(i => i.prueba).slice(0, 4).join(', '), route:'/referencias?seccion=lab', icon:'flask2', color:'violet', keywords:['laboratorio', g.grupo, ...g.items.map(i => i.prueba)].join(' ') });
    g.items.forEach(i => idx.push({
      type:'ref', kind:'Laboratorio', id:'lab-' + i.prueba, title:i.prueba, sub:i.valores,
      route:'/referencias?seccion=lab', icon:'flask2', color:'violet', keywords:[i.prueba, i.valores, g.grupo].join(' ')
    }));
  });
  ABREVIATURAS.forEach(a => idx.push({
    type:'ref', kind:'Abreviatura', id:'ab-' + a.a, title:a.a, sub:a.s,
    route:'/referencias?seccion=abreviaturas', icon:'list', color:'blue', keywords:[a.a, a.s].join(' ')
  }));
  TERMINOLOGIA.forEach(t => idx.push({
    type:'ref', kind:'Término', id:'term-' + t.t, title:t.t, sub:t.d,
    route:'/referencias?seccion=terminologia', icon:'bookOpen', color:'blue', keywords:[t.t, t.d].join(' ')
  }));
  ESCALAS.forEach(e => idx.push({
    type:'ref', kind:'Escala', id:'esc-' + e.nombre, title:e.nombre, sub:`${e.uso} · ${e.rango}`,
    route:'/referencias?seccion=escalas', icon:'clipboard', color:'amber', keywords:[e.nombre, e.uso, e.rango, ...e.detalle].join(' ')
  }));
  HERIDAS.forEach(h => idx.push({
    type:'ref', kind:'Heridas', id:'her-' + h.tipo, title:h.tipo, sub:h.d,
    route:'/referencias?seccion=heridas', icon:'bandage', color:'amber', keywords:[h.tipo, h.d].join(' ')
  }));
  GUIAS.forEach(g => idx.push({
    type:'ref', kind:'Guía', id:'guia-' + g.titulo, title:g.titulo, sub:'Guía de consulta rápida',
    route:'/referencias?seccion=guias', icon:g.icon, color:g.color, keywords:[g.titulo, ...g.puntos].join(' ')
  }));
  baseIndex = idx;
  return idx;
}

export async function fullIndex(){
  const idx = buildBase();
  try {
    const [procs, mats] = await Promise.all([getAll('procedures'), getAll('material')]);
    const extra = [];
    procs.forEach(p => extra.push({
      type:'proc', kind:'Mi procedimiento', id:p.id, title:p.nombre, sub:'Personalizado · ' + (p.categoria || 'General'),
      route:`/procedimientos/${p.id}`, icon:'edit', color:'blue', keywords:[p.nombre, p.objetivo, p.categoria].join(' ')
    }));
    mats.forEach(m => extra.push({
      type:'mat', kind:'Mi material', id:m.id, title:m.nombre, sub:m.categoria || 'Personalizado',
      route:`/material/${m.id}`, icon:'camera', color:'coral', keywords:[m.nombre, m.descripcion, m.funcion, m.categoria].join(' ')
    }));
    return [...extra, ...idx];
  } catch { return idx; }
}

export async function searchAll(query){
  const q = norm(query).trim();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const idx = await fullIndex();
  const results = [];
  for (const item of idx) {
    const hay = norm(`${item.title} ${item.sub} ${item.keywords}`);
    if (!tokens.every(t => hay.includes(t))) continue;
    let score = 0;
    const title = norm(item.title);
    tokens.forEach(t => {
      if (title === t) score += 20;
      else if (title.startsWith(t)) score += 12;
      else if (title.includes(t)) score += 8;
      else score += 2;
    });
    results.push({ ...item, score });
  }
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 40);
}
