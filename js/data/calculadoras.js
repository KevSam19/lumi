const num = v => {
  if (v === '' || v === null || v === undefined) return null;
  const n = parseFloat(String(v).replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};
const f = (n, d) => n.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
const smart = n => {
  if (!Number.isFinite(n)) return '—';
  const r = Math.round(n * 10) / 10;
  return f(r, Number.isInteger(r) ? 0 : 1);
};

const AVISO = 'Herramienta de apoyo educativo. Confirma siempre la indicación, la dosis y la velocidad con la prescripción y el protocolo de tu institución.';

export const CALCULADORAS = [
  {
    id:'goteo', nombre:'Goteo', icon:'drop', color:'coral',
    desc:'Calcula las gotas por minuto para una infusión con equipo de macrogoteo.',
    campos:[
      { key:'vol', label:'Volumen', unit:'mL', placeholder:'500' },
      { key:'horas', label:'Tiempo', unit:'h', placeholder:'8' },
      { key:'factor', label:'Factor del equipo', type:'select', options:[
        { value:20, label:'20 gotas/mL (normogotero)' },
        { value:15, label:'15 gotas/mL' },
        { value:10, label:'10 gotas/mL' },
        { value:60, label:'60 microgotas/mL (microgotero)' }
      ]}
    ],
    formula:'gotas/min = (volumen mL × factor) ÷ (tiempo en horas × 60)',
    compute(v){
      const vol = num(v.vol), h = num(v.horas), fac = num(v.factor) || 20;
      if (vol === null || h === null || vol <= 0 || h <= 0) return null;
      const gotas = (vol * fac) / (h * 60);
      const mlh = vol / h;
      return {
        valor: smart(gotas), unidad: fac === 60 ? 'microgotas/min' : 'gotas/min',
        extra:`Equivale a ${smart(mlh)} mL/h`,
        pasos:[
          `Volumen por factor: ${vol} mL × ${fac} = ${smart(vol * fac)}`,
          `Tiempo en minutos: ${h} h × 60 = ${smart(h * 60)} min`,
          `División: ${smart(vol * fac)} ÷ ${smart(h * 60)} = ${smart(gotas)} gotas/min`
        ]
      };
    },
    nota:AVISO
  },
  {
    id:'microgotero', nombre:'Microgotero', icon:'drop', color:'blue',
    desc:'Calcula microgotas por minuto con equipo de microgotero.',
    campos:[
      { key:'vol', label:'Volumen', unit:'mL', placeholder:'250' },
      { key:'horas', label:'Tiempo', unit:'h', placeholder:'6' }
    ],
    formula:'microgotas/min = volumen mL ÷ tiempo en horas (equivale a mL/h)',
    compute(v){
      const vol = num(v.vol), h = num(v.horas);
      if (vol === null || h === null || vol <= 0 || h <= 0) return null;
      const micro = vol / h;
      return {
        valor: smart(micro), unidad:'microgotas/min',
        extra:`Equivale a ${smart(micro)} mL/h`,
        pasos:[
          'Con factor 60, las microgotas por minuto coinciden con los mL por hora.',
          `División: ${vol} mL ÷ ${h} h = ${smart(micro)} microgotas/min`
        ]
      };
    },
    nota:AVISO
  },
  {
    id:'normogotero', nombre:'Normogotero', icon:'drop', color:'violet',
    desc:'Calcula gotas por minuto con equipo de normogotero (factor 20).',
    campos:[
      { key:'vol', label:'Volumen', unit:'mL', placeholder:'1000' },
      { key:'horas', label:'Tiempo', unit:'h', placeholder:'12' }
    ],
    formula:'gotas/min = (volumen mL × 20) ÷ (tiempo en horas × 60)',
    compute(v){
      const vol = num(v.vol), h = num(v.horas);
      if (vol === null || h === null || vol <= 0 || h <= 0) return null;
      const gotas = (vol * 20) / (h * 60);
      return {
        valor: smart(gotas), unidad:'gotas/min',
        extra:`Equivale a ${smart(vol / h)} mL/h`,
        pasos:[
          `Volumen por factor: ${vol} × 20 = ${smart(vol * 20)}`,
          `Tiempo en minutos: ${h} × 60 = ${smart(h * 60)}`,
          `División: ${smart(vol * 20)} ÷ ${smart(h * 60)} = ${smart(gotas)} gotas/min`
        ]
      };
    },
    nota:AVISO
  },
  {
    id:'conversion', nombre:'Conversión de unidades', icon:'refresh', color:'blue',
    desc:'Convierte entre unidades de masa, volumen, peso, longitud y temperatura.',
    campos:[
      { key:'valor', label:'Valor', placeholder:'1' },
      { key:'tipo', label:'Conversión', type:'select', options:[
        { value:'mg-g', label:'mg → g' },
        { value:'g-mg', label:'g → mg' },
        { value:'mcg-mg', label:'mcg → mg' },
        { value:'mg-mcg', label:'mg → mcg' },
        { value:'ml-l', label:'mL → L' },
        { value:'l-ml', label:'L → mL' },
        { value:'kg-lb', label:'kg → lb' },
        { value:'lb-kg', label:'lb → kg' },
        { value:'c-f', label:'°C → °F' },
        { value:'f-c', label:'°F → °C' },
        { value:'cm-in', label:'cm → in' },
        { value:'in-cm', label:'in → cm' }
      ]}
    ],
    formula:'Cada conversión usa su equivalencia: 1 g = 1000 mg; 1 L = 1000 mL; 1 kg = 2.2046 lb; °F = (°C × 9/5) + 32.',
    compute(v){
      const x = num(v.valor), tipo = v.tipo || 'mg-g';
      if (x === null) return null;
      const map = {
        'mg-g':[x / 1000,'g','1 g = 1000 mg'], 'g-mg':[x * 1000,'mg','1 g = 1000 mg'],
        'mcg-mg':[x / 1000,'mg','1 mg = 1000 mcg'], 'mg-mcg':[x * 1000,'mcg','1 mg = 1000 mcg'],
        'ml-l':[x / 1000,'L','1 L = 1000 mL'], 'l-ml':[x * 1000,'mL','1 L = 1000 mL'],
        'kg-lb':[x * 2.2046,'lb','1 kg = 2.2046 lb'], 'lb-kg':[x / 2.2046,'kg','1 kg = 2.2046 lb'],
        'c-f':[(x * 9) / 5 + 32,'°F','°F = (°C × 9/5) + 32'], 'f-c':[((x - 32) * 5) / 9,'°C','°C = (°F − 32) × 5/9'],
        'cm-in':[x / 2.54,'in','1 in = 2.54 cm'], 'in-cm':[x * 2.54,'cm','1 in = 2.54 cm']
      };
      const [r, unidad, eq] = map[tipo];
      return {
        valor:smart(r), unidad,
        extra:`Equivalencia: ${eq}`,
        pasos:[`Valor inicial: ${x}`, `Aplicando la equivalencia: ${eq}`, `Resultado: ${smart(r)} ${unidad}`]
      };
    },
    nota:'Verifica la unidad del medicamento o del estudio antes de convertir. Un error de unidad puede causar daño grave.'
  },
  {
    id:'dosis-peso', nombre:'Dosis según peso', icon:'scale', color:'violet',
    desc:'Calcula la dosis total a partir de una dosis por kilogramo prescrita.',
    campos:[
      { key:'peso', label:'Peso', unit:'kg', placeholder:'70' },
      { key:'dosis', label:'Dosis prescrita', unit:'mg/kg', placeholder:'indicada por el médico' },
      { key:'conc', label:'Concentración (opcional)', unit:'mg/mL', placeholder:'para obtener volumen' }
    ],
    formula:'dosis total = peso × dosis por kg · volumen = dosis total ÷ concentración',
    compute(v){
      const peso = num(v.peso), dosis = num(v.dosis), conc = num(v.conc);
      if (peso === null || dosis === null || peso <= 0 || dosis < 0) return null;
      const total = peso * dosis;
      const pasos = [
        `Dosis total: ${peso} kg × ${dosis} mg/kg = ${smart(total)} mg`
      ];
      let extra = 'Escribe la dosis indicada por el prescriptor; la app no sugiere dosis.';
      if (conc && conc > 0) {
        const vol = total / conc;
        pasos.push(`Volumen: ${smart(total)} mg ÷ ${smart(conc)} mg/mL = ${smart(vol)} mL`);
        extra = `Volumen a administrar: ${smart(vol)} mL`;
      }
      return { valor:smart(total), unidad:'mg', extra, pasos };
    },
    nota:AVISO
  },
  {
    id:'dilucion', nombre:'Diluciones', icon:'flask2', color:'amber',
    desc:'Calcula cuánto medicamento concentrado y cuánto solvente necesitas.',
    campos:[
      { key:'c1', label:'Concentración inicial', unit:'mg/mL', placeholder:'500' },
      { key:'c2', label:'Concentración deseada', unit:'mg/mL', placeholder:'50' },
      { key:'v2', label:'Volumen final', unit:'mL', placeholder:'100' }
    ],
    formula:'C1 × V1 = C2 × V2 → V1 = (C2 × V2) ÷ C1 · solvente = V2 − V1',
    compute(v){
      const c1 = num(v.c1), c2 = num(v.c2), v2 = num(v.v2);
      if (c1 === null || c2 === null || v2 === null || c1 <= 0 || c2 <= 0 || v2 <= 0) return null;
      if (c2 > c1) return { valor:'—', unidad:'', extra:'La concentración deseada no puede ser mayor que la inicial.', pasos:['Revisa los datos: no se puede concentrar una solución diluyéndola.'] };
      const v1 = (c2 * v2) / c1;
      const solvente = v2 - v1;
      return {
        valor:smart(v1), unidad:'mL del concentrado',
        extra:`Agrega ${smart(solvente)} mL de solvente`,
        pasos:[
          `Fórmula: C1 × V1 = C2 × V2`,
          `Despeje: V1 = (${smart(c2)} × ${smart(v2)}) ÷ ${smart(c1)}`,
          `V1 = ${smart(c2 * v2)} ÷ ${smart(c1)} = ${smart(v1)} mL`,
          `Solvente: ${smart(v2)} mL − ${smart(v1)} mL = ${smart(solvente)} mL`
        ]
      };
    },
    nota:'Verifica compatibilidad, estabilidad y el diluyente indicado en la ficha técnica. No todas las diluciones son compatibles.'
  },
  {
    id:'balance', nombre:'Balance hídrico', icon:'activity', color:'blue',
    desc:'Compara ingresos y egresos de líquidos en un periodo.',
    campos:[
      { key:'ingresos', label:'Ingresos totales', unit:'mL', placeholder:'2000' },
      { key:'egresos', label:'Egresos totales', unit:'mL', placeholder:'1800' },
      { key:'peso', label:'Peso (opcional)', unit:'kg', placeholder:'para pérdidas insensibles' },
      { key:'horas', label:'Horas del periodo', unit:'h', placeholder:'24' }
    ],
    formula:'balance = ingresos − egresos · insensibles ≈ 0.5 mL/kg/h (estimación)',
    compute(v){
      const ing = num(v.ingresos), egr = num(v.egresos);
      if (ing === null || egr === null) return null;
      const bal = ing - egr;
      const pasos = [`Balance: ${smart(ing)} mL − ${smart(egr)} mL = ${smart(bal)} mL`];
      let extra = bal > 0 ? 'Balance positivo: retención de líquidos.' : bal < 0 ? 'Balance negativo: pérdida neta de líquidos.' : 'Balance neutro.';
      const peso = num(v.peso), horas = num(v.horas);
      if (peso && horas && peso > 0 && horas > 0) {
        const ins = 0.5 * peso * horas;
        pasos.push(`Pérdidas insensibles estimadas: 0.5 × ${peso} kg × ${horas} h = ${smart(ins)} mL`);
        pasos.push(`Balance ajustado: ${smart(bal)} mL − ${smart(ins)} mL = ${smart(bal - ins)} mL`);
        extra = `${extra} Incluye estimación de insensibles.`;
      }
      return { valor:smart(bal), unidad:'mL', extra, pasos };
    },
    nota:'Registra todos los ingresos y egresos del periodo. La estimación de pérdidas insensibles es aproximada y debe ajustarse al protocolo.'
  },
  {
    id:'imc', nombre:'Índice de masa corporal', icon:'scale', color:'amber',
    desc:'Relaciona el peso con la talla para clasificar el estado nutricional en adultos.',
    campos:[
      { key:'peso', label:'Peso', unit:'kg', placeholder:'70' },
      { key:'talla', label:'Talla', unit:'cm', placeholder:'170' }
    ],
    formula:'IMC = peso (kg) ÷ talla (m)²',
    compute(v){
      const peso = num(v.peso), talla = num(v.talla);
      if (peso === null || talla === null || peso <= 0 || talla <= 0) return null;
      const m = talla > 3 ? talla / 100 : talla;
      const imc = peso / (m * m);
      let clas = 'Peso normal';
      if (imc < 18.5) clas = 'Bajo peso';
      else if (imc < 25) clas = 'Peso normal';
      else if (imc < 30) clas = 'Sobrepeso';
      else if (imc < 35) clas = 'Obesidad grado I';
      else if (imc < 40) clas = 'Obesidad grado II';
      else clas = 'Obesidad grado III';
      return {
        valor:smart(imc), unidad:'kg/m²',
        extra:clas,
        pasos:[
          `Talla en metros: ${smart(m)} m`,
          `Talla al cuadrado: ${smart(m)}² = ${smart(m * m)}`,
          `IMC: ${peso} ÷ ${smart(m * m)} = ${smart(imc)} kg/m²`,
          `Clasificación: ${clas}`
        ]
      };
    },
    nota:'El IMC es una referencia poblacional. No sustituye la valoración nutricional individual (masa muscular, edema, embarazo, edad).'
  },
  {
    id:'velocidad', nombre:'Velocidad de infusión', icon:'clock', color:'coral',
    desc:'Obtiene los mililitros por hora y las gotas por minuto de una infusión.',
    campos:[
      { key:'vol', label:'Volumen', unit:'mL', placeholder:'500' },
      { key:'horas', label:'Tiempo', unit:'h', placeholder:'4' }
    ],
    formula:'velocidad = volumen ÷ tiempo · gotas/min = (volumen × 20) ÷ (tiempo × 60)',
    compute(v){
      const vol = num(v.vol), h = num(v.horas);
      if (vol === null || h === null || vol <= 0 || h <= 0) return null;
      const mlh = vol / h;
      const gotas = (vol * 20) / (h * 60);
      return {
        valor:smart(mlh), unidad:'mL/h',
        extra:`Equivale a ${smart(gotas)} gotas/min (factor 20)`,
        pasos:[
          `Velocidad: ${vol} mL ÷ ${h} h = ${smart(mlh)} mL/h`,
          `Gotas: (${vol} × 20) ÷ (${h} × 60) = ${smart(gotas)} gotas/min`
        ]
      };
    },
    nota:AVISO
  },
  {
    id:'tiempo', nombre:'Tiempo de infusión', icon:'clock', color:'violet',
    desc:'Calcula cuánto tardará una solución a una velocidad determinada.',
    campos:[
      { key:'vol', label:'Volumen', unit:'mL', placeholder:'500' },
      { key:'vel', label:'Velocidad', unit:'mL/h', placeholder:'100' }
    ],
    formula:'tiempo (h) = volumen ÷ velocidad',
    compute(v){
      const vol = num(v.vol), vel = num(v.vel);
      if (vol === null || vel === null || vol <= 0 || vel <= 0) return null;
      const h = vol / vel;
      const hh = Math.floor(h);
      const mm = Math.round((h - hh) * 60);
      const mmAdj = mm === 60 ? 0 : mm;
      const hhAdj = mm === 60 ? hh + 1 : hh;
      return {
        valor:smart(h), unidad:'h',
        extra:`Equivale a ${hhAdj} h ${String(mmAdj).padStart(2, '0')} min`,
        pasos:[
          `Tiempo: ${vol} mL ÷ ${smart(vel)} mL/h = ${smart(h)} h`,
          `Conversión: ${hhAdj} horas con ${mmAdj} minutos`
        ]
      };
    },
    nota:AVISO
  }

  ,{
    id:'glasgow', nombre:'Escala de Glasgow', icon:'activity', color:'coral',
    desc:'Suma ocular + verbal + motora (3 a 15) para valorar nivel de conciencia.',
    campos:[
      { key:'ocular', label:'Respuesta ocular', type:'select', options:[
        { value:4, label:'4 · Espontánea' },{ value:3, label:'3 · A la voz' },{ value:2, label:'2 · Al dolor' },{ value:1, label:'1 · Ninguna' }]},
      { key:'verbal', label:'Respuesta verbal', type:'select', options:[
        { value:5, label:'5 · Orientado' },{ value:4, label:'4 · Confuso' },{ value:3, label:'3 · Palabras inapropiadas' },{ value:2, label:'2 · Sonidos incomprensibles' },{ value:1, label:'1 · Ninguna' }]},
      { key:'motora', label:'Respuesta motora', type:'select', options:[
        { value:6, label:'6 · Obedece órdenes' },{ value:5, label:'5 · Localiza el dolor' },{ value:4, label:'4 · Retira ante el dolor' },{ value:3, label:'3 · Flexión anormal' },{ value:2, label:'2 · Extensión anormal' },{ value:1, label:'1 · Ninguna' }]}
    ],
    formula:'Glasgow = ocular (1–4) + verbal (1–5) + motora (1–6)',
    compute(v){
      const o=num(v.ocular)||4, ve=num(v.verbal)||5, m=num(v.motora)||6;
      const total=o+ve+m;
      const nivel = total>=13 ? 'Leve (13–15)' : total>=9 ? 'Moderado (9–12)' : 'Grave (≤8): vía aérea en riesgo, avisa de inmediato';
      return { valor:String(total), unidad:'/ 15', extra:nivel,
        pasos:[`Ocular ${o} + verbal ${ve} + motora ${m} = ${total}`, 'Registra también cada componente por separado (ej. O3 V4 M5).'] };
    },
    nota:AVISO
  },
  {
    id:'news2', nombre:'NEWS2', icon:'heartPulse', color:'violet',
    desc:'Puntaje de alerta temprana con signos vitales en adultos (sin SpO2 escala 2).',
    campos:[
      { key:'fr', label:'Frecuencia respiratoria', unit:'resp/min', placeholder:'16' },
      { key:'spo2', label:'SpO2', unit:'%', placeholder:'98' },
      { key:'o2', label:'Oxígeno suplementario', type:'select', options:[{value:0,label:'No · aire ambiente'},{value:2,label:'Sí · +2 puntos'}]},
      { key:'tas', label:'Presión arterial sistólica', unit:'mmHg', placeholder:'120' },
      { key:'fc', label:'Frecuencia cardiaca', unit:'lat/min', placeholder:'72' },
      { key:'temp', label:'Temperatura', unit:'°C', placeholder:'36.8' },
      { key:'conciencia', label:'Conciencia', type:'select', options:[{value:0,label:'Alerta'},{value:3,label:'Confusión nueva / voz / dolor / no responde (+3)'}]}
    ],
    formula:'NEWS2 = suma de puntos por FR, SpO2, O2, PAS, FC, temperatura y conciencia',
    compute(v){
      const fr=num(v.fr), spo2=num(v.spo2), tas=num(v.tas), fc=num(v.fc), temp=num(v.temp);
      if ([fr,spo2,tas,fc,temp].some(x=>x===null)) return null;
      const pFR = fr<=8||fr>=25?3:fr>=21?2:(fr>=9&&fr<=11)?1:0;
      const pSp = spo2<=91?3:spo2<=93?2:spo2<=95?1:0;
      const pO2 = num(v.o2)||0;
      const pPAS = tas<=90||tas>=220?3:tas<=100?2:tas<=110?1:0;
      const pFC = fc<=40||fc>=131?3:(fc>=111||fc<=50)?1:fc>=91?1:0;
      const pFC2 = fc>=111&&fc<=130?2:pFC;
      const pT = temp<=35?3:temp>=39.1?2:(temp<=36||temp>=38.1)?1:0;
      const pC = num(v.conciencia)||0;
      const total=pFR+pSp+pO2+pPAS+pFC2+pT+pC;
      const nivel = total>=7?'Alto (≥7): respuesta urgente':total>=5?'Medio (5–6): revisión urgente':total>=1?'Bajo (1–4): vigilar y repetir':'0: seguir monitoreo habitual';
      return { valor:String(total), unidad:'puntos', extra:nivel,
        pasos:[`FR ${pFR} · SpO2 ${pSp} · O2 ${pO2} · PAS ${pPAS} · FC ${pFC2} · Temp ${pT} · Conciencia ${pC}`,`Total = ${total}. Un solo parámetro con 3 puntos también exige revisión.`] };
    },
    nota:AVISO
  },
  {
    id:'quemada', nombre:'Superficie quemada', icon:'activity', color:'amber',
    desc:'Regla de los nueves en adulto para estimar % de superficie corporal quemada.',
    campos:[
      { key:'cabeza', label:'Cabeza y cuello', type:'select', options:[{value:0,label:'0%'},{value:4.5,label:'Mitad · 4.5%'},{value:9,label:'Completa · 9%'}]},
      { key:'brazos', label:'Brazos (cada uno 9%)', type:'select', options:[{value:0,label:'Ninguno'},{value:9,label:'Uno · 9%'},{value:18,label:'Ambos · 18%'}]},
      { key:'tronco', label:'Tronco anterior + posterior (18% c/u)', type:'select', options:[{value:0,label:'0%'},{value:18,label:'Una cara · 18%'},{value:36,label:'Ambas · 36%'}]},
      { key:'piernas', label:'Piernas (cada una 18%)', type:'select', options:[{value:0,label:'Ninguna'},{value:18,label:'Una · 18%'},{value:36,label:'Ambas · 36%'}]},
      { key:'perine', label:'Periné', type:'select', options:[{value:0,label:'No'},{value:1,label:'Sí · 1%'}]}
    ],
    formula:'Regla de los nueves (adulto): cabeza 9, brazo 9, tronco 36, pierna 18, periné 1',
    compute(v){
      const total=(num(v.cabeza)||0)+(num(v.brazos)||0)+(num(v.tronco)||0)+(num(v.piernas)||0)+(num(v.perine)||0);
      if (!total) return null;
      return { valor:smart(total), unidad:'% SCQ', extra: total>=20?'Quemadura mayor: manejo especializado y líquidos según protocolo':'Estima también profundidad y zonas especiales (cara, manos, articulaciones)',
        pasos:[`Suma de zonas = ${smart(total)}% de superficie corporal quemada`, 'En niños las proporciones cambian: usa la tabla de Lund-Browder.'] };
    },
    nota:AVISO
  },
  {
    id:'fpp', nombre:'Fecha probable de parto', icon:'calendar', color:'blue',
    desc:'Regla de Naegele desde la fecha de última menstruación (FUM) y edad gestacional hoy.',
    campos:[ { key:'fum', label:'FUM (AAAA-MM-DD)', type:'text', placeholder:'2026-01-15' } ],
    formula:'FPP = FUM + 7 días − 3 meses + 1 año (ciclos regulares de 28 días)',
    compute(v){
      const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v.fum||'').trim());
      if (!m) return null;
      const fum=new Date(+m[1], +m[2]-1, +m[3]);
      if (isNaN(fum)) return null;
      const fpp=new Date(fum); fpp.setDate(fpp.getDate()+7); fpp.setMonth(fpp.getMonth()-3); fpp.setFullYear(fpp.getFullYear()+1);
      const dias=Math.floor((Date.now()-fum.getTime())/86400000);
      const sem=Math.floor(dias/7), resto=dias%7;
      const fmt=d=>d.toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
      return { valor:fmt(fpp), unidad:'', extra: dias>=0?`Edad gestacional hoy: ${sem} semanas + ${resto} días`:'La FUM está en el futuro: revisa la fecha',
        pasos:[`FUM: ${fmt(fum)}`, `+7 días, −3 meses, +1 año = ${fmt(fpp)}`, 'Confirma con ultrasonido del primer trimestre cuando exista.'] };
    },
    nota:AVISO
  },
  {
    id:'dosis-pediatrica', nombre:'Dosis pediátrica con tope', icon:'scale', color:'violet',
    desc:'Dosis por peso sin pasar la dosis máxima indicada.',
    campos:[
      { key:'peso', label:'Peso', unit:'kg', placeholder:'18' },
      { key:'mgkg', label:'Dosis indicada', unit:'mg/kg', placeholder:'15' },
      { key:'tope', label:'Dosis máxima por toma', unit:'mg', placeholder:'500' },
      { key:'conc', label:'Concentración (opcional)', unit:'mg/mL', placeholder:'24' }
    ],
    formula:'dosis = mínimo(peso × mg/kg, dosis máxima)',
    compute(v){
      const peso=num(v.peso), mgkg=num(v.mgkg), tope=num(v.tope), conc=num(v.conc);
      if (!peso||!mgkg||peso<=0||mgkg<=0) return null;
      const calc=peso*mgkg;
      const dosis=tope&&tope>0?Math.min(calc,tope):calc;
      const pasos=[`${peso} kg × ${mgkg} mg/kg = ${smart(calc)} mg`];
      if (tope&&calc>tope) pasos.push(`Supera el tope de ${tope} mg: se usa ${smart(dosis)} mg.`);
      if (conc&&conc>0) pasos.push(`Volumen: ${smart(dosis)} mg ÷ ${conc} mg/mL = ${smart(dosis/conc)} mL`);
      return { valor:smart(dosis), unidad:'mg', extra: conc&&conc>0?`Equivale a ${smart(dosis/conc)} mL`:'Verifica la presentación antes de preparar', pasos };
    },
    nota:AVISO
  }
];
