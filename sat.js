/* Teléfonos de soporte técnico. e: ok = confirmado en la web de la marca · rev = sin confirmar del todo. Revisado el 8-12-2026 */
(()=>{
const {V,h}=window.__APP; const A=()=>window.__APP.app(); const {esc,back}=h;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ\s\-_.]/g,'');
// [marca, [[número, para qué]], whatsapp [número, qué es], horario, estado, nota, búsqueda extra]
const D=[
['Airzone',[['900400445','Soporte']],['656821669','El de tu lista, sin confirmar'],'L-V, mañana y tarde','ok','Airzone atiende por WhatsApp; también se abre desde su app.'],
['Ariston',[['934921005','Atención al cliente']],null,'','rev','Sale en respuestas de la marca a clientes. Sin línea de instaladores encontrada.','wolf'],
['Baxi',[['918872896','Dudas técnicas, profesional'],['900800855','Posventa, profesional'],['900060107','Servicio oficial']],null,'','ok',''],
['Daikin',[['900800867','Soporte, profesional']],['605708934','Técnicos por chat'],'','ok','El 911 792 541 de tu lista no aparece en su web.'],
['Ferroli',[['916612304','Soporte, profesional'],['914879325','Servicio técnico']],null,'','ok','Sustituyen al 902 481 010. Cointra es del mismo grupo.','cointra'],
['Fujitsu, Daitsu, General e Hiyasu',[['932998331','Eurofred, asistencia']],null,'L-V 9-18 h','ok','','eurofred fuji electric'],
['Giatsu y HTW',[['933904220','Opción 1: SAT']],['631021917','SAT por chat'],'L-J 8-17 h · V 8-14:30','ok','','gia group'],
['Gree',[['931820238','Asistencia técnica']],null,'','ok',''],
['Haier',[['911530430','Aire acondicionado']],['930476000','Atención general, no es solo de aire'],'L-J 9-14 y 15:30-17:30 · V 9-14','ok','Sustituye al 902 509 123. No he encontrado su bot de Telegram para España.'],
['Hisense',[['960468888','Servicio técnico']],null,'','ok',''],
['Hitachi',[['900844480','Asistencia técnica']],null,'','rev','Sale en su tarifa de 2022. Ahora es del grupo Bosch.'],
['Junkers Bosch',[['902410014','Soporte, profesional'],['911759092','Averías']],null,'','ok','El 902 tiene coste.'],
['LG',[['902222332','Centro de Atención al Profesional'],['963050500','Atención general']],null,'963: L-V 9-18 h','ok','El 902 tiene coste. Correo: captecnico@lge.com'],
['Mitsubishi Electric',[['900266745','Profesional: asistencia y recambios'],['900266747','Usuarios']],['649259253','Bot técnico 24 h: averías, carga, tubería y cable'],'L-J 8:30-18 · V 8-14','ok','','ecodan'],
['Mitsubishi Heavy Industries',[['912039310','Soporte técnico (Lumelco)'],['912039300','Centralita']],null,'','ok','El de tu lista es la centralita; este es el directo.','lumelco mhi'],
['Mundoclima',[['936525357','SAT']],null,'','rev','Número de 2023.','salvador escoda'],
['MYSAir',[['966744473','Oficina (publicado en su web)']],['673796768','WhatsApp de su web'],'','ok','Zonificación por conductos (centralitas, termostatos, pasarelas CTOTAL). Ojo: el 673 796 788 que teníamos no coincide con el WhatsApp de su web (673 796 768). Correo: mysair@mysair.es','zonificacion myair mysair'],
['Panasonic',[['931003979','Profesional']],null,'9-18 h','rev','Sale en su web, pero la copia es antigua.'],
['Samsung',[['911750015','Soporte técnico'],['902027471','Instaladores']],null,'911: L-V 8-18 h','ok','El 902 de instaladores no está en su web actual y tiene coste.'],
['Saunier Duval',[['912875875','Profesional'],['910779911','Servicio técnico']],['661258012','Atención al cliente'],'','ok',''],
['Toshiba',[['912172300','Asistencia técnica']],null,'','rev','Confirmado en un directorio de 2026, no en su web.'],
['Vaillant',[['910771111','Profesional (Vaillant Contigo)'],['910778877','Atención al cliente']],['661257609','Atención al cliente'],'','rev','El número de profesional es de una noticia antigua.'],
];
const f=n=>n.replace(/(\d{3})(\d{3})(\d{3})/,'$1 $2 $3');
V.sat=()=>{ const app=A(); let wa=false;
  app.innerHTML=`<div class="top">${back('#consulta')}<h1 style="font-size:calc(26px*var(--fs,1))">Teléfonos SAT</h1></div><input id="q" type="search" placeholder="Marca" aria-label="Buscar marca"><div class="chips"><button class="chip" id="w" aria-pressed="false">Solo con WhatsApp</button></div><div id="l"></div><p class="note">Revisado el 8 de diciembre de 2026. ✓ confirmado en la web de la marca o en un documento suyo · ? sin confirmar del todo.</p>`;
  const st='display:flex;box-sizing:border-box;width:100%;align-items:center;justify-content:space-between;gap:10px;min-height:50px;padding:6px 12px;margin-top:8px;border-radius:12px;text-decoration:none;color:var(--ink);border:1px solid var(--line)';
  const draw=()=>{ const q=norm(app.querySelector('#q').value); const F=D.filter(d=>(!wa||d[2])&&norm(d[0]+(d[6]||'')).includes(q)); app.querySelector('#w').setAttribute('aria-pressed',wa);
    app.querySelector('#l').innerHTML=F.map(([m,t,w,hr,e,n])=>`<div class="card"><h3 style="margin:0">${esc(m)} <span class="small muted" title="${e==='ok'?'Confirmado':'Sin confirmar'}">${e==='ok'?'✓':'?'}</span></h3>${hr?`<div class="small muted">${hr}</div>`:''}${t.map(([x,d])=>`<a href="tel:+34${x}" style="${st}"><span class="small" style="flex:1;min-width:0;white-space:normal">${d}</span><b style="white-space:nowrap;flex:none">${f(x)}</b></a>`).join('')}${w?`<a href="https://wa.me/34${w[0]}" target="_blank" rel="noopener" style="${st};border-color:#2E9E5B"><span class="small" style="flex:1;min-width:0;white-space:normal"><b style="color:#2E9E5B">WhatsApp</b> · ${w[1]}</span><b style="white-space:nowrap;flex:none">${f(w[0])}</b></a>`:''}${n?`<p class="note" style="margin:8px 0 0">${n}</p>`:''}</div>`).join('')||'<p class="muted">No hay ninguna marca con ese nombre.</p>'; };
  app.querySelector('#q').addEventListener('input',draw); app.querySelector('#w').addEventListener('click',()=>{wa=!wa;draw();}); draw(); };
})();
