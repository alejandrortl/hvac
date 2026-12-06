/* Calculadoras de cálculo de instalaciones (cargas, bombas, vasos, sala frigorífica).
   Fuente principal: Curso de Instalador de Calefacción, Climatización y ACS (CONAIF, 19.ª ed.), RITE, UNE 100155, RSIF IF-07. */
(()=>{
const {V,app:_a}=window.__APP;
const A=()=>window.__APP.app();
const H=window.__APP.h;
const W2=(w)=>{ const U=H.U(); if(U.pot==='kcal') return H.fmt(w*0.86,0)+' kcal/h'; if(U.pot==='btu') return H.fmt(w*3.412,0)+' BTU/h'; return H.fmt(w/1000,2)+' kW'; };
H.W2=W2;

/* ---------- Cargas de calefacción ---------- */
const TIPOS={
 me:['Muro exterior',1.4,true], ve:['Ventana / puerta acristalada',3.2,true], pe:['Puerta exterior',2.5,true],
 md:['Medianería o pared a local sin calefacción',1.3,false], ta:['Tabique a local sin calefacción',2.0,false],
 su:['Suelo sobre local sin calefacción',1.2,false], te:['Techo bajo cubierta o local sin calefacción',1.4,false]
};
const UPRE={me:[['Ladrillo sin aislar (antes de 1980)',1.4],['Con algo de aislamiento (1980–2006)',0.8],['Según CTE actual',0.4]],
 ve:[['Vidrio sencillo, marco metálico',5.7],['Doble vidrio, aluminio sin rotura de puente',4.0],['Doble vidrio, aluminio con rotura',3.2],['Doble vidrio, PVC',2.7],['Bajo emisivo, PVC',1.8]],
 pe:[['Madera maciza',2.5],['Metálica sin aislar',5.0]],
 md:[['Medianería',1.3]],ta:[['Tabique interior',2.0]],su:[['Forjado sin aislar',1.2],['Forjado aislado',0.5]],te:[['Forjado sin aislar',1.4],['Con aislamiento',0.5]]};
const ORI={N:1.10,NE:1.05,E:1.05,SE:1.00,S:1.00,SO:1.00,O:1.05,NO:1.05};
V['calc-cargas']=()=>{
  const st=H.store.get('cargas',{nombre:'Salón',ti:21,te:0,tnc:8,c2:'1.05',ven:'',ren:'',vol:'',filas:[{t:'me',s:'',u:1.4,o:'N'},{t:'ve',s:'',u:3.2,o:'N'}],locales:[]});
  const save=()=>H.store.set('cargas',st);
  const draw=()=>{
   A().innerHTML=`<div class="top">${H.back()}<h1>Cargas de calefacción</h1></div>
   <div class="card"><label class="f" for="nom">Local</label><input id="nom" value="${H.esc(st.nombre)}">
   <div class="grid2"><div><label class="f" for="ti">Interior (°C)</label><input id="ti" inputmode="decimal" value="${st.ti}"></div><div><label class="f" for="te">Exterior de cálculo (°C)</label><input id="te" inputmode="decimal" value="${st.te}"></div></div>
   <label class="f" for="tnc">Locales sin calefacción contiguos (°C)</label><input id="tnc" inputmode="decimal" value="${st.tnc}">
   <label class="f">Uso</label>${H.seg('c2',[['1.10','Con parada nocturna'],['1.05','Con reducción nocturna'],['1.00','Continuo']],st.c2)}</div>
   <div class="sec-t">Cerramientos</div><div id="filas">${st.filas.map((f,i)=>`
    <div class="card" data-i="${i}"><div style="display:flex;gap:8px;align-items:center"><select data-k="t" style="flex:1">${Object.entries(TIPOS).map(([k,v])=>`<option value="${k}" ${k===f.t?'selected':''}>${v[0]}</option>`).join('')}</select><button class="icon-btn" data-del="${i}" aria-label="Quitar">✕</button></div>
    <div class="grid2"><div><label class="f">Superficie (m²)</label><input data-k="s" inputmode="decimal" value="${f.s}"></div><div><label class="f">U (W/m²K)</label><input data-k="u" inputmode="decimal" value="${f.u}"></div></div>
    <select data-k="pre" style="margin-top:6px"><option value="">Valores típicos de U…</option>${(UPRE[f.t]||[]).map(p=>`<option value="${p[1]}">${p[0]} · ${String(p[1]).replace('.',',')}</option>`).join('')}</select>
    ${TIPOS[f.t][2]?`<label class="f">Orientación</label><select data-k="o">${Object.keys(ORI).map(o=>`<option ${o===f.o?'selected':''}>${o}</option>`).join('')}</select>`:''}
    <div class="small muted" data-out="${i}" style="margin-top:6px"></div></div>`).join('')}</div>
   <button class="btn sec" id="add">+ Añadir cerramiento</button>
   <div class="card" style="margin-top:12px"><h3>Ventilación e infiltración</h3>
   <label class="f" for="ven">Caudal de aire exterior (m³/h)</label><input id="ven" inputmode="decimal" value="${st.ven}" placeholder="CTE HS 3 o RITE">
   <div class="grid2"><div><label class="f" for="vol">o volumen (m³)</label><input id="vol" inputmode="decimal" value="${st.vol}"></div><div><label class="f" for="ren">× renovaciones/h</label><input id="ren" inputmode="decimal" value="${st.ren}" placeholder="1 o 1,5"></div></div>
   <p class="note">Sin ventilación controlada: 1 renovación/h con una fachada, 1,5 con dos o más.</p></div>
   <div class="res" id="out"></div>
   <button class="btn" id="guardar">Guardar local en la lista</button>
   <div id="lista"></div>
   <p class="note" style="margin-top:10px">Q = U × S × (Ti − Tlado) × orientación × intermitencia, más 0,34 × caudal × ΔT. Orientación: norte +10 %, este, oeste y nortes +5 %, con componente sur sin aumento. No se descuentan personas ni luces. Temperatura exterior: Guía técnica de condiciones climáticas (IDAE), percentil 99 %.</p>`;
   bind(); calc();
  };
  const calc=()=>{
   const ti=H.num(st.ti),te=H.num(st.te),tnc=H.num(st.tnc),c2=H.num(st.c2);
   let qt=0; st.filas.forEach((f,i)=>{ const ext=TIPOS[f.t][2]; const tl= (f.t==='me'||f.t==='ve'||f.t==='pe')?te:tnc; const c1=ext?ORI[f.o]||1:1;
     const q=H.num(f.u)*H.num(f.s)*(ti-tl)*c1*c2; const el=A().querySelector(`[data-out="${i}"]`); if(el) el.textContent=isFinite(q)&&q>0?W2(q)+` · ΔT ${H.fmt(ti-tl,0)} K`:''; if(isFinite(q)&&q>0) qt+=q; });
   let m=H.num(st.ven); if(!(m>0)) m=H.num(st.vol)*H.num(st.ren);
   const qv= m>0 ? 0.34*m*(ti-te) : 0;
   st._tot=qt+qv;
   A().querySelector('#out').innerHTML=`<div class="k">${H.esc(st.nombre||'Local')}</div><div class="v">${W2(qt+qv)}</div><div class="s">Transmisión ${W2(qt)} · ventilación ${W2(qv)}</div>`;
   const L=st.locales; A().querySelector('#lista').innerHTML=L.length?`<div class="card" style="margin-top:12px"><h3>Locales guardados</h3><table><tbody>${L.map((l,i)=>`<tr><td>${H.esc(l.n)}</td><td class="r">${W2(l.w)}</td><td class="r"><button class="chip" data-dl="${i}">✕</button></td></tr>`).join('')}<tr><td><b>Total</b></td><td class="r"><b>${W2(L.reduce((a,l)=>a+l.w,0))}</b></td><td></td></tr></tbody></table><p class="note" style="margin:6px 0 0">Generador: total + pérdidas de la red, dividido por el rendimiento.</p></div>`:'';
  };
  const bind=()=>{
   const r=A();
   ['nom','ti','te','tnc','ven','vol','ren'].forEach(id=>r.querySelector('#'+id).addEventListener('input',e=>{ st[id==='nom'?'nombre':id]=e.target.value; save(); calc(); }));
   H.bindSeg(r,(k,v)=>{st[k]=v;save();calc();});
   r.querySelector('#filas').addEventListener('input',e=>{ const c=e.target.closest('[data-i]'); if(!c) return; const f=st.filas[+c.dataset.i],k=e.target.dataset.k; if(k==='s'||k==='u'){f[k]=e.target.value;save();calc();} });
   r.querySelector('#filas').addEventListener('change',e=>{ const c=e.target.closest('[data-i]'); if(!c) return; const f=st.filas[+c.dataset.i],k=e.target.dataset.k;
     if(k==='t'){f.t=e.target.value;f.u=TIPOS[f.t][1];save();draw();} else if(k==='pre'&&e.target.value){f.u=e.target.value;save();draw();} else if(k==='o'){f.o=e.target.value;save();calc();} });
   r.querySelector('#filas').addEventListener('click',e=>{ const d=e.target.closest('[data-del]'); if(d){ st.filas.splice(+d.dataset.del,1); save(); draw(); } });
   r.querySelector('#add').addEventListener('click',()=>{ st.filas.push({t:'me',s:'',u:1.4,o:'N'}); save(); draw(); });
   r.querySelector('#guardar').addEventListener('click',()=>{ if(!(st._tot>0)) return; st.locales.push({n:st.nombre||'Local',w:st._tot}); save(); calc(); });
   r.querySelector('#lista').addEventListener('click',e=>{ const d=e.target.closest('[data-dl]'); if(d){ st.locales.splice(+d.dataset.dl,1); save(); calc(); } });
  };
  draw();
};

/* ---------- Carga de refrigeración simplificada (equipos domésticos) ---------- */
const VSOL={E:[225,110,70],SE:[200,85,40],S:[200,95,50],SO:[320,130,75],O:[420,180,110],NO:[300,120,95]};
V['calc-frio']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Carga de refrigeración</h1></div>
  <p class="note" style="margin-top:0">Método simplificado para equipos domésticos (hoja de cálculo del manual CONAIF). No sirve con mucho acristalamiento, focos de calor o usos especiales.</p>
  <div class="card"><div class="grid2"><div><label class="f" for="tex">Exterior (°C)</label><input id="tex" inputmode="decimal" value="34"></div><div><label class="f" for="tin">Interior (°C)</label><input id="tin" inputmode="decimal" value="24"></div></div></div>
  <div class="card"><h3>Ventanas al sol</h3><p class="note" style="margin:2px 0 0">Solo la orientación de más carga; las demás, como ventanas en sombra.</p>
  <div class="grid2"><div><label class="f" for="vo">Orientación</label><select id="vo">${Object.keys(VSOL).map(o=>`<option>${o}</option>`).join('')}</select></div><div><label class="f" for="vs">Superficie (m²)</label><input id="vs" inputmode="decimal"></div></div>
  <label class="f">Protección</label>${H.seg('vp',[['0','Sin persiana'],['1','Persiana interior'],['2','Persiana exterior']],'1')}
  <label class="f" for="vn">Ventanas en sombra, al norte o no consideradas (m²)</label><input id="vn" inputmode="decimal"></div>
  <div class="card"><h3>Paredes</h3><div class="grid2"><div><label class="f" for="ps">Al sol (m²)</label><input id="ps" inputmode="decimal"></div><div><label class="f" for="pc">Construcción</label><select id="pc"><option value="40">Ligera</option><option value="30" selected>Media</option><option value="25">Pesada</option></select></div></div>
  <label class="f" for="pr">A la sombra y tabiques interiores (m²)</label><input id="pr" inputmode="decimal"></div>
  <div class="card"><h3>Techo y suelo</h3><div class="grid2"><div><label class="f" for="ts">Techo (m²)</label><input id="ts" inputmode="decimal"></div><div><label class="f" for="tt">Tipo de techo</label><select id="tt"><option value="45">Cubierta sin aislar</option><option value="20">Cubierta aislada</option><option value="30">Cámara de aire sin aislar</option><option value="8" selected>Bajo vivienda no climatizada</option></select></div></div>
  <label class="f" for="ss">Suelo (m², no si va sobre terreno o sótano)</label><input id="ss" inputmode="decimal"></div>
  <div class="card"><h3>Cargas interiores</h3><div class="grid2"><div><label class="f" for="lk">Luces y aparatos (kW)</label><input id="lk" inputmode="decimal"></div><div><label class="f" for="pa">Personas en reposo</label><input id="pa" inputmode="numeric"></div></div>
  <div class="grid2"><div><label class="f" for="pi">Personas en actividad</label><input id="pi" inputmode="numeric"></div><div><label class="f" for="pu">Puertas abiertas a zonas sin climatizar (m²)</label><input id="pu" inputmode="decimal"></div></div></div>
  <div class="res" id="out"></div>`;
  H.persist(A(),'frio');
  const run=()=>{ const r=A(),g=id=>H.num(r.querySelector('#'+id).value)||0;
    const vp=+H.segVal(r,'vp'); let sub=g('vs')*VSOL[r.querySelector('#vo').value][vp]+g('vn')*40+g('ps')*H.num(r.querySelector('#pc').value)+g('pr')*15+g('ts')*H.num(r.querySelector('#tt').value)+g('ss')*8;
    const dT=g('tex')-g('tin'); const inc= dT>8 ? sub*0.05*(dT-8) : 0;
    const tot=sub+inc+g('lk')*860+g('pa')*110+g('pi')*210+g('pu')*125;
    r.querySelector('#out').innerHTML=`<div class="k">Carga total de refrigeración</div><div class="v">${H.fmt(tot,0)} frig/h</div><div class="s">${W2(tot*1.163)} · cerramientos ${H.fmt(sub,0)} + ${H.fmt(inc,0)} por temperatura exterior</div><div class="s">Elige el equipo con una potencia igual o algo superior.</div>`; };
  A().addEventListener('input',run); A().addEventListener('change',run); H.bindSeg(A(),run); run();
};


/* ---------- Potencia de aire acondicionado: split o conductos ---------- */
const SPLIT=[2.0,2.5,3.5,4.2,5.0,6.0,7.1], DUCT=[3.5,5.0,6.0,7.1,8.5,10.0,12.5,14.0,16.0];
const qRoom=r=>{ const g=k=>H.num(r[k])||0; const sup=g('s');
  return g('vs')*VSOL[r.vo||'S'][+r.vp||0]+g('vn')*40+g('ps')*(H.num(r.pc)||30)+g('pr')*15+sup*(H.num(r.tt)||8)+(r.sl==='1'?sup*8:0); };
V['calc-aa']=()=>{
  const st=H.store.get('aa',{modo:'split',tex:34,tin:24,sim:'1',caud:'',dti:'12',rooms:[{n:'Salón',s:'',vo:'S',vs:'',vp:'1',vn:'',ps:'',pc:'30',pr:'',tt:'8',sl:'1',lk:'0,3',pa:'3'}]});
  const save=()=>H.store.set('aa',st);
  const roomCard=(r,i)=>`<div class="card" data-i="${i}">
   <div style="display:flex;gap:8px;align-items:center"><input data-k="n" value="${H.esc(r.n)}" style="flex:1;font-weight:600">${st.rooms.length>1?`<button class="icon-btn" data-del="${i}" aria-label="Quitar">✕</button>`:''}</div>
   <div class="grid2"><div><label class="f">Superficie (m²)</label><input data-k="s" inputmode="decimal" value="${r.s}"></div><div><label class="f">Personas</label><input data-k="pa" inputmode="numeric" value="${r.pa}"></div></div>
   <div class="grid2"><div><label class="f">Ventana al sol (m²)</label><input data-k="vs" inputmode="decimal" value="${r.vs}"></div><div><label class="f">Orientación</label><select data-k="vo">${Object.keys(VSOL).map(o=>`<option ${o===r.vo?'selected':''}>${o}</option>`).join('')}</select></div></div>
   <label class="f">Protección de esa ventana</label><select data-k="vp"><option value="0" ${r.vp==='0'?'selected':''}>Sin persiana</option><option value="1" ${r.vp==='1'?'selected':''}>Persiana o cortina interior</option><option value="2" ${r.vp==='2'?'selected':''}>Persiana o toldo exterior</option></select>
   <div class="grid2"><div><label class="f">Ventanas en sombra o al norte (m²)</label><input data-k="vn" inputmode="decimal" value="${r.vn}"></div><div><label class="f">Aparatos y luces (kW)</label><input data-k="lk" inputmode="decimal" value="${r.lk}"></div></div>
   <div class="grid2"><div><label class="f">Pared exterior al sol (m²)</label><input data-k="ps" inputmode="decimal" value="${r.ps}"></div><div><label class="f">Construcción</label><select data-k="pc"><option value="40" ${r.pc==='40'?'selected':''}>Ligera</option><option value="30" ${r.pc==='30'?'selected':''}>Media</option><option value="25" ${r.pc==='25'?'selected':''}>Pesada</option></select></div></div>
   <label class="f">Paredes a la sombra y tabiques a zonas sin climatizar (m²)</label><input data-k="pr" inputmode="decimal" value="${r.pr}">
   <div class="grid2"><div><label class="f">Encima hay</label><select data-k="tt"><option value="8" ${r.tt==='8'?'selected':''}>Otra vivienda</option><option value="20" ${r.tt==='20'?'selected':''}>Cubierta aislada</option><option value="30" ${r.tt==='30'?'selected':''}>Cubierta con cámara</option><option value="45" ${r.tt==='45'?'selected':''}>Cubierta sin aislar</option></select></div><div><label class="f">Debajo hay</label><select data-k="sl"><option value="1" ${r.sl==='1'?'selected':''}>Otra vivienda o local</option><option value="0" ${r.sl==='0'?'selected':''}>Terreno o sótano</option></select></div></div>
   <div class="small" data-out="${i}" style="margin-top:8px;font-weight:600"></div></div>`;
  const draw=()=>{
   A().innerHTML=`<div class="top">${H.back()}<h1>Potencia de aire acondicionado</h1></div>
   <div class="card"><label class="f">Tipo de instalación</label>${H.seg('modo',[['split','Split (un equipo por estancia)'],['duct','Conductos (un equipo para varias)']],st.modo)}
   <div class="grid2"><div><label class="f" for="tex">Exterior (°C)</label><input id="tex" inputmode="decimal" value="${st.tex}"></div><div><label class="f" for="tin">Interior (°C)</label><input id="tin" inputmode="decimal" value="${st.tin}"></div></div>
   ${st.modo==='duct'?`<label class="f">Simultaneidad</label>${H.seg('sim',[['1','Todas a la vez (1,0)'],['0.9','Casi siempre (0,9)'],['0.8','Uso por zonas (0,8)']],st.sim)}
   <div class="grid2"><div><label class="f" for="caud">Caudal nominal del equipo (opcional)</label><div class="in-u"><input id="caud" inputmode="decimal" value="${st.caud}"><span>m³/h</span></div></div><div><label class="f" for="dti">Salto del aire</label><div class="in-u"><input id="dti" inputmode="decimal" value="${st.dti}"><span>K</span></div></div></div>`:''}</div>
   <div class="sec-t">Estancias</div><div id="rooms">${st.rooms.map(roomCard).join('')}</div>
   <button class="btn sec" id="add">+ Añadir estancia</button>
   <div id="out" style="margin-top:12px"></div>
   <p class="note">Método simplificado para viviendas y pequeños locales (hoja de equipos domésticos del manual CONAIF): cerramientos + 5 % por cada grado de diferencia por encima de 8 + 860 kcal/h por kW de aparatos + 110 por persona. No vale con grandes acristalamientos, cocinas industriales o mucha gente: ahí, cálculo completo. En bomba de calor, comprueba también la calefacción con «Cargas de calefacción».</p>`;
   bind(); calc();
  };
  const calc=()=>{
   const r0=A(), dT=H.num(st.tex)-H.num(st.tin);
   const res=st.rooms.map((r,i)=>{ const sub=qRoom(r); const inc=dT>8?sub*0.05*(dT-8):0; const kc=sub+inc+(H.num(r.lk)||0)*860+(H.num(r.pa)||0)*110; const w=kc*1.163;
     const el=r0.querySelector(`[data-out="${i}"]`); if(el) el.textContent= kc>0 ? `${H.fmt(kc,0)} frig/h · ${W2(w)}${H.num(r.s)>0?` · ${H.fmt(w/H.num(r.s),0)} W/m²`:''}`:''; return {n:r.n,kc,w}; });
   const o=r0.querySelector('#out'); const tot=res.reduce((a,x)=>a+x.w,0);
   if(!(tot>0)){o.innerHTML='<div class="res"><div class="s">Rellena al menos la superficie de una estancia.</div></div>';return;}
   if(st.modo==='split'){
     o.innerHTML=`<div class="card"><h3>Split por estancia</h3><table><thead><tr><th>Estancia</th><th class="r">Carga</th><th class="r">Equipo</th></tr></thead><tbody>${res.map(x=>{ const k=SPLIT.find(c=>c*1000>=x.w*0.95); return `<tr><td>${H.esc(x.n)}</td><td class="r">${W2(x.w)}</td><td class="r"><b>${k?H.fmt(k,1)+' kW':'más de 7 kW'}</b></td></tr>`;}).join('')}</tbody></table>
     <p class="note" style="margin:8px 0 0">Equipo comercial que cubre la carga (se admite un 5 % por debajo). Si varias estancias van con una sola exterior (multisplit), la exterior se elige por la suma con simultaneidad y las interiores una a una.</p></div>`;
   } else {
     const sim=H.num(st.sim)||1, Q=tot*sim, k=DUCT.find(c=>c*1000>=Q*0.95);
     const dti=H.num(st.dti)||12; let caud=H.num(st.caud); const est=!(caud>0); if(est) caud=Q*0.8/(0.34*dti);
     const rows=res.map(x=>{ const q=caud*x.w/tot; const ae=q/3600/2.5*1e4; const d=Math.sqrt(4*q/3600/(Math.PI*3))*1000; return `<tr><td>${H.esc(x.n)}</td><td class="r">${H.fmt(q,0)}</td><td class="r">${H.fmt(ae,0)} / ${H.fmt(ae/0.7,0)}</td><td class="r">${H.fmt(Math.ceil(d/10)*10,0)}</td></tr>`; }).join('');
     const dm=Math.sqrt(4*caud/3600/(Math.PI*4))*1000, ret=caud/3600/2*1e4;
     o.innerHTML=`<div class="res"><div class="k">Equipo de conductos</div><div class="v">${k?H.fmt(k,1)+' kW':'más de 16 kW'}</div><div class="s">Carga ${W2(Q)} (${H.fmt(Q/1.163,0)} frig/h) · suma ${W2(tot)} × ${String(sim).replace('.',',')}</div></div>
     <div class="card"><h3>Reparto de aire</h3><p class="note" style="margin:2px 0 8px">Caudal total ${H.fmt(caud,0)} m³/h${est?' (estimado: 80 % sensible y salto de '+dti+' K; mejor el del equipo)':''}.</p>
     <table><thead><tr><th>Estancia</th><th class="r">m³/h</th><th class="r">Rejilla cm² (efectiva / nominal)</th><th class="r">Ø conducto mm</th></tr></thead><tbody>${rows}</tbody></table>
     <p class="note" style="margin:8px 0 0">Rejillas de impulsión a 2,5 m/s de paso efectivo (nominal ≈ efectiva ÷ 0,7). Ramales a 3 m/s. Conducto principal a 4 m/s: Ø ${H.fmt(Math.ceil(dm/10)*10,0)} mm o sección equivalente (${H.fmt(Math.PI*dm*dm/4/100,0)} cm²). Retorno a 2 m/s: ${H.fmt(ret,0)} cm² efectivos (${H.fmt(ret/0.7,0)} nominales). Comprueba que la presión disponible del equipo cubre la pérdida de la red.</p></div>`;
   }
   const cal=H.store.get('cargas',{locales:[]}).locales||[]; const qc=cal.reduce((a,l)=>a+l.w,0);
   if(qc>0) o.insertAdjacentHTML('beforeend',`<div class="alert w" style="color:#12161C">Calefacción guardada en «Cargas de calefacción»: ${W2(qc)}. Si es bomba de calor, el equipo debe cubrir también eso.</div>`);
  };
  const bind=()=>{
   const r=A();
   ['tex','tin','caud','dti'].forEach(id=>{ const el=r.querySelector('#'+id); if(el) el.addEventListener('input',e=>{st[id]=e.target.value;save();calc();}); });
   H.bindSeg(r,(k,v)=>{ st[k]=v; save(); if(k==='modo') draw(); else calc(); });
   const rm=r.querySelector('#rooms');
   const upd=e=>{ const c=e.target.closest('[data-i]'),k=e.target.dataset.k; if(!c||!k) return; st.rooms[+c.dataset.i][k]=e.target.value; save(); calc(); };
   rm.addEventListener('input',upd); rm.addEventListener('change',upd);
   rm.addEventListener('click',e=>{ const d=e.target.closest('[data-del]'); if(d){ st.rooms.splice(+d.dataset.del,1); save(); draw(); } });
   r.querySelector('#add').addEventListener('click',()=>{ st.rooms.push({n:'Dormitorio '+st.rooms.length,s:'',vo:'S',vs:'',vp:'1',vn:'',ps:'',pc:'30',pr:'',tt:'8',sl:'1',lk:'0,1',pa:'2'}); save(); draw(); });
  };
  draw();
};


/* ---------- Resistencia de termo eléctrico ---------- */
V['calc-resist']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Resistencia de termo eléctrico</h1></div>
  <div class="card"><label class="f" for="pw">Potencia de la resistencia (placa)</label><div class="in-u"><input id="pw" inputmode="decimal" placeholder="1500"><span>W</span></div>
  <label class="f" for="vv">Tensión</label><div class="in-u"><input id="vv" inputmode="decimal" value="230"><span>V</span></div>
  <label class="f" for="rm">Lo que marca el polímetro entre los dos bornes</label><div class="in-u"><input id="rm" inputmode="decimal"><span>Ω</span></div>
  <label class="f">Aislamiento a masa (borne a la carcasa o a tierra)</label>${H.seg('ma',[['','Sin medir'],['inf','Infinito o más de 2 MΩ'],['bajo','Marca algún valor']],'')}</div>
  <div class="res" id="out"></div>
  <div class="card"><h3>Valores normales a 230 V</h3><table><thead><tr><th>Potencia</th><th class="r">Resistencia</th><th class="r">Intensidad</th></tr></thead><tbody>
  ${[800,1000,1200,1500,1800,2000,2400,3000].map(w=>`<tr><td>${w} W</td><td class="r">${H.fmt(230*230/w,1)} Ω</td><td class="r">${H.fmt(w/230,1)} A</td></tr>`).join('')}</tbody></table>
  <p class="note" style="margin:6px 0 0">R = V² ÷ P. La regla de «entre 20 y 40 Ω» vale para las resistencias más corrientes (1.300–2.600 W); con la potencia de la placa se afina.</p></div>`;
  H.persist(A(),'resist');
  const run=()=>{ const r=A(),P=H.num(r.querySelector('#pw').value),Vv=H.num(r.querySelector('#vv').value)||230,Rm=H.num(r.querySelector('#rm').value),ma=H.segVal(r,'ma'),o=r.querySelector('#out');
    let html=''; const Rn=P>0?Vv*Vv/P:NaN;
    if(isFinite(Rn)) html+=`<div class="k">Resistencia esperada</div><div class="v">${H.fmt(Rn,1)} Ω</div><div class="s">Margen aceptable aprox. ${H.fmt(Rn*0.9,1)}–${H.fmt(Rn*1.15,1)} Ω (tolerancia de fabricación y de la medida) · consume ${H.fmt(P/Vv,1)} A</div>`;
    if(Rm>=0&&r.querySelector('#rm').value!==''){
      let v,c;
      if(Rm<1){v='0 Ω: cortocircuito. Cambiar la resistencia.';c='e';}
      else if(isFinite(Rn)){ if(Rm<Rn*0.9){v='Por debajo de lo normal: espiras en corto. Cambiarla.';c='e';} else if(Rm>Rn*1.15){v='Por encima de lo normal: resistencia deteriorada (calienta poco). Cambiarla.';c='e';} else {v='Dentro de lo normal: la resistencia está bien entre bornes.';c='o';} }
      else { if(Rm>=15&&Rm<=70){v='Valor razonable; mete la potencia para afinar.';c='w';} else {v='Fuera de lo habitual: mete la potencia de la placa para comprobarlo.';c='w';} }
      html+=`<div class="alert ${c}" style="color:#12161C">${v}</div>`;
    } else html+='<div class="s">Si el polímetro marca infinito (OL), la resistencia está abierta (quemada): cambiarla.</div>';
    if(ma==='bajo') html+='<div class="alert e" style="color:#12161C">Derivación a masa: la resistencia está perforada. Es la causa típica de que salte el diferencial. Cambiarla aunque entre bornes mida bien.</div>';
    if(ma==='inf') html+='<div class="alert o" style="color:#12161C">Aislamiento correcto.</div>';
    o.innerHTML=html||'<div class="s">Escribe la potencia de la placa o la medida.</div>'; };
  A().addEventListener('input',run); H.bindSeg(A(),run); run();
};


/* ---------- Caja de preinstalación de split ---------- */
V['calc-caja']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Caja de preinstalación</h1></div>
  <div class="card" id="dib"></div>
  <div class="card"><div class="grid2"><div><label class="f" for="ht">Altura del techo</label><div class="in-u"><input id="ht" inputmode="decimal" value="260"><span>cm</span></div></div><div><label class="f" for="st">Unidad al techo</label><div class="in-u"><input id="st" inputmode="decimal" value="15"><span>cm</span></div></div></div>
  <div class="grid2"><div><label class="f" for="au">Alto de la unidad</label><div class="in-u"><input id="au" inputmode="decimal" value="30"><span>cm</span></div></div><div><label class="f" for="wu">Ancho de la unidad</label><div class="in-u"><input id="wu" inputmode="decimal" value="80"><span>cm</span></div></div></div>
  <div class="grid2"><div><label class="f" for="wc">Ancho de la caja</label><div class="in-u"><input id="wc" inputmode="decimal" value="52"><span>cm</span></div></div><div><label class="f" for="hc">Alto de la caja</label><div class="in-u"><input id="hc" inputmode="decimal" value="10"><span>cm</span></div></div></div>
  <label class="f">Pared lateral más cercana</label>${H.seg('lado',[['izq','A la izquierda'],['der','A la derecha']],'der')}
  <label class="f" for="dp">Distancia del lateral de la unidad a esa pared</label><div class="in-u"><input id="dp" inputmode="decimal" value="20"><span>cm</span></div>
  <label class="f" for="mi">Borde izquierdo de la unidad → borde izquierdo de la caja (mirando a la pared)</label><div class="in-u"><input id="mi" inputmode="decimal" value="5"><span>cm</span></div>
  <p class="note" style="margin:4px 0 0">La caja va desplazada hacia la izquierda, que es donde quedan las conexiones de la unidad y donde se hacen los empalmes con salida trasera. Comprueba con la plantilla de la placa de montaje que el agujero de salida de tubos cae dentro de la caja.</p>
  <div class="grid2"><div><label class="f" for="lb">Distancia del desagüe hasta la bajante</label><div class="in-u"><input id="lb" inputmode="decimal" value="3"><span>m</span></div></div><div><label class="f">Pendiente</label>${H.seg('pd',[['1','1 %'],['2','2 %']],'2')}</div></div></div>
  <div class="card" id="out"></div>
  <p class="note">Criterio: la caja queda escondida detrás de la unidad, horizontal, en la parte baja (por donde salen tubos, cable y desagüe) y desplazada hacia la izquierda, para que los empalmes de los tubos de la unidad con los de la pared queden dentro de la caja. La placa de montaje no debe sobresalir más de 25 mm hacia la caja. Mide la unidad real (o la del catálogo) antes de empotrar: si luego se pone otra marca, cambian las medidas.</p>`;
  H.persist(A(),'caja');
  const run=()=>{ const r=A(),g=id=>H.num(r.querySelector('#'+id).value);
    const Ht=g('ht'),st=g('st'),au=g('au'),wu=g('wu'),wc=g('wc'),hc=g('hc'),dp=g('dp'),lb=g('lb'),pd=H.num(H.segVal(r,'pd')),der=H.segVal(r,'lado')==='der';
    if(![Ht,st,au,wu,wc,hc,dp].every(x=>x>0)){r.querySelector('#out').innerHTML='<p class="muted" style="margin:0">Rellena las medidas.</p>';r.querySelector('#dib').innerHTML='';return;}
    const mi=Math.max(0,g('mi')||0); const uTop=Ht-st, uBot=uTop-au, cBot=uBot+3, cTop=cBot+hc, eje=dp+wu/2; const cLat= der ? dp+wu-mi-wc : dp+mi; const desv=(wu-wc)/2-mi;
    const desHmax=cBot-lb*pd; const okV=cTop<=uTop-3, okH=wc+mi<=wu-3;
    // dibujo: detalle de la zona de la unidad
    const W=340, Hs=250, y0=uBot-40, xr=dp+wu+30, sc=Math.min((W-40)/xr,(Hs-40)/(Ht-y0));
    const X=x=>der? W-20-x*sc : 20+x*sc, Y=y=>20+(Ht-y)*sc;
    const L=(a,b)=>Math.min(a,b), Wd=(a,b)=>Math.abs(a-b);
    const ux1=X(dp), ux2=X(dp+wu), cx1=X(cLat), cx2=X(cLat+wc), wallX=X(0);
    const dim=(x1,y1,x2,y2,t,tx,ty,anc='middle')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1F6FD1" stroke-width="1.6" marker-start="url(#ac)" marker-end="url(#ac)"/><text x="${tx}" y="${ty}" font-size="12" font-weight="700" fill="#1F6FD1" text-anchor="${anc}">${t}</text>`;
    const far=X(dp+wu+14), farTxt=far+(der?-5:5), anc=der?'end':'start';
    const dX=L(cx1,cx2), dDir=-1;
    r.querySelector('#dib').innerHTML=`<svg viewBox="0 0 ${W} ${Hs}" width="100%" style="max-width:460px;display:block;margin:0 auto" role="img" aria-label="Detalle con la posición de la caja de preinstalación detrás de la unidad interior">
    <defs><marker id="ac" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1F6FD1"/></marker></defs>
    <line x1="0" y1="${Y(Ht)}" x2="${W}" y2="${Y(Ht)}" stroke="currentColor" stroke-width="3"/><text x="${der?8:W-8}" y="${Y(Ht)-6}" font-size="11" fill="currentColor" text-anchor="${der?'start':'end'}">techo · ${H.fmt(Ht,0)} cm</text>
    <line x1="${wallX}" y1="${Y(Ht)}" x2="${wallX}" y2="${Hs}" stroke="currentColor" stroke-width="3"/>
    <rect x="${L(ux1,ux2)}" y="${Y(uTop)}" width="${Wd(ux1,ux2)}" height="${au*sc}" rx="8" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>
    <text x="${(ux1+ux2)/2}" y="${Y(uTop)+16}" text-anchor="middle" font-size="11" fill="currentColor">unidad interior (${H.fmt(wu,0)} × ${H.fmt(au,0)})</text>
    <rect x="${L(cx1,cx2)}" y="${Y(cTop)}" width="${Wd(cx1,cx2)}" height="${hc*sc}" fill="#F2B705" fill-opacity=".6" stroke="#9A7400" stroke-width="2"/>
    <text x="${(cx1+cx2)/2}" y="${Y(cTop)+hc*sc/2+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#5A4500">caja</text>
    <line x1="${(ux1+ux2)/2}" y1="${Y(uTop)-4}" x2="${(ux1+ux2)/2}" y2="${Y(uBot)+18}" stroke="#D23A2A" stroke-width="1" stroke-dasharray="3 3"/><text x="${(ux1+ux2)/2}" y="${Y(uBot)+30}" text-anchor="middle" font-size="10" fill="#D23A2A">eje de la unidad</text>
    <path d="M${dX} ${Y(cBot)} L${dX+dDir*40} ${Y(cBot)+lb*pd*0.6+8}" stroke="#1F6FD1" stroke-width="2" stroke-dasharray="4 3"/><text x="${Math.max(4,dX-60)}" y="${Y(cBot)+lb*pd*0.6+20}" font-size="10" fill="#1F6FD1" text-anchor="start">desagüe ${pd} %</text>
    ${dim(far,Y(Ht),far,Y(uTop),H.fmt(st,0)+' cm',farTxt,Y(Ht-st/2)+4,anc)}
    ${dim(far,Y(uTop),far,Y(uBot),H.fmt(au,0)+' cm',farTxt,Y(uTop-au/2)+4,anc)}
    ${dim(wallX,Y(uTop)-14,ux1,Y(uTop)-14,H.fmt(dp,0)+' cm',(wallX+ux1)/2,Y(uTop)-18)}
    <line x1="${cx1}" y1="${Y(cBot)}" x2="${cx1}" y2="${Y(uBot)+56}" stroke="#9A7400" stroke-width="1" stroke-dasharray="2 3"/>${dim(wallX,Y(uBot)+52,cx1,Y(uBot)+52,H.fmt(cLat,0)+' cm (caja)',(wallX+cx1)/2,Y(uBot)+68)}
    <text x="${(cx1+cx2)/2}" y="${Hs-8}" text-anchor="middle" font-size="12" font-weight="700" fill="#9A7400">base de la caja a ${H.fmt(cBot,0)} cm del suelo</text>
    </svg>`;
    r.querySelector('#out').innerHTML=`<h3>Dónde empotrar la caja</h3><table><tbody>
    <tr><td>Parte de arriba de la unidad</td><td class="r">${H.fmt(uTop,0)} cm del suelo</td></tr>
    <tr><td>Parte de abajo de la unidad</td><td class="r">${H.fmt(uBot,0)} cm del suelo</td></tr>
    <tr><td><b>Base de la caja</b></td><td class="r"><b>${H.fmt(cBot,0)} cm del suelo</b></td></tr>
    <tr><td>Parte de arriba de la caja</td><td class="r">${H.fmt(cTop,0)} cm</td></tr>
    <tr><td><b>Lateral de la caja a la pared</b></td><td class="r"><b>${H.fmt(cLat,0)} cm</b> (${der?'derecha':'izquierda'})</td></tr>
    <tr><td>Borde izquierdo de la caja</td><td class="r">${H.fmt(mi,0)} cm del borde izquierdo de la unidad</td></tr>
    <tr><td>Desplazamiento respecto al eje de la unidad</td><td class="r">${H.fmt(Math.abs(desv),0)} cm a la ${desv>=0?'izquierda':'derecha'}</td></tr>
    <tr><td>Desagüe en la bajante, como máximo a</td><td class="r">${H.fmt(desHmax,0)} cm del suelo</td></tr></tbody></table>
    ${okV?'':'<div class="alert e" style="color:#12161C">La caja es más alta que el hueco detrás de la unidad: se vería. Usa una caja más baja o revisa las medidas.</div>'}
    ${okH?'':'<div class="alert e" style="color:#12161C">La caja asoma por el lado derecho de la unidad: reduce el desplazamiento o usa una caja más estrecha.</div>'}
    <p class="note" style="margin:8px 0 0">Bandeja de condensados de la caja hacia el lado por donde saldrá el desagüe de la unidad. Tubo de desagüe Ø 16–20 mm con pendiente continua del ${pd} %. Protege tubos y cable dentro de la caja hasta montar la unidad.</p>`; };
  A().addEventListener('input',run); H.bindSeg(A(),run); run();
};

/* ---------- Bomba de circulación ---------- */
V['calc-bomba']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Bomba de circulación</h1></div>
  <div class="card"><label class="f" for="p">Potencia a transportar</label><div class="in-u"><input id="p" inputmode="decimal"><span>kW</span></div>
  <label class="f">Generador</label>${H.seg('dt',[['20','Caldera (salto 20 K)'],['10','Caldera baja temp. (10 K)'],['5','Aerotermia / suelo radiante (5 K)']],'20')}
  <label class="f" for="L">Longitud del circuito más desfavorable (ida + vuelta)</label><div class="in-u"><input id="L" inputmode="decimal"><span>m</span></div>
  <div class="grid2"><div><label class="f" for="R">Pérdida por metro</label><div class="in-u"><input id="R" inputmode="decimal" value="20"><span>mm c.a./m</span></div></div><div><label class="f" for="ac">Accesorios</label><div class="in-u"><input id="ac" inputmode="decimal" value="30"><span>%</span></div></div></div>
  <div class="grid2"><div><label class="f" for="pg">Generador</label><div class="in-u"><input id="pg" inputmode="decimal" placeholder="ficha"><span>m c.a.</span></div></div><div><label class="f" for="pe">Emisor más lejano</label><div class="in-u"><input id="pe" inputmode="decimal" placeholder="ficha"><span>m c.a.</span></div></div></div>
  <label class="f" for="pv">Válvulas (3 vías, equilibrado…)</label><div class="in-u"><input id="pv" inputmode="decimal"><span>m c.a.</span></div></div>
  <div class="res" id="out"></div>
  <p class="note">Caudal = potencia ÷ (1,163 × salto). Pérdidas habituales de 10 a 30 mm c.a. por metro; velocidad por debajo de 2 m/s, y de 1 m/s dentro de viviendas (CTE DB HR). Accesorios: 30 % como estimación o longitudes equivalentes (ficha «Hidráulica»). Elige la bomba con su curva: el punto (caudal, altura) debe quedar en la curva o justo por debajo.</p>`;
  H.persist(A(),'bomba');
  const run=()=>{ const r=A(),g=id=>H.num(r.querySelector('#'+id).value); const P=g('p'),dt=H.num(H.segVal(r,'dt'));
    if(!(P>0)){r.querySelector('#out').innerHTML='<div class="s">Escribe la potencia.</div>';return;}
    const q=P*860/dt; // l/h
    const red=(g('L')||0)*(g('R')||0)/1000*(1+(g('ac')||0)/100);
    const Hm=red+(g('pg')||0)+(g('pe')||0)+(g('pv')||0);
    const d1=Math.sqrt(4*(q/3.6e6)/(Math.PI*1))*1000, d2=Math.sqrt(4*(q/3.6e6)/(Math.PI*0.7))*1000;
    r.querySelector('#out').innerHTML=`<div class="k">Punto de trabajo</div><div class="v">${H.fmt(q/1000,2)} m³/h · ${H.fmt(Hm,2)} m c.a.</div><div class="s">${H.fmt(q,0)} l/h · ${H.fmt(Hm*9.81,0)} kPa (red ${H.fmt(red,2)} m c.a.)</div><div class="s">Diámetro interior del tramo principal: ≥ ${H.fmt(d1,0)} mm para 1 m/s · ≥ ${H.fmt(d2,0)} mm para 0,7 m/s</div>`; };
  A().addEventListener('input',run); H.bindSeg(A(),run); run();
};

/* ---------- Vaso de expansión cerrado ---------- */
const VASOS=[5,8,12,18,24,35,50,80,100,150,200,300];
V['calc-vaso']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Vaso de expansión</h1></div>
  <div class="card"><label class="f" for="vw">Contenido de agua de la instalación</label><div class="in-u"><input id="vw" inputmode="decimal"><span>litros</span></div>
  <label class="f" for="pk">o potencia, para estimarlo</label><div class="in-u"><input id="pk" inputmode="decimal"><span>kW</span></div>
  <label class="f" for="tm">Temperatura media del agua (impulsión + retorno) ÷ 2</label><div class="in-u"><input id="tm" inputmode="decimal" value="80"><span>°C</span></div>
  <div class="grid2"><div><label class="f" for="vs">Tarado de la válvula de seguridad</label><div class="in-u"><input id="vs" inputmode="decimal" value="3"><span>bar</span></div></div><div><label class="f" for="h">Altura sobre el vaso</label><div class="in-u"><input id="h" inputmode="decimal"><span>m</span></div></div></div></div>
  <div class="res" id="out"></div>
  <p class="note">Método de la UNE 100155 recogido en el manual CONAIF. Ce = (3,24·t² + 102,13·t − 2.708,3)·10⁻⁶. Pmáx (abs.) = el menor de 0,9·Pvs + 1 o Pvs + 0,65. Pmín (abs.) = altura + 0,2 bar + 1. Vt = ΔV × Pmáx ÷ (Pmáx − Pmín). Sin datos: 15 l por cada 1.000 kcal/h (≈ 13 l/kW) en radiadores; el suelo radiante y los depósitos de inercia tienen mucho más agua: súmalos. Con glicol el resultado es mayor (pide la ficha del fabricante). El vaso, antes de la bomba.</p>`;
  H.persist(A(),'vaso');
  const run=()=>{ const r=A(),g=id=>H.num(r.querySelector('#'+id).value); let Vw=g('vw'); const est=!(Vw>0)&&g('pk')>0; if(est) Vw=g('pk')*12.9;
    const t=g('tm'),Pvs=g('vs'),h=g('h')||0, o=r.querySelector('#out');
    if(!(Vw>0&&t>4&&Pvs>0)){o.innerHTML='<div class="s">Escribe el contenido de agua (o la potencia), la temperatura y el tarado.</div>';return;}
    const Ce=(3.241*t*t+102.131*t-2708.3)*1e-6, dV=Vw*Ce, PM=Math.min(0.9*Pvs+1,Pvs+0.65), Pm=h/10+0.2+1;
    if(PM<=Pm){o.innerHTML='<div class="s">La presión mínima supera a la máxima: revisa la altura o el tarado.</div>';return;}
    const Vt=dV*PM/(PM-Pm), com=VASOS.find(x=>x>=Vt);
    o.innerHTML=`<div class="k">Volumen mínimo del vaso</div><div class="v">${H.fmt(Vt,1)} l</div><div class="s">Comercial: <b>${com?com+' l':'varios vasos o vaso con compresor'}</b> · agua ${H.fmt(Vw,0)} l${est?' (estimada)':''} · dilatación ${H.fmt(dV,1)} l (Ce ${H.fmt(Ce,4)})</div><div class="s">Precarga del vaso: <b>${H.fmt(Pm-1,1)} bar</b> · llenado en frío unos ${H.fmt(Pm-1+0.3,1)} bar · máxima ${H.fmt(PM-1,2)} bar</div>`; };
  A().addEventListener('input',run); run();
};

/* ---------- Sala de máquinas frigorífica ---------- */
V['calc-salafrig']=()=>{
  A().innerHTML=`<div class="top">${H.back()}<h1>Sala de máquinas frigorífica</h1></div>
  <div class="card"><label class="f" for="m">Carga del sistema con más refrigerante</label><div class="in-u"><input id="m" inputmode="decimal"><span>kg</span></div>
  <label class="f" for="v">Volumen de la sala</label><div class="in-u"><input id="v" inputmode="decimal"><span>m³</span></div>
  <label class="f">Refrigerante</label>${H.seg('d',[['pes','Más pesado que el aire (HFC, propano)'],['lig','Más ligero (amoníaco)']],'pes')}</div>
  <div class="res" id="out"></div>
  <p class="note">RSIF IF-07 y UNE-EN 378-3. Caudal de ventilación forzada V = 14 × m^(2/3) en l/s, entre 6 y 15 renovaciones por hora. Obligatoria cuando hay que poner detector por superar el límite práctico; en salas subterráneas, siempre con personal dentro (6 renov./h). Mando de los ventiladores desde dentro y desde fuera.</p>`;
  H.persist(A(),'salafrig');
  const run=()=>{ const r=A(),m=H.num(r.querySelector('#m').value),v=H.num(r.querySelector('#v').value),pes=H.segVal(r,'d')==='pes',o=r.querySelector('#out');
    if(!(m>0)){o.innerHTML='<div class="s">Escribe la carga.</div>';return;}
    let q=14*Math.pow(m,2/3)*3.6, nota='';
    if(v>0){ const rmin=6*v,rmax=15*v; if(q<rmin){q=rmin;nota=' (mínimo de 6 renov./h)';} else if(q>rmax){q=rmax;nota=' (basta con 15 renov./h)';} }
    o.innerHTML=`<div class="k">Ventilación forzada</div><div class="v">${H.fmt(q,0)} m³/h</div><div class="s">${H.fmt(q/3.6,0)} l/s${nota}${v>0?' · '+H.fmt(q/v,1)+' renov./h':''}</div><div class="s">${pes?'Extrae al menos el 50 % por abajo y mete el aire exterior por arriba.':'Extrae por arriba y mete el aire exterior por abajo.'}</div>`; };
  A().addEventListener('input',run); H.bindSeg(A(),run); run();
};
})();
