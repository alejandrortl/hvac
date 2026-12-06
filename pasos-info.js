/* Explicación y normativa de cada paso de los protocolos: PINFO[id][i] = [por qué / cómo, normativa].
   Siglas: RITE = RD 1027/2007 · RSIF = Reglamento de seguridad para instalaciones frigoríficas, RD 552/2019 ·
   Reg. 2024/573 = Reglamento (UE) de gases fluorados · RD 115/2017 = comercialización, manipulación y certificación de gases fluorados ·
   REBT = RD 842/2002 · RD 614/2001 = riesgo eléctrico · Ley 31/1995 = prevención de riesgos laborales. */
const FAB='Manual del fabricante (obligatorio seguirlo: lo exige el marcado CE del equipo)';
window.PINFO = {
split:[
 ['La potencia térmica decide qué papeles hacen falta. Sin la documentación correcta la instalación no se puede registrar ni poner en servicio legalmente.','RITE art. 15 (memoria técnica de 5 a 70 kW, proyecto por encima) y art. 2 (qué se considera reforma)'],
 ['Si un gas inflamable se fuga en un local pequeño, puede alcanzar una concentración que arda. La carga máxima depende de la superficie y de la altura de la unidad.','RSIF IF-04 · UNE-EN 378-1 · UNE-EN 60335-2-40 (equipos con A2L y A3) · '+FAB],
 ['Un mal sitio hace que el equipo recircule su propio aire, rinda menos, haga ruido o no se pueda mantener. Los espacios libres los da el fabricante.','RITE IT 1.3.4.4.3 (accesibilidad) · '+FAB],
 ['Cada unión es un posible punto de fuga. Las líneas por huecos no accesibles no se pueden revisar en los controles de fugas.','Reg. 2024/573 art. 4 (prevenir fugas) · RSIF IF-17'],
 ['Un abocardado con rebaba o mal hecho es la fuga más típica de un split. La sierra deja limaduras que acaban en el compresor.','RSIF IF-17 (manipulación y reducción de fugas) · Curso U 5'],
 ['Poco apriete fuga; demasiado agrieta la tuerca o el abocardado y fuga más tarde. La dinamométrica deja el par justo.','RSIF IF-17 · '+FAB],
 ['El aislamiento evita condensaciones (goteo) y pérdidas de energía. Por fuera el sol y la lluvia lo destruyen si no se protege.','RITE IT 1.2.4.2.1 (espesores, tabla 1.2.4.2.5 para circuitos frigoríficos) e IT 1.2.4.2.1.1 (protección exterior)'],
 ['El agua de condensación tiene que salir sin estancarse ni devolver olores. Una contrapendiente acaba goteando en la vivienda.','CTE DB HS 5 (evacuación de aguas, sifón) · '+FAB],
 ['Una sección pequeña calienta el cable; sin diferencial ni tierra hay riesgo de electrocución.','REBT (RD 842/2002), ITC-BT-19 e ITC-BT-25 · '+FAB],
 ['Demuestra que el circuito aguanta la presión y no fuga antes de meter refrigerante. Se hace con nitrógeno porque es seco e inerte.','RSIF IF-09 (pruebas de presión y estanqueidad) · Reg. 2024/573 art. 4'],
 ['Saca el aire y la humedad. La humedad forma ácidos con el aceite y puede helarse en la expansión.','RSIF IF-17 · '+FAB],
 ['Abrir primero el líquido llena el circuito sin golpes. Los tapones con junta son el cierre estanco definitivo.',FAB],
 ['La carga correcta da el rendimiento de catálogo. Pesarla es la única forma de saber cuánto gas hay, dato obligatorio para la etiqueta y los registros.','Reg. 2024/573 art. 7 (registros) y art. 12 (etiquetado) · RSIF IF-17'],
 ['Las medidas en marcha confirman que la instalación funciona como debe y dejan constancia del estado inicial.','RITE IT 2.3 (ajuste y equilibrado) e IT 2.4 (eficiencia) · RSIF (puesta en servicio)'],
 ['La etiqueta informa a cualquier técnico del gas, la carga y las t CO₂ eq. Si se añade carga in situ, se indica por separado.','Reg. 2024/573 art. 12 · Reglamento de ejecución (UE) 2024/2174 (formato de etiquetas)'],
 ['El titular necesita los papeles para el registro, la garantía y saber cómo mantenerlo.','RITE art. 23 (certificado de la instalación) y art. 24.8 (entrega al titular de memoria, manual de uso y mantenimiento y relación de equipos) · RSIF (certificado de instalación)']
],
pruebas:[
 ['Las uniones deben verse para localizar fugas. Lo que no aguante la presión de prueba se aísla para no romperlo.','RSIF IF-09 · RITE IT 2.2.3 (remite al RSIF para circuitos frigoríficos)'],
 ['El nitrógeno seco no tiene humedad ni oxígeno. Con oxígeno y aceite puede haber una explosión; con refrigerante, emisiones y desperdicio.','RSIF IF-09 · Reg. 2024/573 art. 4 (prohibido usar gas fluorado para pruebas)'],
 ['Una prueba a baja presión encuentra fugas grandes sin riesgo y sin malgastar nitrógeno.','Curso U 5 · RSIF IF-09'],
 ['Comprueba que tubos y uniones resisten por encima de la presión máxima. Se sube por escalones para que, si algo cede, sea a menor presión.','RSIF IF-09 (prueba de resistencia a presión) · Curso U 5'],
 ['Comprueba que no fuga a la presión de trabajo. Los trazadores organohalogenados están prohibidos porque son gases contaminantes.','RSIF IF-09 · Curso U 5'],
 ['Los circuitos de agua o glicol tienen su propia prueba hidráulica.','RSIF IF-09 · RITE IT 2.2.2 (redes de agua)'],
 ['El certificado de pruebas forma parte de la documentación de la instalación y lo firma quien la hace.','RSIF IF-09 e IF-10 (documentación)'],
 ['El nitrógeno se puede liberar al aire; después toca el vacío.','Curso U 5']
],
vacio:[
 ['Mangueras largas o finas frenan mucho el vacío; quitar los obuses lo acelera varias veces.','Buena práctica · '+FAB],
 ['Junto a la bomba el vacuómetro marca mejor de lo que hay en el circuito.','Buena práctica'],
 ['500 micras asegura que la humedad ha hervido y salido. Algunos fabricantes piden un valor concreto.','RSIF IF-17 · '+FAB],
 ['Es la prueba de que el vacío es real: si sube y se para, quedaba humedad; si sube sin parar, entra aire por una fuga.','Buena práctica · Curso U 5'],
 ['Si la bomba se para con el circuito en vacío, entra aire y aceite de la bomba.','Buena práctica'],
 ['El CO₂ trabaja a presiones muy altas y no tolera humedad: el vacío debe ser más largo.','Curso U 9.5'],
 ['Si se rompe el vacío con aire, hay que repetirlo todo.','Buena práctica']
],
carga:[
 ['Sin báscula no se sabe cuánto gas entra; sin tabla P-T no se pueden interpretar las presiones.','Reg. 2024/573 art. 7 (registro de cantidades) · Curso U 7'],
 ['Hay gases cuyo uso en mantenimiento está prohibido según el equipo y su carga.','Reg. 2024/573 art. 13 (control del uso) · Curso U 2.2'],
 ['Las mezclas de la serie 400 tienen componentes que se evaporan a distinta temperatura. Si se carga en gas, la composición cambia.','Curso U 4 · '+FAB],
 ['El peso es el dato que se anota en la etiqueta y en los registros, y el que vale para las t CO₂ eq.','Reg. 2024/573 art. 7 y art. 12'],
 ['Con la carga justa el equipo rinde lo de catálogo y gasta lo mínimo. Cargar de menos sobrecalienta el compresor; de más, lo inunda.','Curso U 9.2 · '+FAB],
 ['Una carga bien pesada puede dar valores raros por otros fallos (filtros, aire, válvula). Medir en marcha lo descubre.','RITE IT 2.4 (comprobación del funcionamiento) · Buena práctica'],
 ['Las presiones convertidas a temperatura de saturación dicen si evapora y condensa donde debe.','Curso U 7 y U 9.2'],
 ['El recalentamiento dice si el evaporador está bien alimentado; el subenfriamiento, si hay líquido suficiente en el condensador.','Curso U 9.2 (recalentamiento 5–10 K)'],
 ['Un consumo muy distinto del de placa delata exceso o falta de carga, condensación alta o fallo del compresor.','Buena práctica · '+FAB],
 ['El salto del aire confirma que la unidad interior está dando frío de verdad.','Buena práctica'],
 ['Añadir o quitar gas «hasta que parezca bien» tapa la avería real y deja el equipo mal cargado.','Reg. 2024/573 art. 4 (reparar las fugas, no rellenar) · Buena práctica'],
 ['Información obligatoria en el equipo para cualquier técnico que venga después.','Reg. 2024/573 art. 12 · Reglamento de ejecución (UE) 2024/2174'],
 ['El operador del equipo y la empresa deben guardar los registros de cada carga.','Reg. 2024/573 art. 7 · RD 115/2017 (registro de la empresa)']
],
marcha:[
 ['Con tensión fuera de margen el compresor sufre y las medidas no sirven.','REBT ITC-BT-19 · Norma UNE-EN 50160 (calidad de la tensión)'],
 ['A máxima demanda el equipo trabaja estable y los valores son comparables con los del fabricante.','Buena práctica · '+FAB],
 ['Las presiones indican cómo evapora y condensa.','Curso U 7'],
 ['Con estas temperaturas se calculan recalentamiento y subenfriamiento.','Curso U 9.2'],
 ['El salto del aire y la temperatura exterior completan el diagnóstico.','Buena práctica'],
 ['El consumo comparado con la placa confirma la carga y el estado del compresor.','Buena práctica · '+FAB],
 ['El diagnóstico cruza todos los datos y señala la causa más probable.','—'],
 ['La bomba de calor tiene que funcionar en los dos modos y desescarchar sin problemas.',FAB],
 ['Fugas de agua o ruidos son las quejas más habituales tras una instalación.','RITE IT 1.1.4.4 (ruido) · Buena práctica'],
 ['Equipos de 5 t CO₂ eq o más tienen que tener control de fugas desde que se ponen en servicio.','Reg. 2024/573 art. 5'],
 ['El usuario debe saber usarlo y mantener lo básico (filtros).','RITE art. 24.8 (manual de uso y mantenimiento) y art. 25 (titulares y usuarios)']
],
control:[
 ['La obligación y la frecuencia dependen de las t CO₂ eq, no de los kg.','Reg. 2024/573 art. 5'],
 ['Las fugas suelen repetirse en los mismos sitios.','Reg. 2024/573 art. 7 (registros) · Curso U 6'],
 ['Un detector sin revisar puede no ver fugas pequeñas.','Curso U 6 · Reglamento (CE) 1516/2007 (requisitos de control de fugas)'],
 ['Son los puntos donde estadísticamente se producen las fugas.','Reglamento (CE) 1516/2007 · Curso U 6'],
 ['Presiones, temperaturas o consumos raros pueden indicar una fuga, pero no la localizan.','Curso U 6'],
 ['Si hay sospecha, la fuga se localiza con método directo y se repara.','Reg. 2024/573 art. 4'],
 ['El registro es obligatorio aunque no se encuentre fuga, y debe estar a disposición de la administración.','Reg. 2024/573 art. 7 · RD 115/2017']
],
fuga:[
 ['Solo el método directo dice dónde está la fuga.','Reg. 2024/573 art. 4 · Curso U 6'],
 ['El titular es el responsable del equipo y debe saberlo.','Reg. 2024/573 art. 4'],
 ['Liberar refrigerante a la atmósfera está prohibido.','Reg. 2024/573 art. 4 y art. 8 (recuperación)'],
 ['Hay que reparar sin demora; rellenar sin reparar está prohibido.','Reg. 2024/573 art. 4'],
 ['Confirma que la reparación aguanta antes de meter refrigerante.','RSIF IF-09'],
 ['Saca humedad y aire y deja la carga correcta y conocida.','RSIF IF-17'],
 ['Fecha, gas añadido, causa y reparación quedan en los registros.','Reg. 2024/573 art. 7'],
 ['Hay que comprobar la reparación en el plazo de un mes.','Reg. 2024/573 art. 4']
],
recup:[
 ['El destino (reutilizar, reciclar, regenerar o destruir) decide cómo se recupera y en qué envase.','Reg. 2024/573 art. 8 · Curso U 8'],
 ['Un envase demasiado lleno puede reventar al calentarse; el filtro protege la recuperadora.','RD 2060/2008 (equipos a presión) · Curso U 7'],
 ['Para saber luego cuántos kg se han recuperado.','Reg. 2024/573 art. 7'],
 ['Sacar primero el líquido es mucho más rápido.','Curso U 7'],
 ['Después queda el refrigerante en gas.','Curso U 7'],
 ['Los equipos domésticos no tienen tomas de servicio; se pinchan con válvulas punzantes.','Curso U 8'],
 ['Asegura que queda el mínimo refrigerante posible en el equipo.','Curso U 8 · Reg. 2024/573 art. 8'],
 ['El peso recuperado es un dato obligatorio en los registros.','Reg. 2024/573 art. 7'],
 ['El refrigerante recuperado es residuo peligroso si no se reutiliza.','Ley 7/2022 de residuos · RD 115/2017']
],
compresor:[
 ['Cambiar un compresor sin confirmar la avería es caro y a veces innecesario.','Buena práctica · '+FAB],
 ['Antes de abrir el circuito, el refrigerante se recupera.','Reg. 2024/573 art. 8'],
 ['Abrir un componente con presión es peligroso.','Ley 31/1995 · RD 2060/2008'],
 ['Un compresor quemado deja ácido que destruiría el nuevo.','Buena práctica · '+FAB],
 ['El aceite usado es residuo peligroso.','RD 679/2006 (aceites industriales usados) · Ley 7/2022'],
 ['El nitrógeno evita que se forme óxido dentro del tubo al soldar.','RSIF IF-17 · Buena práctica'],
 ['El filtro retiene humedad y suciedad que quedan tras abrir el circuito.',FAB],
 ['Como en cualquier circuito abierto.','RSIF IF-09 e IF-17'],
 ['La documentación demuestra la gestión correcta de residuos y gas.','Reg. 2024/573 art. 7 · Ley 7/2022']
],
desconocida:[
 ['Sin conocer la carga no se puede saber si necesita control de fugas.','Curso U 6'],
 ['Queda como dato del equipo para siempre.','Reg. 2024/573 art. 7'],
 ['Las t CO₂ eq deciden la frecuencia de control.','Reg. 2024/573 art. 5'],
 ['La etiqueta debe tener la carga real.','Reg. 2024/573 art. 12']
],
retrofit:[
 ['Un sustituto inflamable cambia las exigencias de seguridad del equipo y del local.','RSIF IF-04 · Curso U 9.5'],
 ['El TEWI compara el impacto total (fugas y consumo) de cada opción.','Curso U 3'],
 ['Juntas y aceites no siempre son compatibles con otro gas.','Buena práctica · ficha del fabricante del sustituto'],
 ['El gas viejo se recupera, nunca se libera.','Reg. 2024/573 art. 8'],
 ['El fabricante del sustituto indica qué cambiar.','Ficha del fabricante del refrigerante'],
 ['Como en cualquier circuito abierto.','RSIF IF-09 e IF-17'],
 ['El PCA cambia, así que cambian etiqueta, t CO₂ eq y frecuencia de control.','Reg. 2024/573 art. 5, 7 y 12']
],
raee:[
 ['Prohibido liberar el gas al desmontar.','Reg. 2024/573 art. 8'],
 ['Se anota en el registro del equipo y de la empresa.','Reg. 2024/573 art. 7'],
 ['Romper el circuito libera gas y aceite.','Reg. 2024/573 art. 4'],
 ['El equipo es un residuo de aparato eléctrico (RAEE).','RD 110/2015 (RAEE) · Ley 7/2022']
],
mant:[
 ['La periodicidad mínima la fija el RITE según potencia y uso.','RITE IT 3.3, tabla 3.1'],
 ['Filtros sucios reducen el caudal de aire y la calidad del aire.','RITE IT 3.3, tabla 3.2'],
 ['Una batería sucia rinde menos; la bandeja sucia cría bacterias y olores.','RITE IT 3.3, tabla 3.2'],
 ['Un condensador sucio sube la presión de alta y el consumo.','RITE IT 3.3, tabla 3.2'],
 ['Un desagüe atascado acaba en goteos.','Buena práctica'],
 ['Las vibraciones aflojan uniones y causan fugas y ruidos.','Buena práctica'],
 ['Bornas flojas se calientan y queman.','REBT · Buena práctica'],
 ['Anotar las medidas permite ver cómo envejece el equipo.','RITE IT 3.3 · Buena práctica'],
 ['Es una de las operaciones de mantenimiento obligatorias; si llega a 5 t CO₂ eq, además, control reglamentario.','RITE IT 3.3, tabla 3.2 · Reg. 2024/573 art. 5'],
 ['Confirma que el equipo sigue funcionando bien.','RITE IT 3.4.2 (evaluación del rendimiento de los generadores de frío)'],
 ['Un aislamiento roto condensa y pierde energía.','RITE IT 1.2.4.2.1'],
 ['El mantenimiento se acredita con el certificado de la empresa mantenedora.','RITE art. 27 y 28 · Resolución de 18-09-2024 de la Generalitat (modelo oficial en la Comunitat Valenciana)']
],
analizador:[
 ['Un manómetro o una junta en mal estado da lecturas falsas y emisiones.','Reg. 2024/573 art. 4 · Curso U 7'],
 ['Los colores evitan errores de conexión.','Curso U 7'],
 ['Evita meter aire en el circuito.','Curso U 7'],
 ['Un obús que fuga se cambia sin vaciar el equipo.','Curso U 7'],
 ['Menos maniobras, menos emisiones.','Reg. 2024/573 art. 4'],
 ['El refrigerante que queda en las mangueras se pierde al desconectar.','Reg. 2024/573 art. 4 · Curso U 7']
],
r32:[
 ['A2L arde con dificultad, pero arde. Es además un HFC con todas sus obligaciones.','RSIF IF-02 (clasificación) · Reg. 2024/573'],
 ['La carga máxima depende de la superficie y la altura de instalación.','RSIF IF-04 · UNE-EN 378-1 · UNE-EN 60335-2-40'],
 ['Sin llama ni chispas no hay ignición aunque haya una pequeña fuga.','RSIF · Ley 31/1995'],
 ['Una recuperadora o bomba con chispas internas puede encender el gas.',FAB],
 ['Soldar con gas inflamable dentro es muy peligroso.','RSIF IF-17 · Curso U 9.6'],
 ['Con PCA 675, 7,41 kg son 5 t CO₂ eq.','Reg. 2024/573 art. 5']
],
r290:[
 ['A3: arde con facilidad. Las medidas de seguridad son mayores que con A2L.','RSIF IF-02'],
 ['Las cargas máximas son muy pequeñas según el local.','RSIF IF-04 · UNE-EN 378-1 · UNE-EN 60335-2-40'],
 ['El detector avisa antes de que haya concentración peligrosa.','RD 681/2003 (atmósferas explosivas) · Ley 31/1995'],
 ['Las herramientas normales pueden hacer chispa.','RD 681/2003 · '+FAB],
 ['Medida básica de protección contra incendios.','Ley 31/1995 · Curso U 9.6'],
 ['Igual que con R32, pero con más motivo.','RSIF IF-17 · Curso U 9.6'],
 ['Con cargas grandes la sala puede ser atmósfera explosiva.','RSIF IF-07 · RD 681/2003']
],
co2:[
 ['Trabaja muy por encima de los gases habituales: los materiales normales no valen.','Curso U 9.5'],
 ['Un manómetro de R410A revienta con CO₂.','RD 2060/2008 (equipos a presión) · '+FAB],
 ['El CO₂ desplaza el oxígeno; a altas concentraciones causa pérdida de conciencia.','RSIF IF-07 · Ley 31/1995'],
 ['Abrir con presión proyecta piezas y hielo.','Ley 31/1995'],
 ['La humedad con CO₂ forma ácido y hielo.','Curso U 9.5'],
 ['El CO₂ técnico puede llevar humedad.','Curso U 9.5']
],
botellas:[
 ['Una botella que cae aplasta pies y manos.','RD 773/1997 (EPI) · Ley 31/1995'],
 ['La caperuza protege la válvula de golpes; una válvula rota convierte la botella en un proyectil.','RD 2060/2008, ITC EP-6 (botellas) · Curso U 7'],
 ['Arrastrar o rodar tumbada daña la botella y la válvula.','Curso U 7'],
 ['Una botella dañada puede reventar.','RD 2060/2008'],
 ['El calor sube la presión.','Curso U 7'],
 ['El envase más frío se llena de más y puede reventar.','Curso U 7']
],
almacen:[
 ['Una fuga en un sótano se acumula (los gases son más pesados que el aire) y bloquea salidas.','RD 656/2017, ITC MIE APQ-5 (almacenamiento de botellas)'],
 ['Evita acumulaciones y sobrepresión por calor.','ITC MIE APQ-5'],
 ['Evita caídas y confusiones.','ITC MIE APQ-5'],
 ['Un incendio no debe alcanzar los inflamables.','ITC MIE APQ-5'],
 ['Obligatorio en zonas de almacenamiento de gases.','ITC MIE APQ-5 · RD 485/1997 (señalización)'],
 ['Una fuga almacenada es un riesgo continuo.','ITC MIE APQ-5']
],
transporte:[
 ['La etiqueta identifica la mercancía peligrosa.','ADR · RD 97/2014'],
 ['Una botella suelta es un proyectil en un frenazo.','ADR (exención 1.1.3.6) · RD 97/2014'],
 ['Evita acumular gas en la caja.','ADR'],
 ['Equipamiento exigido para el transporte en pequeñas cantidades.','ADR · RD 97/2014'],
 ['Puede haber gas acumulado.','ADR · Ley 31/1995']
],
compra:[
 ['Solo personal o empresas certificadas pueden comprar gases fluorados para instalar o mantener.','Reg. 2024/573 art. 11 y art. 10 · RD 115/2017'],
 ['La ficha de seguridad informa de riesgos y primeros auxilios.','Reglamento REACH (CE) 1907/2006'],
 ['Confirma el gas y la cantidad.','Reg. 2024/573 art. 12'],
 ['Los envases no recargables están prohibidos para gases fluorados.','Reg. 2024/573 (anexo IV)'],
 ['Las compras forman parte de los registros de la empresa.','RD 115/2017 · Reg. 2024/573 art. 7']
],
calefagua:[
 ['Comprueba que lo montado es lo proyectado y que se podrá mantener.','RITE IT 2.1 · UNE-EN 14336'],
 ['La suciedad de obra atasca válvulas y bombas.','RITE IT 2.2.2.2 (preparación y limpieza de redes)'],
 ['Calderas, vasos y válvulas de seguridad no soportan la presión de prueba.','RITE IT 2.2.2 · UNE-EN 14336'],
 ['Encuentra fugas gruesas antes de subir la presión.','RITE IT 2.2.2.3 (prueba preliminar de estanquidad)'],
 ['Demuestra que la red resiste por encima de su presión de trabajo.','RITE IT 2.2.2.4 (prueba de resistencia mecánica) · UNE-EN 14336'],
 ['Una reparación sin repetir la prueba no garantiza nada.','RITE IT 2.2.2.5 (reparación de fugas)'],
 ['Con la precarga mal, el vaso no absorbe la dilatación y la válvula de seguridad tira agua.','UNE 100155 · '+FAB],
 ['El aire en la red hace ruido, corroe y deja radiadores fríos.','UNE-EN 14336 · RITE IT 1.3.4.2.2 (alimentación con desconector)'],
 ['Una tubería con agua puede reventar al helarse.','UNE-EN 14336'],
 ['Todos los emisores deben recibir su calor.','UNE-EN 14336'],
 ['Sin equilibrar, unos emisores se pasan y otros no llegan.','RITE IT 2.3 (ajuste y equilibrado)'],
 ['El ajuste de controles da confort y ahorro.','RITE IT 2.3 · UNE-EN 14336'],
 ['La documentación queda para el titular y el mantenedor.','RITE art. 23 y 24.8 · UNE-EN 14336']
],
localgas:[
 ['El tipo (A, B o C) decide dónde puede ir y qué ventilación necesita.','UNE-EN 1749 · RD 919/2006, ITC-ICG 07'],
 ['Un aparato de circuito abierto en un dormitorio o baño puede intoxicar por CO.','UNE 60670-6 · RD 919/2006, ITC-ICG 07'],
 ['Sin antirrevoco, si la chimenea no tira, los humos vuelven al local.','UNE 60670-6'],
 ['Los aparatos de circuito abierto consumen el aire del local.','UNE 60670-6'],
 ['La evacuación correcta evita que los humos vuelvan a la vivienda.','UNE 60670-6 · RITE IT 1.3.4.1.3.1 (evacuación de los productos de la combustión)'],
 ['Cerca de ventanas o rejillas los humos vuelven a entrar.','UNE 60670-6'],
 ['Un aparato con ventilador puede empujar humos al otro aparato.','UNE 60670-6'],
 ['Un conducto fuera de lo que admite el aparato hace que funcione mal.','UNE 60670-6 · '+FAB],
 ['Por encima de 70 kW las exigencias son de sala de máquinas.','UNE 60601 · RITE IT 1.3.4.1.2']
],
electrico:[
 ['Las cinco reglas de oro: cortar, bloquear, comprobar ausencia de tensión, poner a tierra y señalizar.','RD 614/2001 (riesgo eléctrico) · Ley 31/1995'],
 ['Una tensión baja hace consumir más al compresor.','REBT · UNE-EN 50160'],
 ['El consumo comparado con la placa delata problemas.','Buena práctica · '+FAB],
 ['Bobinados abiertos o en corto indican compresor averiado.','Buena práctica · '+FAB],
 ['Un aislamiento bajo hace saltar el diferencial y es peligroso.','REBT ITC-BT-19 (aislamiento) · Buena práctica'],
 ['Un condensador agotado impide arrancar o hace consumir más.','Buena práctica'],
 ['Una borna floja se calienta y quema.','REBT · Buena práctica'],
 ['Los inverter se diagnostican con sus códigos.',FAB],
 ['Queda constancia para próximas visitas.','RITE IT 3.3 · Buena práctica']
],
caldera:[
 ['El RITE fija la periodicidad según potencia, tipo y uso.','RITE IT 3.3, tabla 3.1'],
 ['Un aparato atmosférico sin aire suficiente produce CO.','UNE 60670-6 · RITE IT 3.3, tabla 3.2'],
 ['Un conducto obstruido devuelve los humos al local.','RITE IT 3.3, tabla 3.2'],
 ['Un quemador sucio quema mal y produce CO.','RITE IT 3.3, tabla 3.2'],
 ['Sin precarga, la presión sube y baja y la válvula de seguridad descarga.','RITE IT 3.3, tabla 3.2'],
 ['El aire impide circular el agua.','RITE IT 3.3, tabla 3.2'],
 ['Las seguridades deben actuar cuando toca.','RITE IT 3.3, tabla 3.2'],
 ['Un filtro sucio frena el caudal.','RITE IT 3.3, tabla 3.2'],
 ['Depósitos sucios favorecen la legionela.','RITE IT 3.3, tabla 3.2 · RD 487/2022 (legionela)'],
 ['El análisis comprueba que quema bien y con buen rendimiento.','RITE IT 3.4.1 (evaluación periódica del rendimiento de los generadores de calor) · '+FAB],
 ['Un aislamiento roto pierde energía; un control mal ajustado, confort y ahorro.','RITE IT 3.3, tabla 3.2'],
 ['El certificado acredita el mantenimiento.','RITE art. 27 y 28 · modelo oficial de la Comunitat Valenciana']
],
termo:[
 ['Las cinco reglas de oro antes de tocar nada.','RD 614/2001 (riesgo eléctrico) · Ley 31/1995'],
 ['El termostato de seguridad corta si el agua pasa de unos 90 °C. Rearmar sin buscar la causa repite el problema.',FAB],
 ['Medida a solas, la resistencia no se confunde con el termostato o el cableado.','Buena práctica'],
 ['La resistencia sigue la ley de Ohm: R = V² ÷ P. Una medida muy distinta indica avería.','Buena práctica · '+FAB],
 ['Un aislamiento roto hace saltar el diferencial y puede dar calambre a través del agua.','REBT ITC-BT-24 (protección contra contactos indirectos)'],
 ['El termostato debe cerrar con el agua fría.','Buena práctica'],
 ['Sacar la resistencia con el depósito lleno lo inunda todo.','Buena práctica'],
 ['La cal aísla la resistencia y la quema; el ánodo protege el depósito de la corrosión.',FAB],
 ['Una junta reutilizada fuga.',FAB],
 ['Sin agua, la resistencia se calienta en segundos y se quema.',FAB],
 ['La válvula de seguridad descarga la dilatación del agua; si se anula, el termo puede reventar.','CTE DB HS 4 · UNE-EN 1487 (grupo de seguridad)']
]
};
