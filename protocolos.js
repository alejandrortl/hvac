/* Protocolos de trabajo. Fuentes: curso Saltoki de gases refrigerantes sin límite de carga (U = unidad),
   RITE (RD 1027/2007 y modificaciones), RSIF (RD 552/2019), Reglamento (UE) 2024/573 de gases fluorados
   (sustituye al 517/2014 que cita el curso). Cada paso: [texto, detalle opcional, aviso opcional]. */
window.PROTOCOLOS = [
/* ---------------- INSTALACIÓN ---------------- */
{id:'split',cat:'Instalación',t:'Instalación de split o multisplit',cuando:'Montaje de un equipo partido nuevo (doméstico o comercial).',fuente:'Curso U 2.2, U 5, U 9.1 · RSIF IF-17 · RITE IT 1.2.4.2 · manual del fabricante',calc:['calc-local','calc-caja','calc-coquilla','calc-carga'],pasos:[
 ['Comprueba la documentación necesaria según la potencia','Menos de 5 kW: sin documentación RITE. De 5 a 70 kW: memoria técnica (instalador habilitado). Más de 70 kW: proyecto.'],
 ['Si el gas es inflamable (R32, R290…), comprueba la superficie mínima del local','Usa la tabla del manual del equipo. La calculadora de carga máxima da una orientación.','No instales si el local es más pequeño de lo que pide el fabricante.'],
 ['Elige la ubicación de las unidades','Distancias: ficha «Distancias de instalación del split» en Consulta. Interior: lejos de fuentes de calor, con espacio libre para el aire y el mantenimiento. Exterior: bien ventilada, sin recircular su propio aire caliente, accesible y con desagüe.'],
 ['Traza la línea con el mínimo de uniones','Sin pasar por huecos de ascensor ni zonas no visitables; protegida si hay riesgo de golpes. Respeta longitud y desnivel máximos del manual.'],
 ['Corta, escaria y abocarda bien','Cortatubos (nunca sierra), escariador, abocardador con la medida del R410A/R32. Aceite del equipo en la cara del abocardado si el fabricante lo permite.'],
 ['Aprieta con llave dinamométrica','Usa el par del manual. Orientativo: 1/4" 14–18 N·m · 3/8" 34–42 · 1/2" 49–61 · 5/8" 68–82 · 3/4" 100–120.'],
 ['Aísla las dos tuberías por separado','Espesor según el RITE (calculadora de coquilla). Por fuera, con protección contra el sol y la intemperie. Sella las juntas de la coquilla.'],
 ['Haz el desagüe de condensados','Pendiente continua (1 % mínimo), sin contrapendientes, con sifón si va a saneamiento. Prueba echando agua en la bandeja.'],
 ['Conecta la parte eléctrica','Sección y protección (magnetotérmico y diferencial) según el manual. Comprueba la toma de tierra y el apriete de bornas.'],
 ['Prueba de presión con nitrógeno seco','Ver el protocolo «Pruebas de presión y estanqueidad».','Nunca con refrigerante ni con oxígeno.'],
 ['Haz el vacío','Ver el protocolo «Vacío y deshidratación».'],
 ['Abre las válvulas de servicio','Primero la de líquido, luego la de gas. Pon los tapones con su junta.'],
 ['Añade la carga adicional por metros, pesada en báscula','Calculadora de carga total. En fase líquida si es mezcla (R410A, R407C…).'],
 ['Pon en marcha y mide','Ver el protocolo «Puesta en marcha y mediciones».'],
 ['Etiqueta el equipo','Gas, PCA, carga de fábrica (1), añadida (2) y total (1+2) en kg y t CO₂ eq.'],
 ['Entrega la documentación al titular','Manual de uso y mantenimiento, garantía, resultado de las pruebas. Si toca: memoria técnica y certificado de instalación para el registro.']
]},
{id:'pruebas',cat:'Instalación',t:'Pruebas de presión y estanqueidad',cuando:'Instalación nueva o tras abrir el circuito, antes de hacer el vacío.',fuente:'Curso U 5 · RSIF IF-06 e IF-09',calc:['calc-pruebas'],pasos:[
 ['Prepara','Juntas limpias y visibles, sin pintar ni aislar. Aísla los componentes que no deban probarse. Inspección visual.'],
 ['Usa nitrógeno seco sin oxígeno','Con manorreductor, válvula de alivio y manómetro a la salida.','Nunca refrigerante fluorado ni oxígeno. Aire solo si no puede formar mezcla explosiva.'],
 ['Prueba previa a 1,5 bar','Para encontrar fugas gruesas antes de subir.'],
 ['Prueba de resistencia de tuberías a 1,1 × PS','Sube al 50 %, luego en escalones del 10 % hasta el 100 %. Mantén 30 minutos. Personal protegido.'],
 ['Prueba de estanqueidad a 0,9–1,0 × PS','Nunca por debajo de la presión máxima de servicio. Busca fugas con espuma o detector. Trazadores nunca organohalogenados.'],
 ['Circuitos secundarios (agua, glicol)','1,3 × presión máxima de servicio durante 4 horas.'],
 ['Anota y firma el certificado de pruebas','Presiones de proyecto y de prueba, en alta y en baja; resultado; firmas.'],
 ['Libera el nitrógeno y pasa al vacío','']
]},
{id:'vacio',cat:'Instalación',t:'Vacío y deshidratación',cuando:'Después de la prueba de estanqueidad y antes de cargar.',fuente:'Curso U 5 · práctica habitual de taller · manual del fabricante',pasos:[
 ['Usa mangueras cortas y de buen diámetro','Mejor con extractor de obuses: el vacío es mucho más rápido.'],
 ['Conecta el vacuómetro lo más lejos posible de la bomba','Si puede ser, en el propio circuito, no en la bomba.'],
 ['Haz vacío hasta 500 micras o menos','Unos 67 Pa (0,67 mbar). Mira lo que pide el fabricante.'],
 ['Aísla la bomba y espera de 10 a 15 minutos','Si sube un poco y se estabiliza (por debajo de unas 1.000 micras): quedaba humedad, sigue haciendo vacío. Si sube sin parar: hay una fuga, vuelve a la prueba de estanqueidad.'],
 ['Si se corta la luz, repite el vacío','O usa una electroválvula que mantenga el vacío.'],
 ['Con CO₂ (R744)','Vacío de 675 Pa o menos, mantenido al menos 6 horas sin subir.'],
 ['Rompe el vacío abriendo el equipo o cargando refrigerante','Nunca dejes entrar aire.']
]},
{id:'carga',cat:'Instalación',t:'Carga de refrigerante y etiquetado',cuando:'Carga inicial, carga adicional o recarga tras una reparación.',fuente:'Curso U 2.2, U 4, U 7, U 9.2 · Reg. (UE) 2024/573',calc:['calc-carga','calc-tco2','calc-pt','diagnostico'],pasos:[
 ['Prepara analizador, mangueras, báscula y tabla presión-temperatura',''],
 ['Comprueba que ese gas está permitido para ese equipo','Ej.: no usar HFC vírgenes de PCA ≥ 2.500 en mantenimiento de equipos de 40 t CO₂ eq o más.'],
 ['Carga en fase líquida si es una mezcla','Serie R-400 (R410A, R407C, R404A…): siempre en líquido, por la línea de líquido o despacio por aspiración con dosificador.'],
 ['Pesa la carga en báscula','Peso inicial − peso final = kg cargados. Es el dato para la etiqueta y el registro.'],
 ['Ajusta la carga óptima','Con válvula de expansión y sin recipiente: recalentamiento 5–10 K. Con capilar: carga exacta del fabricante pesada. Con recipiente: lo que indique el fabricante.','No cargues de menos para «ahorrar» gas: el equipo consume más.'],
 ['Comprueba la carga en marcha aunque la hayas pesado','Equipo a máxima demanda 15 minutos. Pasa los datos al diagnóstico.'],
 ['Presiones frente a la tabla presión-temperatura','Evaporación en frío habitual 0–10 °C; condensación unos 8–20 K por encima del aire exterior.'],
 ['Recalentamiento y subenfriamiento','Recalentamiento 5–10 K (con válvula de expansión); subenfriamiento 3–8 K. Con capilar manda el peso.'],
 ['Consumo eléctrico frente a la placa','Pinza en la alimentación de la exterior. Por encima del 110 %: algo va mal (exceso de carga, condensación alta). Muy por debajo con recalentamiento alto: falta gas.'],
 ['Salto del aire en la interior','En frío, 8–12 K entre retorno e impulsión.'],
 ['Si algo no cuadra, no «ajustes a ojo»: busca la causa','Una carga pesada correcta con valores raros suele ser filtro sucio, poco aire, restricción o fallo de la válvula de expansión.'],
 ['Etiqueta','«Contiene gases fluorados de efecto invernadero», gas, PCA, kg y t CO₂ eq; si la carga no es toda de fábrica: 1 = fábrica, 2 = añadida, 1+2 = total. Legible, indeleble y junto a la toma de carga.'],
 ['Anota la carga','Registro del equipo y registro de la empresa (operación «carga del sistema»).']
]},
{id:'marcha',cat:'Instalación',t:'Puesta en marcha y mediciones',cuando:'Al terminar la instalación o tras una reparación.',fuente:'Curso U 5, U 9.2 · criterios de taller · manual del fabricante',calc:['diagnostico'],pasos:[
 ['Comprueba la tensión','230 V ±10 % en monofásico, 400 V ±10 % en trifásico.'],
 ['Pon el equipo en frío a máxima demanda y espera unos 15 minutos','Puerta y ventanas cerradas; filtros limpios.'],
 ['Mide presiones de alta y baja','Con el analizador conectado con mínimas emisiones.'],
 ['Mide temperatura de aspiración y de línea de líquido','Sonda de pinza bien apretada y aislada.'],
 ['Mide el aire de retorno e impulsión de la interior y el aire exterior',''],
 ['Mide la intensidad con pinza y anota la de la placa','Busca en la placa de la exterior la intensidad o la potencia absorbida en ese modo. En inverter, mide a máxima demanda o en modo prueba.'],
 ['Pasa los datos al diagnóstico','Recalentamiento 5–10 K, subenfriamiento 3–8 K, salto del aire 8–12 K en frío.'],
 ['Prueba el modo calor y el desescarche si es bomba de calor',''],
 ['Comprueba que desagua bien y que no hay ruidos ni vibraciones',''],
 ['Haz el primer control de fugas en cuanto queda en servicio','Y abre la ficha de control de fugas si el equipo llega a 5 t CO₂ eq.'],
 ['Explica al usuario el uso, el mando y la limpieza de filtros','']
]},
/* ---------------- FUGAS Y REPARACIÓN ---------------- */
{id:'control',cat:'Fugas y reparación',t:'Control periódico de fugas',cuando:'Equipos de 5 t CO₂ eq o más (10 t si es hermético y etiquetado).',fuente:'Curso U 2.2, U 6 · Reg. (UE) 2024/573 art. 5',calc:['calc-tco2'],pasos:[
 ['Calcula las t CO₂ eq y la frecuencia','5–50 t: cada 12 meses (24 con detección fija) · 50–500 t: cada 6 (12) · 500 t o más: cada 3 (6) y detección fija obligatoria.'],
 ['Revisa el historial del equipo','Fugas anteriores y puntos que se repiten.'],
 ['Comprueba tu detector','Adecuado al gas, sensibilidad de 5 g/año o mejor, revisado en los últimos 12 meses.'],
 ['Revisa los puntos sistemáticos','Uniones, válvulas y vástagos, juntas y sellos (filtros, deshidratadores), zonas con vibraciones, conexiones a presostatos y sensores.'],
 ['Usa métodos indirectos como apoyo','Presiones acordes con la tabla, salto térmico, consumo del compresor, visor sin burbujas.'],
 ['Si hay fuga o indicios, sigue «Búsqueda y reparación de fugas»',''],
 ['Anota el control en la ficha o libro de registro','Fecha, operario (nombre y certificado), resultado, método, acción y firma. Aunque no haya fuga.']
]},
{id:'fuga',cat:'Fugas y reparación',t:'Búsqueda y reparación de fugas',cuando:'Alarma, falta de rendimiento, hielo, manchas de aceite, burbujas en el visor o pérdida de carga.',fuente:'Curso U 2.2, U 6, U 9.1',calc:['diagnostico'],pasos:[
 ['Localiza la fuga con un método directo','Detector electrónico, espuma o lámpara UV (solo si el fabricante lo permite). Obligatorio aunque la sospecha venga de un método indirecto.'],
 ['Avisa al titular',''],
 ['Si hay que abrir el circuito, recupera el refrigerante','Ver «Recuperación de refrigerante».','Nunca lo liberes a la atmósfera.'],
 ['Repara sin demora y busca la causa','Vibraciones, roces, mal abocardado, corrosión… para que no se repita.'],
 ['Prueba de estanqueidad con nitrógeno',''],
 ['Vacío y carga pesada',''],
 ['Anota todo','Ficha de control de fugas, registro del equipo (kg añadidos) y registro de la empresa.'],
 ['Vuelve a comprobar en el plazo de 1 mes','Zona reparada y adyacentes.']
]},
{id:'recup',cat:'Fugas y reparación',t:'Recuperación de refrigerante',cuando:'Antes de abrir el circuito, de cambiar el gas o de retirar el equipo.',fuente:'Curso U 2.2, U 7, U 8',pasos:[
 ['Decide el destino antes de extraer','Reutilizar (si está limpio), reciclar, regenerar o eliminar. No mezcles gases: un envase por gas.'],
 ['Prepara la recuperadora y un envase de recuperación','Envase en buen estado, con su tara, lo más frío posible y sin pasar del 80 % de llenado. Filtro deshidratador a la entrada de la recuperadora.'],
 ['Pesa el envase vacío',''],
 ['Split: primero el líquido','Tubo de líquido → válvula de líquido del envase; gas del envase → aspiración de la recuperadora; descarga → válvula de gas del split.'],
 ['Después el gas','Válvula de gas del equipo → filtro → aspiración; descarga → gas del envase.'],
 ['Doméstico hermético (frigorífico): solo en gas','Dos válvulas punzantes (alta y baja). Retíralas al terminar.'],
 ['Termina a 0,2 bar en baja y espera 15 minutos','Si la presión sube menos de 0,5 bar, has terminado. Si sube más, repite.'],
 ['Pesa el envase lleno','Peso final − inicial = kg recuperados.'],
 ['Anota y entrega','Registro del equipo y de la empresa; si va a gestor, documento de entrega y libro de residuos.']
]},
{id:'compresor',cat:'Fugas y reparación',t:'Sustitución de compresor',cuando:'Compresor averiado (eléctrica o mecánicamente).',fuente:'Curso U 7, U 8 · práctica de taller',pasos:[
 ['Confirma la avería','Bobinados, aislamiento a masa, condensador de arranque, protecciones y placa.'],
 ['Recupera el refrigerante',''],
 ['Comprueba que no queda presión en el compresor',''],
 ['Si el compresor se quemó, mide la acidez del aceite','Si da ácido: cambia filtros deshidratadores (y valora filtro antiácido en aspiración) y no reutilices el gas.'],
 ['Drena el aceite en un envase etiquetado','Sin mezclar tipos de aceite. Va a gestor de residuos.'],
 ['Monta el compresor nuevo con soldadura bajo nitrógeno',''],
 ['Cambia el filtro deshidratador',''],
 ['Pruebas, vacío, carga pesada y puesta en marcha',''],
 ['Anota todo y guarda el justificante del gestor','']
]},
{id:'desconocida',cat:'Fugas y reparación',t:'Equipo con carga desconocida',cuando:'La carga no aparece en la placa ni en la documentación.',fuente:'Curso U 6',pasos:[
 ['Determina la carga','Manual del fabricante o recuperación y pesada.'],
 ['Anótala en el registro del equipo y en la ficha de fugas',''],
 ['Calcula las t CO₂ eq y la frecuencia de control',''],
 ['Completa la etiqueta','']
]},
{id:'retrofit',cat:'Fugas y reparación',t:'Cambio a otro refrigerante (retrofit)',cuando:'Sustituir un gas prohibido o de PCA alto.',fuente:'Curso U 2.2, U 3, U 9.5',pasos:[
 ['Elige un sustituto del mismo grupo de seguridad','R404A → R448A, R449A, R452A · R134a → R513A, R450A.','Si el sustituto es inflamable, no es un simple retrofit: revisa cargas y local.'],
 ['Compara opciones con el TEWI',''],
 ['Comprueba la compatibilidad de componentes y aceite',''],
 ['Recupera el gas antiguo',''],
 ['Cambia lo que indique el fabricante del sustituto','Aceite, filtro, ajuste de la válvula de expansión…'],
 ['Pruebas, vacío y carga',''],
 ['Etiqueta de nuevo y actualiza el registro y la frecuencia de control','El PCA cambia las t CO₂ eq.']
]},
{id:'raee',cat:'Fugas y reparación',t:'Desmontaje y retirada de equipo',cuando:'Equipo que se retira o sustituye.',fuente:'Curso U 2.2, U 8',pasos:[
 ['Recupera todo el refrigerante',''],
 ['Anota la retirada y la recuperación en el registro',''],
 ['Transporta el equipo sin romper el circuito','Protegido y sujeto; sin vertidos de aceite.'],
 ['Entrega en gestor autorizado o punto de recogida','Pide justificante de la entrega.']
]},
/* ---------------- MANTENIMIENTO ---------------- */
{id:'mant',cat:'Mantenimiento',t:'Mantenimiento preventivo de aire acondicionado',cuando:'Según la periodicidad del RITE o del manual del equipo.',fuente:'RITE IT 3.3 (tabla 3.1) · Curso U 6',pasos:[
 ['Comprueba la periodicidad que toca','Aire acondicionado y bomba de calor de ACS en viviendas: hasta 12 kW cada 4 años; de 12 a 70 kW cada 2 años. Otros usos: hasta 12 kW cada 2 años; de 12 a 70 kW cada año. Más de 70 kW: mensual. Con supervisión remota continua (hasta 70 kW) se puede alargar a 2 años.'],
 ['Limpia o cambia los filtros de aire',''],
 ['Limpia la batería y la bandeja de la unidad interior','Y desinfecta si hace falta.'],
 ['Limpia la batería de la unidad exterior',''],
 ['Comprueba el desagüe de condensados',''],
 ['Revisa ventiladores, soportes y vibraciones',''],
 ['Revisa conexiones eléctricas y aprietes',''],
 ['Mide tensión e intensidad y compáralas con la placa','Anótalas en la intervención para ver cómo evolucionan de un año a otro.'],
 ['Comprueba estanqueidad y niveles de refrigerante','Cada temporada (hasta 70 kW) o cada mes (más de 70 kW). Si llega a 5 t CO₂ eq: control de fugas reglamentario.'],
 ['Mide el funcionamiento','Pasa los datos por el diagnóstico.'],
 ['Revisa el aislamiento de las tuberías','Sin humedad ni roturas; protección exterior en buen estado.'],
 ['Emite el certificado de mantenimiento','En la Comunitat Valenciana, con el modelo oficial.']
]},
{id:'analizador',cat:'Mantenimiento',t:'Conectar el analizador con mínimas emisiones',cuando:'Antes de medir, cargar o hacer el vacío.',fuente:'Curso U 7',pasos:[
 ['Revisa el analizador y las mangueras','Manómetros, válvulas, juntas.'],
 ['Respeta los colores','Azul a baja, rojo a alta, amarillo al servicio (carga o vacío).'],
 ['Purga las mangueras antes de abrir al circuito',''],
 ['Conecta a las tomas con obús','Si un obús fuga, cámbialo con extractor de obuses sin perder gas.'],
 ['Abre solo lo necesario para cada maniobra',''],
 ['Al desconectar, minimiza el líquido atrapado en las mangueras','Usa conexiones con válvula de bola o desconexión rápida.']
]},
/* ---------------- GASES ---------------- */
{id:'r32',cat:'Gases',t:'Trabajar con R32 y otros A2L',cuando:'R32, R1234yf, R1234ze, R454B…',fuente:'Curso U 2.1, U 9.5, U 9.6 · RSIF',calc:['calc-local'],pasos:[
 ['Recuerda que es ligeramente inflamable (A2L)','Y si es HFC, aplican todas las obligaciones de gases fluorados.'],
 ['Comprueba la superficie mínima del local',''],
 ['Ventila y aleja fuentes de ignición al trabajar',''],
 ['Usa herramientas aptas','Recuperadora, bomba de vacío y detector aptos para A2L.'],
 ['Antes de soldar, recupera y barre con nitrógeno',''],
 ['R32: control de fugas a partir de 7,41 kg (5 t CO₂ eq)','']
]},
{id:'r290',cat:'Gases',t:'Trabajar con R290 (propano) y otros A3',cuando:'R290, R600a.',fuente:'Curso U 9.5, U 9.6 · RSIF',calc:['calc-local'],pasos:[
 ['Identifica el gas: A3, muy inflamable',''],
 ['Comprueba la carga máxima según el local y la ubicación',''],
 ['Zona de trabajo ventilada, sin llamas ni chispas, con detector de gas encendido',''],
 ['Usa herramientas aptas para inflamables (ATEX si procede)',''],
 ['Extintor a mano',''],
 ['Antes de soldar: recupera, barre con nitrógeno y comprueba con el detector',''],
 ['Si la carga en sala supera 2,5 kg: equipos eléctricos aptos para atmósfera explosiva','']
]},
{id:'co2',cat:'Gases',t:'Trabajar con CO₂ (R744)',cuando:'Equipos de CO₂: expendedoras, cascadas, bombas de calor de ACS.',fuente:'Curso U 9.5, U 9.6',pasos:[
 ['Recuerda las presiones','Punto crítico 30,98 °C y 73,77 bar; suele trabajar en transcrítico.'],
 ['Usa manómetros, mangueras y envases aptos para esas presiones',''],
 ['Ventila los espacios cerrados antes de entrar','Más del 10 % de CO₂ provoca pérdida de conciencia.'],
 ['Despresuriza antes de abrir',''],
 ['Vacío de 675 Pa o menos mantenido 6 horas antes de cargar',''],
 ['Carga CO₂ seco, con filtros deshidratadores','']
]},
/* ---------------- BOTELLAS ---------------- */
{id:'botellas',cat:'Botellas y almacén',t:'Manipulación de botellas',cuando:'Siempre que muevas, llenes o vacíes botellas.',fuente:'Curso U 7, U 9.6',pasos:[
 ['Calzado de seguridad y guantes',''],
 ['Válvula cerrada y caperuza puesta, también en las vacías',''],
 ['Muévelas con carretilla o rodando en vertical sobre la base','Nunca arrastradas ni rodando tumbadas; nunca con imanes, cuerdas ni eslingas.'],
 ['Revisa que no tengan corrosión ni golpes',''],
 ['No las calientes',''],
 ['Nunca conectes dos envases entre sí sin recuperadora','El más frío se sobrellena.']
]},
{id:'almacen',cat:'Botellas y almacén',t:'Almacenamiento de botellas',cuando:'Almacén de la empresa o furgoneta.',fuente:'Curso U 9.7 · ITC MIE-APQ-5',pasos:[
 ['Nunca en sótanos, huecos de escalera, pasillos ni vías de escape',''],
 ['Local ventilado, a 50 °C como máximo',''],
 ['Botellas de pie y sujetas; llenas y vacías separadas',''],
 ['Inflamables separados del resto','6 m o muro RF-30.'],
 ['Señalización y extintores',''],
 ['Una botella con fuga no se almacena','Avisa al suministrador.']
]},
{id:'transporte',cat:'Botellas y almacén',t:'Transporte de botellas en la furgoneta',cuando:'Siempre que lleves botellas en el vehículo.',fuente:'Curso U 9.7 · ADR · RD 97/2014',pasos:[
 ['Comprueba la etiqueta de cada botella','Número ONU, pictograma, válvula cerrada y caperuza.'],
 ['Estíbalas inmovilizadas',''],
 ['Ventila el compartimento de carga','Si no hay ventilación, cartel avisando de abrir con cuidado.'],
 ['Lleva el equipamiento obligatorio','Instrucciones escritas, chalecos reflectantes, extintor y señales de peligro.'],
 ['Al llegar, abre con precaución y ventila antes de entrar','']
]},
{id:'compra',cat:'Botellas y almacén',t:'Compra y registro de refrigerante',cuando:'Al comprar gas fluorado.',fuente:'Curso U 2.2',pasos:[
 ['Lleva tu certificado vigente','Sin él no se puede comprar.'],
 ['Pide la ficha de seguridad',''],
 ['Comprueba la etiqueta del envase',''],
 ['No aceptes envases no recargables',''],
 ['Anota la compra en el registro de la empresa','Fecha, gas, kg, distribuidor y factura.']
]},
/* ---------------- AGUA Y GAS ---------------- */
{id:'calefagua',cat:'Calefacción, ACS y gas',t:'Pruebas y puesta en servicio de calefacción por agua',cuando:'Calefacción por radiadores o suelo radiante, aerotermia, circuitos de frío por agua.',fuente:'RITE IT 2.2.2 · UNE-EN 14336 · manual CONAIF',calc:['calc-cargas','calc-bomba','calc-vaso'],pasos:[
 ['Revisa la instalación terminada','Que coincide con planos y manuales, accesible para mantenimiento, con purgadores en los puntos altos.'],
 ['Limpia la red','Llenando y vaciando; con dispersante si el fabricante lo indica (nunca detergentes en ACS). Circuitos cerrados: pH de 7,5 o más.'],
 ['Excluye lo que no aguante la presión de prueba','Caldera, vaso, válvulas de seguridad… cerrando válvulas o con tapones.'],
 ['Prueba preliminar a la presión de llenado','Revisa todas las uniones.'],
 ['Prueba de resistencia','Cerrados: 1,5 × presión máxima de trabajo (mín. 6 bar). ACS: 2 × (mín. 6 bar). Solar: 1,5 × (mín. 3 bar).','Hazla antes de tapar, aislar o cubrir el suelo radiante.'],
 ['Si fuga: cambia la pieza y repite desde la prueba preliminar',''],
 ['Comprueba la precarga del vaso de expansión antes de llenar','Con el circuito sin presión; igual a la altura de la instalación en bar + 0,2 (calculadora de vaso).'],
 ['Llena despacio de abajo arriba y purga','Sin superar la presión de trabajo; desconecta el llenado según EN 1717 (antirretorno).'],
 ['Protege contra heladas si no se usa enseguida',''],
 ['Pon en marcha','Generador y bombas funcionando y todo el sistema recibiendo calor.'],
 ['Equilibra caudales','Con las válvulas de equilibrado, según el diseño.'],
 ['Ajusta los controles','Termostatos, curvas de calefacción, horarios.'],
 ['Entrega la documentación','Instrucciones de uso y mantenimiento, esquemas, registros de pruebas.']
]},
{id:'localgas',cat:'Calefacción, ACS y gas',t:'Comprobar el local de una caldera o calentador de gas',cuando:'Antes de instalar o sustituir un aparato de gas hasta 70 kW.',fuente:'UNE 60670-6 · UNE-EN 1749',calc:['calc-ventgas'],pasos:[
 ['Identifica el tipo de aparato en la placa','A (sin conducto), B (conducto, aire del local) o C (estanco).'],
 ['Comprueba que puede ir en ese local','Dormitorios y baños: solo estancos. Nunca por debajo del primer sótano; con butano o propano, tampoco en el primer sótano.'],
 ['Si es tipo B de tiro natural sin antirrevoco','Solo en exterior o en local exclusivo ventilado al exterior.'],
 ['Calcula la ventilación y, con aparatos A, el volumen mínimo',''],
 ['Elige la evacuación','Obra nueva: a cubierta. Edificio existente: a la chimenea si sirve, o a fachada si lo permite el fabricante.'],
 ['Comprueba las distancias de la salida a fachada','40 cm a ventanas y rejillas, 2,20 m del suelo, 60 cm entre salidas, 30 cm bajo balcones, 1 m o 30 cm a pared lateral, 3 m o 2 m a pared de enfrente.'],
 ['No mezcles tiro natural y forzado en la misma chimenea','Ni conectes campanas extractoras a la chimenea de un aparato de gas.'],
 ['Conducto según el fabricante','Diámetro, longitud máxima y número de codos; tiro natural siempre en pendiente ascendente.'],
 ['Con potencia total de más de 70 kW: sala de máquinas (UNE 60601)','']
]},
{id:'electrico',cat:'Fugas y reparación',t:'Comprobación eléctrica del compresor y ventiladores',cuando:'Consumo anormal, disparos de protecciones o el compresor no arranca.',fuente:'Práctica de taller · manual del fabricante',calc:['diagnostico'],pasos:[
 ['Corta la alimentación y comprueba ausencia de tensión','En inverter espera a que se descarguen los condensadores del bus (mira el LED o mide).','Los inverter guardan tensión peligrosa un rato después de cortar.'],
 ['Mide la tensión con el equipo en marcha','230 V o 400 V ±10 %. En trifásico, las tres fases equilibradas.'],
 ['Mide la intensidad y compárala con la placa','Por encima del 110 % o protecciones que saltan: sigue con los pasos siguientes.'],
 ['Mide los bobinados del compresor','Monofásico: C-R + C-S = R-S (aprox.). Trifásico: las tres resistencias iguales. Valores del manual.'],
 ['Mide el aislamiento a masa con megóhmetro','Lecturas muy bajas (menos de unos 2 MΩ en frío) indican compresor dañado o humedad en el aceite.'],
 ['Comprueba el condensador de marcha (si lo lleva)','Capacidad dentro de ±10 % de lo marcado; sin hinchar ni fugas.'],
 ['Revisa protecciones y bornas','Térmico, contactor, apriete de bornas, cables recalentados.'],
 ['En inverter, lee los códigos de error','Y sigue el árbol de averías del fabricante (sensores, placa, compresor).'],
 ['Anota las medidas en la intervención','']
]},
{id:'caldera',cat:'Calefacción, ACS y gas',t:'Mantenimiento de caldera o calentador de gas',cuando:'Según la periodicidad del RITE (caldera mural en vivienda: cada 2 años).',fuente:'RITE IT 3.3 (tabla 3.2) e IT 3.4 · UNE 60670-6 · manual del fabricante',calc:['calc-ventgas'],pasos:[
 ['Comprueba la periodicidad','Calentador hasta 24,4 kW: 5 años en vivienda (2 en otros usos). De 24,4 a 70 kW y calderas murales: 2 años en vivienda (anual en otros usos).'],
 ['Revisa la ventilación del local si el aparato es atmosférico','Según la UNE 60670-6.'],
 ['Comprueba y limpia el circuito de humos, el conducto y la chimenea',''],
 ['Limpia el quemador si hace falta',''],
 ['Revisa el vaso de expansión','Presión de precarga con el circuito sin presión.'],
 ['Comprueba presión y nivel de agua, y purga',''],
 ['Comprueba el tarado de las seguridades','Válvula de seguridad, termostato de seguridad, presostatos.'],
 ['Limpia filtros de agua',''],
 ['Revisa la preparación de ACS','Limpieza y purga de depósitos si los hay.'],
 ['Haz el análisis de combustión','Temperatura de humos, CO y CO₂ (y tiro en atmosféricas). De 20 a 70 kW, al menos cada 2 años. Compara con los límites del fabricante.'],
 ['Revisa el aislamiento y el control',''],
 ['Emite el certificado de mantenimiento','En la Comunitat Valenciana, con el modelo oficial.']
]},
{id:'termo',cat:'Calefacción, ACS y gas',t:'Termo eléctrico que no calienta o hace saltar el diferencial',cuando:'Agua fría, poca temperatura o salta el diferencial al conectar el termo.',fuente:'Práctica de taller · manual del fabricante · REBT (trabajos sin tensión)',calc:['calc-resist'],pasos:[
 ['Corta la corriente en el cuadro y comprueba que no hay tensión','En los bornes del termo, con el comprobador.','Trabaja siempre sin tensión.'],
 ['Mira si ha saltado el termostato de seguridad (rearme)','Suele tener un botón de rearme en el termostato. Si salta, el agua se calentó demasiado: busca la causa (termostato de regulación pegado, resistencia con cal) antes de rearmar sin más.'],
 ['Desconecta los cables de la resistencia','Para medirla sola, sin el termostato ni el resto del circuito.'],
 ['Mide la resistencia entre sus dos bornes','Con el polímetro en Ω. Valor esperado R = 230² ÷ potencia (1.500 W ≈ 35 Ω; 2.000 W ≈ 26 Ω). 0 Ω: cortocircuito. Infinito (OL): abierta o quemada. Muy distinto del esperado: deteriorada. En los tres casos se cambia.'],
 ['Mide el aislamiento a masa','Entre cada borne y la carcasa o la brida: debe marcar infinito (con megóhmetro, más de 2 MΩ). Si marca algo, la resistencia está perforada y es lo que hace saltar el diferencial.'],
 ['Comprueba el termostato de regulación','Con el agua fría debe dar continuidad (0 Ω) entre sus contactos; si no cierra, cámbialo.'],
 ['Antes de desmontar la resistencia, vacía el termo','Corta el agua fría, abre un grifo de agua caliente y vacía por la válvula de seguridad o la llave de vaciado.'],
 ['Saca la resistencia y revisa la cal y el ánodo de magnesio','Mucha cal: limpia el depósito. Ánodo gastado (menos de un tercio): cámbialo, protege el depósito de la corrosión.'],
 ['Monta la resistencia nueva con junta nueva','Misma potencia y tensión; resistencias cerámicas (en vaina) se cambian sin vaciar si el modelo lo permite.'],
 ['Llena el termo del todo antes de dar corriente','Abre un grifo de agua caliente hasta que salga agua sin aire.','Si se conecta vacío, la resistencia se quema en segundos.'],
 ['Comprueba fugas, la válvula de seguridad y que calienta','La válvula de seguridad debe gotear algo al calentar (la dilatación); si chorrea siempre, revísala o pon vaso de expansión de ACS.']
]}
];
