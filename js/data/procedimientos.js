export const CATEGORIAS_PROC = ['Todas','Higiene y seguridad','Signos vitales','Accesos vasculares','Medicamentos','Muestras','Sondas','Heridas','Urgencias','Oxigenoterapia'];

export const PROCEDIMIENTOS = [
  {
    id:'lavado-manos', nombre:'Lavado de manos clínico', categoria:'Higiene y seguridad', icon:'drop', color:'blue',
    objetivo:'Reducir la carga microbiana de las manos y prevenir infecciones asociadas a la atención de la salud.',
    indicaciones:['Antes y después de tocar al paciente','Antes de un procedimiento aséptico','Después del contacto con fluidos corporales','Después del contacto con el entorno del paciente'],
    contraindicaciones:['Piel con lesiones abiertas que impidan la técnica (usar alternativa y valorar)'],
    material:['Agua potable','Jabón líquido','Toallas desechables','Dispensador de solución alcoholada'],
    preparacion:['Retira reloj, pulseras y anillos.','Asegura uñas cortas y sin esmalte.','Mantén las manos por encima de los codos.'],
    pasos:[
      'Humedece las manos con agua.',
      'Aplica jabón suficiente y cubre toda la superficie.',
      'Frota palma con palma, dorso y espacios interdigitales.',
      'Entrelaza los dedos y frota los pulgares con movimiento rotatorio.',
      'Frota las puntas de los dedos contra la palma contraria.',
      'Enjuaga de muñeca hacia los dedos.',
      'Seca con toalla desechable sin frotar enérgicamente.',
      'Cierra la llave con la toalla y deséchala.'
    ],
    precauciones:['Duración mínima de 40 a 60 segundos con agua y jabón.','No usar uñas artificiales.','La solución alcoholada no sustituye el lavado cuando hay suciedad visible.'],
    cuidados:['Hidrata las manos con crema al final del turno.','Vigila irritación o dermatitis.','Refuerza la técnica con el personal en formación.'],
    referencias:['OMS. Directrices sobre la higiene de las manos en la atención sanitaria.','NOM-045-SSA2-2005. Infecciones nosocomiales.','CDC. Hand Hygiene Guidance.']
  },
  {
    id:'signos-vitales', nombre:'Toma de signos vitales', categoria:'Signos vitales', icon:'activity', color:'coral',
    objetivo:'Obtener y registrar los parámetros fisiológicos básicos del paciente para valorar su estado y detectar cambios.',
    indicaciones:['Ingreso y valoración inicial','Antes y después de procedimientos','Control de medicamentos que afectan signos vitales','Monitorización de pacientes inestables'],
    contraindicaciones:['Ninguna absoluta; adaptar la técnica al estado del paciente'],
    material:['Termómetro','Esfigmomanómetro','Estetoscopio','Oxímetro de pulso','Reloj con segundero','Hoja de registro'],
    preparacion:['Explica el procedimiento al paciente.','Procura reposo de al menos 5 minutos.','Coloca al paciente sentado o en decúbito según su estado.'],
    pasos:[
      'Realiza higiene de manos.',
      'Mide la temperatura según el sitio indicado.',
      'Coloca el brazalete en el brazo sin ropa y a la altura del corazón.',
      'Palpa la arteria radial y cuenta la frecuencia durante 60 segundos.',
      'Valora la calidad, amplitud y regularidad del pulso.',
      'Mide la presión arterial y registra sistólica y diastólica.',
      'Cuenta las respiraciones sin avisar al paciente durante 60 segundos.',
      'Coloca el oxímetro y registra la saturación.',
      'Registra fecha, hora y valores en el formato correspondiente.'
    ],
    precauciones:['El tamaño del brazalete debe corresponder al brazo.','Evita medir la presión en el brazo con acceso vascular o linfedema.','La saturación puede alterarse por uñas pintadas, frío o mala perfusión.'],
    cuidados:['Compara con valores previos y reporta cambios significativos.','Asegura privacidad y comodidad.','Limpia el equipo entre pacientes.'],
    referencias:['OMS. Signos vitales.','AHA. Guías de medición de presión arterial.','NOM-004-SSA3-2012 (registro en expediente).']
  },
  {
    id:'via-periferica', nombre:'Canalización de vía venosa periférica', categoria:'Accesos vasculares', icon:'syringe', color:'violet',
    objetivo:'Establecer un acceso venoso para administrar medicamentos, soluciones o extraer muestras.',
    indicaciones:['Administración de medicamentos intravenosos','Reposición de volumen','Transfusión','Toma de muestras'],
    contraindicaciones:['Sitio con infección o lesión','Extremidad con fístula arteriovenosa','Extremidad con linfedema o mastectomía del mismo lado','Trombosis venosa en el sitio'],
    material:['Catéter venoso periférico del calibre indicado','Torniquete','Antiséptico','Gasas estériles','Guantes','Apósito transparente estéril','Equipo de venoclisis','Solución indicada','Contenedor de punzocortantes'],
    preparacion:['Verifica indicación y alergias.','Realiza higiene de manos y coloca guantes.','Elige la vena y prepara el material.','Explica el procedimiento y obtén consentimiento.'],
    pasos:[
      'Coloca el torniquete de 7 a 10 cm por encima del sitio.',
      'Pide al paciente que abra y cierre la mano.',
      'Realiza antisepsia del sitio y deja secar.',
      'Fija la vena con la mano no dominante.',
      'Introduce el catéter con el bisel hacia arriba hasta obtener reflujo.',
      'Retira el estilete y conecta el equipo.',
      'Abre la solución y verifica el flujo.',
      'Fija el catéter y cubre con apósito transparente.',
      'Rotula con fecha, hora y calibre.',
      'Desecha el estilete en el contenedor de punzocortantes.'
    ],
    precauciones:['Técnica estéril estricta.','No canalizar sobre articulaciones si es evitable.','Vigila extravasación, dolor, edema o palidez.','Retira la vía ante signos de flebitis.'],
    cuidados:['Revisa el sitio cada turno.','Cambia el apósito si está húmedo o despegado.','Registra el sitio y la permeabilidad.','Retira la vía cuando ya no sea necesaria.'],
    referencias:['CDC. Guidelines for the Prevention of Intravascular Catheter-Related Infections.','INS. Infusion Therapy Standards of Practice.','NOM-022-SSA3-2012. Terapia de infusión.']
  },
  {
    id:'im', nombre:'Administración de medicamento intramuscular', categoria:'Medicamentos', icon:'syringe', color:'coral',
    objetivo:'Administrar un medicamento en el tejido muscular para obtener una absorción adecuada.',
    indicaciones:['Medicamentos que requieren absorción muscular','Vacunas','Analgesia','Antibióticos indicados por esta vía'],
    contraindicaciones:['Sitio con lesión, infección o atrofia','Trastornos de coagulación sin valoración','Hipersensibilidad al medicamento','Volumen mayor al recomendado para el sitio'],
    material:['Medicamento indicado','Jeringa y aguja adecuadas','Torunda con antiséptico','Guantes','Contenedor de punzocortantes'],
    preparacion:['Verifica los cinco correctos: paciente, medicamento, dosis, vía y hora.','Revisa alergias y prescripción.','Realiza higiene de manos y coloca guantes.','Elige el sitio según el volumen y la edad.'],
    pasos:[
      'Prepara el medicamento con técnica aséptica.',
      'Identifica y palpa el sitio de inyección.',
      'Realiza antisepsia y deja secar.',
      'Estira la piel o forma un pliegue según la técnica indicada.',
      'Introduce la aguja en ángulo recto.',
      'Aspira suavemente si la técnica lo indica.',
      'Administra lentamente.',
      'Retira la aguja y aplica presión sin masajear si está indicado.',
      'Desecha la aguja en el contenedor de punzocortantes.'
    ],
    precauciones:['No reutilizar agujas.','Elige el calibre y longitud adecuados al sitio.','En anticoagulados, valora riesgo de hematoma.','Registra el sitio de aplicación.'],
    cuidados:['Vigila reacción local y sistémica.','Informa al paciente sobre posibles efectos.','Registra en el formato correspondiente.'],
    referencias:['CDC. Vaccine Administration.','INS. Infusion Therapy Standards.','Fichas técnicas de los medicamentos.']
  },
  {
    id:'venopuncion', nombre:'Venopunción para muestra sanguínea', categoria:'Muestras', icon:'drop', color:'coral',
    objetivo:'Obtener una muestra de sangre venosa para análisis de laboratorio.',
    indicaciones:['Estudios de laboratorio','Control de tratamiento','Diagnóstico'],
    contraindicaciones:['Sitio con infección o hematoma','Extremidad con fístula o linfedema','Paciente con riesgo de sangrado sin valoración'],
    material:['Aguja mariposa o sistema de vacío','Tubos según estudio','Torniquete','Antiséptico','Gasas','Guantes','Etiquetas','Contenedor de punzocortantes'],
    preparacion:['Verifica el ayuno y las condiciones del estudio.','Confirma la identidad del paciente.','Prepara los tubos en el orden indicado.','Realiza higiene de manos y coloca guantes.'],
    pasos:[
      'Coloca el torniquete y localiza la vena.',
      'Realiza antisepsia y deja secar.',
      'Realiza la punción con el bisel hacia arriba.',
      'Retira el torniquete al obtener el flujo.',
      'Llena los tubos en el orden establecido.',
      'Retira la aguja y aplica presión.',
      'Invierte suavemente los tubos que lo requieran.',
      'Etiqueta las muestras a la cabecera del paciente.',
      'Desecha el material punzocortante de forma segura.'
    ],
    precauciones:['No agitar los tubos con fuerza.','Evita la hemólisis.','Respeta el orden de llenado.','No punciones distal a una vía con infusión.'],
    cuidados:['Vigila sangrado y hematoma.','Informa al paciente cuándo estarán los resultados.','Registra la toma y envío.'],
    referencias:['CLSI. Procedures for the Collection of Diagnostic Blood Specimens.','OMS. Guía de extracción de sangre.','Manual de laboratorio institucional.']
  },
  {
    id:'sondaje-vesical', nombre:'Sondaje vesical a permanencia', categoria:'Sondas', icon:'drop', color:'blue',
    objetivo:'Drenar la orina de forma continua y controlada cuando el paciente no puede hacerlo de manera espontánea.',
    indicaciones:['Retención urinaria','Monitorización estricta del gasto urinario','Cirugía con requerimiento de vaciamiento','Incontinencia con riesgo de lesión cutánea (según valoración)'],
    contraindicaciones:['Traumatismo uretral no valorado','Infección uretral activa sin tratamiento','Alergia al látex (usar material de silicona)'],
    material:['Sonda vesical del calibre indicado','Bolsa colectora estéril','Lubricante estéril','Solución antiséptica','Gasas estériles','Guantes estériles','Jeringa con agua estéril','Contenedor de residuos'],
    preparacion:['Verifica indicación y alergias.','Reúne el material y garantiza privacidad.','Realiza higiene de manos y coloca guantes estériles.','Coloca al paciente en posición adecuada.'],
    pasos:[
      'Realiza asepsia del meato urinario.',
      'Lubrica la sonda.',
      'Introduce la sonda con suavidad hasta obtener orina.',
      'Inserta hasta la marca indicada.',
      'Infla el balón con el volumen indicado.',
      'Tracciona suavemente para verificar la fijación.',
      'Conecta la bolsa colectora sin tocarla por dentro.',
      'Fija la sonda al muslo sin tensión.',
      'Registra el procedimiento y las características de la orina.'
    ],
    precauciones:['Técnica estéril.','No forzar la introducción.','Mantén la bolsa por debajo del nivel de la vejiga.','Evita desconexiones innecesarias.'],
    cuidados:['Realiza higiene del meato según protocolo.','Vigila color, olor y sedimento de la orina.','Registra el gasto urinario.','Retira la sonda lo antes posible.'],
    referencias:['CDC. Catheter-Associated Urinary Tract Infections.','EAUN. Guía de sondaje vesical.','NOM-045-SSA2-2005.']
  },
  {
    id:'curacion', nombre:'Curación de herida', categoria:'Heridas', icon:'bandage', color:'amber',
    objetivo:'Limpiar la herida, prevenir infección y favorecer la cicatrización.',
    indicaciones:['Heridas agudas','Heridas quirúrgicas','Úlceras y lesiones crónicas','Cambio de apósito'],
    contraindicaciones:['Herida con signos de infección grave sin valoración médica','Sangrado activo no controlado','Exposición de estructuras profundas sin indicación'],
    material:['Guantes estériles','Solución de limpieza indicada','Gasas estériles','Apósito adecuado','Antiséptico si está indicado','Bolsa de residuos','Cinta médica'],
    preparacion:['Valora la herida y el tipo de tejido.','Reúne el material y garantiza privacidad.','Realiza higiene de manos.','Explica el procedimiento.'],
    pasos:[
      'Coloca guantes y retira el apósito anterior.',
      'Valora tamaño, bordes, exudado y signos de infección.',
      'Limpia de lo más limpio a lo más contaminado.',
      'Irriga si está indicado y seca los bordes.',
      'Aplica el tratamiento indicado.',
      'Coloca el apósito adecuado al tipo de herida.',
      'Fija sin tensionar la piel.',
      'Registra las características de la herida.',
      'Desecha los residuos según la norma aplicable.'
    ],
    precauciones:['No usar algodón directamente sobre el lecho.','No mezclar antisépticos sin indicación.','Mantén la técnica estéril.','No retirar tejido sin valoración.'],
    cuidados:['Cambia el apósito según indicación.','Vigila dolor, olor, exudado y fiebre.','Documenta la evolución con fecha.','Educa al paciente sobre signos de alarma.'],
    referencias:['NOM-045-SSA2-2005.','Guías de manejo de heridas.','NOM-087-SEMARNAT-SSA1-2002 (residuos).']
  },
  {
    id:'sonda-nasogastrica', nombre:'Instalación de sonda nasogástrica', categoria:'Sondas', icon:'activity', color:'amber',
    objetivo:'Acceder al estómago para alimentación, administración de medicamentos o descompresión.',
    indicaciones:['Alimentación enteral','Administración de medicamentos','Lavado gástrico','Descompresión gástrica'],
    contraindicaciones:['Fractura de base de cráneo','Obstrucción esofágica','Varices esofágicas sin valoración','Alteración de la coagulación sin valoración'],
    material:['Sonda nasogástrica','Lubricante','Vasoconstrictor nasal si está indicado','Jeringa','Estetoscopio','Vaso con agua','Cinta de fijación','Guantes'],
    preparacion:['Verifica indicación y alergias.','Explica el procedimiento y pide colaboración.','Coloca al paciente semiincorporado.','Mide la sonda desde la nariz al lóbulo de la oreja y al apéndice xifoides.'],
    pasos:[
      'Realiza higiene de manos y coloca guantes.',
      'Lubrica la punta de la sonda.',
      'Introduce la sonda por la fosa nasal elegida.',
      'Avanza pidiendo al paciente que degluta.',
      'Detente si hay tos, disnea o cianosis.',
      'Verifica la posición según el método institucional.',
      'Fija la sonda sin tensionar.',
      'Registra la medida y el procedimiento.'
    ],
    precauciones:['Nunca administrar por la sonda sin verificar posición.','Suspende ante signos de broncoaspiración.','Vigila tolerancia y residuo gástrico según protocolo.'],
    cuidados:['Realiza higiene nasal y de la sonda.','Vigila irritación, epistaxis o desplazamiento.','Rotula la fecha de instalación.','Mantén la cabecera elevada durante la alimentación.'],
    referencias:['ASPEN. Guías de nutrición enteral.','NOM-004-SSA3-2012.','Manual de procedimientos institucional.']
  },
  {
    id:'aspiracion', nombre:'Aspiración de secreciones', categoria:'Oxigenoterapia', icon:'wind', color:'blue',
    objetivo:'Mantener la permeabilidad de la vía aérea retirando secreciones.',
    indicaciones:['Secreciones que el paciente no puede eliminar','Disminución de la saturación por tapón de secreciones','Paciente con cánula endotraqueal o traqueostomía','Antes de extubación según indicación'],
    contraindicaciones:['Aspiración rutinaria sin necesidad clínica','Hipoxemia grave no corregida sin valoración','Arritmias graves sin estabilización'],
    material:['Sonda de aspiración estéril','Sistema de vacío','Guantes estériles','Solución fisiológica si está indicada','Oxígeno','Bolsa de reanimación','Contenedor de residuos'],
    preparacion:['Valora necesidad y ausculta.','Verifica el funcionamiento del vacío.','Hiperoxigena si está indicado.','Realiza higiene de manos y coloca guantes estériles.'],
    pasos:[
      'Explica el procedimiento al paciente.',
      'Introduce la sonda sin aplicar succión.',
      'Aplica succión intermitente al retirar.',
      'Limita cada intento a menos de 15 segundos.',
      'Permite la recuperación entre intentos.',
      'Enjuaga la sonda según el protocolo.',
      'Ausculta y valora la saturación.',
      'Desecha el material y registra las características de las secreciones.'
    ],
    precauciones:['Técnica estéril.','Vigila bradicardia, hipoxemia y sangrado.','No aspires de forma profunda y repetida sin indicación.','Usa la presión de vacío recomendada.'],
    cuidados:['Valora necesidad antes de cada aspiración.','Humidifica si está indicado.','Registra cantidad, color y consistencia.','Vigila lesiones de la mucosa.'],
    referencias:['AARC. Clinical Practice Guideline: Endotracheal Suctioning.','NOM-045-SSA2-2005.','Manual institucional.']
  },
  {
    id:'rcp', nombre:'RCP básica en adulto', categoria:'Urgencias', icon:'heartPulse', color:'coral',
    objetivo:'Restablecer la circulación y la ventilación en una persona en paro cardiorrespiratorio hasta la llegada del equipo avanzado.',
    indicaciones:['Paciente inconsciente sin respiración normal','Ausencia de pulso carotídeo en valoración rápida'],
    contraindicaciones:['Signos evidentes de muerte irreversible','Riesgo para el reanimador no controlable'],
    material:['Guantes','Dispositivo de barrera para ventilación','Desfibrilador externo automático si está disponible','Tabla rígida si se traslada'],
    preparacion:['Verifica seguridad de la escena.','Comprueba respuesta y respiración.','Activa el sistema de emergencias y pide el desfibrilador.','Coloca al paciente en superficie plana y firme.'],
    pasos:[
      'Comprueba inconsciencia y ausencia de respiración normal.',
      'Pide ayuda y activa el sistema de emergencias.',
      'Inicia compresiones en el centro del tórax.',
      'Comprime fuerte y rápido, permitiendo la expansión completa.',
      'Realiza ciclos de 30 compresiones y 2 ventilaciones.',
      'Continúa hasta que llegue ayuda o el paciente reaccione.',
      'Usa el desfibrilador en cuanto esté disponible.',
      'Sigue las indicaciones del dispositivo.'
    ],
    precauciones:['La calidad de las compresiones es determinante.','Rota al reanimador cada dos minutos si es posible.','Minimiza las interrupciones.','No retrases la desfibrilación.'],
    cuidados:['Registra la hora de inicio y las intervenciones.','Entrega información al equipo avanzado.','Ofrece apoyo emocional a la familia.','Realiza debriefing del equipo.'],
    referencias:['AHA. Guidelines for CPR and ECC.','ERC. European Resuscitation Council Guidelines.','OMS. Soporte vital básico.']
  }
];
