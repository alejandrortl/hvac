/* Tablas de consulta. Cada ficha: id, t (título), sub, fuente, html. */
window.CONSULTA = [
{id:'prohib',t:'Prohibiciones de equipos nuevos',sub:'Qué gas se puede poner a la venta y desde cuándo',fuente:'Reglamento (UE) 2024/573, anexo IV. Afecta a la comercialización de equipos nuevos, no a los ya instalados. Hay exenciones por seguridad y algunas concedidas por la Comisión: compruébalo antes de presupuestar.',html:`
<table><thead><tr><th>Equipo</th><th>Prohibido si</th><th>Desde</th></tr></thead><tbody>
<tr><td>Split de un solo circuito con menos de 3 kg</td><td>PCA ≥ 750</td><td>2025</td></tr>
<tr><td>Split aire-agua hasta 12 kW</td><td>PCA ≥ 150 (adiós al R32)</td><td>2027</td></tr>
<tr><td>Autónomos / monobloc hasta 50 kW</td><td>PCA ≥ 150</td><td>2027</td></tr>
<tr><td>Split aire-aire hasta 12 kW</td><td>PCA ≥ 150</td><td>2029</td></tr>
<tr><td>Split de más de 12 kW</td><td>PCA ≥ 750</td><td>2029</td></tr>
<tr><td>Split de más de 12 kW (VRF)</td><td>PCA ≥ 150</td><td>2033</td></tr>
<tr><td>Split hasta 12 kW</td><td>cualquier gas fluorado</td><td>2035</td></tr>
</tbody></table>
<p class="note">Mantenimiento: no se pueden usar HFC vírgenes de PCA ≥ 2.500 en equipos de 40 t CO₂ eq o más.</p>`},
{id:'gases',t:'Refrigerantes',sub:'PCA, seguridad y usos',fuente:'Curso U 2.1, U 2.2, U 9.5. PCA del Reglamento 517/2014 que usa el curso.',html:`
<table><thead><tr><th>Gas</th><th class="r">PCA</th><th>Seg.</th><th>Uso típico</th></tr></thead><tbody>
<tr><td>R32</td><td class="r">675</td><td>A2L</td><td>Splits, bombas de calor</td></tr>
<tr><td>R410A</td><td class="r">2.088</td><td>A1</td><td>Splits antiguos (mezcla, carga en líquido)</td></tr>
<tr><td>R134a</td><td class="r">1.430</td><td>A1</td><td>Enfriadoras, automóvil antiguo</td></tr>
<tr><td>R404A</td><td class="r">3.922</td><td>A1</td><td>Frío comercial antiguo</td></tr>
<tr><td>R407C</td><td class="r">1.774</td><td>A1</td><td>Climatización antigua (deslizamiento ~7 K)</td></tr>
<tr><td>R448A / R449A</td><td class="r">1.387 / 1.397</td><td>A1</td><td>Sustitutos del R404A</td></tr>
<tr><td>R452A</td><td class="r">2.140</td><td>A1</td><td>Sustituto del R404A en transporte</td></tr>
<tr><td>R513A / R450A</td><td class="r">631 / 605</td><td>A1</td><td>Sustitutos del R134a</td></tr>
<tr><td>R1234yf / R1234ze</td><td class="r">4 / 1</td><td>A2L</td><td>Automóvil / enfriadoras</td></tr>
<tr><td>R290 / R600a</td><td class="r">3</td><td>A3</td><td>Monobloc, aerotermia, frigoríficos</td></tr>
<tr><td>R744 (CO₂)</td><td class="r">1</td><td>A1</td><td>ACS, cascadas, supermercados</td></tr>
<tr><td>R717 (NH₃)</td><td class="r">0</td><td>B2L</td><td>Industrial</td></tr>
</tbody></table>
<p class="note">Letra: A baja toxicidad, B alta. Número: 1 no inflamable, 2L ligeramente inflamable, 2 inflamable, 3 muy inflamable. Grupos del RSIF: L1 (A1), L2 (B1, A2, A2L, B2, B2L), L3 (A3, B3).</p>`},
{id:'fugas',t:'Control de fugas',sub:'Frecuencia según t CO₂ eq',fuente:'Reg. (UE) 2024/573 art. 5 · curso U 2.2',html:`
<table><thead><tr><th>t CO₂ eq</th><th>Sin detección fija</th><th>Con detección fija</th></tr></thead><tbody>
<tr><td>5 a 50</td><td>12 meses</td><td>24 meses</td></tr>
<tr><td>50 a 500</td><td>6 meses</td><td>12 meses</td></tr>
<tr><td>500 o más</td><td>3 meses</td><td>6 meses (obligatoria)</td></tr>
</tbody></table>
<p class="note">Herméticos y etiquetados: exentos por debajo de 10 t. Tras reparar una fuga, nuevo control en 1 mes. Umbral de 5 t: R32 7,41 kg · R410A 2,39 kg · R134a 3,50 kg · R404A 1,27 kg.</p>`},
{id:'docs',t:'Documentación RITE por potencia',sub:'Qué hace falta para legalizar o reformar',fuente:'RITE art. 2 y 15 (versión consolidada)',html:`
<table><thead><tr><th>Potencia térmica (calor o frío)</th><th>Documento</th><th>Lo firma</th></tr></thead><tbody>
<tr><td>Menos de 5 kW</td><td>Ninguno</td><td>—</td></tr>
<tr><td>De 5 a 70 kW</td><td>Memoria técnica</td><td>Instalador habilitado o técnico</td></tr>
<tr><td>Más de 70 kW</td><td>Proyecto</td><td>Técnico titulado</td></tr>
</tbody></table>
<ul><li>La potencia es la suma de los generadores de calor, o la de los de frío, necesarios para el servicio (sin la solar térmica).</li>
<li>No necesitan documentación: calentadores instantáneos, acumuladores y termos eléctricos de ACS que, juntos, no pasen de 70 kW, y los equipos solares de un solo elemento prefabricado.</li>
<li>Solar sin apoyo: 0,7 kW por m² de apertura de captadores.</li>
<li><b>Es reforma</b> (y necesita memoria o proyecto de la parte reformada): añadir o modificar subsistemas, cambiar un generador por otro distinto, ampliar generadores, cambiar de energía o añadir renovables, cambiar el uso. <b>También sustituir un generador por otro similar.</b></li></ul>
<p class="note">Registro en la Comunitat Valenciana: memoria o proyecto, certificado de instalación y alta en la sede de la Generalitat (fase 3 de la app).</p>`},
{id:'elec',t:'Electricidad del equipo',sub:'Consumo, potencia y comprobaciones',fuente:'Fórmulas eléctricas básicas · práctica de taller',html:`
<table><thead><tr><th></th><th>Monofásico</th><th>Trifásico</th></tr></thead><tbody>
<tr><td>Potencia absorbida</td><td>P = V × I × cos φ</td><td>P = √3 × V × I × cos φ</td></tr>
<tr><td>Intensidad</td><td>I = P ÷ (V × cos φ)</td><td>I = P ÷ (1,73 × V × cos φ)</td></tr>
<tr><td>Ejemplo 1 kW (cos φ 0,95)</td><td>≈ 4,6 A a 230 V</td><td>≈ 1,5 A a 400 V</td></tr>
</tbody></table>
<ul><li>Tensión admisible: ±10 % (207–253 V; 360–440 V).</li>
<li>Consumo frente a placa: por encima del 110 % hay un problema; los inverter consumen según la demanda, así que mide a máxima demanda.</li>
<li>Rendimiento: EER = potencia frigorífica ÷ potencia eléctrica (COP en calor). Por debajo de 1, el equipo funciona mal.</li>
<li>Potencia sensible del aire ≈ 0,34 × caudal (m³/h) × salto de temperatura (K) en W.</li>
<li>Bobinados monofásicos: C-R + C-S ≈ R-S. Trifásicos: las tres iguales. Aislamiento a masa: muy por encima de 2 MΩ.</li>
<li>Condensador de marcha: dentro de ±10 % de los µF marcados.</li></ul>`},
{id:'mant',t:'Mantenimiento: periodicidad y operaciones',sub:'RITE IT 3.3, tablas 3.1 y 3.2',fuente:'RITE IT 3.3 (versión consolidada)',html:`
<table><thead><tr><th>Equipo</th><th>Viviendas</th><th>Otros usos</th></tr></thead><tbody>
<tr><td>Calentador de ACS a gas hasta 24,4 kW</td><td>5 años</td><td>2 años</td></tr>
<tr><td>Calentador de ACS a gas 24,4–70 kW</td><td>2 años</td><td>Anual</td></tr>
<tr><td>Caldera mural a gas hasta 70 kW</td><td>2 años</td><td>Anual</td></tr>
<tr><td>Resto de calefacción</td><td>Anual</td><td>Anual</td></tr>
<tr><td>Aire acondicionado hasta 12 kW</td><td>4 años</td><td>2 años</td></tr>
<tr><td>Aire acondicionado 12–70 kW</td><td>2 años</td><td>Anual</td></tr>
<tr><td>Bomba de calor de ACS hasta 12 kW</td><td>4 años</td><td>2 años</td></tr>
<tr><td>Bomba de calor de ACS 12–70 kW</td><td>2 años</td><td>Anual</td></tr>
<tr><td>Solar térmica hasta 14 kW / más</td><td>Anual / semestral</td><td>Anual / semestral</td></tr>
<tr><td>Más de 70 kW</td><td>Mensual</td><td>Mensual</td></tr>
</tbody></table>
<p class="note">Hasta 70 kW con supervisión remota continua: se puede alargar a 2 años. Siempre por empresa mantenedora habilitada, con certificado de mantenimiento (Comunitat Valenciana: modelo oficial).</p>
<h3 style="margin-top:14px">Operaciones hasta 70 kW (orientativas, si no hay manual)</h3>
<p><b>Climatización:</b> limpieza de evaporadores y condensadores · estanqueidad y niveles de refrigerante y aceite · filtros de aire · humectación y enfriamiento evaporativo · recuperadores · unidades terminales agua-aire y de distribución de aire · unidades de impulsión y retorno · equipos autónomos.</p>
<p><b>Calefacción y ACS:</b> circuito de humos, chimenea y quemador · vaso de expansión · tratamiento de agua · estanqueidad quemador-caldera · niveles de agua · tarado de seguridades · filtros de agua · preparación de ACS (limpieza de depósitos, purga) · aislamiento · control automático · solar (captadores, sobrecalentamiento, purga, anticongelante, intercambio) · ventilación de calentadores atmosféricos (UNE 60670-6).</p>`},
{id:'aire',t:'Calidad del aire y aire recirculado',sub:'Categorías IDA, caudal por persona, filtros, recirculación',fuente:'RITE IT 1.1.4.2 (versión consolidada). En viviendas manda el CTE DB HS 3 (ficha «Ventilación de viviendas»).',html:`
<table><thead><tr><th>Categoría</th><th>Usos</th><th class="r">l/s por persona</th></tr></thead><tbody>
<tr><td>IDA 1 · óptima</td><td>Hospitales, clínicas, laboratorios, guarderías</td><td class="r">20</td></tr>
<tr><td>IDA 2 · buena</td><td>Oficinas, residencias, aulas, salas de lectura, museos, piscinas</td><td class="r">12,5</td></tr>
<tr><td>IDA 3 · media</td><td>Comercios, cines, teatros, restaurantes, cafeterías, bares, habitaciones de hotel, gimnasios, salas de ordenadores</td><td class="r">8</td></tr>
<tr><td>IDA 4 · baja</td><td>Sin uso asignado en el RITE</td><td class="r">5</td></tr>
</tbody></table>
<p class="note">Donde se permita fumar, el doble. Piscinas: 2,5 l/s por m² de lámina y playa. Locales de servicio: extracción mínima de 2 l/s por m².</p>
<h3 style="margin-top:14px">¿Se puede recircular?</h3>
<table><thead><tr><th>Aire extraído</th><th>Qué se puede hacer con él</th></tr></thead><tbody>
<tr><td>AE 1 · bajo (oficinas, aulas, salas de reuniones, comercios sin emisiones, pasillos y escaleras)</td><td>Se puede <b>recircular</b> (sin humo de tabaco)</td></tr>
<tr><td>AE 2 · moderado (restaurantes, bares, habitaciones de hotel, vestuarios, aseos, cocinas domésticas sin campana, almacenes)</td><td>Solo como <b>transferencia</b> a locales de servicio, aseos y garajes</td></tr>
<tr><td>AE 3 · alto (saunas, cocinas industriales, imprentas, salas de fumadores)</td><td>Ni recircular ni transferir: <b>expulsar</b></td></tr>
<tr><td>AE 4 · muy alto (campanas de humos, aparcamientos, pinturas y disolventes, residuos, laboratorios químicos)</td><td>Ni recircular ni transferir: <b>expulsar</b></td></tr>
</tbody></table>
<p class="note">Si se mezclan, el conjunto toma la peor categoría. La expulsión de AE 3 y AE 4 no puede ser común con la de AE 1 y AE 2.</p>
<h3 style="margin-top:14px">Filtros mínimos del aire exterior</h3>
<table><thead><tr><th>Aire exterior</th><th>IDA 1</th><th>IDA 2</th><th>IDA 3</th><th>IDA 4</th></tr></thead><tbody>
<tr><td>ODA 1 (limpio)</td><td>F9</td><td>F8</td><td>F7</td><td>F5</td></tr>
<tr><td>ODA 2 (partículas o gases altos)</td><td>F7+F9</td><td>F6+F8</td><td>F5+F7</td><td>F5+F6</td></tr>
<tr><td>ODA 3 (muy altos)</td><td>F7+GF+F9</td><td>F7+GF+F9</td><td>F5+F7</td><td>F5+F6</td></tr>
</tbody></table>
<p class="note">GF = filtro de gases (carbón activo…), solo si la ODA 3 es por gases. Recuperación de calor obligatoria si el aire expulsado por medios mecánicos supera <b>0,28 m³/s (1.000 m³/h)</b>. 1 l/s = 3,6 m³/h.</p>`},
{id:'viviendas',t:'Ventilación de viviendas',sub:'Caudales mínimos del CTE DB HS 3',fuente:'CTE DB HS 3 (2019), tablas 2.1 y 2.2',html:`
<table><thead><tr><th>Vivienda</th><th class="r">Dorm. principal</th><th class="r">Otros dorm.</th><th class="r">Salón / comedor</th><th class="r">Húmedos total</th><th class="r">Por húmedo</th></tr></thead><tbody>
<tr><td>0 o 1 dormitorio</td><td class="r">8</td><td class="r">—</td><td class="r">6</td><td class="r">12</td><td class="r">6</td></tr>
<tr><td>2 dormitorios</td><td class="r">8</td><td class="r">4</td><td class="r">8</td><td class="r">24</td><td class="r">7</td></tr>
<tr><td>3 o más</td><td class="r">8</td><td class="r">4</td><td class="r">10</td><td class="r">33</td><td class="r">8</td></tr>
</tbody></table>
<p class="note">En l/s, ventilación de caudal constante. Locales húmedos: cocina, baños, aseos, lavadero. Fuera de uso: 1,5 l/s por local habitable. Cocina: extracción de la zona de cocción independiente, mínimo 50 l/s.</p>
<table><thead><tr><th>Locales no habitables</th><th class="r">Caudal</th></tr></thead><tbody>
<tr><td>Trasteros y sus zonas comunes</td><td class="r">0,7 l/s·m²</td></tr><tr><td>Garajes y aparcamientos</td><td class="r">120 l/s por plaza</td></tr><tr><td>Almacenes de residuos</td><td class="r">10 l/s·m²</td></tr></tbody></table>`},
{id:'confort',t:'Temperatura, humedad y velocidad del aire',sub:'Condiciones de bienestar',fuente:'RITE IT 1.1.4.1 · RD 1826/2009 para limitaciones en edificios públicos y comerciales',html:`
<table><thead><tr><th>Estación</th><th>Temperatura operativa</th><th>Humedad relativa</th></tr></thead><tbody>
<tr><td>Verano</td><td>23–25 °C</td><td>45–60 %</td></tr>
<tr><td>Invierno</td><td>21–23 °C</td><td>40–50 %</td></tr>
</tbody></table>
<p>Velocidad media del aire en la zona ocupada (temperatura del aire t entre 20 y 27 °C):</p>
<table><tbody><tr><td>Difusión por mezcla</td><td><b>V = t/100 − 0,07</b> m/s</td></tr><tr><td>Difusión por desplazamiento</td><td><b>V = t/100 − 0,10</b> m/s</td></tr></tbody></table>
<p class="note">Temperaturas de cálculo: 21 °C en calefacción y 25 °C en refrigeración. Ej.: a 24 °C por mezcla, 0,17 m/s como máximo. En recintos públicos y comerciales (RD 1826/2009): calefacción no más de 21 °C, refrigeración no menos de 26 °C.</p>`},
{id:'pruebasagua',t:'Pruebas de redes de agua',sub:'Calefacción, frío, ACS y solar',fuente:'RITE IT 2.2.2 · UNE-EN 14336',html:`
<table><thead><tr><th>Circuito</th><th>Presión de prueba</th></tr></thead><tbody>
<tr><td>Cerrado de agua fría o caliente (hasta 100 °C)</td><td>1,5 × presión máxima de trabajo, mínimo 6 bar</td></tr>
<tr><td>Agua caliente sanitaria</td><td>2 × presión máxima de trabajo, mínimo 6 bar</td></tr>
<tr><td>Primario de solar térmica</td><td>1,5 × presión máxima de trabajo, mínimo 3 bar</td></tr>
<tr><td>Calefacción según UNE-EN 14336</td><td>Al menos un 30 % sobre la de trabajo, durante 2 h como mínimo</td></tr>
</tbody></table>
<ul><li>Antes de tapar, aislar o cubrir el suelo radiante.</li>
<li>Limpieza previa llenando y vaciando; en circuitos cerrados de menos de 100 °C, pH del agua de 7,5 o más (si no, repetir). Detergentes nunca en redes de ACS.</li>
<li>Prueba preliminar a la presión de llenado, luego la de resistencia. Excluye lo que no aguante la presión.</li>
<li>Si hay fuga: se cambia la pieza y se empieza otra vez desde la prueba preliminar.</li></ul>`},
{id:'legionela',t:'ACS y legionela',sub:'Temperaturas de referencia',fuente:'RD 487/2022 (sustituye al RD 865/2003 que trae el temario) · RITE IT 1.1.4.3',html:`
<table><tbody>
<tr><td>Acumulación de ACS</td><td>60 °C o más</td></tr>
<tr><td>Puntos de consumo y retorno</td><td>50 °C o más</td></tr>
<tr><td>Agua fría de consumo</td><td>Por debajo de 20 °C</td></tr>
<tr><td>Choque térmico (desinfección)</td><td>70 °C o más en acumulación y en todos los grifos</td></tr>
</tbody></table>
<p class="note">Las instalaciones de ACS deben poder soportar el choque térmico y el químico. No se permite preparar ACS mezclando agua con vapor o condensado de calderas. Comprueba en el decreto vigente los tiempos de cada tratamiento.</p>`},
{id:'veloc',t:'Velocidades recomendadas',sub:'Tuberías frigoríficas, agua y conductos',fuente:'Criterios habituales de diseño (ASHRAE y fabricantes). Orientativos: manda el manual.',html:`
<table><thead><tr><th>Tramo</th><th class="r">m/s</th></tr></thead><tbody>
<tr><td>Aspiración (horizontal)</td><td class="r">8–15</td></tr>
<tr><td>Aspiración ascendente (arrastre de aceite)</td><td class="r">≥ 7,5</td></tr>
<tr><td>Descarga</td><td class="r">10–18</td></tr>
<tr><td>Línea de líquido</td><td class="r">0,5–1,5</td></tr>
<tr><td>Agua en tuberías</td><td class="r">0,5–2</td></tr>
<tr><td>Conducto principal, vivienda</td><td class="r">3–5</td></tr>
<tr><td>Ramales, vivienda</td><td class="r">2–3</td></tr>
<tr><td>Rejilla de retorno</td><td class="r">≤ 2</td></tr>
</tbody></table>`},
{id:'tubos',t:'Tubo de cobre y abocardados',sub:'Medidas y par de apriete',fuente:'Medidas comerciales · pares orientativos de manuales de fabricantes',html:`
<table><thead><tr><th>Pulgadas</th><th class="r">mm</th><th class="r">Par de apriete (N·m)</th></tr></thead><tbody>
<tr><td>1/4"</td><td class="r">6,35</td><td class="r">14–18</td></tr>
<tr><td>3/8"</td><td class="r">9,52</td><td class="r">34–42</td></tr>
<tr><td>1/2"</td><td class="r">12,70</td><td class="r">49–61</td></tr>
<tr><td>5/8"</td><td class="r">15,88</td><td class="r">68–82</td></tr>
<tr><td>3/4"</td><td class="r">19,05</td><td class="r">100–120</td></tr>
<tr><td>7/8"</td><td class="r">22,23</td><td class="r">soldado</td></tr>
<tr><td>1 1/8"</td><td class="r">28,58</td><td class="r">soldado</td></tr>
</tbody></table>
<p class="note">Con R410A y R32, espesor mínimo habitual 0,8 mm hasta 1/2" y 1 mm en 5/8"; tubo recocido o semiduro según el manual.</p>`},
{id:'condens',t:'Condensados',sub:'Desagüe',fuente:'Práctica habitual y manuales de fabricantes',html:`
<ul><li>Pendiente continua de al menos el 1 % (1 cm por metro), sin contrapendientes ni senos.</li>
<li>Sifón si conecta a saneamiento, para que no suban olores; ventilado si la unidad trabaja en depresión.</li>
<li>Diámetro igual o mayor que la salida de la bandeja; aislado si pasa por zonas calientes (gotea por fuera).</li>
<li>Bomba de condensados cuando no hay pendiente; comprueba su alarma o el corte del equipo.</li>
<li>En bomba de calor, la unidad exterior también desagua en modo calor: no la dejes goteando a la acera.</li></ul>`},
{id:'presiones',t:'Presiones de referencia',sub:'Saturación a temperaturas habituales',fuente:'Tablas presión-temperatura de la app (aproximadas). Bar relativos.',html:`<div id="presTab"></div>`}
];

/* ---------- Simbología de planos (dibujos propios) ---------- */
(()=>{
const L='stroke="currentColor" stroke-width="2" fill="none"', D='stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"';
const bow=(x=40,y=20,w=12,h=9)=>`<path d="M${x-w} ${y-h}L${x+w} ${y+h}V${y-h}L${x-w} ${y+h}Z" ${L}/>`;
const lines=(y=20)=>`<line x1="4" y1="${y}" x2="28" y2="${y}" ${D}/><line x1="52" y1="${y}" x2="76" y2="${y}" ${D}/>`;
const box=t=>`<rect x="22" y="9" width="36" height="22" ${L}/><text x="40" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${t}</text>`;
const circ=t=>`<line x1="4" y1="20" x2="28" y2="20" ${L}/><line x1="52" y1="20" x2="76" y2="20" ${L}/><circle cx="40" cy="20" r="12" ${L}/><text x="40" y="24.5" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${t}</text>`;
const S=[
['Válvula de cuatro vías',`${lines()}<line x1="40" y1="0" x2="40" y2="11" ${D}/><line x1="40" y1="29" x2="40" y2="40" ${D}/><rect x="31" y="11" width="18" height="18" ${L}/><path d="M31 11L49 29M49 11L31 29" ${L}/>`],
['Válvula de tres vías',`${lines()}${bow()}<path d="M40 20L31 38H49Z" ${L}/>`],
['Válvula mezcladora de tres vías',`${lines()}${bow()}<path d="M40 20L31 38H49Z" ${L}/><path d="M40 20V4M34 4H46" ${L}/>`],
['Válvula termostática de tres vías',`${lines()}${bow()}<path d="M40 20L31 38H49Z" ${L}/><path d="M30 4L50 34" ${L}/><path d="M50 34l-1-7-5 3z" fill="currentColor"/>`],
['Válvula de dos vías / llave de paso',`<line x1="4" y1="20" x2="28" y2="20" ${L}/><line x1="52" y1="20" x2="76" y2="20" ${L}/>${bow()}`],
['Válvula de bola',`${lines()}${bow(40,20,14,9)}<circle cx="40" cy="20" r="7" fill="var(--card)" ${L}/>`],
['Válvula de seguridad',`<line x1="40" y1="40" x2="40" y2="29" ${L}/><path d="M31 38L40 22L49 38Z" ${L}/><path d="M40 22L28 16L40 22" ${L}/><path d="M40 22l-6-6 12-3-12-3 12-3" ${L}/>`],
['Válvula de retención',`<line x1="4" y1="20" x2="30" y2="20" ${L}/><line x1="50" y1="20" x2="76" y2="20" ${L}/><path d="M30 10L48 28" ${L}/><path d="M48 28l-8-1 6-6z" fill="currentColor"/><line x1="50" y1="9" x2="50" y2="31" ${L}/>`],
['Válvula de aguja',`${lines()}${bow()}<path d="M40 20V2" ${L}/><path d="M40 20l-3-7h6z" fill="currentColor"/>`],
['Válvula de compuerta',`${lines()}${bow()}<line x1="40" y1="9" x2="40" y2="31" ${L}/>`],
['Válvula de mariposa',`${lines()}${bow()}<line x1="34" y1="30" x2="46" y2="10" ${L}/>`],
['Grifo de llenado o vaciado',`<path d="M31 2L49 22H31L49 2Z" ${L}/><path d="M40 22V30M40 30L32 38M40 30L48 38M40 30V40" ${L}/>`],
['Bomba de circulación',`<line x1="4" y1="20" x2="26" y2="20" ${L}/><line x1="54" y1="20" x2="76" y2="20" ${L}/><circle cx="40" cy="20" r="14" ${L}/><path d="M33 9L53 20L33 31Z" fill="currentColor"/>`],
['Sonda de temperatura',box('ST')],['Termómetro',circ('T')],['Manómetro',circ('M')],
['Vaso de expansión',`<line x1="40" y1="40" x2="40" y2="32" ${L}/><rect x="28" y="6" width="24" height="26" rx="10" ${L}/><line x1="28" y1="19" x2="52" y2="19" ${L}/>`],
['Termostato diferencial / centralita',box('TD')],
['Intercambiador de placas',`<rect x="30" y="4" width="20" height="32" ${L}/><path d="M30 4L50 36M50 4L30 36" ${L}/><path d="M6 12H30M50 12H74" stroke="#D23A2A" stroke-width="2.5"/><path d="M6 28H30M50 28H74" stroke="#1F6FD1" stroke-width="2.5"/>`],
['Acumulador de ACS',`<rect x="30" y="2" width="20" height="36" rx="8" ${L}/><path d="M40 2V-2M50 10H62" stroke="#D23A2A" stroke-width="2.5"/><path d="M18 32H30" stroke="#1F6FD1" stroke-width="2.5"/>`],
['Acumulador con serpentín (interacumulador)',`<rect x="30" y="2" width="20" height="36" rx="8" ${L}/><path d="M18 18H34Q42 21 34 24Q42 27 34 30H18" stroke="#D23A2A" stroke-width="2" fill="none"/><path d="M50 8H62" stroke="#D23A2A" stroke-width="2.5"/><path d="M50 34H62" stroke="#1F6FD1" stroke-width="2.5"/>`],
['Captador solar',`<path d="M10 36L28 4L34 7L16 39Z" ${L}/><path d="M16 22L26 12" ${L}/><path d="M34 7H56V20" stroke="#D23A2A" stroke-width="2" fill="none"/><path d="M16 39H56V28" stroke="#1F6FD1" stroke-width="2" fill="none"/>`],
['Purgador',`<line x1="10" y1="34" x2="70" y2="34" ${L}/><line x1="40" y1="34" x2="40" y2="22" ${L}/><circle cx="40" cy="15" r="7" ${L}/>`],
['Colector de impulsión / retorno',`<path d="M8 12H66M8 28H66" ${L}/><path d="M20 12V4M34 12V4M48 12V4M20 28V36M34 28V36M48 28V36" ${L}/>`],
['Contador de agua',`<line x1="4" y1="20" x2="26" y2="20" ${L}/><line x1="54" y1="20" x2="76" y2="20" ${L}/><rect x="26" y="8" width="28" height="24" ${L}/><path d="M26 32L54 8V32Z" fill="currentColor"/>`],
['Contador de energía térmica',box('kWh')],
['Válvula de equilibrado',`${lines()}${bow()}<path d="M40 20V6M34 6H46" ${L}/><circle cx="30" cy="32" r="2.5" fill="currentColor"/><circle cx="50" cy="32" r="2.5" fill="currentColor"/>`],
['Termostato',box('TS')],['Presostato',box('PS')]
];
window.CONSULTA.push({id:'simbolos',t:'Simbología de planos',sub:'Climatización, calefacción y ACS',fuente:'Símbolos redibujados para la app a partir de la hoja de simbología del curso; fotos de la propia hoja. Puede haber variaciones entre proyectistas.',
 html:`<p class="note" style="margin-top:0">Toca un símbolo para ver cómo es el componente real.</p><div class="symgrid">${S.map(([n,svg],i)=>`<button type="button" class="sym" data-img="img/simb/s${String(i+1).padStart(2,'0')}.jpg" data-n="${n}"><svg viewBox="0 -4 80 46" width="80" height="46" aria-hidden="true">${svg}</svg><span>${n}</span></button>`).join('')}</div>`});
})();

/* ---------- Gas combustible ---------- */
window.CONSULTA.push(
{id:'tiposgas',t:'Tipos de aparatos de gas (A, B, C)',sub:'Cómo leer B11BS, C13, C33, C53…',fuente:'UNE-EN 1749:2021 (clasificación según entrada de aire y evacuación de humos)',html:`
<table><thead><tr><th>Tipo</th><th>Qué es</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>Sin conducto: los humos quedan en el local (cocinas, hornos, estufas con control de atmósfera).</td></tr>
<tr><td><b>B</b></td><td>Con conducto de humos, pero toma el aire de combustión <b>del local</b> (circuito abierto). El local necesita ventilación.</td></tr>
<tr><td><b>C</b></td><td><b>Estanco</b>: toma el aire y expulsa los humos por sus conductos, sin relación con el local.</td></tr>
</tbody></table>
<h3 style="margin-top:14px">El último número: el ventilador</h3>
<table><tbody>
<tr><td><b>1</b></td><td>Sin ventilador (tiro natural)</td></tr>
<tr><td><b>2</b></td><td>Ventilador a la salida de la cámara de combustión (extrae)</td></tr>
<tr><td><b>3</b></td><td>Ventilador a la entrada de la cámara de combustión (impulsa)</td></tr>
<tr><td><b>4</b></td><td>Solo en B1 y B4: ventilador después del cortatiros</td></tr>
</tbody></table>
<h3 style="margin-top:14px">Los más habituales</h3>
<table><thead><tr><th>Tipo</th><th>Evacuación</th></tr></thead><tbody>
<tr><td>B11 / B11BS</td><td>Calentador o caldera atmosférica a chimenea por tiro natural, con cortatiros. BS = dispositivo antirrevoco.</td></tr>
<tr><td>B22 / B23</td><td>Tiro forzado, sin cortatiros, conectado a un conducto; aire del local.</td></tr>
<tr><td>B32 / B33</td><td>Conducto concéntrico a un colectivo; aire del local por orificios del concéntrico.</td></tr>
<tr><td>B52 / B53</td><td>Tiro forzado con su propio conducto y terminal.</td></tr>
<tr><td>C13</td><td>Estanco con terminal <b>horizontal a fachada</b> (concéntrico o salidas próximas).</td></tr>
<tr><td>C33</td><td>Estanco con terminal <b>vertical a cubierta</b>.</td></tr>
<tr><td>C43</td><td>Estanco a un conducto colectivo doble (aire y humos) del edificio.</td></tr>
<tr><td>C53</td><td>Estanco con conductos <b>separados</b> de aire y humos (pueden salir a zonas de distinta presión).</td></tr>
<tr><td>C63</td><td>Estanco que se vende sin conductos; se le ponen conductos homologados aparte.</td></tr>
<tr><td>C83</td><td>Humos a un conducto individual o colectivo de tiro natural; aire desde el exterior por su terminal.</td></tr>
<tr><td>C93</td><td>Humos por un conducto dentro de una chimenea existente, que sirve de entrada de aire.</td></tr>
<tr><td>C(10), C(12)</td><td>Estancos para colectivos en sobrepresión (calderas de condensación en edificios).</td></tr>
</tbody></table>
<p class="note">Sufijos: <b>AS</b> = control de atmósfera (tipo A o B) · <b>BS</b> = antirrevoco (tipo B) · <b>P</b> = conducto en presión positiva · <b>R</b> (C1) = terminal también en tejado · <b>X</b> = estanqueidad reforzada (algunos países). Un número de dos cifras va entre paréntesis: C(10)3 es «tipo C10 con ventilador a la entrada».</p>`},
{id:'localgas',t:'Locales con aparatos de gas',sub:'Ventilación, volumen y salidas de humos (domésticos y comerciales)',fuente:'UNE 60670-6 (edición de 1999 que nos has pasado; la vigente es la de 2014, comprueba si algún valor cambió). Hasta 70 kW; por encima, salas de máquinas (UNE 60601).',html:`
<h3>Dónde no se puede</h3>
<ul><li>Por debajo del primer sótano, nunca (salvo salas de calderas existentes con gas más ligero que el aire). Con gas más denso que el aire (butano, propano), tampoco en el primer sótano.</li>
<li>Dormitorios, baños, duchas y aseos: solo aparatos <b>estancos (C)</b>.</li>
<li>Aparatos tipo A: solo cocción, calefacción con control de atmósfera o aparatos de menos de 4,2 kW (frigoríficos, secadoras). Nunca calentadores tipo A.</li>
<li>Calderas o calentadores B de tiro natural <b>sin antirrevoco (BS)</b>: solo en exterior o en local exclusivo ventilado al exterior.</li>
<li>Tiro natural: no en una galería por la que se entra a un dormitorio o baño.</li></ul>
<h3 style="margin-top:14px">Volumen mínimo con aparatos tipo A</h3>
<table><tbody><tr><td>Cocción y otros A, hasta 16 kW</td><td>8 m³</td></tr><tr><td>Más de 16 kW</td><td>kW − 8 m³</td></tr><tr><td>Calefacción tipo A</td><td>kW ÷ 0,093 (mín. 15 m³)</td></tr></tbody></table>
<p class="note">Con solo aparatos B o C, cualquier volumen. Dos locales unidos por huecos permanentes de 1,5 m² o más cuentan como uno.</p>
<h3 style="margin-top:14px">Ventilación (aparatos A y B)</h3>
<table><thead><tr><th>Potencia total A + B</th><th>Directa</th><th>Indirecta</th></tr></thead><tbody>
<tr><td>Hasta 25 kW</td><td>100 cm²</td><td>125 cm²</td></tr><tr><td>Más de 25 kW</td><td>4 cm²/kW</td><td>5 cm²/kW</td></tr></tbody></table>
<ul><li>Por conducto de más de 3 m: +50 %.</li>
<li>Solo tipo A: abertura arriba (borde inferior a 1,80 m o más, o a 40 cm del techo); con gas más denso que el aire, abajo (a 15 cm del suelo o menos).</li>
<li>A y B juntos: dos aberturas de la mitad cada una, una abajo (≤ 50 cm del suelo; ≤ 15 cm con gas denso) y otra arriba o campana/extractor.</li>
<li>Ventilación rápida (puerta o ventana de 0,4 m² al exterior) si hay quemadores sin detección de llama; si no puede haberla, detector de gas con electroválvula.</li></ul>
<h3 style="margin-top:14px">Salida de humos a fachada (tiro forzado y estancos)</h3>
<table><tbody>
<tr><td>A ventanas y rejillas (laterales o encima)</td><td>40 cm</td></tr>
<tr><td>Altura sobre el suelo exterior transitado</td><td>2,20 m</td></tr>
<tr><td>Entre dos salidas al mismo nivel</td><td>60 cm (30 con deflectores divergentes)</td></tr>
<tr><td>Bajo cornisa o balcón</td><td>30 cm (si no, llevar hasta la rasante)</td></tr>
<tr><td>Pared lateral con / sin ventanas</td><td>1 m / 30 cm</td></tr>
<tr><td>Pared de enfrente con / sin ventanas</td><td>3 m / 2 m</td></tr></tbody></table>
<p class="note">Con la propia ventana del local no hace falta guardar los 40 cm si la salida queda por encima de la parte que abre y a 2,20 m o más. Nunca se evacúa dentro de una galería: el conducto sale hasta el exterior. Tiro natural a fachada: diámetro mínimo de 90 a 175 mm según potencia, tramo vertical de 20 cm sobre el aparato y deflector.</p>`},
{id:'salagas',t:'Salas de máquinas de gas',sub:'Generadores de más de 70 kW',fuente:'UNE 60601:2013 (versión corregida 2014)',html:`
<ul><li>Se aplica cuando la suma de potencias útiles de los generadores (calor o frío con fluido, no aire) supera 70 kW. Los equipos autónomos de exterior no son sala de máquinas.</li>
<li>Uso exclusivo; obra nueva: al menos una pared al exterior o en cubierta. Edificio existente: hasta un primer sótano con el suelo como mucho 4 m por debajo de la calle.</li>
<li>Superficie de baja resistencia mecánica al exterior: <b>volumen ÷ 100</b> m², mínimo 1 m².</li>
<li>Puerta de 0,8 × 2 m (reforma: 0,6 × 1,8 m), con llave desde fuera y apertura fácil desde dentro; ningún punto a más de 15 m de una salida. Cartel «SALA DE MÁQUINAS · GENERADORES DE GAS · PROHIBIDA LA ENTRADA…».</li>
<li>Espacios: 1 m delante del generador (o la profundidad del generador si el quemador sobresale), 0,5 m entre generadores y a los laterales, 0,5 m detrás (0,7 m con quemador saliente), 0,5 m libres encima. Altura mínima 2,5 m en obra nueva.</li>
<li>Interruptor general junto a la puerta, sin cortar la ventilación. Iluminación de 200 lux y emergencia en cada salida.</li>
<li>Llave de corte general fuera de la sala; llave en cada generador.</li></ul>
<h3 style="margin-top:14px">Ventilación</h3>
<table><thead><tr><th></th><th>Orificio</th><th>Conducto</th></tr></thead><tbody>
<tr><td>Entrada inferior (aire de combustión + ventilación)</td><td>5 cm² por kW</td><td>7,5 cm²/kW (vertical) · 10 cm²/kW (horizontal)</td></tr>
<tr><td>Entrada inferior solo ventilación (quemador con aire conducido)</td><td>20 cm² por m² de sala</td><td>30 cm²/m²</td></tr>
<tr><td>Salida superior</td><td>10 cm² por m² (mín. 250)</td><td>mitad de la sección de las chimeneas (mín. 250)</td></tr>
<tr><td>Ventilación mecánica</td><td colspan="2">q = 10 × A + 2 × kW (m³/h) · aumentado: 20 × A + 2 × kW</td></tr>
</tbody></table>
<p class="note">Entrada inferior con borde superior a 50 cm del suelo o menos (gas denso: borde inferior a 15 cm o menos). Salida superior a 30 cm del techo o menos. Orificios rectangulares: +5 % y lado mayor no más de 1,5 veces el menor. Detectores: uno por cada 25 m² (mínimo dos), que actúen antes del 30 % del LIE, con electroválvula normalmente cerrada fuera de la sala y rearme manual. Gas más denso que el aire: extracción de 10 × A m³/h (mín. 100). Pruebas del sistema cada 6 meses.</p>`}
);

/* ---------- Caldera: partes (dibujo propio) ---------- */
(()=>{
const R='#D23A2A',B='#1F6FD1',Y='#C99A00',G='currentColor';
const n=(x,y,k)=>`<g><circle cx="${x}" cy="${y}" r="9" fill="#12161C"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${k}</text></g>`;
const svg=`<svg viewBox="0 0 360 520" width="100%" style="max-width:420px;display:block;margin:0 auto" role="img" aria-label="Esquema de una caldera mural de condensación con sus partes numeradas">
<rect x="60" y="40" width="240" height="400" rx="14" fill="var(--soft)" stroke="${G}" stroke-width="2"/>
<rect x="158" y="2" width="44" height="40" fill="var(--card)" stroke="${G}" stroke-width="2"/><rect x="170" y="2" width="20" height="40" fill="var(--soft)" stroke="${G}" stroke-width="1.5"/>
<circle cx="180" cy="72" r="18" fill="var(--card)" stroke="${G}" stroke-width="2"/><path d="M180 72l10-12M180 72l12 8M180 72l-4 15M180 72l-14-5M180 72l-2-16" stroke="${G}" stroke-width="2"/>
<rect x="128" y="100" width="104" height="125" rx="12" fill="var(--card)" stroke="${G}" stroke-width="2"/>
${[0,1,2,3,4,5].map(i=>`<ellipse cx="180" cy="${116+i*18}" rx="44" ry="6" fill="none" stroke="${R}" stroke-width="2"/>`).join('')}
<rect x="164" y="122" width="32" height="70" rx="6" fill="var(--soft)" stroke="${G}" stroke-width="2"/><path d="M172 175q4-10 8 0q4-10 8 0" stroke="#F2B705" stroke-width="3" fill="none"/>
<path d="M200 150h14M200 160h14" stroke="${G}" stroke-width="2"/>
<path d="M200 225v28h18v-18" fill="none" stroke="${G}" stroke-width="3"/><path d="M209 253v30" stroke="${G}" stroke-width="2" stroke-dasharray="4 3"/>
<rect x="70" y="80" width="40" height="150" rx="18" fill="var(--card)" stroke="${G}" stroke-width="2"/><line x1="70" y1="150" x2="110" y2="150" stroke="${G}" stroke-width="1.5"/>
<rect x="244" y="52" width="48" height="56" rx="4" fill="var(--card)" stroke="${G}" stroke-width="2"/><path d="M250 64h36M250 74h28M250 84h32M250 94h20" stroke="${G}" stroke-width="1.5"/>
<path d="M90 470V255h50v-30" fill="none" stroke="${B}" stroke-width="4"/><path d="M90 236v19" stroke="${G}" stroke-width="2"/>
<path d="M232 130h58v250H165" fill="none" stroke="${R}" stroke-width="4"/>
<path d="M150 395v5h-25v70" fill="none" stroke="${R}" stroke-width="4"/>
<path d="M150 365v-30h75" fill="none" stroke="${R}" stroke-width="3"/><path d="M225 352H104v-14" fill="none" stroke="${B}" stroke-width="3"/>
<path d="M140 372l20 16v-16l-20 16z" fill="var(--card)" stroke="${G}" stroke-width="2"/>
<rect x="225" y="300" width="50" height="66" rx="3" fill="var(--card)" stroke="${G}" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<line x1="${232+i*9}" y1="304" x2="${232+i*9}" y2="362" stroke="${G}" stroke-width="1.2"/>`).join('')}
<path d="M265 470V366" stroke="${B}" stroke-width="4"/><path d="M240 470V366" stroke="${R}" stroke-width="4" stroke-dasharray="7 4"/>
<circle cx="90" cy="320" r="16" fill="var(--card)" stroke="${G}" stroke-width="2"/><path d="M84 311l14 9-14 9z" fill="${G}"/>
<circle cx="90" cy="297" r="5" fill="var(--card)" stroke="${G}" stroke-width="2"/>
<circle cx="120" cy="268" r="6" fill="var(--card)" stroke="${G}" stroke-width="2"/>
<path d="M70 368l12 8-12 8z" fill="var(--card)" stroke="${G}" stroke-width="2"/><path d="M90 376h-8" stroke="${G}" stroke-width="2"/>
<circle cx="290" cy="175" r="4" fill="${G}"/><circle cx="90" cy="280" r="4" fill="${G}"/>
<path d="M172 470V418" stroke="${Y}" stroke-width="4" stroke-dasharray="8 4"/><rect x="160" y="400" width="26" height="20" rx="3" fill="var(--card)" stroke="${G}" stroke-width="2"/><path d="M172 400V92" stroke="${Y}" stroke-width="2.5" stroke-dasharray="6 4"/>
<path d="M210 425l10 7v-14l-10 7zM230 425l-10 7v-14l10 7z" fill="var(--card)" stroke="${G}" stroke-width="1.5" transform="translate(30,0)"/>
<text x="90" y="490" text-anchor="middle" font-size="11" fill="${B}">Retorno</text><text x="125" y="505" text-anchor="middle" font-size="11" fill="${R}">Ida</text>
<text x="172" y="490" text-anchor="middle" font-size="11" fill="${Y}">Gas</text><text x="240" y="505" text-anchor="middle" font-size="11" fill="${R}">ACS</text><text x="270" y="490" text-anchor="middle" font-size="11" fill="${B}">Fría</text>
${n(214,22,1)}${n(156,72,2)}${n(246,212,3)}${n(146,140,4)}${n(225,170,5)}${n(232,262,6)}${n(52,110,7)}${n(310,72,8)}${n(64,320,9)}${n(64,292,10)}${n(132,286,11)}${n(56,378,12)}${n(306,175,13)}${n(200,410,14)}${n(282,412,15)}${n(296,332,16)}${n(150,355,17)}${n(314,462,18)}
</svg>`;
const L=[['Conducto concéntrico','Saca humos por el centro y toma aire por fuera (caldera estanca, tipo C).'],
['Ventilador','Mueve el aire de combustión; en las de premezcla, mezcla aire y gas.'],
['Intercambiador de condensación','Cuerpo de caldera: pasa el calor de los humos al agua y los enfría hasta condensar el vapor.'],
['Quemador de premezcla','Quema la mezcla de aire y gas; modula la potencia.'],
['Electrodos de encendido e ionización','Hacen la chispa y detectan que hay llama; sin llama, la caldera se bloquea.'],
['Sifón de condensados','Recoge el agua ácida de la condensación y la manda al desagüe sin dejar salir humos.'],
['Vaso de expansión','Absorbe la dilatación del agua de calefacción. Lleva precarga de aire o nitrógeno.'],
['Placa electrónica','Controla encendido, modulación, bomba, válvula de 3 vías y seguridades; muestra los códigos de error.'],
['Bomba circuladora','Mueve el agua por la caldera y los radiadores o el suelo radiante.'],
['Purgador automático','Saca el aire del circuito (suele ir sobre la bomba).'],
['Sensor de presión / manómetro','Vigila la presión del circuito (normal 1–1,5 bar en frío).'],
['Válvula de seguridad','Abre si la presión llega al tarado (normalmente 3 bar).'],
['Sondas de temperatura (NTC)','Miden ida y retorno para regular y proteger.'],
['Válvula de gas','Abre y regula el gas según manda la placa.'],
['Llave de llenado','Mete agua de la red al circuito de calefacción.'],
['Intercambiador de placas de ACS','Calienta el agua sanitaria con el agua de la caldera, sin mezclarlas.'],
['Válvula de 3 vías','Manda el agua caliente a calefacción o al intercambiador de ACS.'],
['Conexiones','Retorno e ida de calefacción, gas, salida de ACS y entrada de agua fría (el orden cambia según el fabricante).']];
window.CONSULTA.push({id:'caldera',t:'Partes de la caldera',sub:'Caldera mural mixta de condensación',fuente:'Esquema genérico dibujado para la app. Cada fabricante coloca los componentes a su manera: mira el despiece del manual.',
 html:`${svg}<ol style="padding-left:22px;margin:12px 0 0">${L.map(([t,d])=>`<li style="margin:6px 0"><b>${t}.</b> <span class="muted">${d}</span></li>`).join('')}</ol>
 <h3 style="margin-top:14px">Tipos de caldera</h3><ul><li><b>Atmosférica (B11):</b> toma aire del local, tiro natural; ya no se fabrica para calefacción.</li><li><b>Estanca de tiro forzado (C):</b> aire y humos por conducto propio.</li><li><b>Baja temperatura:</b> admite retornos de 35–40 °C sin dañarse.</li><li><b>Condensación:</b> aprovecha el calor latente del vapor de los humos; rinde más cuanto más frío vuelve el agua (ideal por debajo de 55 °C de retorno, mejor con suelo radiante). Necesita desagüe de condensados.</li></ul>`});
})();

/* ---------- Cálculo de cargas: tablas ---------- */
window.CONSULTA.push(
{id:'cargas',t:'Datos para el cálculo de cargas',sub:'Temperaturas, transmitancias y ratios',fuente:'Manual CONAIF de instalador (19.ª ed.), RITE IT 1.2.4.1.1 y CTE. Las U son típicas: mejor calcularlas con la composición real o tomarlas del proyecto.',html:`
<h3>Temperaturas de cálculo</h3><ul><li>Interior: 21 °C en calefacción y 25 °C en refrigeración (RITE). En viviendas se usan 20–24 °C en estancias; baños 22–24 °C.</li>
<li>Exterior: percentil 99 % en invierno y 1 % en verano (Guía técnica de condiciones climáticas exteriores, IDAE). Hospitales y museos: 99,6 % y 0,4 %.</li></ul>
<table><thead><tr><th>Local sin calefacción</th><th class="r">te 0 °C</th><th class="r">te −4 °C</th></tr></thead><tbody>
<tr><td>Rodeado de otros sin calefacción</td><td class="r">10</td><td class="r">8</td></tr><tr><td>Sótano</td><td class="r">11</td><td class="r">10</td></tr><tr><td>Terreno bajo la planta baja</td><td class="r">5</td><td class="r">2</td></tr></tbody></table>
<h3 style="margin-top:14px">Transmitancias típicas (W/m²K)</h3><table><tbody>
<tr><td>Muro de ladrillo sin aislar</td><td class="r">1,4</td></tr><tr><td>Muro con aislamiento (1980–2006)</td><td class="r">0,8</td></tr><tr><td>Muro según CTE actual</td><td class="r">0,3–0,5</td></tr>
<tr><td>Ventana vidrio sencillo, marco metálico</td><td class="r">5,7</td></tr><tr><td>Doble vidrio, aluminio sin rotura de puente</td><td class="r">4,0</td></tr><tr><td>Doble vidrio, aluminio con rotura</td><td class="r">3,2</td></tr><tr><td>Doble vidrio, PVC</td><td class="r">2,7</td></tr><tr><td>Bajo emisivo, PVC</td><td class="r">1,8</td></tr>
<tr><td>Tabique a local sin calefactar</td><td class="r">2,0</td></tr><tr><td>Medianería</td><td class="r">1,3</td></tr><tr><td>Forjado sin aislar</td><td class="r">1,2–1,7</td></tr></tbody></table>
<h3 style="margin-top:14px">Coeficientes</h3><ul><li>Orientación: norte +10 %; este, oeste y nortes +5 %; con componente sur, 0.</li><li>Intermitencia: parada nocturna +10 %; reducción nocturna +5 %.</li>
<li>Aire: Q (W) = 0,34 × caudal (m³/h) × ΔT. Sin ventilación controlada: 1 renovación/h (una fachada) o 1,5 (dos o más).</li>
<li>Recuperador de calor: obligatorio por encima de 0,28 m³/s; descuenta lo que recupera.</li>
<li>Generador = suma de locales (con simultaneidad) + pérdidas de la red, ÷ rendimiento.</li></ul>`},
{id:'hidraulica',t:'Hidráulica de calefacción',sub:'Tuberías, pérdidas, accesorios y llenado',fuente:'Manual CONAIF de instalador (19.ª ed.) · RITE IT 1.3.4.2',html:`
<ul><li>Caudal (l/h) = potencia (kcal/h) ÷ salto térmico. En kW: × 860.</li><li>Salto térmico: calderas 10–20 K; bombas de calor y emisores por debajo de 60 °C, 5–6 K.</li>
<li>Pérdida de carga habitual: 10–30 mm c.a. por metro. Velocidad por debajo de 2 m/s; dentro de viviendas, 1 m/s.</li>
<li>La bomba vence la pérdida del circuito más desfavorable más generador, emisor y válvulas.</li></ul>
<h3 style="margin-top:14px">Longitud equivalente de accesorios (m)</h3><table><thead><tr><th>Ø</th><th class="r">Codo 90°</th><th class="r">T</th><th class="r">Retención</th><th class="r">Llave radiador</th></tr></thead><tbody>
<tr><td>3/8"</td><td class="r">0,4</td><td class="r">1,5</td><td class="r">1,4</td><td class="r">3</td></tr><tr><td>1/2"</td><td class="r">0,5</td><td class="r">1,7</td><td class="r">1,7</td><td class="r">4</td></tr><tr><td>3/4"</td><td class="r">0,6</td><td class="r">1,8</td><td class="r">2,3</td><td class="r">5</td></tr><tr><td>1"</td><td class="r">0,8</td><td class="r">1,9</td><td class="r">2,85</td><td class="r">7</td></tr><tr><td>1 1/4"</td><td class="r">1,0</td><td class="r">2,4</td><td class="r">3,7</td><td class="r">9</td></tr><tr><td>1 1/2"</td><td class="r">1,3</td><td class="r">3,0</td><td class="r">4,7</td><td class="r">11</td></tr><tr><td>2"</td><td class="r">1,7</td><td class="r">4,0</td><td class="r">5,75</td><td class="r">15</td></tr></tbody></table>
<h3 style="margin-top:14px">Agua por metro de tubo de acero (l/m)</h3><table><tbody><tr><td>3/8"</td><td class="r">0,13</td><td>1 1/4"</td><td class="r">1,40</td></tr><tr><td>1/2"</td><td class="r">0,22</td><td>1 1/2"</td><td class="r">2,30</td></tr><tr><td>3/4"</td><td class="r">0,38</td><td>2"</td><td class="r">3,80</td></tr><tr><td>1"</td><td class="r">0,61</td><td>2 1/2"</td><td class="r">5,25</td></tr></tbody></table>
<h3 style="margin-top:14px">Requisitos del RITE</h3><ul><li>Llenado con desconector antirretorno, precedido de llave, filtro y contador; llenado manual y presostato de alarma (salvo calderas mixtas individuales hasta 70 kW).</li>
<li>Conexión de llenado: DN 15 calor / DN 20 frío hasta 70 kW; DN 20 hasta 150 kW.</li><li>Vaciado parcial de DN 20 como mínimo; vaciado total por el punto más bajo.</li>
<li>Filtro de 1 mm en cada circuito; 0,25 mm delante de válvulas automáticas de más de DN 15 y contadores.</li><li>Equipos con motor de más de 3 kW: conexión con elementos flexibles.</li>
<li>Calderas sin protección anticondensación: bomba de recirculación de P/50 m³/h (P en kW) cuando el retorno baje de 50 °C.</li><li>Vasos de expansión siempre cerrados, conectados antes de la bomba, con tubo de al menos 20 mm.</li></ul>`},
{id:'salas',t:'Salas de máquinas (RITE)',sub:'Calderas, aerotermia y frío de más de 70 kW',fuente:'RITE IT 1.3.4.1.2 · CTE DB SI · RSIF IF-07 · manual CONAIF tema 12. Para gas, además, ficha «Salas de máquinas de gas» (UNE 60601).',html:`
<h3>Cuándo hay sala de máquinas</h3><ul><li>Local con generadores de calor o frío de más de 70 kW en total.</li><li><b>No</b> es sala: generadores de calor de 70 kW o menos, ni <b>equipos autónomos preparados para exterior de cualquier potencia</b> (enfriadoras y bombas de calor aerotérmicas monobloc en cubierta), ni locales con generadores de aire caliente o tubos radiantes.</li>
<li>Equipos autónomos en exterior: zona no transitada; si hay tránsito, franja libre de 1 m vallada. Con gas denso, sin desagües ni rejillas a nivel de suelo en 1 m alrededor. Comprobar que el forjado aguanta el peso.</li></ul>
<h3 style="margin-top:14px">Requisitos comunes</h3><ul><li>Acceso nunca por trampilla en suelo o techo; puerta con llave desde fuera y apertura fácil desde dentro; cartel «Sala de máquinas. Prohibida la entrada a toda persona ajena al servicio».</li>
<li>Ninguna toma de ventilación a otros locales cerrados; sin filtraciones; desagüe eficaz.</li><li>Interruptor general junto a la puerta, sin cortar la ventilación; iluminación de 200 lux.</li>
<li>Uso exclusivo; motores protegidos; pasos libres para sacar equipos; conexión a chimenea accesible.</li><li>Dentro: instrucciones de parada, teléfono del mantenedor y de bomberos, extintores y esquema de principio.</li>
<li>Altura mínima 2,5 m y 0,5 m libres sobre la caldera. Caldera con quemador forzado: 0,5 m a un lateral, 0,7 m detrás, delante la profundidad de la caldera (mín. 1 m) con 2 m de altura libre.</li>
<li>Riesgo alto (cuadro e interruptores fuera de la sala): edificios de pública concurrencia, agua a más de 110 °C o calderas de más de 600 kW.</li></ul>
<table><thead><tr><th>Riesgo especial (DB SI)</th><th>Bajo</th><th>Medio</th><th>Alto</th></tr></thead><tbody>
<tr><td>Salas de calderas</td><td>70–200 kW</td><td>200–600 kW</td><td>más de 600 kW</td></tr><tr><td>Frío con halogenados</td><td>hasta 400 kW</td><td>más de 400 kW</td><td>—</td></tr>
<tr><td>Paredes y techos</td><td>EI 90</td><td>EI 120</td><td>EI 180</td></tr><tr><td>Vestíbulo de independencia</td><td>No</td><td>Sí</td><td>Sí</td></tr></tbody></table>
<h3 style="margin-top:14px">Sala de maquinaria frigorífica (RSIF IF-07)</h3><ul><li>No hace falta en compactos hasta 10 kg (L1), 2,5 kg (L2) o 1 kg (L3), ni en sistemas montados in situ hasta 2,5 / 1,5 / 1 kg.</li>
<li>Uso exclusivo; sin llamas; dos extintores ABC; interruptor de emergencia dentro y fuera; puertas hacia fuera con antipánico; pasos estancos.</li>
<li>Ventilación forzada si hay detector: 14 × m^(2/3) l/s, entre 6 y 15 renovaciones/h (calculadora «Sala frigorífica»).</li><li>Altura libre de 2,3 m bajo los componentes en zonas de paso.</li></ul>`}
);
