export const CATEGORIAS_MAT = ['Todas','Inyección','Acceso vascular','Sondas','Protección','Curación','Monitoreo','Vía aérea'];

export const MATERIAL = [
  {
    id:'mat-jeringa', nombre:'Jeringa desechable 5 mL', categoria:'Inyección', icon:'syringe', color:'coral', seed:true,
    funcion:'Permite medir y administrar volúmenes pequeños de líquidos por vía parenteral.',
    caracteristicas:['Cuerpo transparente graduado','Émbolo con sello de silicona','Cono Luer o Luer lock','Desechable y estéril'],
    uso:'Administración de medicamentos, toma de muestras y preparación de soluciones.',
    cuidados:['Verifica la graduación y el volumen','No reutilizar','Desecha la aguja en contenedor de punzocortantes','Revisa el empaque antes de abrir']
  },
  {
    id:'mat-cateter', nombre:'Catéter venoso periférico 20G', categoria:'Acceso vascular', icon:'drop', color:'violet', seed:true,
    funcion:'Permite el acceso a la circulación venosa para administrar medicamentos, soluciones o muestras.',
    caracteristicas:['Calibre 20G','Color rosa según código internacional','Cánula de poliuretano','Aletas de fijación'],
    uso:'Terapia intravenosa de corta duración y canalización de vía periférica.',
    cuidados:['Verifica fecha de caducidad','Fija sin tensionar','Vigila signos de flebitis','Retira cuando no sea necesario']
  },
  {
    id:'mat-foley', nombre:'Sonda Foley', categoria:'Sondas', icon:'drop', color:'blue', seed:true,
    funcion:'Drena la orina de la vejiga de forma continua mediante un balón de fijación.',
    caracteristicas:['Dos o tres vías','Balón de fijación','Material de látex o silicona','Calibres variables en French'],
    uso:'Sondaje vesical a permanencia y monitorización del gasto urinario.',
    cuidados:['Verifica el volumen del balón','Mantén el sistema cerrado','Bolsa por debajo de la vejiga','Vigila infección urinaria']
  },
  {
    id:'mat-venoclisis', nombre:'Equipo de venoclisis', categoria:'Acceso vascular', icon:'activity', color:'violet', seed:true,
    funcion:'Conecta la solución con el acceso venoso y permite regular la velocidad de infusión.',
    caracteristicas:['Cámara de goteo','Clave de regulación','Filtro de partículas','Conector Luer'],
    uso:'Infusión de soluciones y medicamentos por vía intravenosa.',
    cuidados:['Purga el equipo antes de conectar','Cambia según protocolo','Rotula con fecha y hora','Verifica compatibilidades']
  },
  {
    id:'mat-guantes', nombre:'Guantes de nitrilo', categoria:'Protección', icon:'shield', color:'blue', seed:true,
    funcion:'Protegen al personal y al paciente del contacto con fluidos y microorganismos.',
    caracteristicas:['Sin látex','Libres de polvo','Tallas codificadas por color','Uso único'],
    uso:'Procedimientos con riesgo de contacto con fluidos corporales.',
    cuidados:['Realiza higiene de manos antes y después','No usar sobre piel lesionada','Cambia entre pacientes','Desecha como residuo correspondiente']
  },
  {
    id:'mat-gasa', nombre:'Gasa estéril', categoria:'Curación', icon:'bandage', color:'amber', seed:true,
    funcion:'Limpia, cubre y protege heridas y sitios de punción.',
    caracteristicas:['Tejido de algodón','Presentación estéril','Diferentes tamaños','Desechable'],
    uso:'Curación de heridas, limpieza y hemostasia.',
    cuidados:['Verifica esterilidad del empaque','No reutilizar','Manipula con guantes estériles','Desecha según norma']
  },
  {
    id:'mat-guedel', nombre:'Cánula de Guedel', categoria:'Vía aérea', icon:'wind', color:'coral', seed:true,
    funcion:'Mantiene la permeabilidad de la vía aérea superior en pacientes inconscientes.',
    caracteristicas:['Forma anatómica','Diferentes tamaños por edad','Material rígido','Desechable'],
    uso:'Manejo básico de la vía aérea en pacientes sin reflejo nauseoso.',
    cuidados:['Selecciona el tamaño adecuado','Mide de la comisura al ángulo mandibular','Vigila tolerancia','Limpia y reemplaza según protocolo']
  },
  {
    id:'mat-tensiometro', nombre:'Tensiómetro aneroide', categoria:'Monitoreo', icon:'activity', color:'coral', seed:true,
    funcion:'Mide la presión arterial de forma no invasiva.',
    caracteristicas:['Manómetro aneroide','Brazalete con velcro','Perilla y válvula','Estuche de transporte'],
    uso:'Toma de presión arterial en consulta y hospitalización.',
    cuidados:['Calibra periódicamente','Usa el brazalete adecuado','No golpear el manómetro','Limpia el brazalete']
  },
  {
    id:'mat-oximetro', nombre:'Oxímetro de pulso', categoria:'Monitoreo', icon:'heartPulse', color:'coral', seed:true,
    funcion:'Estima la saturación de oxígeno de la hemoglobina de forma no invasiva.',
    caracteristicas:['Sensor de dedo','Pantalla con SpO2 y pulso','Alarma de límites','Batería recargable'],
    uso:'Monitorización de la oxigenación y detección de hipoxemia.',
    cuidados:['Retira esmalte de uñas','Vigila perfusión del dedo','Limpia el sensor','Valora la onda de pulso']
  },
  {
    id:'mat-n95', nombre:'Respirador N95', categoria:'Protección', icon:'shield', color:'blue', seed:true,
    funcion:'Filtra partículas y protege al personal en procedimientos con riesgo de aerosoles.',
    caracteristicas:['Filtración del 95% de partículas','Ajuste facial','Clip nasal','Uso único'],
    uso:'Atención de pacientes con enfermedades transmitidas por aerosoles.',
    cuidados:['Verifica el ajuste','No tocar la superficie frontal','Desecha si está húmedo o dañado','Realiza prueba de sellado']
  }
];
