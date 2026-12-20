export const SIGNOS_VITALES = [
  { grupo:'Recién nacido', fc:'100 – 160', fr:'30 – 60', ta:'60 – 90 / 20 – 60', temp:'36.5 – 37.5 °C', spo2:'≥ 95%' },
  { grupo:'Lactante (1 – 12 meses)', fc:'90 – 140', fr:'24 – 40', ta:'70 – 100 / 50 – 70', temp:'36.5 – 37.5 °C', spo2:'≥ 95%' },
  { grupo:'Preescolar (1 – 5 años)', fc:'80 – 120', fr:'22 – 30', ta:'80 – 110 / 50 – 80', temp:'36.5 – 37.5 °C', spo2:'≥ 95%' },
  { grupo:'Escolar (6 – 12 años)', fc:'70 – 110', fr:'18 – 25', ta:'90 – 120 / 60 – 80', temp:'36.5 – 37.5 °C', spo2:'≥ 95%' },
  { grupo:'Adolescente', fc:'60 – 100', fr:'12 – 20', ta:'100 – 120 / 60 – 80', temp:'36.5 – 37.5 °C', spo2:'≥ 95%' },
  { grupo:'Adulto', fc:'60 – 100', fr:'12 – 20', ta:'< 120 / < 80 (óptima)', temp:'36.5 – 37.5 °C', spo2:'95 – 100%' },
  { grupo:'Adulto mayor', fc:'60 – 100', fr:'12 – 20', ta:'< 130 / < 80 (según guía)', temp:'36.0 – 37.5 °C', spo2:'≥ 95%' }
];

export const LABORATORIO = [
  {
    grupo:'Hemograma', icon:'drop', items:[
      { prueba:'Hemoglobina', valores:'H 13.5 – 17.5 g/dL · M 12.0 – 15.5 g/dL' },
      { prueba:'Hematocrito', valores:'H 41 – 53% · M 36 – 46%' },
      { prueba:'Leucocitos', valores:'4,000 – 11,000 /µL' },
      { prueba:'Neutrófilos', valores:'40 – 70%' },
      { prueba:'Linfocitos', valores:'20 – 45%' },
      { prueba:'Plaquetas', valores:'150,000 – 450,000 /µL' }
    ]
  },
  {
    grupo:'Química sanguínea', icon:'flask2', items:[
      { prueba:'Glucosa en ayuno', valores:'70 – 100 mg/dL' },
      { prueba:'Urea', valores:'15 – 45 mg/dL' },
      { prueba:'Creatinina', valores:'H 0.7 – 1.3 mg/dL · M 0.6 – 1.1 mg/dL' },
      { prueba:'Ácido úrico', valores:'H 3.5 – 7.2 mg/dL · M 2.6 – 6.0 mg/dL' },
      { prueba:'Colesterol total', valores:'< 200 mg/dL' },
      { prueba:'LDL', valores:'< 100 mg/dL' },
      { prueba:'HDL', valores:'> 40 mg/dL (H) · > 50 mg/dL (M)' },
      { prueba:'Triglicéridos', valores:'< 150 mg/dL' }
    ]
  },
  {
    grupo:'Electrolitos', icon:'activity', items:[
      { prueba:'Sodio', valores:'135 – 145 mEq/L' },
      { prueba:'Potasio', valores:'3.5 – 5.1 mEq/L' },
      { prueba:'Cloro', valores:'98 – 107 mEq/L' },
      { prueba:'Calcio', valores:'8.6 – 10.3 mg/dL' },
      { prueba:'Magnesio', valores:'1.7 – 2.2 mg/dL' }
    ]
  },
  {
    grupo:'Coagulación', icon:'clock', items:[
      { prueba:'Tiempo de protrombina (TP)', valores:'11 – 13.5 s' },
      { prueba:'INR', valores:'0.8 – 1.2 (sin anticoagulación)' },
      { prueba:'TTPa', valores:'25 – 35 s' },
      { prueba:'Fibrinógeno', valores:'200 – 400 mg/dL' }
    ]
  },
  {
    grupo:'Otros estudios', icon:'flask', items:[
      { prueba:'Hemoglobina glucosilada', valores:'< 5.7% (normal)' },
      { prueba:'Lactato', valores:'0.5 – 2.2 mmol/L' },
      { prueba:'PCR', valores:'< 5 mg/L (varía por método)' },
      { prueba:'Bilirrubina total', valores:'0.3 – 1.2 mg/dL' }
    ]
  }
];

export const ABREVIATURAS = [
  { a:'TA', s:'Tensión arterial' }, { a:'FC', s:'Frecuencia cardiaca' }, { a:'FR', s:'Frecuencia respiratoria' },
  { a:'SpO2', s:'Saturación de oxígeno' }, { a:'Temp', s:'Temperatura' }, { a:'IMC', s:'Índice de masa corporal' },
  { a:'IV', s:'Intravenoso' }, { a:'IM', s:'Intramuscular' }, { a:'SC', s:'Subcutáneo' }, { a:'VO', s:'Vía oral' },
  { a:'NPO', s:'Nada por vía oral' }, { a:'SNG', s:'Sonda nasogástrica' }, { a:'SVP', s:'Sonda vesical a permanencia' },
  { a:'PVC', s:'Presión venosa central' }, { a:'ECG', s:'Electrocardiograma' }, { a:'RCP', s:'Reanimación cardiopulmonar' },
  { a:'IAM', s:'Infarto agudo de miocardio' }, { a:'EPOC', s:'Enfermedad pulmonar obstructiva crónica' },
  { a:'ERC', s:'Enfermedad renal crónica' }, { a:'IRA', s:'Insuficiencia renal aguda' }, { a:'HTA', s:'Hipertensión arterial' },
  { a:'DM', s:'Diabetes mellitus' }, { a:'UPP', s:'Úlcera por presión' }, { a:'AINE', s:'Antiinflamatorio no esteroideo' },
  { a:'IBP', s:'Inhibidor de la bomba de protones' }, { a:'IECA', s:'Inhibidor de la enzima convertidora de angiotensina' },
  { a:'ARA II', s:'Antagonista del receptor de angiotensina II' }, { a:'BIC', s:'Bomba de infusión continua' },
  { a:'RPBI', s:'Residuos peligrosos biológico-infecciosos' }, { a:'NOM', s:'Norma Oficial Mexicana' }
];

export const TERMINOLOGIA = [
  { t:'Disnea', d:'Sensación subjetiva de dificultad para respirar.' },
  { t:'Ortopnea', d:'Disnea que aparece al estar acostado y mejora al incorporarse.' },
  { t:'Taquipnea', d:'Frecuencia respiratoria aumentada por encima del rango esperado.' },
  { t:'Bradipnea', d:'Frecuencia respiratoria disminuida por debajo del rango esperado.' },
  { t:'Apnea', d:'Ausencia de respiración.' },
  { t:'Cianosis', d:'Coloración azulada de piel o mucosas por hipoxemia.' },
  { t:'Edema', d:'Acumulación de líquido en el espacio intersticial.' },
  { t:'Ascitis', d:'Acumulación de líquido en la cavidad peritoneal.' },
  { t:'Oliguria', d:'Disminución del volumen de orina.' },
  { t:'Anuria', d:'Ausencia o volumen mínimo de orina.' },
  { t:'Poliuria', d:'Aumento del volumen de orina.' },
  { t:'Íleo', d:'Parálisis del movimiento intestinal.' },
  { t:'Eritema', d:'Enrojecimiento de la piel por vasodilatación.' },
  { t:'Exudado', d:'Líquido que sale de una herida por inflamación.' },
  { t:'Dehiscencia', d:'Apertura espontánea de una herida quirúrgica.' },
  { t:'Necrosis', d:'Muerte del tejido por falta de irrigación o lesión.' },
  { t:'Bradicardia', d:'Frecuencia cardiaca por debajo del rango esperado.' },
  { t:'Taquicardia', d:'Frecuencia cardiaca por encima del rango esperado.' }
];

export const ESCALAS = [
  {
    nombre:'Escala de coma de Glasgow', rango:'3 – 15 puntos', uso:'Nivel de conciencia',
    detalle:[
      'Apertura ocular: 4 espontánea, 3 a la voz, 2 al dolor, 1 sin respuesta.',
      'Respuesta verbal: 5 orientada, 4 confusa, 3 palabras inapropiadas, 2 sonidos, 1 sin respuesta.',
      'Respuesta motora: 6 obedece, 5 localiza, 4 retira, 3 flexión anormal, 2 extensión, 1 sin respuesta.',
      'Interpretación general: 13 – 15 leve, 9 – 12 moderado, 3 – 8 grave.'
    ]
  },
  {
    nombre:'Escala visual analógica del dolor', rango:'0 – 10', uso:'Intensidad del dolor',
    detalle:['0 = sin dolor.','1 – 3 = dolor leve.','4 – 6 = dolor moderado.','7 – 10 = dolor severo.','Registra en reposo y en movimiento.']
  },
  {
    nombre:'Escala de Braden', rango:'6 – 23', uso:'Riesgo de úlceras por presión',
    detalle:['Evalúa percepción sensorial, humedad, actividad, movilidad, nutrición y fricción.','≤ 9 riesgo muy alto, 10 – 12 alto, 13 – 14 moderado, 15 – 18 bajo, ≥ 19 sin riesgo.']
  },
  {
    nombre:'Escala de Norton', rango:'5 – 20', uso:'Riesgo de úlceras por presión',
    detalle:['Evalúa estado físico, mental, actividad, movilidad e incontinencia.','≤ 14 indica riesgo; menor puntuación, mayor riesgo.']
  },
  {
    nombre:'Apgar', rango:'0 – 10', uso:'Valoración del recién nacido',
    detalle:['Frecuencia cardiaca, respiración, tono muscular, reflejos y color.','Se valora al minuto y a los 5 minutos.','7 – 10 normal, 4 – 6 depresión moderada, 0 – 3 depresión grave.']
  },
  {
    nombre:'Aldrete', rango:'0 – 10', uso:'Recuperación posanestésica',
    detalle:['Actividad, respiración, circulación, conciencia y saturación.','≥ 9 sugiere criterios de alta de recuperación, según protocolo.']
  }
];

export const HERIDAS = [
  { tipo:'Herida aguda', d:'Lesión que evoluciona de forma esperada y cicatriza en un tiempo previsible.' },
  { tipo:'Herida crónica', d:'No cicatriza en el tiempo esperado; frecuente en úlceras por presión, pie diabético y venosas.' },
  { tipo:'Herida quirúrgica', d:'Producida de forma controlada durante un procedimiento; puede ser limpia, limpia-contaminada o contaminada.' },
  { tipo:'Herida contusa', d:'Producida por impacto; bordes irregulares y hematoma.' },
  { tipo:'Herida lacerante', d:'Desgarro de tejidos por tracción o fricción.' },
  { tipo:'Herida punzante', d:'Producida por objeto puntiagudo; riesgo de infección profunda.' },
  { tipo:'Úlcera por presión', d:'Lesión por presión prolongada; se clasifica por estadios según profundidad.' },
  { tipo:'Quemadura', d:'Lesión por calor, frío, químicos o electricidad; se clasifica por profundidad y extensión.' }
];

export const SIGNOS_INFECCION = [
  'Enrojecimiento que se extiende alrededor de la herida',
  'Calor local y aumento del dolor',
  'Exudado purulento o de olor fétido',
  'Fiebre o escalofríos',
  'Bordes separados o dehiscencia',
  'Retraso de la cicatrización'
];

export const GUIAS = [
  {
    titulo:'Los 5 momentos de la higiene de manos (OMS)', icon:'drop', color:'blue',
    puntos:[
      'Antes de tocar al paciente.',
      'Antes de realizar una tarea aséptica.',
      'Después del riesgo de exposición a fluidos corporales.',
      'Después del contacto con el paciente.',
      'Después del contacto con el entorno del paciente.'
    ]
  },
  {
    titulo:'Precauciones estándar', icon:'shield', color:'blue',
    puntos:[
      'Higiene de manos antes y después del contacto.',
      'Guantes cuando exista riesgo de contacto con fluidos.',
      'Protección ocular y facial ante salpicaduras.',
      'Bata cuando haya riesgo de contaminación de la ropa.',
      'Manejo seguro de punzocortantes y vacunación del personal.'
    ]
  },
  {
    titulo:'Administración segura de medicamentos', icon:'pill', color:'violet',
    puntos:[
      'Verifica los cinco correctos en cada administración.',
      'Confirma alergias y peso del paciente.',
      'Realiza doble chequeo en medicamentos de alto riesgo.',
      'No interrumpas la preparación ni la administración.',
      'Registra de inmediato y notifica cualquier error.'
    ]
  },
  {
    titulo:'Prevención de caídas', icon:'alert', color:'amber',
    puntos:[
      'Valora el riesgo al ingreso y en cada turno.',
      'Mantén la cama en posición baja y con frenos.',
      'Deja el timbre y objetos personales al alcance.',
      'Acompaña la deambulación de pacientes de riesgo.',
      'Señaliza el riesgo y educa al paciente y la familia.'
    ]
  },
  {
    titulo:'Movilización y transferencia segura', icon:'activity', color:'coral',
    puntos:[
      'Evalúa la capacidad del paciente antes de movilizarlo.',
      'Usa ayudas mecánicas cuando estén indicadas.',
      'Mantén la espalda recta y flexiona las rodillas.',
      'Solicita apoyo para pacientes con alto riesgo.',
      'Verifica sondas, vías y drenajes antes de mover.'
    ]
  }
];
