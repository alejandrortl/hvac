/* MYSAir (zonificación por conductos): software, documentación oficial y datos de montaje.
   Enlaces sacados de mysair.es (9-12-2026). Datos de montaje: Manual instalador MS201V-V4 y
   Manual instalador termostato ARTE/VESTA (MS28/30). */
(()=>{
const G=id=>'https://drive.google.com/open?id='+id;
const L=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const BTN=(u,t,s)=>`<a class="xbtn" href="${u}" target="_blank" rel="noopener"><span style="flex:1"><b>${t}</b><span class="small muted" style="display:block;font-weight:400">${s}</span></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a>`;
// [producto, qué es, [[tipo, nombre, id]]]
const P=[
['MS201V-V4','Central de 7 zonas (motores 12 V)',[['Manual instalador','',"162w00uGnGoBLMvf-FzrtahcdU326cG9f"],['Esquema de conexión','',"17HNvlXcZsxByWfm2mmeLB80nzq1yPUKK"],['Ficha técnica','',"1meuibpvCO7HUDIb4NXlUXbtWMBpnJ73e"]]],
['MS104Z','Ampliación a 14 zonas',[['Manual instalador','',"1pMb4OejnFVnpey_cZpIC7-EI6mJakhd5"],['Ficha técnica','',"1ndoKWqnA6r1-Oom1Vemzm9k5lWxT0kLg"]]],
['CHR','Central de radiante / refrescante (salidas 230 V)',[['Manual instalador','',"1FXQ7J71NR9HiiN_YE6pqRJOqhO1TRl6z"],['Ficha técnica','',"1h2o_VGBiQOQdJXBYeRXeXeCw_lA2NyJN"]]],
['CTOTAL DX','Pasarela con la máquina (expansión directa y VRF)',[['Ficha técnica','',"1IEFbybCsADeb95qbUavfD03ZspUGuhyi"]]],
['CTOTAL FANCOIL','Pasarela para fancoil',[['Manual','3 velocidades',"1PORlvIg1_2vT1wUQE-O3SJ-pRzU03R_c"],['Manual','0-10 V',"18Bnaj97Xg0Jg81ebenIY3a4xrGsCDYQ-"]]],
['Termostatos ARTE y VESTA','Táctiles 3,5" y 4"',[['Manual instalador','',"11mNgO3-0qQLnEmzSHYM_zhQajfQBh_dU"],['Manual usuario','',"1UtTz4y_eL-SVAQC2K8ptVBfuPsBMQDyU"],['Ficha VESTA','',"1qvSQAtUyxc9DXMht_Q_Xlz5GWWoviNGF"],['Ficha ARTE','',"1AH7Dymu9nCjIozQf4rTZhH0MClsYoaSC"]]],
['Termostato ROMA','',[['Manual instalador','',"1c4dVyZEdE2OW9hg7nns2U13Tic4X5vUc"],['Manual usuario','',"1XzIDNX6s0Eps_CGYWQqNPE4t-9tMHQza"],['Ficha técnica','',"1FVfM9_M9Ga5CiyzTTAZeomPMjfe-RnDJ"]]],
['Termostato NEO','',[['Manual instalador','',"10hj5zJa-ceuITNvC0p9nARjRLjSRs_b2"],['Manual usuario','',"1qDPAk3kkOSkF5jAJ-V7Z_zdYIZjSOeri"]]],
['EASYLINK','Pasarela wifi con la máquina',[['Ficha técnica','',"1Or4pvxFCkmNQis_G7dEZ2onXQ-ZtKs9e"]]],
['Módulos wifi y radio','Control desde la app y termostatos radio',[['Manual','Wifi',"1f2VdFXBGWQzaiLrts5r29a2sWGln7PTI"],['Manual','Radio / wifi y radio',"17Pb3FoW_WgcQNXq_DMV5khyw8hVn6eXC"]]],
['Módulo Ethernet','',[['Manual','',"1J7RDV_SaeoCym7n_LCyFBVE8pl-2uXof"]]],
['Módulo KNX (MS-KNX)','',[['Ficha técnica','',"1QsvpU5MZWUK1oSjqbiUNdoXEyZRe-NGy"]]],
['AIRKIT','Plenum motorizado con central y CTOTAL',[['Ficha técnica','',"1SwbHBuePRpeVuzHGXG1sXWNYXrpbbkb9"]]],
['MS-KIT','Cuadro premontado',[['Ficha técnica','',"19K9DyZ-7A-i_Tf-W3LWcYAuG1unc8oDC"]]],
['Recuperador de calor (VMC)','',[['Ficha técnica','',"1CJ8eeNAHKrvjkCqYqxpbEQrz_RXf_v1g"],['Certificado de conformidad','',"1KbvGX7zjEY6Rkt_IHAdl16q1lviwjVdl"]]]];
const SW=[['SW1','Zona 7 (salida M7) como by-pass','Zona 7 como rejilla o compuerta'],
['SW2','Envía a la pasarela la consigna +3 °C en calor / −3 °C en frío','Envía la consigna más alta de los termostatos en marcha'],
['SW3','Frío: relé FRÍO · Calor: relé CALOR','Frío: relé FRÍO · Calor: relés FRÍO y CALOR'],
['SW4','4 velocidades de ventilación (si la CTOTAL lo admite y la velocidad está en automático)','3 velocidades'],
['SW5','En calor, retardo de 2 min en el cierre de la última zona','Retardo de 8 s'],
['SW6','Suma o resta a la consigna el diferencial consigna-ambiente (zona con más demanda)','Envía la consigna más desfavorable de las zonas activas'],
['SW7','Modo fancoil: una CTOTAL por zona, hasta 14','Central de zonas con elementos motorizados'],
['SW8','Comunicación con pasarela KNX (desactiva radio/wifi)','Comunicación con módulo radio/wifi']];
const html=`
<h3>Software (enlace directo)</h3>
<div class="xlist">${BTN('https://www.mysdraw.es/','MYS Draw 2.0','Diseño y cálculo de instalaciones por conductos: difusión, potencia, máquina e informe en PDF')}
${BTN('https://mysair.es/software/mys-solver','MYS Solver 2.0','Dimensionamiento y cálculo de instalaciones de climatización')}
${BTN('https://mysair.es/software','Cálculo de difusión','Rejilla o difusor según caudal y velocidad')}
${BTN('https://mysair.es/compatibilidad','Compatibilidad de pasarelas CTOTAL','¿Mi máquina es compatible?')}</div>
<p class="small muted">Se abren en el navegador y necesitan conexión. MYS Draw puede pedir registro.</p>

<h3 style="margin-top:14px">Documentación general</h3>
<div class="xlist">${BTN(G('1yHKEhqTKS2LVUKWRv0VlDlVsMWfzlw83'),'Esquemas CAD de conexión','Carpeta con los esquemas en .dwg y .pdf')}
${BTN(G('1VAqry5K0-GGS0JTc8gJ3efsG31uyEZEe'),'Catálogo general 2026','Zonas, difusión y VMC')}
${BTN(G('1MamAWGvyazEI9n4i6WoywZCcIXNkCRWq'),'Tarifa de precios','')}</div>

<h3 style="margin-top:14px">Manuales y esquemas por producto</h3>
<table><tbody>${P.map(([n,d,docs])=>`<tr><td style="vertical-align:top"><b>${n}</b>${d?`<br><span class="small muted">${d}</span>`:''}</td><td>${docs.map(([t,s,id])=>L(G(id),t+(s?' ('+s+')':''))).join('<br>')}</td></tr>`).join('')}</tbody></table>

<h3 style="margin-top:14px">Montaje de la central MS201V-V4</h3>
<ul>
<li><b>Alimentación:</b> 220–240 V CA, 50 Hz. Va en carril DIN. Funciona de 0 a 52 °C.</li>
<li><b>Salidas de zona:</b> M1 a M7, motores de 12 V CC y hasta 1 A cada una. Hasta 2 motores por salida. M8 es la entrada de alarma.</li>
<li><b>Cable de motores:</b> cable paralelo. Con 1 motor por zona, 2 × 0,75–1 mm²; con 2 motores, 2 × 1 mm². Polaridad: <b>+ rojo</b>, <b>− negro</b> (M1 = zona 1, M2 = zona 2…).</li>
<li><b>Termostatos cableados:</b> en paralelo en el conector de termostatos (TM). Cable <b>apantallado de 3 × 0,25 mm²</b> (CB3025BUS): <b>D blanco</b> (datos), <b>+ rojo</b>, <b>− negro</b>. Hasta unos 50 m. Otra sección no es compatible.</li>
<li>Si la central alimenta termostatos ARTE, el primer tramo (máx. 30 cm, de la central al empalme) mejor en + y − de 0,5 a 1 mm², para que no caiga la tensión.</li>
<li>Los termostatos también pueden ir con fuente externa de 5 V (FM430), a más de 50 cm de la central.</li>
<li>Los termostatos radio solo van con la central MS201V con módulo de radio (MS108RF / MS208RF o MS110WR / MS210WR).</li></ul>
<div class="alert w small" style="color:#12161C"><b>Importante:</b> el cable de los termostatos y del bus <b>no puede ir por la misma canalización</b> que ningún otro cable, y nunca junto a 230 V.</div>
<p><b>Termostato:</b> a 1,5 m del suelo, lejos de fuentes de calor y de corrientes de aire.</p>

<h3 style="margin-top:14px">Microinterruptores de la central (J16)</h3>
<p class="small">Cámbialos <b>sin alimentación</b>. De fábrica, todos en OFF.</p>
<table><thead><tr><th></th><th>ON</th><th>OFF (fábrica)</th></tr></thead><tbody>${SW.map(([a,b,c])=>`<tr><td><b>${a}</b></td><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table>

<h3 style="margin-top:14px">Funciones útiles para averías</h3>
<ul>
<li><b>Alarma de la central (M8):</b> viene desactivada; se activa cortando la pista «ALARMA» de la placa. Trabaja normalmente cerrada: si se abre el contacto de M8, cierra todas las zonas y para la máquina, aunque los termostatos sigan encendidos. Al cerrarse, sigue como estaba.</li>
<li><b>Alarma del termostato ARTE/VESTA (conector J3):</b> se pide activada de fábrica. Normalmente cerrada, sirve para un contacto de ventana: al abrirse, apaga la zona. Con firmware anterior a la v4.14 hay que encender la zona a mano después.</li>
<li><b>Reset de fábrica de la central desde un termostato:</b> Menú instalador → contraseña <b>Resetc</b> (respeta mayúsculas). Necesita termostato v4.25 o superior y central con firmware v61 o superior. Solo termostatos cableados.</li>
<li><b>Parada total:</b> desde la v4.18 ya no se hace con el botón ON/OFF, sino en Menú instalador: <b>Stop1</b> la activa y <b>Stop0</b> la desactiva. Desde la v4.21 viene activada de fábrica.</li></ul>

<h3 style="margin-top:14px">Si algo no funciona: qué mirar</h3>
<table><thead><tr><th>Síntoma</th><th>Mira primero</th></tr></thead><tbody>
<tr><td>Una zona no abre o no cierra</td><td>Polaridad del motor (+ rojo, − negro), cable y borne de esa salida, más de 2 motores en la salida, SW1 si es la zona 7.</td></tr>
<tr><td>Un termostato no comunica o se apaga</td><td>Cable apantallado de 3 × 0,25 mm², D/+/− bien puestos, longitud, canalización compartida con 230 V, tensión en el primer tramo.</td></tr>
<tr><td>Todas las zonas cerradas y la máquina parada</td><td>Alarma activada con el contacto de M8 abierto. Parada total activada.</td></tr>
<tr><td>La máquina no recibe la orden o la consigna</td><td>Compatibilidad de la CTOTAL con esa máquina, conexión de la pasarela, SW2, SW4 y SW6.</td></tr>
<tr><td>Modo frío/calor raro con relés</td><td>SW3 y el cableado de los relés de frío y calor.</td></tr></tbody></table>
<p class="small muted">MYSAir no publica en sus manuales una tabla de códigos de error. Para averías raras, su soporte técnico (está en Teléfonos SAT).</p>`;
const f={id:'mysair',t:'MYSAir: zonificación por conductos',sub:'MYS Draw, manuales, esquemas, cableado y microinterruptores',fuente:'mysair.es (software y documentación, 9-12-2026) · Manual instalador MS201V-V4 · Manual instalador termostato ARTE/VESTA (MS28/30). Los enlaces llevan a la documentación oficial en Google Drive.',html};
const i=window.CONSULTA.findIndex(c=>c.id==='veloc');
window.CONSULTA.splice(i<0?window.CONSULTA.length:i+1,0,f);
})();
