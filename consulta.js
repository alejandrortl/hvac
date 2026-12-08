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
<p class="note">Herméticos y etiquetados: exentos por debajo de 10 t. Tras reparar una fuga, nuevo control en 1 mes. HFO (R1234yf, R1234ze): se controla por kilos, desde 1 kg. Umbral de 5 t: R32 7,41 kg · R410A 2,39 kg · R134a 3,50 kg · R404A 1,27 kg.</p>`},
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

/* ---------- Caldera: partes (lámina «Partes de una caldera» del usuario, redibujada sin nombres) ---------- */
window.CALDERA_SVG=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de una caldera mural mixta con sus piezas numeradas" style="width:100%;height:auto;display:block;background:#fff;border-radius:10px" viewBox="20 10 880 1285" font-family="Barlow, Arial, sans-serif">
<defs>
 <linearGradient id="fan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#9a9a9a"/><stop offset="1" stop-color="#3a3a3a"/></linearGradient>
 <linearGradient id="fins" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eee"/><stop offset="1" stop-color="#888"/></linearGradient>
 <pattern id="finl" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="7" height="10" fill="url(#fins)"/><line x1="1" y1="0" x2="1" y2="10" stroke="#555" stroke-width="1.4"/></pattern>
 <linearGradient id="pump" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#555"/><stop offset=".5" stop-color="#eee"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker>
<marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>
<style>.pipe{fill:none;stroke:#111;stroke-width:22;stroke-linecap:round;stroke-linejoin:round}.pipei{fill:none;stroke:#cfd3d8;stroke-width:13;stroke-linecap:round;stroke-linejoin:round}.gas{fill:none;stroke:#111;stroke-width:22;stroke-linejoin:round}.gasi{fill:none;stroke:#555;stroke-width:13;stroke-linejoin:round}</style>
<!-- conducto de humos y ventilador -->
<path d="M300 48 C380 40 437 60 437 130 V300" fill="none" stroke="#111" stroke-width="5"/>
<path d="M318 150 C332 175 334 210 334 272" fill="none" stroke="#111" stroke-width="5"/>
<circle cx="265" cy="105" r="62" fill="url(#fan)" stroke="#111" stroke-width="5"/>
<circle cx="275" cy="100" r="24" fill="#555" stroke="#111" stroke-width="4"/><circle cx="270" cy="102" r="11" fill="#ddd"/><path d="M212 120 C225 95 245 92 262 100" fill="none" stroke="#fff" stroke-width="6" marker-end="url(#arw)"/>
<g stroke="#111" stroke-width="7" fill="none" marker-end="url(#ar)"><path d="M140 80 L198 96"/><path d="M228 72 L190 30"/><path d="M228 140 L188 182"/><path d="M262 40 L248 20"/></g>
<!-- carcasa y caja estanca -->
<rect x="90" y="235" width="575" height="873" fill="none" stroke="#7d7d7d" stroke-width="7"/>
<rect x="106" y="246" width="532" height="472" fill="none" stroke="#18a04a" stroke-width="7"/>
<!-- campana de humos -->
<path d="M183 432 V405 L235 256 H332" fill="none" stroke="#111" stroke-width="5"/>
<circle cx="255" cy="352" r="11" fill="none" stroke="#111" stroke-width="5"/>
<path d="M420 416 H555 V436" fill="none" stroke="#111" stroke-width="5"/>
<!-- extractor -->
<rect x="304" y="273" width="116" height="143" fill="#fff" stroke="#1ea7e1" stroke-width="10"/>
<rect x="420" y="294" width="37" height="92" fill="#fff" stroke="#1ea7e1" stroke-width="9"/>
<!-- presostato -->
<g stroke="#e0262b" stroke-width="5" fill="none"><circle cx="565" cy="297" r="38"/><path d="M522 290 H580 M522 304 H580 M530 283 V311"/></g>
<!-- tuberías de calefacción (primario) -->
<path class="pipe" d="M150 462 C122 462 118 478 118 500 V880 C118 930 150 975 200 1030 L222 1050 V1160"/>
<path class="pipei" d="M150 462 C122 462 118 478 118 500 V880 C118 930 150 975 200 1030 L222 1050 V1160"/>
<path class="pipe" d="M556 462 C596 462 604 478 604 500 V690 C604 720 560 730 557 752 V815"/>
<path class="pipei" d="M556 462 C596 462 604 478 604 500 V690 C604 720 560 730 557 752 V815"/>
<circle cx="557" cy="752" r="19" fill="#9a9a9a" stroke="#111" stroke-width="3"/>
<!-- intercambiador primario -->
<rect x="150" y="436" width="406" height="48" fill="url(#finl)"/>
<rect x="147" y="433" width="411" height="54" fill="none" stroke="#f07d1b" stroke-width="5"/>
<!-- cámara de combustión -->
<path d="M190 488 L155 646 M552 488 L590 642" stroke="#a2328d" stroke-width="7"/><line x1="150" y1="487" x2="556" y2="487" stroke="#a2328d" stroke-width="4"/>
<!-- quemador -->
<rect x="185" y="636" width="375" height="54" fill="#414f8c"/>
<path d="M185 636 V622 H197 V630 H209 V622 H221 V630 H233 V622 H245 V630 H257 V622 H269 V630 H281 V622 H293 V630 H305 V622 H317 V630 H329 V622 H341 V630 H353 V622 H365 V630 H377 V622 H389 V630 H401 V622 H413 V630 H425 V622 H437 V630 H449 V622 H461 V630 H473 V622 H485 V630 H497 V622 H509 V630 H521 V622 H533 V630 H545 V622 H560 V636 Z" fill="#e0262b"/>
<ellipse cx="324" cy="632" rx="39" ry="76" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="9 6"/>
<ellipse cx="412" cy="632" rx="39" ry="76" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="9 6"/>
<path d="M312 625 V586 H330 V598" fill="none" stroke="#111" stroke-width="4"/>
<path d="M400 625 V586 H418 M408 586 V600 M424 586 V600" fill="none" stroke="#111" stroke-width="4"/>
<!-- gas -->
<path class="gas" d="M346 650 V742 H182 V800 H202"/><path class="gasi" d="M346 650 V742 H182 V800 H202"/>
<path d="M346 640 V700" stroke="#e0262b" stroke-width="10"/>
<path class="gas" d="M320 808 H386 V1160"/><path class="gasi" d="M320 808 H386 V1160"/>
<rect x="200" y="788" width="54" height="42" fill="#cfd3d8" stroke="#18a04a" stroke-width="5"/>
<circle cx="296" cy="808" r="36" fill="#cfd3d8" stroke="#18a04a" stroke-width="5"/><circle cx="298" cy="808" r="8" fill="#18a04a"/>
<circle cx="231" cy="842" r="11" fill="#fff" stroke="#1ea7e1" stroke-width="5"/>
<circle cx="297" cy="855" r="12" fill="#ffe600" stroke="#111" stroke-width="5"/>
<!-- válvula de 3 vías y by-pass -->
<path class="pipe" d="M208 925 C208 880 268 880 268 920"/><path class="pipei" d="M208 925 C208 880 268 880 268 920"/>
<!-- intercambiador ACS -->
<path class="pipe" d="M262 985 C238 985 236 1000 240 1020 V1050 M298 985 V1160"/><path class="pipei" d="M262 985 C238 985 236 1000 240 1020 V1050 M298 985 V1160"/>
<path class="pipe" d="M408 985 C410 1000 420 1005 430 1000 C470 1005 488 1020 488 1060 V1160"/><path class="pipei" d="M408 985 C410 1000 420 1005 430 1000 C470 1005 488 1020 488 1060 V1160"/>
<rect x="241" y="914" width="188" height="72" rx="12" fill="#a2328d"/>
<circle cx="262" cy="932" r="7" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="407" cy="932" r="7" fill="#fff" stroke="#111" stroke-width="2"/>
<g transform="rotate(-24 190 932)"><rect x="143" y="912" width="94" height="38" fill="#e0262b"/></g>
<!-- colectores inferiores -->
<path d="M122 1030 H640 M122 1046 H640" stroke="#111" stroke-width="4" fill="none"/>
<!-- bomba y purgador -->
<path class="pipe" d="M600 1000 V1160 M590 990 C620 1010 640 1015 640 1040 V1110"/><path class="pipei" d="M600 1000 V1160 M590 990 C620 1010 640 1015 640 1040 V1110"/>
<rect x="468" y="810" width="78" height="36" fill="#9a9a9a" stroke="#111" stroke-width="3"/>
<path d="M538 800 H580 V852 H538 Z M552 788 H566 V800 H552 Z M546 778 H572 V790 H546 Z" fill="#169445" stroke="#0c5f2b" stroke-width="2"/>
<circle cx="524" cy="935" r="84" fill="url(#pump)" stroke="#111" stroke-width="4"/>
<circle cx="522" cy="935" r="16" fill="#111"/><circle cx="522" cy="935" r="6" fill="#fff"/>
<!-- sondas y válvulas -->
<circle cx="135" cy="546" r="12" fill="#ffe600" stroke="#111" stroke-width="5"/>
<circle cx="604" cy="518" r="12" fill="#ffe600" stroke="#111" stroke-width="5"/>
<circle cx="429" cy="993" r="13" fill="#ffe600" stroke="#111" stroke-width="5"/>
<circle cx="488" cy="1060" r="14" fill="#ffe600" stroke="#111" stroke-width="5"/>
<path d="M488 1060 H548 V1132" fill="none" stroke="#111" stroke-width="8"/>
<circle cx="548" cy="1133" r="15" fill="#111"/><circle cx="548" cy="1133" r="5" fill="#ffe600"/>
<circle cx="645" cy="1125" r="16" fill="#111"/><circle cx="645" cy="1125" r="6" fill="#ffe600"/>
<!-- vaso de expansión -->
<circle cx="815" cy="955" r="62" fill="#ffe600" stroke="#111" stroke-width="5"/>
<!-- cuadro de control y manómetro -->
<rect x="640" y="1180" width="160" height="62" rx="8" fill="#eef0f2" stroke="#111" stroke-width="3"/>
<rect x="652" y="1192" width="50" height="22" rx="3" fill="#9fd4a8" stroke="#111" stroke-width="2"/>
<circle cx="662" cy="1228" r="5" fill="#111"/><circle cx="680" cy="1228" r="5" fill="#111"/><circle cx="698" cy="1228" r="5" fill="#111"/>
<circle cx="762" cy="1211" r="22" fill="#fff" stroke="#111" stroke-width="4"/><path d="M762 1211 L776 1199" stroke="#e0262b" stroke-width="3"/><circle cx="762" cy="1211" r="3" fill="#111"/>
<!-- flechas de las tomas -->
<g stroke-width="5" fill="none" marker-end="url(#ar)"><path d="M222 1180 V1232" stroke="#e0262b"/><path d="M298 1180 V1232" stroke="#e0262b"/><path d="M386 1235 V1185" stroke="#111"/><path d="M488 1235 V1185" stroke="#2a3596"/><path d="M600 1235 V1185" stroke="#f07d1b"/></g>
<g class="nums"><g class="pn" data-part="caldera:25" tabindex="0" role="button" aria-label="Pieza 25"><circle cx="472" cy="150" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="472" y="157.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">25</text></g><g class="pn" data-part="caldera:10" tabindex="0" role="button" aria-label="Pieza 10"><circle cx="612" cy="256" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="612" y="263.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">10</text></g><g class="pn" data-part="caldera:03" tabindex="0" role="button" aria-label="Pieza 03"><circle cx="138" cy="278" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="138" y="285.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">03</text></g><g class="pn" data-part="caldera:07" tabindex="0" role="button" aria-label="Pieza 07"><circle cx="362" cy="345" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="362" y="352.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">07</text></g><g class="pn" data-part="caldera:33" tabindex="0" role="button" aria-label="Pieza 33"><circle cx="353" cy="460" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="353" y="467.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">33</text></g><g class="pn" data-part="caldera:18" tabindex="0" role="button" aria-label="Pieza 18"><circle cx="166" cy="546" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="166" y="553.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">18</text></g><g class="pn" data-part="caldera:16" tabindex="0" role="button" aria-label="Pieza 16"><circle cx="572" cy="540" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="572" y="547.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">16</text></g><g class="pn" data-part="caldera:04" tabindex="0" role="button" aria-label="Pieza 04"><circle cx="478" cy="515" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="478" y="522.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">04</text></g><g class="pn" data-part="caldera:15" tabindex="0" role="button" aria-label="Pieza 15"><circle cx="286" cy="578" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="286" y="585.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">15</text></g><g class="pn" data-part="caldera:06" tabindex="0" role="button" aria-label="Pieza 06"><circle cx="452" cy="578" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="452" y="585.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">06</text></g><g class="pn" data-part="caldera:12" tabindex="0" role="button" aria-label="Pieza 12"><circle cx="522" cy="612" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="522" y="619.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">12</text></g><g class="pn" data-part="caldera:11" tabindex="0" role="button" aria-label="Pieza 11"><circle cx="215" cy="663" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="215" y="670.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">11</text></g><g class="pn" data-part="caldera:29" tabindex="0" role="button" aria-label="Pieza 29"><circle cx="296" cy="808" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="296" y="815.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">29</text></g><g class="pn" data-part="caldera:13" tabindex="0" role="button" aria-label="Pieza 13"><circle cx="200" cy="866" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="200" y="873.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">13</text></g><g class="pn" data-part="caldera:19" tabindex="0" role="button" aria-label="Pieza 19"><circle cx="332" cy="866" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="332" y="873.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">19</text></g><g class="pn" data-part="caldera:17" tabindex="0" role="button" aria-label="Pieza 17"><circle cx="458" cy="1008" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="458" y="1015.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">17</text></g><g class="pn" data-part="caldera:26" tabindex="0" role="button" aria-label="Pieza 26"><circle cx="166" cy="890" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="166" y="897.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">26</text></g><g class="pn" data-part="caldera:08" tabindex="0" role="button" aria-label="Pieza 08"><circle cx="335" cy="950" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="335" y="957.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">08</text></g><g class="pn" data-part="caldera:20" tabindex="0" role="button" aria-label="Pieza 20"><circle cx="160" cy="1078" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="160" y="1085.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">20</text></g><g class="pn" data-part="caldera:02" tabindex="0" role="button" aria-label="Pieza 02"><circle cx="578" cy="900" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="578" y="907.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">02</text></g><g class="pn" data-part="caldera:31" tabindex="0" role="button" aria-label="Pieza 31"><circle cx="606" cy="795" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="606" y="802.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">31</text></g><g class="pn" data-part="caldera:30" tabindex="0" role="button" aria-label="Pieza 30"><circle cx="815" cy="955" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="815" y="962.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">30</text></g><g class="pn" data-part="caldera:14" tabindex="0" role="button" aria-label="Pieza 14"><circle cx="522" cy="1092" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="522" y="1099.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">14</text></g><g class="pn" data-part="caldera:28" tabindex="0" role="button" aria-label="Pieza 28"><circle cx="688" cy="1125" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="688" y="1132.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">28</text></g><g class="pn" data-part="caldera:27" tabindex="0" role="button" aria-label="Pieza 27"><circle cx="548" cy="1176" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="548" y="1183.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">27</text></g><g class="pn" data-part="caldera:22" tabindex="0" role="button" aria-label="Pieza 22"><circle cx="222" cy="1132" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="222" y="1139.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">22</text></g><g class="pn" data-part="caldera:24" tabindex="0" role="button" aria-label="Pieza 24"><circle cx="298" cy="1132" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="298" y="1139.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">24</text></g><g class="pn" data-part="caldera:01" tabindex="0" role="button" aria-label="Pieza 01"><circle cx="386" cy="1132" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="386" y="1139.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">01</text></g><g class="pn" data-part="caldera:21" tabindex="0" role="button" aria-label="Pieza 21"><circle cx="488" cy="1132" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="488" y="1139.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">21</text></g><g class="pn" data-part="caldera:23" tabindex="0" role="button" aria-label="Pieza 23"><circle cx="600" cy="1132" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="600" y="1139.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">23</text></g><g class="pn" data-part="caldera:05" tabindex="0" role="button" aria-label="Pieza 05"><circle cx="676" cy="1270" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="676" y="1277.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">05</text></g><g class="pn" data-part="caldera:09" tabindex="0" role="button" aria-label="Pieza 09"><circle cx="762" cy="1270" r="26" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="762" y="1277.5" text-anchor="middle" font-size="22" font-weight="700" fill="#111">09</text></g></g></svg>
`;
(()=>{
const L=[
['01','Tubo de entrada de gas','Llega el gas de la instalación; antes lleva la llave de corte.'],
['02','Bomba de recirculación','Mueve el agua del circuito de calefacción.'],
['03','Caja de encendido o caja estanca','Cierra la cámara de combustión: la caldera toma el aire y saca los humos por su conducto, sin usar el aire del local (tipo C).'],
['04','Cámara de combustión','Donde se produce la llama.'],
['05','Cuadro de control','Mandos, pantalla y placa electrónica: temperatura de calefacción y ACS, códigos de error.'],
['06','Electrodo de encendido','Hace la chispa para encender el quemador.'],
['07','Extractor o tiro forzado','Ventilador que saca los humos por el conducto.'],
['08','Intercambiador de calor secundario ACS','Intercambiador de placas: calienta el agua sanitaria con el agua de calefacción, sin mezclarlas.'],
['09','Manómetro analógico','Presión del circuito: normal 1–1,5 bar en frío.'],
['10','Presostato diferencial de aire','Comprueba que el extractor tira; si no hay tiro, no deja encender.'],
['11','Quemador','Rampa de quemadores donde arde el gas.'],
['12','Válvula de gas a quemador, rampa de inyectores','Reparte el gas a cada quemador por sus inyectores.'],
['13','Regulador de gas de encendido','Ajusta el caudal de gas en el encendido (arranque suave).'],
['14','Sensor de circulación de agua (interruptor de flujo)','Detecta que se abre un grifo de agua caliente y pone la caldera en ACS.'],
['15','Sonda de ionización','Detecta la llama; si no la hay, cierra el gas y bloquea.'],
['16','Sonda de temperatura de calefacción','Mide la temperatura de ida para regular.'],
['17','Sonda de temperatura ACS','Mide la temperatura del agua sanitaria.'],
['18','Termostato de seguridad por sobretemperatura','Corta si el agua se calienta demasiado; suele necesitar rearme.'],
['19','Toma de presión estática del gas','Para medir con manómetro la presión de gas de entrada.'],
['20','Tubería «by-pass»','Deja circular agua por la caldera aunque los radiadores estén cerrados.'],
['21','Tubo de entrada de agua fría','Agua de la red para el ACS.'],
['22','Tubo de impulsión de calefacción','Ida hacia radiadores o suelo radiante.'],
['23','Tubo de retorno de calefacción','Vuelta del agua desde los emisores.'],
['24','Tubo de salida ACS','Agua caliente hacia los grifos.'],
['25','Conducto de evacuación de gases','Saca los humos (y en concéntrico toma el aire) al exterior.'],
['26','Válvula de conmutación calefacción / ACS (válvula de 3 vías)','Manda el agua caliente a calefacción o al intercambiador de ACS; prioridad al ACS.'],
['27','Válvula de llenado del circuito de agua','Mete agua de la red al circuito de calefacción.'],
['28','Válvula de seguridad','Descarga si la presión llega al tarado (normalmente 3 bar).'],
['29','Válvula inyectora de gas','Bloque de la válvula de gas: abre, cierra y modula el gas.'],
['30','Vaso de expansión','Absorbe la dilatación del agua; lleva precarga de aire.'],
['31','Purgador de aire del circuito de calefacción','Saca el aire acumulado, normalmente encima de la bomba.'],
['33','Intercambiador de calor primario o de calefacción','Pasa el calor de la llama al agua de calefacción.']];
const HOT={"25": [54.58, 9.29], "10": [64.62, 23.15], "03": [30.64, 25.01], "07": [53.33, 25.19], "33": [39.74, 32.16], "18": [27.3, 36.93], "16": [70.89, 35.25], "04": [54.9, 36.22], "15": [45.8, 42.85], "06": [52.07, 42.49], "12": [61.69, 41.7], "11": [37.54, 44.52], "29": [40.99, 53.0], "13": [25.21, 54.5], "19": [26.67, 57.15], "31": [67.44, 52.83], "02": [63.05, 60.33], "30": [81.13, 60.51], "17": [26.67, 61.48], "08": [43.4, 61.83], "26": [28.66, 64.22], "14": [71.2, 68.72], "20": [32.94, 71.11], "22": [37.96, 72.87], "24": [43.81, 72.87], "01": [50.09, 72.34], "21": [57.51, 72.78], "28": [74.44, 72.25], "27": [69.43, 75.08], "23": [65.87, 80.47], "09": [8.17, 79.05], "05": [75.49, 80.73]};
const FOTO={'02':'img/caldera/g02.jpg','31':'img/caldera/g31.jpg','01':'img/caldera/d01.svg','03':'img/caldera/d03.svg','04':'img/caldera/d04.svg','06':'img/caldera/g06.jpg','07':'img/caldera/g07.jpg','08':'img/caldera/g08.jpg','11':'img/caldera/g11.jpg','12':'img/caldera/g12.jpg','13':'img/caldera/d13.svg','14':'img/caldera/g14.jpg','15':'img/caldera/g15.jpg','16':'img/caldera/g16.jpg','17':'img/caldera/g17.jpg','18':'img/caldera/g18.jpg','19':'img/caldera/d19.svg','20':'img/caldera/g20.jpg','21':'img/caldera/d21.svg','22':'img/caldera/d22.svg','23':'img/caldera/d23.svg','24':'img/caldera/d24.svg','25':'img/caldera/g25.jpg','26':'img/caldera/g26.jpg','27':'img/caldera/g27.jpg','28':'img/caldera/g28.jpg','29':'img/caldera/g29.jpg','33':'img/caldera/g33.jpg','05':'img/caldera/p05.jpg','09':'img/caldera/p09.jpg','10':'img/caldera/g10.jpg','30':'img/caldera/p30.jpg'};
const AV={"01": "Sin gas o poca presión: la caldera intenta encender y se bloquea. Comprueba que la llave está abierta y mide la presión en la toma 19 (gas natural, unos 20 mbar).", "02": "Bomba agarrotada tras el verano o con aire: hace ruido o no circula y la caldera se calienta y corta. Purga, comprueba que gira (algunas tienen tornillo para desbloquear el eje) y mide el consumo.", "03": "Si la tapa de la caja estanca no cierra bien, la combustión toma aire del local y el presostato puede fallar. Revisa juntas y tornillos al montar.", "04": "Hollín o restos indican mala combustión: revisa inyectores, presión de gas y tiro antes de limpiar.", "05": "Muestra los códigos de error: anótalos y búscalos en el manual. Fallos de placa suelen venir de humedad o sobretensiones.", "06": "Chispa débil o lejos del quemador: no enciende. Limpia, comprueba la distancia al quemador (2–4 mm habitual) y el cable.", "07": "Si no gira o gira lento, el presostato no da señal y la caldera da error de humos. Comprueba rodamientos, suciedad y tensión.", "08": "Con cal da poco caudal o temperatura irregular en el ACS. Se desincrusta o se cambia; en zonas de agua dura, descalcificador.", "09": "Por debajo de 0,8–1 bar en frío, la caldera suele bloquear por falta de agua. Si sube mucho al calentar, mira el vaso de expansión.", "10": "Error de humos: comprueba con manómetro diferencial la presión del extractor, los tubitos de silicona (agua o grietas) y el conducto.", "11": "Quemador sucio da llama amarilla o despegada y CO. Límpialo con cepillo suave y aire.", "12": "Inyectores sucios o del gas equivocado: llama mala. Cada gas (natural o propano) lleva sus inyectores.", "13": "Mal ajustado da encendidos bruscos (petardeo) o fallos de encendido. Ajusta según el manual.", "14": "Si no detecta el caudal, no hay agua caliente aunque la calefacción funcione. Revisa filtro de entrada, presión de agua y el propio flujostato.", "15": "Sucia o mal colocada: la caldera enciende y se apaga a los pocos segundos (bloqueo por falta de llama). Límpiala y comprueba la toma de tierra.", "16": "Una sonda NTC defectuosa da error o regula mal. Mide su resistencia y compárala con la tabla del fabricante (unos 10 kΩ a 25 °C en muchas).", "17": "Como la de calefacción: si falla, el ACS sale fría o hirviendo. Mide su resistencia.", "18": "Si salta, busca la causa (falta de circulación, bomba, aire, válvula de 3 vías) antes de rearmar.", "19": "Para medir la presión de gas con manómetro. Al terminar, cierra el tornillo y comprueba que no fuga.", "20": "Si está cerrado u obstruido con los radiadores cerrados, la caldera se sobrecalienta.", "21": "Entrada de agua de red: suele llevar un filtro que se tapona y reduce el caudal de ACS.", "22": "Ida a la instalación. Comprueba que la llave está abierta tras una reparación.", "23": "Vuelta de la instalación; suele llevar filtro o llave de corte.", "24": "Salida de agua caliente a grifos.", "25": "Debe estar bien encajado, con la pendiente del fabricante y sin obstrucciones; un conducto mal montado da error de humos o revoco.", "26": "Si se queda a medias, sale ACS tibia o los radiadores se calientan al abrir un grifo. Revisa motor y cartucho.", "27": "Si gotea por dentro, la presión sube sola hasta que salta la válvula de seguridad.", "28": "Si gotea con presión normal, puede tener suciedad o estar cansada; si gotea con presión alta, el problema es otro (vaso o llenado).", "29": "Si no abre, no hay llama; mide la tensión que le llega de la placa y la resistencia de sus bobinas.", "30": "Sin precarga, la presión sube mucho al calentar y baja al enfriar, y la válvula de seguridad tira agua. Comprueba la precarga con el circuito sin presión (normal 0,8–1 bar).", "31": "Si gotea, cierra el tapón o cámbialo. Si no purga, quedan ruidos y la bomba sufre.", "33": "Obstruido por suciedad o cal: se calienta mucho, hace ruido y salta el termostato de seguridad."};
window.PARTES=window.PARTES||{}; L.forEach(([n,t,d])=>{ window.PARTES['caldera:'+n]={n,t,d,av:AV[n],foto:FOTO[n]}; });
window.CONSULTA.push({id:'caldera',t:'Partes de la caldera de gas',sub:'Caldera mural mixta estanca de tiro forzado',fuente:'Lámina «Partes de una caldera» aportada por el usuario. En las calderas de condensación cambian el quemador (premezcla), el intercambiador y aparece el sifón de condensados.',
 html:`<div class="hotwrap" id="calderaSvg"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interior de una caldera mural mixta con sus piezas numeradas" viewBox="60 20 790 1160" style="width:100%;height:auto;display:block;background:#fff;border-radius:10px" font-family="Barlow, Arial, sans-serif"><image href="img/caldera-ia.jpg" x="0" y="20" width="896" height="1160"/><path d="M110 95L310 95" stroke="#fff" stroke-width="7"/><path d="M110 95L310 95" stroke="#e0262b" stroke-width="3"/><circle cx="310" cy="95" r="5" fill="#e0262b"/><path d="M110 185L236 250" stroke="#fff" stroke-width="7"/><path d="M110 185L236 250" stroke="#e0262b" stroke-width="3"/><circle cx="236" cy="250" r="5" fill="#e0262b"/><path d="M110 275L370 300" stroke="#fff" stroke-width="7"/><path d="M110 275L370 300" stroke="#e0262b" stroke-width="3"/><circle cx="370" cy="300" r="5" fill="#e0262b"/><path d="M110 365L300 425" stroke="#fff" stroke-width="7"/><path d="M110 365L300 425" stroke="#e0262b" stroke-width="3"/><circle cx="300" cy="425" r="5" fill="#e0262b"/><path d="M110 455L234 540" stroke="#fff" stroke-width="7"/><path d="M110 455L234 540" stroke="#d97706" stroke-width="3"/><circle cx="234" cy="540" r="5" fill="#d97706"/><path d="M110 545L330 560" stroke="#fff" stroke-width="7"/><path d="M110 545L330 560" stroke="#e0262b" stroke-width="3"/><circle cx="330" cy="560" r="5" fill="#e0262b"/><path d="M110 635L350 632" stroke="#fff" stroke-width="7"/><path d="M110 635L350 632" stroke="#e0262b" stroke-width="3"/><circle cx="350" cy="632" r="5" fill="#e0262b"/><path d="M110 725L370 655" stroke="#fff" stroke-width="7"/><path d="M110 725L370 655" stroke="#d97706" stroke-width="3"/><circle cx="370" cy="655" r="5" fill="#d97706"/><path d="M110 815L275 750" stroke="#fff" stroke-width="7"/><path d="M110 815L275 750" stroke="#e0262b" stroke-width="3"/><circle cx="275" cy="750" r="5" fill="#e0262b"/><path d="M110 905L250 840" stroke="#fff" stroke-width="7"/><path d="M110 905L250 840" stroke="#e0262b" stroke-width="3"/><circle cx="250" cy="840" r="5" fill="#e0262b"/><path d="M110 995L235 905" stroke="#fff" stroke-width="7"/><path d="M110 995L235 905" stroke="#d97706" stroke-width="3"/><circle cx="235" cy="905" r="5" fill="#d97706"/><path d="M110 1085L312 960" stroke="#fff" stroke-width="7"/><path d="M110 1085L312 960" stroke="#d97706" stroke-width="3"/><circle cx="312" cy="960" r="5" fill="#d97706"/><path d="M800 185L650 265" stroke="#fff" stroke-width="7"/><path d="M800 185L650 265" stroke="#e0262b" stroke-width="3"/><circle cx="650" cy="265" r="5" fill="#e0262b"/><path d="M800 365L666 520" stroke="#fff" stroke-width="7"/><path d="M800 365L666 520" stroke="#d97706" stroke-width="3"/><circle cx="666" cy="520" r="5" fill="#d97706"/><path d="M800 455L450 650" stroke="#fff" stroke-width="7"/><path d="M800 455L450 650" stroke="#e0262b" stroke-width="3"/><circle cx="450" cy="650" r="5" fill="#e0262b"/><path d="M800 545L490 655" stroke="#fff" stroke-width="7"/><path d="M800 545L490 655" stroke="#e0262b" stroke-width="3"/><circle cx="490" cy="655" r="5" fill="#e0262b"/><path d="M800 635L650 735" stroke="#fff" stroke-width="7"/><path d="M800 635L650 735" stroke="#d97706" stroke-width="3"/><circle cx="650" cy="735" r="5" fill="#d97706"/><path d="M800 725L432 762" stroke="#fff" stroke-width="7"/><path d="M800 725L432 762" stroke="#d97706" stroke-width="3"/><circle cx="432" cy="762" r="5" fill="#d97706"/><path d="M800 815L440 800" stroke="#fff" stroke-width="7"/><path d="M800 815L440 800" stroke="#e0262b" stroke-width="3"/><circle cx="440" cy="800" r="5" fill="#e0262b"/><path d="M800 905L625 815" stroke="#fff" stroke-width="7"/><path d="M800 905L625 815" stroke="#e0262b" stroke-width="3"/><circle cx="625" cy="815" r="5" fill="#e0262b"/><path d="M800 995L580 925" stroke="#fff" stroke-width="7"/><path d="M800 995L580 925" stroke="#e0262b" stroke-width="3"/><circle cx="580" cy="925" r="5" fill="#e0262b"/><path d="M800 1085L605 945" stroke="#fff" stroke-width="7"/><path d="M800 1085L605 945" stroke="#d97706" stroke-width="3"/><circle cx="605" cy="945" r="5" fill="#d97706"/><path d="M300 845L330 905" stroke="#d97706" stroke-width="3"/><circle cx="300" cy="845" r="5" fill="#d97706"/><path d="M442 842L520 935" stroke="#d97706" stroke-width="3"/><circle cx="442" cy="842" r="5" fill="#d97706"/><g class="pn" data-part="caldera:25" tabindex="0" role="button" aria-label="Pieza 25"><circle cx="110" cy="95" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="95" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="104" text-anchor="middle" font-size="26" font-weight="700" fill="#111">25</text></g><g class="pn" data-part="caldera:03" tabindex="0" role="button" aria-label="Pieza 03"><circle cx="110" cy="185" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="185" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="194" text-anchor="middle" font-size="26" font-weight="700" fill="#111">03</text></g><g class="pn" data-part="caldera:07" tabindex="0" role="button" aria-label="Pieza 07"><circle cx="110" cy="275" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="275" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="284" text-anchor="middle" font-size="26" font-weight="700" fill="#111">07</text></g><g class="pn" data-part="caldera:33" tabindex="0" role="button" aria-label="Pieza 33"><circle cx="110" cy="365" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="365" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="374" text-anchor="middle" font-size="26" font-weight="700" fill="#111">33</text></g><g class="pn" data-part="caldera:18" tabindex="0" role="button" aria-label="Pieza 18"><circle cx="110" cy="455" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="455" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="110" y="464" text-anchor="middle" font-size="26" font-weight="700" fill="#111">18</text></g><g class="pn" data-part="caldera:04" tabindex="0" role="button" aria-label="Pieza 04"><circle cx="110" cy="545" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="545" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="554" text-anchor="middle" font-size="26" font-weight="700" fill="#111">04</text></g><g class="pn" data-part="caldera:11" tabindex="0" role="button" aria-label="Pieza 11"><circle cx="110" cy="635" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="635" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="644" text-anchor="middle" font-size="26" font-weight="700" fill="#111">11</text></g><g class="pn" data-part="caldera:12" tabindex="0" role="button" aria-label="Pieza 12"><circle cx="110" cy="725" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="725" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="110" y="734" text-anchor="middle" font-size="26" font-weight="700" fill="#111">12</text></g><g class="pn" data-part="caldera:30" tabindex="0" role="button" aria-label="Pieza 30"><circle cx="110" cy="815" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="815" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="824" text-anchor="middle" font-size="26" font-weight="700" fill="#111">30</text></g><g class="pn" data-part="caldera:28" tabindex="0" role="button" aria-label="Pieza 28"><circle cx="110" cy="905" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="905" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="110" y="914" text-anchor="middle" font-size="26" font-weight="700" fill="#111">28</text></g><g class="pn" data-part="caldera:26" tabindex="0" role="button" aria-label="Pieza 26"><circle cx="110" cy="995" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="995" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="110" y="1004" text-anchor="middle" font-size="26" font-weight="700" fill="#111">26</text></g><g class="pn" data-part="caldera:17" tabindex="0" role="button" aria-label="Pieza 17"><circle cx="110" cy="1085" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="110" cy="1085" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="110" y="1094" text-anchor="middle" font-size="26" font-weight="700" fill="#111">17</text></g><g class="pn" data-part="caldera:10" tabindex="0" role="button" aria-label="Pieza 10"><circle cx="800" cy="185" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="185" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="194" text-anchor="middle" font-size="26" font-weight="700" fill="#111">10</text></g><g class="pn" data-part="caldera:16" tabindex="0" role="button" aria-label="Pieza 16"><circle cx="800" cy="365" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="365" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="800" y="374" text-anchor="middle" font-size="26" font-weight="700" fill="#111">16</text></g><g class="pn" data-part="caldera:06" tabindex="0" role="button" aria-label="Pieza 06"><circle cx="800" cy="455" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="455" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="464" text-anchor="middle" font-size="26" font-weight="700" fill="#111">06</text></g><g class="pn" data-part="caldera:15" tabindex="0" role="button" aria-label="Pieza 15"><circle cx="800" cy="545" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="545" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="554" text-anchor="middle" font-size="26" font-weight="700" fill="#111">15</text></g><g class="pn" data-part="caldera:31" tabindex="0" role="button" aria-label="Pieza 31"><circle cx="800" cy="635" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="635" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="800" y="644" text-anchor="middle" font-size="26" font-weight="700" fill="#111">31</text></g><g class="pn" data-part="caldera:13" tabindex="0" role="button" aria-label="Pieza 13"><circle cx="800" cy="725" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="725" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="800" y="734" text-anchor="middle" font-size="26" font-weight="700" fill="#111">13</text></g><g class="pn" data-part="caldera:29" tabindex="0" role="button" aria-label="Pieza 29"><circle cx="800" cy="815" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="815" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="824" text-anchor="middle" font-size="26" font-weight="700" fill="#111">29</text></g><g class="pn" data-part="caldera:02" tabindex="0" role="button" aria-label="Pieza 02"><circle cx="800" cy="905" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="905" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="914" text-anchor="middle" font-size="26" font-weight="700" fill="#111">02</text></g><g class="pn" data-part="caldera:08" tabindex="0" role="button" aria-label="Pieza 08"><circle cx="800" cy="995" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="995" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="800" y="1004" text-anchor="middle" font-size="26" font-weight="700" fill="#111">08</text></g><g class="pn" data-part="caldera:14" tabindex="0" role="button" aria-label="Pieza 14"><circle cx="800" cy="1085" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="800" cy="1085" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="800" y="1094" text-anchor="middle" font-size="26" font-weight="700" fill="#111">14</text></g><g class="pn" data-part="caldera:27" tabindex="0" role="button" aria-label="Pieza 27"><circle cx="330" cy="905" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="330" cy="905" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="330" y="914" text-anchor="middle" font-size="26" font-weight="700" fill="#111">27</text></g><g class="pn" data-part="caldera:19" tabindex="0" role="button" aria-label="Pieza 19"><circle cx="520" cy="935" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="520" cy="935" r="30" fill="#fff" stroke="#d97706" stroke-width="5"/><text x="520" y="944" text-anchor="middle" font-size="26" font-weight="700" fill="#111">19</text></g><g class="pn" data-part="caldera:22" tabindex="0" role="button" aria-label="Pieza 22"><circle cx="298" cy="1110" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="298" cy="1110" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="298" y="1119" text-anchor="middle" font-size="26" font-weight="700" fill="#111">22</text></g><g class="pn" data-part="caldera:24" tabindex="0" role="button" aria-label="Pieza 24"><circle cx="374" cy="1110" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="374" cy="1110" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="374" y="1119" text-anchor="middle" font-size="26" font-weight="700" fill="#111">24</text></g><g class="pn" data-part="caldera:01" tabindex="0" role="button" aria-label="Pieza 01"><circle cx="448" cy="1110" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="448" cy="1110" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="448" y="1119" text-anchor="middle" font-size="26" font-weight="700" fill="#111">01</text></g><g class="pn" data-part="caldera:21" tabindex="0" role="button" aria-label="Pieza 21"><circle cx="529" cy="1110" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="529" cy="1110" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="529" y="1119" text-anchor="middle" font-size="26" font-weight="700" fill="#111">21</text></g><g class="pn" data-part="caldera:23" tabindex="0" role="button" aria-label="Pieza 23"><circle cx="610" cy="1110" r="40" fill="transparent" stroke="none" style="fill:transparent"/><circle cx="610" cy="1110" r="30" fill="#fff" stroke="#e0262b" stroke-width="5"/><text x="610" y="1119" text-anchor="middle" font-size="26" font-weight="700" fill="#111">23</text></g></svg></div>
 <p class="note" style="text-align:center">Imagen hecha con IA, orientativa: <b>no sigas en ella el recorrido de los tubos</b>. En naranja, piezas que no se distinguen bien. La 05, la 09 y la 20 están solo en la lista. <a href="img/caldera-partes.jpg" target="_blank" rel="noopener">Para las conexiones, mira la lámina</a>.</p>
 <p class="note" style="text-align:center">Toca un número del esquema (o de la lista) para ver la pieza.</p>
 <table style="margin-top:8px"><tbody>${L.map(([n,t,d])=>`<tr data-part="caldera:${n}" style="cursor:pointer"><td style="width:36px;vertical-align:top"><b style="display:inline-flex;width:28px;height:28px;border-radius:50%;border:2px solid var(--red);align-items:center;justify-content:center;font-size:calc(12px*var(--fs,1))">${n}</b></td><td><b>${t}.</b> <span class="muted">${d}</span></td></tr>`).join('')}</tbody></table>
 <h3 style="margin-top:14px">Tipos de caldera</h3><ul><li><b>Atmosférica (B11):</b> toma aire del local y tira por chimenea natural. Ya no se fabrica para calefacción.</li><li><b>Estanca de tiro forzado (C):</b> como la de la lámina; aire y humos por conducto propio, con extractor y presostato.</li><li><b>Baja temperatura:</b> admite retornos de 35–40 °C sin dañarse.</li><li><b>Condensación:</b> aprovecha el calor del vapor de los humos; rinde más cuanto más frío vuelve el agua. Necesita desagüe de condensados.</li></ul>`});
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

/* ---------- Distancias de instalación de un split (dibujo propio) ---------- */
(()=>{
const C='currentColor', A='#1F6FD1', Rr='#D23A2A';
const arr=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A}" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
const lab=(x,y,t,anchor='middle',col=A)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13" font-weight="700" fill="${col}">${t}</text>`;
const svgI=`<svg viewBox="0 0 360 330" width="100%" style="max-width:460px;display:block;margin:0 auto" role="img" aria-label="Distancias mínimas de la unidad interior">
<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${A}"/></marker></defs>
<line x1="20" y1="20" x2="340" y2="20" stroke="${C}" stroke-width="3"/><text x="330" y="14" text-anchor="end" font-size="12" fill="${C}">techo</text>
<line x1="20" y1="20" x2="20" y2="310" stroke="${C}" stroke-width="3"/><text x="26" y="300" font-size="12" fill="${C}">pared</text>
<line x1="20" y1="310" x2="340" y2="310" stroke="${C}" stroke-width="3"/><text x="330" y="326" text-anchor="end" font-size="12" fill="${C}">suelo</text>
<rect x="80" y="60" width="200" height="56" rx="12" fill="var(--card)" stroke="${C}" stroke-width="2"/><line x1="96" y1="104" x2="264" y2="104" stroke="${C}" stroke-width="2"/>
${arr(180,22,180,58)}${lab(196,44,'≥ 15 cm','start')}
${arr(22,88,78,88)}${lab(50,80,'≥ 15 cm')}
${arr(282,88,338,88)}${lab(310,80,'≥ 15 cm')}
${arr(180,118,180,308)}${lab(196,220,'≥ 1,8 m','start')}<text x="196" y="236" font-size="12" fill="${C}">(mejor 2–2,3 m)</text>
<path d="M120 122q40 40 100 60" stroke="${Rr}" stroke-width="2" fill="none" stroke-dasharray="5 4"/><text x="240" y="190" font-size="12" fill="${Rr}">impulsión: sin</text><text x="240" y="204" font-size="12" fill="${Rr}">obstáculos ~2 m</text>
</svg>`;
const svgE=`<svg viewBox="0 0 360 300" width="100%" style="max-width:460px;display:block;margin:0 auto" role="img" aria-label="Distancias mínimas de la unidad exterior vista desde arriba">
<defs><marker id="ah2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${A}"/></marker></defs>
<line x1="20" y1="30" x2="340" y2="30" stroke="${C}" stroke-width="3"/><text x="330" y="22" text-anchor="end" font-size="12" fill="${C}">pared (vista en planta)</text>
<rect x="110" y="70" width="140" height="70" rx="6" fill="var(--card)" stroke="${C}" stroke-width="2"/><circle cx="160" cy="105" r="24" fill="none" stroke="${C}" stroke-width="2"/><rect x="226" y="80" width="16" height="50" fill="none" stroke="${C}" stroke-width="1.5"/><text x="234" y="152" text-anchor="middle" font-size="11" fill="${C}">conexiones</text>
${arr(180,32,180,68).replace(/#ah/g,'#ah2')}${lab(194,54,'≥ 15–30 cm','start')}
${arr(40,105,108,105).replace(/#ah/g,'#ah2')}${lab(72,96,'≥ 15–30')}
${arr(252,105,330,105).replace(/#ah/g,'#ah2')}${lab(292,96,'≥ 30 cm')}
${arr(160,142,160,270).replace(/#ah/g,'#ah2')}${lab(174,206,'≥ 50 cm','start')}<text x="174" y="222" font-size="12" fill="${C}">(mejor 1 m o más)</text>
<path d="M140 150q20 50 0 100M180 150q20 50 0 100" stroke="${Rr}" stroke-width="2" fill="none" stroke-dasharray="5 4"/><text x="40" y="280" font-size="12" fill="${Rr}">salida de aire caliente</text>
</svg>`;
window.CONSULTA.push({id:'distancias',t:'Distancias de instalación del split',sub:'Unidad interior y exterior, de un vistazo',fuente:'Valores típicos de manuales de fabricantes (Daikin, LG, Mitsubishi, Samsung…). Cada modelo trae los suyos: mandan siempre los del manual.',html:`
<h3>Unidad interior</h3>${svgI}
<table style="margin-top:8px"><tbody>
<tr><td>Al techo</td><td class="r"><b>≥ 15 cm</b> (algunos 5–12)</td></tr><tr><td>A cada pared lateral</td><td class="r"><b>≥ 15 cm</b></td></tr>
<tr><td>Al suelo</td><td class="r"><b>≥ 1,8 m</b>; lo normal, 2–2,3 m</td></tr><tr><td>Delante (salida de aire)</td><td class="r">Sin obstáculos; ~2 m</td></tr></tbody></table>
<ul><li>Pared firme, nivelada; placa de montaje a nivel o con una ligera caída hacia el desagüe.</li><li>No encima de fuentes de calor, ni con el aire directo sobre camas o sofás.</li><li>R32 o R290: comprueba la superficie mínima del local (calculadora «Carga máx. local»).</li></ul>
<h3 style="margin-top:14px">Unidad exterior</h3>${svgE}
<table style="margin-top:8px"><tbody>
<tr><td>Detrás (aspiración)</td><td class="r"><b>≥ 15–30 cm</b></td></tr><tr><td>Lateral sin conexiones</td><td class="r"><b>≥ 15–30 cm</b></td></tr>
<tr><td>Lateral de conexiones</td><td class="r"><b>≥ 30 cm</b> (servicio)</td></tr><tr><td>Delante (descarga)</td><td class="r"><b>≥ 50 cm</b>; mejor 1 m o más</td></tr><tr><td>Encima</td><td class="r"><b>≥ 30–60 cm</b> si hay techo</td></tr></tbody></table>
<ul><li>Levantada 10–15 cm del suelo (agua, nieve, suciedad) y sobre antivibradores.</li><li>Que no recircule su propio aire caliente ni lo eche a una ventana o a la calle a menos de 2 m de altura (ordenanzas municipales).</li><li>En bomba de calor, prevé por dónde va el agua del desescarche.</li><li>En fachada: sujeción calculada para el peso y, a menudo, permiso de la comunidad o del ayuntamiento.</li></ul>`});
})();

window.CONSULTA.push({id:'aislamiento',t:'Aislamiento de tuberías (RITE)',sub:'Qué tabla es para el split y cuál para el agua',fuente:'RITE IT 1.2.4.2.1 (versión consolidada), procedimiento simplificado. Espesores para λ = 0,040 W/m·K a 10 °C.',html:`
<div class="alert w" style="color:var(--ink)"><b>Para splits y VRF (tubo de refrigerante) vale solo la tabla 1.2.4.2.5.</b> Las tablas 1.2.4.2.1 a 1.2.4.2.4 y la de ACS son para tuberías de agua (calefacción, agua fría, ACS).</div>
<h3>Tabla 1.2.4.2.5 · Circuitos frigoríficos de climatización</h3>
<table><thead><tr><th>Diámetro exterior del tubo</th><th class="r">Interior</th><th class="r">Exterior</th></tr></thead><tbody>
<tr><td>D ≤ 13 mm (1/4", 3/8", 1/2")</td><td class="r">10</td><td class="r">15</td></tr>
<tr><td>13 &lt; D &lt; 26 mm (5/8", 3/4", 7/8")</td><td class="r">15</td><td class="r">20</td></tr>
<tr><td>26 &lt; D &lt; 35 mm (1 1/8", 1 3/8")</td><td class="r">20</td><td class="r">25</td></tr>
<tr><td>35 &lt; D &lt; 90 mm</td><td class="r">30</td><td class="r">40</td></tr><tr><td>D &gt; 90 mm</td><td class="r">40</td><td class="r">50</td></tr></tbody></table>
<ul><li>No incluye el frío industrial.</li><li>Recorrido exterior de más de 25 m: espesor comercial inmediatamente superior, como mínimo +5 mm.</li>
<li>En conexiones de equipos de refrigeración domésticos, espacios reducidos de curvas y juntas: se permite reducir 10 mm.</li>
<li>Con un aislante mejor que 0,040 (PEX, elastomérico…) el espesor se corrige con la fórmula del RITE (calculadora «Coquilla»).</li></ul>
<h3 style="margin-top:14px">Tubo preaislado de fábrica</h3>
<p>El RITE dice que los equipos y tuberías aislados de fábrica cumplen <b>su normativa específica o la que determine el fabricante</b> (apartado 3), pero también que el espesor mínimo nunca puede ser menor que el de las tablas (apartado 7). Por eso los fabricantes declaran que cumplen aunque, recalculado con las tablas, no siempre llegue. Ejemplo con Halcosol (PEX 9 mm, λ ≈ 0,0365 a 10 °C): llega en interior hasta 1/2" (pide 8,5–8,7 mm); en exterior y desde 5/8" no llega.</p>
<h3 style="margin-top:14px">Reglas generales</h3><ul>
<li>Se aíslan las tuberías con fluido más frío que el ambiente y las de más de 40 °C que pasan por locales no calefactados (pasillos, patinillos, falsos techos, garajes, salas de máquinas…).</li>
<li>En el exterior, acabado protegido contra la intemperie y juntas que no dejen pasar la lluvia.</li>
<li>Barrera de vapor contra condensaciones intersticiales: resistencia mayor que 50 MPa·m²·s/g.</li>
<li>Instalaciones de más de 70 kW: procedimiento alternativo (cálculo según UNE-EN ISO 12241), nunca por debajo de las tablas.</li>
<li>Agua: pérdidas totales de la red no mayores del 4 % de la potencia transportada.</li>
<li>Tuberías de agua de hasta 25 mm y menos de 10 m hasta la unidad terminal, empotradas o en canaleta interior: 10 mm, sin que haya condensaciones.</li></ul>
<h3 style="margin-top:14px">Tuberías de agua (mm)</h3>
<table><thead><tr><th>Ø exterior</th><th class="r">Frío int. (0–10 °C)</th><th class="r">Frío ext.</th><th class="r">Calor int. (40–60 °C)</th><th class="r">Calor ext.</th><th class="r">ACS int./ext.</th></tr></thead><tbody>
<tr><td>≤ 35</td><td class="r">25</td><td class="r">45</td><td class="r">25</td><td class="r">35</td><td class="r">30 / 40</td></tr>
<tr><td>35–60</td><td class="r">30</td><td class="r">50</td><td class="r">30</td><td class="r">40</td><td class="r">35 / 45</td></tr>
<tr><td>60–90</td><td class="r">30</td><td class="r">50</td><td class="r">30</td><td class="r">40</td><td class="r">35 / 45</td></tr>
<tr><td>90–140</td><td class="r">40</td><td class="r">60</td><td class="r">30</td><td class="r">40</td><td class="r">45 / 55</td></tr>
<tr><td>&gt; 140</td><td class="r">40</td><td class="r">60</td><td class="r">35</td><td class="r">45</td><td class="r">45 / 55</td></tr></tbody></table>
<p class="note">Otras temperaturas del agua: calculadora «Coquilla».</p>`});
