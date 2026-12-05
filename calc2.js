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
