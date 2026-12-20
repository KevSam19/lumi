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
];
