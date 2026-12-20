export const MATERIAS = [
  {
    id:'anatomia', nombre:'Anatomía', icon:'layers', color:'blue', descripcion:'Estructura del cuerpo humano y organización de sus sistemas.',
    temas:[
      {
        titulo:'Sistema cardiovascular', resumen:'Bomba central, red de vasos y circulación pulmonar y sistémica.',
        puntos:[
          'El corazón tiene cuatro cavidades: dos aurículas y dos ventrículos.',
          'El ventrículo derecho impulsa sangre a los pulmones; el izquierdo, al resto del cuerpo.',
          'Las arterias llevan sangre desde el corazón y las venas la regresan.',
          'Las válvulas impiden el retroceso de la sangre.',
          'La arteria coronaria irriga el propio músculo cardiaco.'
        ]
      },
      {
        titulo:'Sistema respiratorio', resumen:'Conduce el aire y realiza el intercambio gaseoso en los alveolos.',
        puntos:[
          'Vías altas: nariz, faringe y laringe; vías bajas: tráquea, bronquios y bronquiolos.',
          'El alveolo es la unidad de intercambio gaseoso.',
          'El diafragma es el principal músculo de la inspiración.',
          'La pleura recubre el pulmón y la cavidad torácica.',
          'La relación ventilación-perfusión determina la oxigenación.'
        ]
      },
      {
        titulo:'Sistema nervioso', resumen:'Coordina la percepción, el movimiento y las funciones vitales.',
        puntos:[
          'Sistema nervioso central: encéfalo y médula espinal.',
          'Sistema nervioso periférico: nervios craneales, raquídeos y autónomo.',
          'El simpático activa la respuesta de alerta; el parasimpático favorece el reposo.',
          'El encéfalo incluye corteza, diencéfalo, tronco y cerebelo.',
          'La barrera hematoencefálica protege el tejido nervioso.'
        ]
      },
      {
        titulo:'Sistema renal y urinario', resumen:'Filtra la sangre, regula líquidos y electrolitos y produce orina.',
        puntos:[
          'La nefrona es la unidad funcional del riñón.',
          'El glomérulo filtra el plasma; los túbulos reabsorben y secretan.',
          'El riñón regula el equilibrio ácido-base y la presión arterial.',
          'Produce eritropoyetina y participa en la activación de la vitamina D.',
          'La vejiga almacena la orina hasta su eliminación.'
        ]
      },
      {
        titulo:'Sistema digestivo', resumen:'Digiere los alimentos y absorbe nutrimentos.',
        puntos:[
          'Tubo digestivo: boca, esófago, estómago, intestino delgado y grueso.',
          'El hígado produce bilis y metaboliza nutrimentos y fármacos.',
          'El páncreas aporta enzimas digestivas y hormonas.',
          'La absorción principal ocurre en el intestino delgado.',
          'El intestino grueso reabsorbe agua y forma las heces.'
        ]
      }
    ]
  },
  {
    id:'fisiologia', nombre:'Fisiología', icon:'activity', color:'coral', descripcion:'Funciones y mecanismos que mantienen la vida.',
    temas:[
      {
        titulo:'Homeostasis y líquidos corporales', resumen:'Equilibrio dinámico del medio interno.',
        puntos:[
          'El agua corporal se distribuye en compartimentos intracelular y extracelular.',
          'La osmolaridad guía el movimiento de agua entre compartimentos.',
          'Los riñones y las hormonas regulan volumen y concentración.',
          'La sed y la hormona antidiurética participan en el balance hídrico.',
          'Los cambios de volumen alteran la presión arterial.'
        ]
      },
      {
        titulo:'Gasto cardiaco y perfusión', resumen:'Volumen que bombea el corazón y llegada de sangre a los tejidos.',
        puntos:[
          'Gasto cardiaco = frecuencia cardiaca × volumen sistólico.',
          'La precarga, la poscarga y la contractilidad modifican el volumen sistólico.',
          'La presión arterial depende del gasto cardiaco y la resistencia periférica.',
          'La perfusión tisular se valora con llenado capilar, diuresis y estado mental.',
          'La hipoperfusión sostenida lleva a disfunción de órganos.'
        ]
      },
      {
        titulo:'Equilibrio ácido-base', resumen:'Regulación del pH sanguíneo mediante pulmones y riñones.',
        puntos:[
          'El pH arterial normal se mantiene en un rango estrecho.',
          'El bicarbonato es el principal amortiguador del plasma.',
          'Los pulmones regulan el CO2 y los riñones el bicarbonato.',
          'La acidosis respiratoria se relaciona con hipoventilación.',
          'La compensación puede ser respiratoria o metabólica.'
        ]
      },
      {
        titulo:'Regulación de la glucemia', resumen:'Balance entre insulina, glucagón y otros factores.',
        puntos:[
          'La insulina favorece la entrada de glucosa a las células.',
          'El glucagón moviliza glucosa desde el hígado.',
          'El estrés y las infecciones elevan la glucemia.',
          'La hipoglucemia afecta primero al sistema nervioso.',
          'El autocontrol y la educación mejoran los resultados.'
        ]
      }
    ]
  },
  {
    id:'farmacologia', nombre:'Farmacología', icon:'pill', color:'violet', descripcion:'Cómo actúan los medicamentos y cómo administrarlos con seguridad.',
    temas:[
      {
        titulo:'Farmacocinética', resumen:'Recorrido del fármaco: absorción, distribución, metabolismo y excreción.',
        puntos:[
          'La absorción depende de la vía, la forma farmacéutica y el flujo sanguíneo.',
          'La distribución depende de la unión a proteínas y del tejido adiposo.',
          'El hígado metaboliza la mayoría de los fármacos.',
          'Los riñones excretan metabolitos y fármacos activos.',
          'La vida media orienta la frecuencia de administración.'
        ]
      },
      {
        titulo:'Farmacodinamia', resumen:'Efecto del fármaco sobre el organismo y su relación con la dosis.',
        puntos:[
          'Un agonista activa el receptor; un antagonista lo bloquea.',
          'La dosis-respuesta describe el efecto según la concentración.',
          'El índice terapéutico estrecho implica mayor riesgo.',
          'Los efectos adversos pueden ser predecibles o idiosincrásicos.',
          'La tolerancia reduce el efecto con el uso repetido.'
        ]
      },
      {
        titulo:'Vías de administración', resumen:'Elección de la vía según el efecto buscado y el estado del paciente.',
        puntos:[
          'La vía oral es cómoda pero depende de la absorción digestiva.',
          'La vía intravenosa logra efecto rápido y control preciso.',
          'La vía intramuscular depende de la perfusión del músculo.',
          'La vía subcutánea es útil para absorción lenta y sostenida.',
          'La vía inhalada ofrece efecto local en la vía aérea.'
        ]
      },
      {
        titulo:'Seguridad y errores de medicación', resumen:'Prevención de daños evitables durante el proceso farmacoterapéutico.',
        puntos:[
          'Verifica los cinco correctos: paciente, medicamento, dosis, vía y hora.',
          'Los medicamentos de alto riesgo requieren doble chequeo.',
          'Confirma alergias antes de cada administración.',
          'Registra de inmediato lo administrado.',
          'Notifica los errores para aprender y prevenir.'
        ]
      }
    ]
  },
  {
    id:'patologias', nombre:'Patologías', icon:'stethoscope', color:'amber', descripcion:'Enfermedades frecuentes, signos clave y cuidados generales.',
    temas:[
      {
        titulo:'Hipertensión arterial', resumen:'Elevación sostenida de la presión arterial que daña órganos blanco.',
        puntos:[
          'Puede ser asintomática durante años.',
          'Se confirma con mediciones repetidas y técnica correcta.',
          'Afecta corazón, riñón, retina y cerebro.',
          'El tratamiento incluye estilo de vida y fármacos.',
          'La adherencia y el autocontrol son clave.'
        ]
      },
      {
        titulo:'Diabetes mellitus tipo 2', resumen:'Hiperglucemia por resistencia a la insulina y déficit progresivo de su secreción.',
        puntos:[
          'Factores de riesgo: obesidad, sedentarismo y antecedentes familiares.',
          'Los síntomas clásicos son poliuria, polidipsia y pérdida de peso.',
          'Las complicaciones son micro y macrovasculares.',
          'El control incluye alimentación, actividad física y medicamentos.',
          'La revisión periódica de los pies previene lesiones graves.'
        ]
      },
      {
        titulo:'Enfermedad pulmonar obstructiva crónica', resumen:'Limitación crónica del flujo aéreo, frecuentemente por tabaquismo.',
        puntos:[
          'Síntomas: disnea progresiva, tos y expectoración.',
          'Las exacerbaciones empeoran la función pulmonar.',
          'La oxigenoterapia se indica según valoración.',
          'La rehabilitación respiratoria mejora la capacidad funcional.',
          'La vacunación reduce complicaciones.'
        ]
      },
      {
        titulo:'Insuficiencia cardiaca', resumen:'El corazón no bombea suficiente sangre para las necesidades del cuerpo.',
        puntos:[
          'Síntomas: disnea, fatiga, edema y ortopnea.',
          'Se valora con peso diario, balance hídrico y signos de congestión.',
          'El tratamiento busca reducir la sobrecarga y mejorar la función.',
          'La restricción de sodio se indica de forma individualizada.',
          'La educación sobre signos de alarma evita reingresos.'
        ]
      },
      {
        titulo:'Sepsis', resumen:'Disfunción orgánica por respuesta desregulada a una infección.',
        puntos:[
          'Es una urgencia tiempo-dependiente.',
          'Signos de alarma: fiebre o hipotermia, taquicardia, hipotensión y confusión.',
          'La lactato y la perfusión orientan la gravedad.',
          'El tratamiento incluye antimicrobianos oportunos y soporte hemodinámico.',
          'La prevención de infecciones reduce su incidencia.'
        ]
      }
    ]
  },
  {
    id:'taxonomias', nombre:'NANDA, NIC y NOC', icon:'list', color:'blue', descripcion:'Uso del proceso de enfermería y de los lenguajes estandarizados.',
    temas:[
      {
        titulo:'Proceso de enfermería', resumen:'Método sistemático de valoración, diagnóstico, planificación, ejecución y evaluación.',
        puntos:[
          'La valoración reúne datos objetivos y subjetivos.',
          'El diagnóstico de enfermería describe respuestas humanas, no enfermedades.',
          'La planificación define resultados e intervenciones.',
          'La ejecución aplica los cuidados y registra.',
          'La evaluación compara los resultados con los objetivos.'
        ]
      },
      {
        titulo:'NANDA-I', resumen:'Taxonomía de diagnósticos de enfermería.',
        puntos:[
          'Cada diagnóstico incluye etiqueta, definición, factores relacionados y características definitorias.',
          'Se organiza por dominios y clases.',
          'Requiere juicio clínico y datos de valoración.',
          'La edición vigente está protegida por derechos de autor.',
          'Esta aplicación no reproduce su contenido; consulta la edición oficial.'
        ]
      },
      {
        titulo:'NIC', resumen:'Clasificación de intervenciones de enfermería.',
        puntos:[
          'Describe intervenciones con actividades específicas.',
          'Permite documentar y comparar cuidados.',
          'Se vincula con los diagnósticos y resultados.',
          'Requiere adaptación al contexto del paciente.',
          'Su contenido es propiedad de sus editores.'
        ]
      },
      {
        titulo:'NOC', resumen:'Clasificación de resultados de enfermería.',
        puntos:[
          'Define resultados esperados y medibles.',
          'Utiliza escalas de indicadores para evaluar el progreso.',
          'Facilita la evaluación objetiva de los cuidados.',
          'Se selecciona según el diagnóstico y el objetivo.',
          'Su contenido es propiedad de sus editores.'
        ]
      }
    ]
  },
  {
    id:'laboratorio', nombre:'Laboratorio', icon:'flask2', color:'violet', descripcion:'Interpretación general de estudios frecuentes.',
    temas:[
      {
        titulo:'Hemograma', resumen:'Serie roja, serie blanca y plaquetas.',
        puntos:[
          'La hemoglobina valora la capacidad de transporte de oxígeno.',
          'El hematocrito refleja la proporción de eritrocitos.',
          'Los leucocitos orientan sobre infección o inflamación.',
          'La fórmula diferencial describe subpoblaciones leucocitarias.',
          'Las plaquetas participan en la hemostasia.'
        ]
      },
      {
        titulo:'Química sanguínea', resumen:'Glucosa, urea, creatinina y enzimas.',
        puntos:[
          'La glucosa requiere ayuno según el estudio.',
          'La urea y la creatinina valoran función renal.',
          'Las transaminasas orientan sobre daño hepático.',
          'Los valores de referencia varían por laboratorio.',
          'Interpreta siempre en contexto clínico.'
        ]
      },
      {
        titulo:'Electrolitos', resumen:'Sodio, potasio, cloro y calcio.',
        puntos:[
          'El sodio regula el volumen y la osmolaridad.',
          'El potasio es crítico para el ritmo cardiaco.',
          'Las alteraciones graves requieren corrección monitorizada.',
          'La muestra hemolizada puede falsear el potasio.',
          'Correlaciona con el estado de hidratación.'
        ]
      },
      {
        titulo:'Coagulación', resumen:'TP, TTPa, INR y fibrinógeno.',
        puntos:[
          'El TP y el INR valoran la vía extrínseca.',
          'El TTPa valora la vía intrínseca.',
          'El INR se usa para monitorizar anticoagulación.',
          'El fibrinógeno participa en la formación del coágulo.',
          'Los anticoagulantes alteran estos resultados.'
        ]
      }
    ]
  },
  {
    id:'escalas', nombre:'Escalas clínicas', icon:'clipboard', color:'amber', descripcion:'Instrumentos para valorar estado y riesgo.',
    temas:[
      {
        titulo:'Escala de Glasgow', resumen:'Valora el nivel de conciencia.',
        puntos:[
          'Evalúa apertura ocular, respuesta verbal y respuesta motora.',
          'La puntuación total va de 3 a 15.',
          'Un descenso indica deterioro neurológico.',
          'Registra cada componente por separado.',
          'Considera factores como intubación o barrera idiomática.'
        ]
      },
      {
        titulo:'Escala visual analógica del dolor', resumen:'Mide la intensidad del dolor percibida.',
        puntos:[
          'Se expresa de 0 a 10.',
          'Debe registrarse en reposo y con movimiento.',
          'Es subjetiva y requiere comunicación con el paciente.',
          'En personas con dificultad para comunicarse se usan escalas conductuales.',
          'La reevaluación valora la eficacia del tratamiento.'
        ]
      },
      {
        titulo:'Escala de Braden', resumen:'Estima el riesgo de úlceras por presión.',
        puntos:[
          'Valora percepción sensorial, humedad, actividad, movilidad, nutrición y fricción.',
          'A menor puntuación, mayor riesgo.',
          'Orienta las medidas preventivas.',
          'Debe reevaluarse periódicamente.',
          'Complementa la valoración de la piel.'
        ]
      },
      {
        titulo:'Apgar', resumen:'Valoración rápida del recién nacido.',
        puntos:[
          'Evalúa frecuencia cardiaca, respiración, tono, reflejos y color.',
          'Se realiza al minuto y a los cinco minutos.',
          'La puntuación va de 0 a 10.',
          'No predice por sí sola el pronóstico a largo plazo.',
          'Guía la necesidad de reanimación neonatal.'
        ]
      }
    ]
  }
];

export const TARJETAS = [
  { id:'t1', materia:'Anatomía', frente:'¿Cuántas cavidades tiene el corazón?', reverso:'Cuatro: dos aurículas y dos ventrículos. El derecho maneja la circulación pulmonar y el izquierdo la sistémica.' },
  { id:'t2', materia:'Anatomía', frente:'Unidad funcional del riñón', reverso:'La nefrona: glomérulo, túbulo contorneado proximal, asa de Henle, túbulo distal y conducto colector.' },
  { id:'t3', materia:'Anatomía', frente:'Principal músculo de la inspiración', reverso:'El diafragma. Al contraerse desciende y aumenta el volumen torácico.' },
  { id:'t4', materia:'Fisiología', frente:'Fórmula del gasto cardiaco', reverso:'GC = frecuencia cardiaca × volumen sistólico. Se expresa en litros por minuto.' },
  { id:'t5', materia:'Fisiología', frente:'Principal amortiguador del plasma', reverso:'El bicarbonato (HCO3-), regulado por riñones y pulmones.' },
  { id:'t6', materia:'Fisiología', frente:'¿Qué hormona baja la glucemia?', reverso:'La insulina, producida por las células beta del páncreas. Favorece la entrada de glucosa a las células.' },
  { id:'t7', materia:'Farmacología', frente:'Los cinco correctos', reverso:'Paciente, medicamento, dosis, vía y hora correctos. A ellos se suman registro y verificación de alergias.' },
  { id:'t8', materia:'Farmacología', frente:'¿Qué significa farmacocinética?', reverso:'El recorrido del fármaco en el organismo: absorción, distribución, metabolismo y excreción.' },
  { id:'t9', materia:'Farmacología', frente:'Fármaco de alto riesgo', reverso:'Aquel con mayor probabilidad de causar daño grave si se administra mal. Ejemplos: insulina, heparina, opioides, quimioterápicos y electrolitos concentrados.' },
  { id:'t10', materia:'Laboratorio', frente:'¿Qué valora la creatinina?', reverso:'La función renal. Su elevación sugiere disminución del filtrado glomerular, aunque depende de masa muscular.' },
  { id:'t11', materia:'Laboratorio', frente:'Valor del INR en anticoagulación', reverso:'Se usa para monitorizar antagonistas de vitamina K. El objetivo depende de la indicación clínica.' },
  { id:'t12', materia:'Escalas', frente:'Rango de la escala de Glasgow', reverso:'De 3 a 15 puntos. Evalúa apertura ocular, respuesta verbal y respuesta motora.' },
  { id:'t13', materia:'Escalas', frente:'¿Qué mide la escala de Braden?', reverso:'El riesgo de úlceras por presión mediante seis subescalas. Menor puntuación, mayor riesgo.' },
  { id:'t14', materia:'Seguridad', frente:'Precauciones estándar', reverso:'Higiene de manos, guantes según riesgo, protección ocular o facial, bata y manejo seguro de punzocortantes.' },
  { id:'t15', materia:'Seguridad', frente:'Color del contenedor para punzocortantes', reverso:'Rojo, rígido, con tapa y resistente a perforaciones, según la norma de residuos biológico-infecciosos.' },
  { id:'t16', materia:'Urgencias', frente:'Relación compresiones-ventilaciones en adulto', reverso:'30 compresiones por 2 ventilaciones en soporte vital básico, con compresiones fuertes y rápidas.' },
  { id:'t17', materia:'NANDA/NIC/NOC', frente:'¿Qué describe un diagnóstico de enfermería?', reverso:'Respuestas humanas a problemas de salud, no la enfermedad médica. Incluye etiqueta, factores relacionados y características definitorias.' },
  { id:'t18', materia:'NANDA/NIC/NOC', frente:'Diferencia entre NIC y NOC', reverso:'NIC clasifica intervenciones (lo que hace enfermería) y NOC clasifica resultados (lo que se espera lograr y se evalúa).' }
];

export const CUESTIONARIOS = [
  {
    id:'q-vitales', titulo:'Signos vitales y valoración', materia:'Valoración', icon:'activity', color:'coral',
    preguntas:[
      { q:'¿Cuál es el sitio recomendado para contar el pulso en un adulto durante la valoración inicial?', opciones:['Arteria radial','Arteria femoral','Arteria temporal','Arteria poplítea'], correcta:0, explica:'La arteria radial es accesible y segura; en situaciones de bajo gasto puede valorarse la carótida o la femoral.' },
      { q:'¿Cuánto tiempo se recomienda contar las respiraciones?', opciones:['15 segundos y multiplicar por 4','30 segundos y multiplicar por 2','60 segundos completos','10 segundos y multiplicar por 6'], correcta:2, explica:'Se cuentan durante 60 segundos, idealmente sin que el paciente lo note, para no alterar el patrón.' },
      { q:'Antes de medir la presión arterial se recomienda que el paciente repose al menos:', opciones:['1 minuto','5 minutos','15 minutos','30 minutos'], correcta:1, explica:'El reposo de 5 minutos reduce lecturas falsamente elevadas por actividad o estrés.' },
      { q:'¿Qué factor puede alterar la lectura de la oximetría de pulso?', opciones:['Uñas pintadas','Cabello corto','Temperatura ambiente cálida','Uso de lentes'], correcta:0, explica:'El esmalte, la mala perfusión, el frío y el movimiento pueden reducir la fiabilidad de la lectura.' },
      { q:'El tamaño del brazalete debe:', opciones:['Ser siempre el mismo para todos','Corresponder a la circunferencia del brazo','Colocarse sobre la manga gruesa','Cubrir solo la mitad del brazo'], correcta:1, explica:'Un brazalete inadecuado produce sobreestimación o subestimación de la presión arterial.' },
      { q:'¿Cuál es una temperatura corporal considerada febril en un adulto medida en axila?', opciones:['36.0 °C','36.5 °C','37.0 °C','38.0 °C o más'], correcta:3, explica:'Se considera fiebre a partir de 38 °C, aunque el umbral varía según el sitio y la institución.' }
    ]
  },
  {
    id:'q-farmacos', titulo:'Administración segura de medicamentos', materia:'Farmacología', icon:'pill', color:'violet',
    preguntas:[
      { q:'¿Cuál de estos NO forma parte de los cinco correctos?', opciones:['Paciente correcto','Dosis correcta','Marca comercial correcta','Vía correcta'], correcta:2, explica:'Los cinco correctos son paciente, medicamento, dosis, vía y hora. La marca no sustituye la verificación del principio activo.' },
      { q:'Ante una alergia documentada, la conducta correcta es:', opciones:['Administrar la mitad de la dosis','Suspender y notificar antes de administrar','Cambiar la vía de administración','Administrar junto con un antihistamínico'], correcta:1, explica:'Nunca se administra un fármaco con alergia conocida sin valoración; se suspende y se notifica.' },
      { q:'La insulina es un medicamento de alto riesgo porque:', opciones:['Es difícil de conservar','Un error de dosis puede causar hipoglucemia grave','No tiene antídoto','Solo se administra en hospital'], correcta:1, explica:'Los errores de dosis de insulina pueden provocar hipoglucemia severa, por eso requiere doble verificación.' },
      { q:'¿Qué debe hacerse inmediatamente después de administrar un medicamento?', opciones:['Esperar al siguiente turno','Registrar la administración','Desechar el envase sin revisar','Apagar la alarma'], correcta:1, explica:'El registro inmediato garantiza trazabilidad y evita omisiones o duplicaciones.' },
      { q:'La vía intramuscular en un paciente anticoagulado requiere:', opciones:['Duplicar la dosis','Valorar el riesgo de hematoma y elegir el sitio con cuidado','Usar siempre la misma aguja','Evitar la antisepsia'], correcta:1, explica:'El riesgo de sangrado aumenta; se valora el sitio, el calibre y la indicación.' },
      { q:'Antes de mezclar dos medicamentos en la misma vía se debe:', opciones:['Verificar compatibilidad','Agitarlos juntos','Calentarlos','Administrarlos rápido'], correcta:0, explica:'La incompatibilidad puede producir precipitados o inactivar el fármaco.' }
    ]
  },
  {
    id:'q-cuidados', titulo:'Cuidados y seguridad del paciente', materia:'Cuidados', icon:'shield', color:'blue',
    preguntas:[
      { q:'El momento más importante para la higiene de manos es:', opciones:['Antes y después de tocar al paciente','Solo al inicio del turno','Solo después de usar el baño','Al final de la semana'], correcta:0, explica:'La higiene de manos antes y después del contacto es la medida más eficaz para prevenir infecciones.' },
      { q:'Los residuos punzocortantes deben depositarse en:', opciones:['Bolsa negra','Bolsa transparente','Contenedor rígido rojo','Basura común'], correcta:2, explica:'La norma de residuos biológico-infecciosos indica contenedor rígido rojo para punzocortantes.' },
      { q:'La bolsa de la sonda vesical debe mantenerse:', opciones:['Por encima de la vejiga','Al nivel de la vejiga','Por debajo de la vejiga','Colgada en la cabecera'], correcta:2, explica:'Mantenerla por debajo evita el reflujo de orina y reduce el riesgo de infección.' },
      { q:'Ante una herida con exudado purulento y olor fétido, lo correcto es:', opciones:['Cubrir sin valorar','Valorar signos de infección y notificar','Aplicar alcohol puro','Dejar destapada'], correcta:1, explica:'Los signos de infección requieren valoración y tratamiento; no se deben ocultar con apósitos.' },
      { q:'Durante la aspiración de secreciones, cada intento debe durar:', opciones:['Menos de 15 segundos','30 segundos','1 minuto','Lo que sea necesario'], correcta:0, explica:'La succión prolongada causa hipoxemia y lesión de la mucosa; se limita y se permite recuperación.' },
      { q:'Antes de administrar una solución por sonda nasogástrica se debe:', opciones:['Verificar la posición de la sonda','Calentar la solución al fuego','Administrar rápido','Pinzar la sonda'], correcta:0, explica:'Administrar sin verificar la posición puede causar broncoaspiración.' }
    ]
  }
];

export const CASOS = [
  {
    id:'caso-1', titulo:'Dolor torácico en urgencias', etiqueta:'Ficticio', icon:'heartPulse', color:'coral',
    contexto:'Hombre de 58 años llega a urgencias con dolor opresivo en el pecho de 40 minutos de evolución, sudoración y náusea. Tiene antecedente de hipertensión y tabaquismo.',
    datos:['TA 150/95 mmHg','FC 104 lpm','FR 22 rpm','SpO2 94% con aire ambiente','Dolor 8/10','Piel pálida y sudorosa'],
    preguntas:[
      { q:'¿Cuáles son las prioridades iniciales?', a:'Valoración ABCDE, monitorización continua, acceso venoso, ECG de 12 derivaciones y valoración médica inmediata. El dolor torácico se trata como urgencia tiempo-dependiente.' },
      { q:'¿Qué datos de enfermería deben registrarse?', a:'Hora de inicio del dolor, características, irradiación, intensidad, signos vitales seriados, ECG, medicamentos administrados y respuesta.' },
      { q:'¿Qué signos de alarma vigilarías?', a:'Hipotensión, arritmias, disnea, cambios del estado mental, dolor persistente y cambios en el ECG.' }
    ],
    aprendizaje:'El dolor torácico requiere acción inmediata y registro cronológico preciso. La comunicación efectiva con el equipo salva tiempo.'
  },
  {
    id:'caso-2', titulo:'Control de diabetes en consulta', etiqueta:'Ficticio', icon:'drop', color:'blue',
    contexto:'Mujer de 62 años con diabetes tipo 2 acude a control. Refiere sed intensa, orina frecuente y una herida en el pie que no cicatriza. Glucemia capilar 260 mg/dL.',
    datos:['TA 138/82 mmHg','FC 88 lpm','IMC 31','Glucemia capilar 260 mg/dL','Lesión de 1.5 cm en el pie derecho','Refiere no tomar el medicamento de forma constante'],
    preguntas:[
      { q:'¿Qué valoración del pie es prioritaria?', a:'Inspección completa, palpación de pulsos, llenado capilar, sensibilidad, temperatura y características de la lesión. Clasificar el riesgo y notificar.' },
      { q:'¿Cómo abordarías la falta de adherencia?', a:'Sin juzgar: explorar barreras (costo, olvido, efectos adversos), acordar un plan realista, educar y coordinar seguimiento.' },
      { q:'¿Qué educación darías antes de que se retire?', a:'Técnica de monitorización, cuidado diario de pies, signos de alarma de hiperglucemia e hipoglucemia, y la importancia de no suspender el tratamiento sin indicación.' }
    ],
    aprendizaje:'La educación centrada en la persona y la revisión sistemática de los pies previenen complicaciones graves.'
  },
  {
    id:'caso-3', titulo:'Fiebre y confusión en el adulto mayor', etiqueta:'Ficticio', icon:'thermometer', color:'amber',
    contexto:'Hombre de 78 años con deterioro funcional reciente, fiebre de 38.6 °C, confusión y disminución del gasto urinario. Vive con su hija, quien refiere que lleva dos días decaído.',
    datos:['TA 96/58 mmHg','FC 112 lpm','FR 26 rpm','SpO2 92%','Temperatura 38.6 °C','Diuresis escasa','Confusión de inicio reciente'],
    preguntas:[
      { q:'¿Qué sospecha clínica es prioritaria?', a:'Sepsis de probable origen urinario. Es una urgencia: requiere valoración médica inmediata, cultivos y soporte hemodinámico según protocolo.' },
      { q:'¿Qué signos de alarma vigilarías?', a:'Hipotensión, taquipnea, oliguria, alteración del estado mental, llenado capilar lento y piel moteada.' },
      { q:'¿Qué cuidados de enfermería aplicarías?', a:'Monitorización, control térmico, balance hídrico estricto, acceso venoso, toma de muestras según indicación y prevención de caídas por confusión.' }
    ],
    aprendizaje:'En el adulto mayor, la confusión de inicio reciente puede ser el primer signo de una infección grave.'
  }
];
