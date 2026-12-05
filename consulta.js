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
{id:'docs',t:'Documentación RITE por potencia',sub:'Qué hace falta para legalizar',fuente:'RITE art. 15 y 26 · IT 3.3',html:`
<table><thead><tr><th>Potencia térmica (calor o frío)</th><th>Documento</th><th>Lo firma</th></tr></thead><tbody>
<tr><td>Menos de 5 kW</td><td>Ninguno</td><td>—</td></tr>
<tr><td>De 5 a 70 kW</td><td>Memoria técnica</td><td>Instalador habilitado o técnico</td></tr>
<tr><td>Más de 70 kW</td><td>Proyecto</td><td>Técnico titulado</td></tr>
</tbody></table>
<p class="note">La potencia que cuenta es la suma de los generadores de la instalación. Para registrarla en la Comunitat Valenciana: memoria o proyecto, certificado de la instalación y registro en la sede de la Generalitat (se prepararán desde la app en la fase 3).</p>`},
{id:'mant',t:'Mantenimiento: periodicidad',sub:'RITE, tabla 3.1',fuente:'RITE IT 3.3 (redacción del RD 178/2021)',html:`
<table><thead><tr><th>Aire acondicionado</th><th>Viviendas</th><th>Otros usos</th></tr></thead><tbody>
<tr><td>Hasta 12 kW</td><td>4 años</td><td>2 años</td></tr>
<tr><td>De 12 a 70 kW</td><td>2 años</td><td>Anual</td></tr>
<tr><td>Más de 70 kW</td><td>Mensual</td><td>Mensual</td></tr>
</tbody></table>
<p class="note">Lo hace una empresa mantenedora habilitada, que emite el certificado de mantenimiento (en la Comunitat Valenciana, modelo oficial). Estanqueidad y niveles de refrigerante y aceite: cada temporada hasta 70 kW, cada mes por encima. Inspección de eficiencia del aire acondicionado de más de 70 kW: periódica por organismo de control.</p>`},
{id:'aire',t:'Calidad del aire y aire recirculado',sub:'Categorías IDA, caudal por persona, recirculación',fuente:'RITE IT 1.1.4.2. En viviendas manda el CTE DB HS 3.',html:`
<table><thead><tr><th>Categoría</th><th>Ejemplos</th><th class="r">l/s por persona</th></tr></thead><tbody>
<tr><td>IDA 1 · óptima</td><td>Hospitales, clínicas, guarderías</td><td class="r">20</td></tr>
<tr><td>IDA 2 · buena</td><td>Oficinas, aulas, residencias, museos, salas de lectura</td><td class="r">12,5</td></tr>
<tr><td>IDA 3 · media</td><td>Comercios, cines, restaurantes, cafeterías, hoteles, gimnasios</td><td class="r">8</td></tr>
<tr><td>IDA 4 · baja</td><td>Calidad baja: el RITE no la asigna a ningún uso</td><td class="r">5</td></tr>
</tbody></table>
<h3 style="margin-top:14px">¿Se puede recircular?</h3>
<table><thead><tr><th>Aire extraído</th><th>Qué se puede hacer con él</th></tr></thead><tbody>
<tr><td>AE 1 · poco contaminado (oficinas, aulas, comercios)</td><td>Se puede <b>recircular</b> a los locales</td></tr>
<tr><td>AE 2 · moderado (restaurantes, vestuarios, almacenes)</td><td>Solo como aire de <b>transferencia</b> a aseos, servicios o garajes</td></tr>
<tr><td>AE 3 · alto (aseos, cocinas, laboratorios, cuartos de basura)</td><td>Ni recircular ni transferir: <b>expulsar</b></td></tr>
<tr><td>AE 4 · muy alto (humos, gases nocivos)</td><td>Ni recircular ni transferir: <b>expulsar</b></td></tr>
</tbody></table>
<p class="note">Recuperación de calor obligatoria si el aire expulsado por medios mecánicos supera 0,5 m³/s (1.800 m³/h). 1 l/s = 3,6 m³/h.</p>`},
{id:'confort',t:'Temperatura, humedad y velocidad del aire',sub:'Condiciones de bienestar',fuente:'RITE IT 1.1.4.1 · RD 1826/2009 para limitaciones en edificios públicos y comerciales',html:`
<table><thead><tr><th>Estación</th><th>Temperatura operativa</th><th>Humedad relativa</th></tr></thead><tbody>
<tr><td>Verano</td><td>23–25 °C</td><td>45–60 %</td></tr>
<tr><td>Invierno</td><td>21–23 °C</td><td>40–50 %</td></tr>
</tbody></table>
<p>Velocidad media del aire en la zona ocupada (temperatura del aire t entre 20 y 27 °C):</p>
<table><tbody><tr><td>Difusión por mezcla</td><td><b>V = t/100 − 0,07</b> m/s</td></tr><tr><td>Difusión por desplazamiento</td><td><b>V = t/100 − 0,10</b> m/s</td></tr></tbody></table>
<p class="note">Ej.: a 24 °C por mezcla, 0,17 m/s como máximo. En recintos públicos y comerciales (RD 1826/2009): calefacción no más de 21 °C, refrigeración no menos de 26 °C.</p>`},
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
