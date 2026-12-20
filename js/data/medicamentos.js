export const CATEGORIAS_MED = [
  'Todas','Analgésico','Antibiótico','Antiinflamatorio','Cardiovascular','Antidiabético',
  'Gastrointestinal','Respiratorio','Sedante','Antiemético','Anticoagulante','Emergencia','Electrolitos'
];

export const MEDICAMENTOS = [
  {
    id:'paracetamol', generico:'Paracetamol (acetaminofén)', comerciales:['Tempra','Tylenol','Panadol'],
    grupo:'Analgésico y antipirético', categoria:'Analgésico',
    presentaciones:['Tabletas 500 mg','Jarabe 120 mg/5 mL y 160 mg/5 mL','Solución intravenosa','Supositorios'],
    indicaciones:['Dolor leve a moderado','Fiebre'],
    contraindicaciones:['Hipersensibilidad al paracetamol','Hepatopatía grave o activa','Desnutrición grave sin valoración'],
    reacciones:['Náusea','Erupción cutánea','Elevación de transaminasas','Hepatotoxicidad en sobredosis'],
    vias:['Oral','Rectal','Intravenosa'],
    cuidados:[
      'Verifica la dosis total acumulada en 24 horas y suma todos los productos que la contengan.',
      'Pregunta al paciente si ya tomó algún medicamento para el dolor o la fiebre.',
      'Vigila signos de hepatotoxicidad: dolor en hipocondrio derecho, ictericia, náusea persistente.',
      'Educa sobre el riesgo de sobredosis por combinar presentaciones.'
    ],
    precauciones:['Alcoholismo','Insuficiencia hepática','Embarazo y lactancia: valorar riesgo-beneficio','No administrar por periodos prolongados sin valoración'],
    fuentes:['AEMPS. Ficha técnica paracetamol.','FDA. Drug Safety Communications sobre paracetamol.','OMS. Lista Modelo de Medicamentos Esenciales.']
  },
  {
    id:'ibuprofeno', generico:'Ibuprofeno', comerciales:['Advil','Motrin','Brufen'],
    grupo:'Antiinflamatorio no esteroideo (AINE)', categoria:'Antiinflamatorio',
    presentaciones:['Tabletas 200, 400 y 600 mg','Suspensión oral','Solución intravenosa'],
    indicaciones:['Dolor leve a moderado','Inflamación','Fiebre'],
    contraindicaciones:['Úlcera péptica activa o sangrado gastrointestinal','Tercer trimestre del embarazo','Insuficiencia renal grave','Alergia a AINE o aspirina'],
    reacciones:['Dispepsia','Sangrado gastrointestinal','Retención de líquidos','Lesión renal','Broncoespasmo en asmáticos sensibles'],
    vias:['Oral','Intravenosa'],
    cuidados:[
      'Administra con alimentos o leche para reducir molestias gástricas.',
      'Vigila sangrado digestivo, melena y dolor epigástrico.',
      'Vigila función renal, edema y presión arterial en uso prolongado.',
      'Evita combinarlo con otros AINE sin indicación.'
    ],
    precauciones:['Adultos mayores','Hipertensión','Insuficiencia cardiaca','Asma','Embarazo: evitar en tercer trimestre'],
    fuentes:['AEMPS. Ficha técnica ibuprofeno.','FDA. NSAID warnings.','Cochrane. AINE en dolor agudo.']
  },
  {
    id:'amikacina', generico:'Amikacina', comerciales:['Amikin'],
    grupo:'Aminoglucósido', categoria:'Antibiótico',
    presentaciones:['Solución inyectable 250 mg/mL y 50 mg/mL'],
    indicaciones:['Infecciones graves por bacterias gramnegativas','Infecciones por Pseudomonas','Tuberculosis resistente en esquemas combinados'],
    contraindicaciones:['Hipersensibilidad a aminoglucósidos','Miastenia gravis','Insuficiencia renal grave sin ajuste'],
    reacciones:['Nefrotoxicidad','Ototoxicidad (auditiva y vestibular)','Bloqueo neuromuscular','Reacciones en el sitio de inyección'],
    vias:['Intramuscular','Intravenosa'],
    cuidados:[
      'Vigila creatinina y volumen urinario antes y durante el tratamiento.',
      'Pregunta por acúfenos, vértigo o pérdida de audición.',
      'Mantén hidratación adecuada según indicación.',
      'No mezcles con otros medicamentos en la misma vía sin verificar compatibilidad.'
    ],
    precauciones:['Embarazo','Neonatos','Adultos mayores','Tratamiento prolongado'],
    fuentes:['AEMPS. Ficha técnica amikacina.','FDA. Drug label.','Guías de terapia antimicrobiana de la institución.']
  },
  {
    id:'ceftriaxona', generico:'Ceftriaxona', comerciales:['Rocephin'],
    grupo:'Cefalosporina de tercera generación', categoria:'Antibiótico',
    presentaciones:['Polvo para solución inyectable 500 mg, 1 g y 2 g'],
    indicaciones:['Infecciones respiratorias y urinarias','Meningitis bacteriana','Sepsis','Gonorrea no complicada'],
    contraindicaciones:['Hipersensibilidad a cefalosporinas','Neonatos con hiperbilirrubinemia','Uso simultáneo con soluciones que contienen calcio en neonatos'],
    reacciones:['Diarrea','Rash','Flebitis','Reacción alérgica','Pseudolitiasis biliar'],
    vias:['Intravenosa','Intramuscular'],
    cuidados:[
      'Verifica compatibilidad: no diluir ni administrar junto con soluciones con calcio.',
      'Reconstituye y rotula con fecha, hora y concentración.',
      'Vigila reacciones alérgicas durante los primeros minutos.',
      'No administrar por vía intratecal.'
    ],
    precauciones:['Alergia a penicilina (reactividad cruzada)','Insuficiencia renal y hepática','Lactancia'],
    fuentes:['AEMPS. Ficha técnica ceftriaxona.','FDA. Drug label.','OMS. Guías de antibióticos.']
  },
  {
    id:'amoxicilina', generico:'Amoxicilina', comerciales:['Amoxil','Trimox','Amoxidal'],
    grupo:'Penicilina semisintética', categoria:'Antibiótico',
    presentaciones:['Cápsulas 250 y 500 mg','Suspensión 250 mg/5 mL y 500 mg/5 mL','Combinación con ácido clavulánico'],
    indicaciones:['Infecciones de vías respiratorias','Otitis media','Infecciones urinarias','Infecciones de piel y tejidos blandos'],
    contraindicaciones:['Hipersensibilidad a penicilinas','Antecedente de anafilaxia a betalactámicos'],
    reacciones:['Diarrea','Náusea','Rash','Candidiasis','Reacción anafiláctica'],
    vias:['Oral'],
    cuidados:[
      'Pregunta por alergias antes de administrar.',
      'Vigila aparición de rash, prurito o dificultad respiratoria.',
      'Educa sobre completar el esquema indicado.',
      'Puede administrarse con o sin alimentos; agita la suspensión.'
    ],
    precauciones:['Mononucleosis infecciosa','Insuficiencia renal','Embarazo (valorar)'],
    fuentes:['AEMPS. Ficha técnica amoxicilina.','FDA. Drug label.','NOM-045-SSA2-2005. Uso racional de antimicrobianos.']
  },
  {
    id:'vancomicina', generico:'Vancomicina', comerciales:['Vancocin'],
    grupo:'Glucopéptido', categoria:'Antibiótico',
    presentaciones:['Polvo para solución intravenosa 500 mg y 1 g','Cápsulas orales'],
    indicaciones:['Infecciones por Staphylococcus aureus resistente a meticilina','Colitis por Clostridioides difficile (vía oral)','Endocarditis'],
    contraindicaciones:['Hipersensibilidad a vancomicina','Insuficiencia renal grave sin ajuste'],
    reacciones:['Nefrotoxicidad','Síndrome del hombre rojo por infusión rápida','Flebitis','Neutropenia','Ototoxicidad'],
    vias:['Intravenosa','Oral (solo para infección intestinal)'],
    cuidados:[
      'Infunde lentamente según la indicación institucional para evitar el síndrome del hombre rojo.',
      'Vigila función renal y, si está disponible, niveles plasmáticos.',
      'Vigila el sitio de infusión; diluye correctamente.',
      'La vía oral no sirve para infecciones sistémicas.'
    ],
    precauciones:['Adultos mayores','Uso concomitante de otros nefrotóxicos','Tratamiento prolongado'],
    fuentes:['AEMPS. Ficha técnica vancomicina.','ASHP/IDSA. Guía de dosificación de vancomicina.','FDA. Drug label.']
  },
  {
    id:'omeprazol', generico:'Omeprazol', comerciales:['Losec','Prilosec','Omez'],
    grupo:'Inhibidor de la bomba de protones', categoria:'Gastrointestinal',
    presentaciones:['Cápsulas 20 y 40 mg','Tabletas gastrorresistentes','Polvo para solución intravenosa'],
    indicaciones:['Enfermedad por reflujo gastroesofágico','Úlcera gástrica y duodenal','Protección gástrica en pacientes de riesgo','Erradicación de Helicobacter pylori en esquema combinado'],
    contraindicaciones:['Hipersensibilidad a benzimidazoles','Uso con medicamentos incompatibles (valorar)'],
    reacciones:['Cefalea','Diarrea','Dolor abdominal','Hipomagnesemia en uso prolongado','Infección por C. difficile'],
    vias:['Oral','Intravenosa'],
    cuidados:[
      'Administra antes del desayuno; la absorción depende del ayuno.',
      'No tritures cápsulas de liberación retardada.',
      'Vigila magnesio en tratamientos prolongados.',
      'Revisa interacciones con clopidogrel y otros fármacos.'
    ],
    precauciones:['Uso prolongado','Embarazo y lactancia','Adultos mayores'],
    fuentes:['AEMPS. Ficha técnica omeprazol.','FDA. Drug label.','Guías de ERGE.']
  },
  {
    id:'metformina', generico:'Metformina', comerciales:['Glucophage','Dianben','Glumetza'],
    grupo:'Biguanida (antidiabético oral)', categoria:'Antidiabético',
    presentaciones:['Tabletas 500, 850 y 1000 mg','Tabletas de liberación prolongada'],
    indicaciones:['Diabetes mellitus tipo 2','Prediabetes en pacientes seleccionados','Síndrome de ovario poliquístico (uso especializado)'],
    contraindicaciones:['Insuficiencia renal grave','Acidosis metabólica','Insuficiencia hepática grave','Hipoxia o deshidratación aguda'],
    reacciones:['Diarrea','Náusea','Dolor abdominal','Déficit de vitamina B12','Acidosis láctica (rara)'],
    vias:['Oral'],
    cuidados:[
      'Administra con alimentos para reducir efectos gastrointestinales.',
      'Vigila función renal periódicamente.',
      'Suspende antes de estudios con contraste y cirugía según indicación médica.',
      'Educa sobre signos de hipoglucemia cuando se combina con otros antidiabéticos.'
    ],
    precauciones:['Ancianos','Alcoholismo','Desnutrición','Embarazo (valorar)'],
    fuentes:['AEMPS. Ficha técnica metformina.','ADA. Standards of Care.','FDA. Drug label.']
  },
  {
    id:'insulina-regular', generico:'Insulina humana regular', comerciales:['Humulin R','Novolin R'],
    grupo:'Hormona hipoglucemiante de acción corta', categoria:'Antidiabético',
    presentaciones:['Vial 100 UI/mL','Pluma precargada 100 UI/mL','Solución intravenosa (uso hospitalario)'],
    indicaciones:['Diabetes mellitus tipo 1','Diabetes tipo 2 con control insuficiente','Cetoacidosis diabética (protocolo intravenoso)','Hiperglucemia hospitalaria'],
    contraindicaciones:['Hipoglucemia','Hipersensibilidad a la insulina'],
    reacciones:['Hipoglucemia','Lipodistrofia en sitios de inyección','Reacción local','Hipokalemia'],
    vias:['Subcutánea','Intravenosa (solo regular, en protocolo)'],
    cuidados:[
      'Verifica tipo de insulina y concentración con doble chequeo antes de administrar.',
      'Conserva refrigerada entre 2 y 8 °C; no congelar.',
      'Rota los sitios de inyección.',
      'Vigila signos de hipoglucemia: sudoración, temblor, palidez, confusión.'
    ],
    precauciones:['Nunca compartir plumas','Ajuste en insuficiencia renal','No mezclar con otras insulinas sin indicación'],
    fuentes:['AEMPS. Ficha técnica insulina regular.','ADA. Standards of Care.','FDA. Drug label.']
  },
  {
    id:'enalapril', generico:'Enalapril', comerciales:['Renitec','Vasotec'],
    grupo:'Inhibidor de la enzima convertidora de angiotensina (IECA)', categoria:'Cardiovascular',
    presentaciones:['Tabletas 5, 10 y 20 mg'],
    indicaciones:['Hipertensión arterial','Insuficiencia cardiaca','Nefropatía diabética'],
    contraindicaciones:['Embarazo','Antecedente de angioedema por IECA','Estenosis bilateral de la arteria renal'],
    reacciones:['Tos seca','Hipotensión','Hiperkalemia','Elevación de creatinina','Angioedema'],
    vias:['Oral'],
    cuidados:[
      'Vigila presión arterial y potasio.',
      'La primera dosis puede causar hipotensión; supervisa.',
      'Pregunta por tos persistente.',
      'Suspende y notifica ante edema de labios o lengua.'
    ],
    precauciones:['Deshidratación','Estenosis aórtica','Uso con diuréticos ahorradores de potasio'],
    fuentes:['AEMPS. Ficha técnica enalapril.','FDA. Drug label.','Guías de hipertensión.']
  },
  {
    id:'furosemida', generico:'Furosemida', comerciales:['Lasix'],
    grupo:'Diurético de asa', categoria:'Cardiovascular',
    presentaciones:['Tabletas 20 y 40 mg','Solución inyectable 10 mg/mL'],
    indicaciones:['Edema por insuficiencia cardiaca','Edema renal o hepático','Hipertensión con sobrecarga de volumen','Edema agudo de pulmón'],
    contraindicaciones:['Anuria','Hipovolemia o deshidratación','Hipopotasemia grave','Hiponatremia grave'],
    reacciones:['Hipopotasemia','Hiponatremia','Hipotensión','Deshidratación','Ototoxicidad con infusión rápida'],
    vias:['Oral','Intravenosa'],
    cuidados:[
      'Registra balance hídrico, peso diario y presión arterial.',
      'Vigila electrolitos, especialmente potasio y sodio.',
      'Administra por la mañana para evitar nicturia.',
      'Infunde lentamente por vía intravenosa.'
    ],
    precauciones:['Adultos mayores','Insuficiencia renal','Uso con digoxina (riesgo por hipopotasemia)'],
    fuentes:['AEMPS. Ficha técnica furosemida.','FDA. Drug label.','Guías de insuficiencia cardiaca.']
  },
  {
    id:'morfina', generico:'Morfina', comerciales:['Morfina clorhidrato','MST Continus'],
    grupo:'Opioide agonista', categoria:'Sedante',
    presentaciones:['Solución inyectable','Tabletas de liberación inmediata y prolongada','Solución oral'],
    indicaciones:['Dolor agudo intenso','Dolor oncológico','Disnea en cuidados paliativos'],
    contraindicaciones:['Depresión respiratoria','Íleo paralítico','Hipersensibilidad','Uso con inhibidores potentes de MAO'],
    reacciones:['Depresión respiratoria','Sedación','Estreñimiento','Náusea y vómito','Prurito','Hipotensión'],
    vias:['Intravenosa','Subcutánea','Oral'],
    cuidados:[
      'Vigila frecuencia respiratoria, sedación y saturación.',
      'Ten disponible el antídoto (naloxona) según protocolo institucional.',
      'Registra en el control de medicamentos fiscalizados.',
      'Previene estreñimiento y náusea con medidas indicadas.'
    ],
    precauciones:['Adultos mayores','Insuficiencia respiratoria','Insuficiencia renal o hepática','No suspender abruptamente en uso crónico'],
    fuentes:['AEMPS. Ficha técnica morfina.','FDA. Opioid safety information.','OMS. Directrices sobre dolor persistente.']
  },
  {
    id:'ketorolaco', generico:'Ketorolaco', comerciales:['Toradol','Dolac'],
    grupo:'AINE derivado del ácido acético', categoria:'Antiinflamatorio',
    presentaciones:['Tabletas 10 mg','Solución inyectable 30 mg/mL'],
    indicaciones:['Dolor agudo moderado a intenso de corta duración','Dolor posoperatorio'],
    contraindicaciones:['Úlcera o sangrado gastrointestinal','Insuficiencia renal','Tercer trimestre del embarazo','Alergia a AINE','Uso prolongado'],
    reacciones:['Dolor epigástrico','Sangrado gastrointestinal','Lesión renal','Somnolencia','Edema'],
    vias:['Oral','Intramuscular','Intravenosa'],
    cuidados:[
      'Limita su uso a corto plazo según indicación.',
      'Vigila sangrado y función renal.',
      'No lo combines con otros AINE.',
      'Administra con alimentos si es por vía oral.'
    ],
    precauciones:['Adultos mayores','Deshidratación','Cirugía con riesgo de sangrado'],
    fuentes:['AEMPS. Ficha técnica ketorolaco.','FDA. Ketorolac warnings.','Cochrane. AINE en dolor posoperatorio.']
  },
  {
    id:'salbutamol', generico:'Salbutamol (albuterol)', comerciales:['Ventolin','Proventil'],
    grupo:'Agonista beta-2 adrenérgico de acción corta', categoria:'Respiratorio',
    presentaciones:['Inhalador de dosis medida 100 mcg/disparo','Solución para nebulización','Jarabe'],
    indicaciones:['Crisis asmática','Broncoespasmo','EPOC con componente reversible'],
    contraindicaciones:['Hipersensibilidad al salbutamol'],
    reacciones:['Temblor','Taquicardia','Palpitaciones','Hipopotasemia','Cefalea','Nerviosismo'],
    vias:['Inhalada','Nebulizada','Oral'],
    cuidados:[
      'Enseña y verifica la técnica inhalatoria.',
      'Vigila frecuencia cardiaca y temblor.',
      'Agita el inhalador antes de usarlo.',
      'Enjuaga la boca si se usa junto con corticoides inhalados.'
    ],
    precauciones:['Cardiopatías','Hipertiroidismo','Diabetes','Embarazo (valorar)'],
    fuentes:['AEMPS. Ficha técnica salbutamol.','GINA. Global Strategy for Asthma Management.','FDA. Drug label.']
  },
  {
    id:'ondansetron', generico:'Ondansetrón', comerciales:['Zofran','Vonau'],
    grupo:'Antagonista de receptores 5-HT3', categoria:'Antiemético',
    presentaciones:['Tabletas 4 y 8 mg','Tabletas desintegrables','Solución inyectable','Solución oral'],
    indicaciones:['Náusea y vómito posoperatorios','Náusea y vómito por quimioterapia','Gastroenteritis con vómito (según valoración)'],
    contraindicaciones:['Hipersensibilidad','Uso con apomorfina','Síndrome de QT largo congénito'],
    reacciones:['Cefalea','Estreñimiento','Prolongación del QT','Rubor','Elevación de enzimas hepáticas'],
    vias:['Oral','Intravenosa'],
    cuidados:[
      'Vigila el intervalo QT en pacientes de riesgo.',
      'Administra lentamente por vía intravenosa.',
      'Registra episodios de vómito y tolerancia oral.',
      'Valora estreñimiento en uso repetido.'
    ],
    precauciones:['Cardiopatías','Alteraciones electrolíticas','Embarazo (valorar)'],
    fuentes:['AEMPS. Ficha técnica ondansetrón.','FDA. QT warning.','Guías de antieméticos en oncología.']
  },
  {
    id:'adrenalina', generico:'Adrenalina (epinefrina)', comerciales:['Adrenalin','EpiPen (autoinyector)'],
    grupo:'Agonista adrenérgico', categoria:'Emergencia',
    presentaciones:['Ampolleta 1 mg/mL','Autoinyector','Solución para nebulización'],
    indicaciones:['Anafilaxia','Paro cardiorrespiratorio','Broncoespasmo grave','Hipotensión refractaria'],
    contraindicaciones:['No tiene contraindicaciones absolutas en paro cardiaco','Hipersensibilidad en uso no urgente'],
    reacciones:['Taquicardia','Hipertensión','Arritmias','Temblor','Palidez','Necrosis en el sitio de infusión'],
    vias:['Intramuscular','Intravenosa (según protocolo)','Nebulizada'],
    cuidados:[
      'Verifica concentración y vía con doble chequeo: es un medicamento de alto riesgo.',
      'En anafilaxia, la vía intramuscular en muslo es la indicada según guías.',
      'Vigila ritmo cardiaco, presión arterial y sitio de infusión.',
      'No confundir presentaciones ni diluciones.'
    ],
    precauciones:['Cardiopatías','Hipertiroidismo','Uso con betabloqueadores','Embarazo'],
    fuentes:['AEMPS. Ficha técnica adrenalina.','Guías de anafilaxia (EAACI/WAO).','AHA. ACLS Guidelines.']
  },
  {
    id:'heparina', generico:'Heparina sódica', comerciales:['Heparina','Heparina LEO'],
    grupo:'Anticoagulante parenteral', categoria:'Anticoagulante',
    presentaciones:['Solución inyectable 1000 UI/mL y 5000 UI/mL','Solución para infusión'],
    indicaciones:['Trombosis venosa profunda','Tromboembolia pulmonar','Síndromes coronarios agudos','Profilaxis de tromboembolia'],
    contraindicaciones:['Sangrado activo','Trombocitopenia inducida por heparina','Hipertensión grave no controlada','Hipersensibilidad'],
    reacciones:['Sangrado','Trombocitopenia','Hiperkalemia','Reacción local','Osteoporosis en uso prolongado'],
    vias:['Intravenosa','Subcutánea'],
    cuidados:[
      'Verifica unidades y concentración con doble chequeo.',
      'Vigila plaquetas y signos de sangrado.',
      'No administrar por vía intramuscular.',
      'Registra el sitio y la hora de cada dosis.'
    ],
    precauciones:['Insuficiencia renal o hepática','Adultos mayores','Uso con antiagregantes'],
    fuentes:['AEMPS. Ficha técnica heparina.','ACC/AHA. Guías de trombosis.','FDA. Drug label.']
  },
  {
    id:'solucion-fisiologica', generico:'Solución fisiológica 0.9% (cloruro de sodio)', comerciales:['NaCl 0.9%','Solución salina isotónica'],
    grupo:'Solución cristaloide isotónica', categoria:'Electrolitos',
    presentaciones:['Bolsa 100, 250, 500 y 1000 mL','Ampolleta 10 mL','Frasco'],
    indicaciones:['Reposición de volumen','Vehículo para medicamentos compatibles','Lavado de vías','Corrección de hiponatremia (protocolo)'],
    contraindicaciones:['Hipernatremia','Sobrecarga de volumen','Insuficiencia cardiaca descompensada sin indicación'],
    reacciones:['Sobrecarga hídrica','Hipernatremia','Edema','Flebitis'],
    vias:['Intravenosa'],
    cuidados:[
      'Verifica indicación, volumen y velocidad de infusión.',
      'Vigila signos de sobrecarga: disnea, edema, crepitantes.',
      'Revisa compatibilidad antes de mezclar medicamentos.',
      'Rotula la bolsa con hora de inicio y medicamentos agregados.'
    ],
    precauciones:['Insuficiencia cardiaca','Insuficiencia renal','Adultos mayores','Neonatos'],
    fuentes:['AEMPS. Ficha técnica cloruro de sodio 0.9%.','Guías de fluidoterapia.','NOM-022-SSA3-2012 (terapia de infusión).']
  }
];
