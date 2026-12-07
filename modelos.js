/* Marcas y modelos: datos de instalación por equipo (R32: pared, casete, conducto y multi).
   Solo valores publicados por el fabricante o, si se indica, por un distribuidor. null = no consta en la fuente.
   kg carga de fábrica · pre metros cubiertos por la carga · gm g/m adicionales · lmin/lmax metros · hmax desnivel · pia amperios */
(()=>{
const S={
 me_ay:['Mitsubishi Electric, ficha MSZ-AY/AP (feb. 2026). Los g/m se deducen de su carga adicional máxima','https://library.mitsubishielectric.co.uk/pdf/download_full/4788'],
 me_hr:['Mitsubishi Electric, ficha MSZ-HR. Los g/m se deducen de su carga adicional máxima','https://library.mitsubishielectric.co.uk/pdf/download_full/4097'],
 pa_tz:['Panasonic España, catálogo TZ 2023','https://www.panasonicproclub.com/uploads/ES/catalogues/2023/EU%204P%20RAC%20TZ%2023_spa.pdf'],
 pa_z:['Ficha de distribuidor (no es documento de Panasonic): confírmalo con la placa','https://www.panasonicproclub.com'],
 ar:['Ariston España (web) y manual de instalación Alys R32','https://www.ariston.com/es-es/productos/climatizacion/aire-acondicionado/alys-r32-2-es'],
 ar_m:['Manual de instalación Alys R32','https://www.ariston.com/es-es/productos/climatizacion/aire-acondicionado/alys-r32-2-es'],
 ar_k:['Ficha de distribuidor (no es documento de Ariston): confírmalo con la placa','https://www.ariston.com/es-es/'],
 gi:['Giatsu, catálogo profesional de julio de 2026','https://giatsu.com/wp-content/uploads/2026/07/giatsu_catalogo_profesional_2026_es.pdf']
};
const L=[];
const K=['id','ui','ue','f','c','seer','scop','kg','pre','gm','lmin','lmax','hmax','liq','gp'];
const add=(marca,serie,src,base,rows)=>rows.forEach(r=>{ const o={marca,serie,gas:'R32',fuente:S[src][0],url:S[src][1],...base}; K.forEach((k,i)=>o[k]=r[i]); Object.assign(o,r[K.length]||{}); L.push(o); });
const q='1/4"',t='3/8"',m='1/2"',c='5/8"';
add('Mitsubishi Electric','MSZ-AY / AP','me_ay',{alim:'Unidad exterior · 3 hilos',inter:'4 hilos'},[
 ['me-ay20','MSZ-AY20VGK2','MUZ-AY20VG2',2.0,2.5,8.6,4.2,0.55,7.5,20,null,20,12,q,t,{pia:10,amax:7.0,due:'800×285×550',dui:'760×199×250'}],
 ['me-ay25','MSZ-AY25VGK2','MUZ-AY25VG2',2.5,3.2,8.7,4.8,0.55,7.5,20,null,20,12,q,t,{pia:10,amax:7.06,due:'800×285×550',dui:'798×245×299'}],
 ['me-ay35','MSZ-AY35VGK2','MUZ-AY35VG2',3.5,4.0,8.7,4.7,0.55,7.5,20,null,20,12,q,t,{pia:10,amax:8.46,due:'800×285×550',dui:'798×245×299'}],
 ['me-ay42','MSZ-AY42VGK2','MUZ-AY42VG2',4.2,5.2,7.9,4.7,0.70,7.5,20,null,20,12,q,t,{pia:10,amax:9.9,due:'800×285×550',dui:'798×245×299'}],
 ['me-ay50','MSZ-AY50VGK2','MUZ-AY50VG2',5.0,5.5,7.5,4.7,1.00,7.5,20,null,20,12,q,t,{pia:16,amax:13.8,due:'800×285×714',dui:'798×245×299'}],
 ['me-ap60','MSZ-AP60VGK2','MUZ-AP60VG2',6.1,6.8,7.4,4.6,1.05,15,20,null,30,15,q,m,{pia:16,amax:14.0,due:'800×285×714',dui:'1100×257×325'}],
 ['me-ap71','MSZ-AP71VGK2','MUZ-AP71VK2',7.1,8.1,7.2,4.4,1.50,15,20,null,30,15,q,m,{pia:20,amax:16.4,due:'840×330×880',dui:'1100×257×325'}]]);
add('Mitsubishi Electric','MSZ-HR','me_hr',{alim:'Unidad exterior · 3 hilos',inter:'4 hilos'},[
 ['me-hr25','MSZ-HR25VF2','MUZ-HR25VF2',2.5,3.15,6.2,4.3,0.38,7,20,null,20,12,q,t,{pf:0.80,pc:0.85,pia:10,amax:4.8,due:'699×249×538',dui:'838×228×280'}],
 ['me-hr35','MSZ-HR35VF2','MUZ-HR35VF2',3.4,3.6,6.2,4.3,0.42,7,20,null,20,12,q,t,{pf:1.21,pc:0.98,pia:10,amax:6.4,due:'699×249×538',dui:'838×228×280'}],
 ['me-hr50','MSZ-HR50VF2','MUZ-HR50VF2',5.0,5.4,6.5,4.3,0.80,7,20,null,20,12,q,t,{pf:2.05,pc:1.55,pia:16,amax:9.6,due:'800×285×550',dui:'838×228×280'}],
 ['me-hr60','MSZ-HR60VF2','MUZ-HR60VF2',6.1,6.8,7.2,4.5,1.05,7,20,null,30,15,q,m,{pf:1.81,pc:1.81,pia:16,amax:13.6,due:'800×285×714',dui:'923×263×305'}],
 ['me-hr71','MSZ-HR71VF2','MUZ-HR71VF2',7.1,8.1,7.0,4.3,1.05,7,20,null,30,15,q,m,{pf:2.33,pc:2.44,pia:16,amax:13.6,due:'800×285×714',dui:'923×263×305'}]]);
add('Panasonic','TZ (ZKE)','pa_tz',{},[
 ['pa-tz20','CS-TZ20ZKEW','CU-TZ20ZKE',2.0,2.7,7.0,4.6,0.52,7.5,10,3,15,15,q,t,{pf:0.49,pc:0.65,pia:16,inter:'4×1,5 mm²',dui:'290×779×209',due:'542×780×289'}],
 ['pa-tz25','CS-TZ25ZKEW','CU-TZ25ZKE',2.5,3.3,7.1,4.6,0.61,7.5,10,3,15,15,q,t,{pf:0.65,pc:0.79,pia:16,inter:'4×1,5 mm²',dui:'290×779×209',due:'542×780×289'}],
 ['pa-tz35','CS-TZ35ZKEW','CU-TZ35ZKE',3.5,4.0,6.8,4.6,0.67,7.5,10,3,15,15,q,t,{pf:0.98,pc:0.99,pia:16,inter:'4×1,5 mm²',dui:'290×779×209',due:'542×780×289'}],
 ['pa-tz42','CS-TZ42ZKEW','CU-TZ42ZKE',4.2,5.0,6.4,4.1,0.79,7.5,10,3,15,15,q,m,{pf:1.25,pc:1.34,pia:16,inter:'4×1,5 mm²',dui:'290×779×209',due:'542×780×289'}],
 ['pa-tz50','CS-TZ50ZKEW','CU-TZ50ZKE',5.0,5.8,6.9,4.5,1.07,10,15,3,20,15,q,m,{pf:1.60,pc:1.70,pia:16,inter:'4×2,5 mm²',dui:'290×779×209',due:'619×824×299',aviso:'La ficha francesa de este modelo da otra cosa: 7,5 m y 10 g/m. Comprueba el manual que viene con el equipo.'}],
 ['pa-tz60','CS-TZ60ZKEW','CU-TZ60ZKE',6.0,7.0,6.8,4.3,1.22,10,15,3,30,15,q,m,{pf:1.85,pc:1.88,pia:20,inter:'4×2,5 mm²',dui:'295×1040×244',due:'619×824×299'}],
 ['pa-tz71','CS-TZ71ZKEW','CU-TZ71ZKE',7.1,8.2,6.2,4.1,1.35,10,25,3,30,20,q,c,{pf:2.20,pc:2.21,pia:20,inter:'4×2,5 mm²',dui:'295×1040×244',due:'695×875×320'}]]);
add('Panasonic','Etherea Z (ZKE)','pa_z',{},[
 ['pa-z25','CS-Z25ZKEW','CU-Z25ZKE',2.5,3.4,9.4,5.2,0.80,7.5,10,3,15,15,q,t,{pf:0.51,pia:16,inter:'4×1,5 mm²',dui:'295×870×229',due:'542×780×289'}],
 ['pa-z35','CS-Z35ZKEW','CU-Z35ZKE',3.5,null,9.5,5.2,0.89,7.5,10,3,15,15,q,t,{pia:16,inter:'4×1,5 mm²',dui:'295×870×229',due:'542×780×289'}],
 ['pa-z50','CS-Z50ZKEW','CU-Z50ZKE',5.0,5.8,8.5,4.8,1.13,7.5,15,3,30,15,q,m,{pf:1.36,pc:1.40,pia:16,inter:'4×2,5 mm²',dui:'295×1040×244',due:'695×875×320'}]]);
const avAr='La web de Ariston dice que la carga cubre 7,5 m; el manual que pude leer dice 5 m. Se calcula con 7,5 m: mira el manual que viene con el equipo.';
add('Ariston','Alys R32','ar',{alim:'3G1,5 mm²',inter:'5G1,5 mm² (bornes W, 1L, 2N, S)',pia:20,sup:'Más de 4 m² (manual)',aviso:avAr},[
 ['ar-alys25','Alys R32 25 (UI)','Alys R32 25 MUD0 (UE)',2.8,2.6,6.3,4.1,0.50,7.5,12,null,25,10,q,t,{dui:'805×285×194',due:'720×495×270'}],
 ['ar-alys35','Alys R32 35 (UI)','Alys R32 35 MUD0 (UE)',3.6,2.7,6.1,4.0,0.50,7.5,12,null,25,10,q,t,{dui:'805×285×194',due:'720×495×270'}],
 ['ar-alys50','Alys R32 50 (UI)','Alys R32 50 MUD0 (UE)',5.2,4.1,7.1,4.1,1.00,7.5,12,null,30,20,q,m,{alim:'3G2,5 mm²',inter:'5G2,5 mm² (bornes W, 1L, 2N, S)',dui:'957×302×213',due:'800×554×365'}]]);
add('Ariston','Alys R32','ar_m',{},[['ar-alys70','Alys R32 70 (UI)','Alys R32 70 MD0-O (UE)',null,null,null,null,1.60,5,12,null,50,25,t,c,{alim:'3G2,5 mm²',inter:'5G2,5 mm² (bornes W, 1L, 2N, S)',pia:30,sup:'Más de 4 m² (manual)'}]]);
add('Ariston','Kios','ar_k',{},[['ar-kios35','Kios Net 35 (UI)','Kios 35 (UE)',null,null,null,null,0.52,5,15,null,25,10,q,t,{dui:'777×250×201'}]]);
const G=(serie,cod,suf,pre,rows,inter)=>add('Giatsu',serie,'gi',{alim:'2×2,5 mm² + T',inter},rows.map(r=>{const [n,f,ca,se,sc,pf,pc,kg,gm,lm,hm,li,ga,du,de,it]=r; return ['gi-'+cod+n,`GIA-S${n}${suf}-I`,`GIA-S${n}${suf}-O`,f,ca,se,sc,kg,pre,gm,null,lm,hm,li,ga,{pf,pc,dui:du,due:de,...(it?{inter:it}:{})}];}));
G('Aroma Plus B','arpb','ARPLUSB',null,[
 ['09',2.6,2.9,8.8,4.6,0.628,0.666,0.55,12,25,10,q,t,'723×286×199','765×555×303'],['12',3.5,3.8,8.5,4.6,1.035,0.975,0.58,12,25,10,q,t,'813×289×201','765×555×303'],
 ['18',5.0,5.4,8.5,4.6,1.39,1.44,0.85,12,30,20,q,m,'975×308×218','890×673×342'],['24',7.0,7.3,7.9,4.6,2.12,1.97,1.08,12,50,25,q,m,'1055×330×231','890×673×342','4×2,5 mm² + T']],'4×1,5 mm² + T');
G('Aroma 3','ar3','AR3-R32',5,[
 ['09',2.6,2.93,7.0,4.1,0.81,0.79,0.46,12,25,10,q,t,'723×286×199','720×495×270'],['12',3.5,3.81,6.5,4.1,1.46,1.19,0.49,12,25,10,q,t,'813×289×201','720×495×270'],
 ['18',5.2,5.4,7.4,4.1,1.68,1.39,0.80,12,30,20,q,m,'975×308×218','805×554×330'],['24',7.0,7.33,6.5,4.1,2.6,2.15,0.95,24,50,25,q,m,'1055×330×231','890×673×342']],'4×1,5 mm² + T');
G('Aroma 2E','ar2e','AR2E-R32',null,[
 ['09',2.64,2.93,7.0,4.1,0.8,0.93,0.47,12,25,10,q,t,'715×194×285','720×270×495'],['12',3.5,3.81,6.5,4.1,1.32,1.19,0.52,12,25,10,q,t,'805×194×285','720×270×495'],
 ['18',5.28,5.57,7.4,4.0,1.55,1.57,1.08,12,30,20,q,m,'957×302×213','805×554×330'],['24',7.03,7.33,6.1,4.0,2.6,2.4,1.42,24,50,25,t,c,'1040×327×220','890×673×342']],'4×2,5 mm² + T');
G('Sakura B','sakb','SAKUB-R32',null,[
 ['09',2.6,2.6,6.1,4.0,0.77,0.69,0.60,15,20,15,q,t,'700×270×197','665×530×260'],['12',3.5,3.5,6.1,4.0,1.19,0.95,0.63,15,20,15,q,t,'805×270×197','665×530×260'],
 ['18',5.2,5.0,6.1,4.0,1.54,1.34,1.00,15,25,15,q,t,'908×295×225','780×560×270'],['24',7.1,7.1,6.1,4.0,2.4,2.2,1.40,15,25,15,t,c,'1025×319×223','820×635×310']],'4×1,5 mm² + T');
L.forEach(o=>{o.tipo='Pared';});
/* ===== Ampliación: datos eléctricos y carga máxima de los de pared =====
   eo = de dónde sale el dato eléctrico · mm = sección de alimentación · maxKg/maxO = carga máxima y su origen */
const pon=(re,f)=>L.filter(o=>re.test(o.id)).forEach(o=>Object.assign(o,typeof f==='function'?f(o):f));
const UKf='Ficha de Mitsubishi Electric';
[['me-ay20',.8],['me-ay25',.8],['me-ay35',.8],['me-ay42',.95],['me-ay50',1.25],['me-ap60',1.35],['me-ap71',1.8],['me-hr25',.64],['me-hr35',.68],['me-hr50',1.06],['me-hr60',1.51],['me-hr71',1.51]].forEach(([i,k])=>pon(new RegExp('^'+i+'$'),{maxKg:k,maxO:'Ficha del fabricante'}));
pon(/^me-/,{por:'Unidad exterior',alim:'3 hilos (sección no disponible)',inter:'4 hilos (sección no disponible)',eo:UKf});
pon(/^me-ay(25|35|42|50)/,o=>({eo:'Manual de servicio (automático) y ficha (hilos)',fuente:'Mitsubishi Electric, manual de servicio OBH931 y ficha MSZ-AY/AP',...({25:{pf:.6,pc:.78},35:{pf:.99,pc:1.03},42:{pf:1.3,pc:1.39},50:{pf:1.54,pc:1.47}})[o.id.slice(-2)]}));
const MH='Manual de instalación (versión HR-VF)';
pon(/^me-hr25/,{alim:'3×1,0 mm²',mm:1,inter:'4×1,0 mm²',pia:10,eo:MH,sup:'1,7 m² (manual)'});
pon(/^me-hr35/,{alim:'3×1,0 mm²',mm:1,inter:'4×1,0 mm²',pia:10,eo:MH,sup:'2,0 m² (manual)'});
pon(/^me-hr50/,{alim:'3×1,5 mm²',mm:1.5,inter:'4×1,0 mm²',pia:12,eo:MH,sup:'2,7 m² (manual)',eav:'El manual pide 12 A (no es un calibre habitual) y la ficha de la versión VF2 indica 16 A.'});
pon(/^me-hr/,{fuente:'Mitsubishi Electric, ficha MSZ-HR y manual de instalación'});
const PW='Esquemas de conexión Panasonic 2024/25';
pon(/^pa-(tz(20|25|35|42)|z(25|35))$/,{por:'Unidad interior',alim:'3×1,5 mm²',mm:1.5,inter:'4×1,5 mm²',pia:16,eo:PW});
pon(/^pa-(tz(50|60|71)|z50)$/,{por:'Unidad interior',alim:'3×2,5 mm²',mm:2.5,inter:'4×2,5 mm²',eo:PW});
pon(/^ar-alys(25|35)/,{por:'Unidad exterior',mm:1.5,eo:'Manual de Ariston'}); pon(/^ar-alys(50|70)/,{por:'Unidad exterior',mm:2.5,eo:'Manual de Ariston'});
pon(/^gi-/,{mm:2.5,eo:'Catálogo Giatsu 2026'});
Object.assign(S,{
 me_slz:['Mitsubishi Electric, fichas SLZ-M y SEZ-M (exterior SUZ-M) y manual SUZ-M','https://library.mitsubishielectric.co.uk/pdf/download_full/4170'],
 me_sez:['Mitsubishi Electric, ficha SEZ-M y manual SUZ-M','https://library.mitsubishielectric.co.uk/pdf/download_full/4171'],
 me_pla:['Mitsubishi Electric, ficha PLA-ZM y manual PUZ-ZM','https://library.mitsubishielectric.co.uk/pdf/download_full/4165'],
 me_pead:['Mitsubishi Electric, ficha PEAD-M y manual PUZ-ZM','https://library.mitsubishielectric.co.uk/pdf/download_full/4176'],
 me_mxz:['Mitsubishi Electric, catálogo multisplit 2025','https://climacom.com/wp-content/uploads/2025/06/Product-Catalogue-Multisplit-2025.pdf'],
 pa_pu:['Panasonic España (web PU3/PY3) y ficha PACi NX de la misma unidad exterior','https://www.aircon.panasonic.eu/ES_es/model/kit-50pu3z5-s-3650pu3e-u-50pz3e5/'],
 pa_pf:['Panasonic, ficha PACi NX conducto PF3','https://www.moreraclima.com/wp-content/uploads/2025/04/ficha-tecnica-Aire-Acondicionado-Conductos-Panasonic-KIT-60PF3Z5.pdf'],
 pa_m:['Panasonic, catálogo Free Multi Z 2022','https://www.panasonicproclub.com/uploads/SI/catalogues/EU%208P%20RAC%20MULTI%20Z%2022%20LR%20(003).pdf'],
 pa_mt:['Panasonic España, catálogo Multi TZ','https://www.panasonicproclub.com/uploads/ES/catalogues/2020/RAC/EU%204P%20RAC%20MULTI%20TZ%2020_esp.pdf']});
const s7='7/8"';
/* ---- Mitsubishi: exterior SUZ-M (casete SLZ y conducto SEZ) ---- */
const SUZ={25:['SUZ-M25VAR2',.65,7,20,20,12,q,t,.91,10,'3×1,5 mm² mín.',1.5,6.8],35:['SUZ-M35VAR2',.90,7,20,20,12,q,t,1.16,10,'3×1,5 mm² mín.',1.5,8.5],50:['SUZ-M50VAR2',1.20,7,20,30,30,q,m,1.66,20,'3×2,5 mm² mín.',2.5,13.5],60:['SUZ-M60VAR2',1.25,7,20,30,30,q,c,1.71,20,'3×2,5 mm² mín.',2.5,14.8],71:['SUZ-M71VAR1',1.45,7,40,30,30,t,c,2.37,20,'3×2,5 mm² mín.',2.5,14.8]};
const suz=(tipo,serie,src,pre,rows)=>rows.forEach(([n,ui,f,ca,se,sc,ex])=>{const z=SUZ[n]; add('Mitsubishi Electric',serie,src,{tipo,por:'Unidad exterior',inter:'3×1,5 mm² con polaridad (S1-S2-S3) + T 1,5',eo:'Manual de instalación SUZ-M'},[[pre+n,ui,z[0],f,ca,se,sc,z[1],z[2],z[3],null,z[4],z[5],z[6],z[7],{maxKg:z[8],maxO:'Ficha del fabricante',pia:z[9],alim:z[10],mm:z[11],amax:z[12],...(n===35?{eav:'En una versión de la SUZ-M35 el manual pide 16 A y 2,0 mm²: mira cuál tienes.'}:{}),...(ex||{})}]]);});
suz('Casete','SLZ-M (60×60)','me_slz','me-slz',[[25,'SLZ-M25FA',2.5,3.2,6.3,4.3],[35,'SLZ-M35FA',3.5,4.0,6.7,4.3],[50,'SLZ-M50FA',4.6,5.0,6.3,4.2],[60,'SLZ-M60FA',5.7,6.4,6.2,4.1]].map(r=>[...r,{dui:'570×570×245'}]));
suz('Conducto','SEZ-M','me_sez','me-sez',[[25,'SEZ-M25DA2',2.5,2.9,5.3,3.8,'790×700×200'],[35,'SEZ-M35DA2',3.5,4.2,5.9,4.1,'990×700×200'],[50,'SEZ-M50DA2',5.0,6.0,6.0,4.0,'990×700×200'],[60,'SEZ-M60DA2',6.1,7.4,5.5,4.2,'1190×700×200'],[71,'SEZ-M71DA2',7.1,8.0,5.5,3.9,'1190×700×200']].map(r=>[...r.slice(0,6),{dui:r[6],pe:'5-15-35-50 Pa'}]));
/* ---- Mitsubishi: exterior PUZ-ZM (casete PLA y conducto PEAD). tr = carga extra por tramos [hasta m, kg] ---- */
const t1=[[30,0],[40,.15],[50,.3]], t2=[[30,0],[40,.4],[55,.8]];
const PUZ={35:['PUZ-ZM35VKA2',2.0,50,q,m,t1,2.3,16,'3×1,5 mm² mín.',1.5],50:['PUZ-ZM50VKA2',2.0,50,q,m,t1,2.3,16,'3×1,5 mm² mín.',1.5],60:['PUZ-ZM60VHA2',2.8,55,t,c,t2,3.6,25,'3×2,5 mm² mín.',2.5],71:['PUZ-ZM71VHA2',2.8,55,t,c,t2,3.6,25,'3×2,5 mm² mín.',2.5],100:['PUZ-ZM100VDA',3.6,100,t,c,null,6,32],125:['PUZ-ZM125VDA',3.6,100,t,c,null,6,32],140:['PUZ-ZM140VDA',3.6,100,t,c,null,6,40]};
const puz=(tipo,serie,src,pre,rows)=>rows.forEach(([n,ui,f,ca,se,sc,pf,pc,ex])=>{const z=PUZ[n], g=n>=100; add('Mitsubishi Electric',serie,src,{tipo,por:'Unidad exterior',inter:g?null:'3×1,5 mm² con polaridad (S1-S2-S3) + T 1,5',eo:g?UKf:'Manual de instalación PUZ-ZM'},[[pre+n,ui,z[0],f,ca,se,sc,z[1],g?40:30,null,null,z[2],30,z[3],z[4],{pf,pc,tr:z[5],maxKg:z[6],maxO:g?'Ficha del fabricante':'Manual de instalación',pia:z[7],alim:z[8]||null,mm:z[9]||null,...(g?{sinExtra:1}:{}),...(ex||{})}]]);});
puz('Casete','PLA-ZM (90×90)','me_pla','me-pla',[[35,'PLA-ZM35EA2',3.6,4.1,7.5,4.7,.705,.82],[50,'PLA-ZM50EA2',5,6,7.6,4.9,1.106,1.363],[60,'PLA-ZM60EA2',6.1,7,7.2,4.6,1.452,1.707],[71,'PLA-ZM71EA2',7.1,8,7.6,4.8,1.651,1.818],[100,'PLA-ZM100EA2',9.5,11.2,7.8,4.8,2.16,2.667],[125,'PLA-ZM125EA2',12.5,14,7.48,4.73,3.473,3.889],[140,'PLA-ZM140EA2',13.4,16,7.4,4.63,3.622,4.572]]);
puz('Conducto','PEAD-M','me_pead','me-pead',[[35,'PEAD-M35JA2',3.6,4.1,6.3,4.1,.837,.911],[50,'PEAD-M50JA2',5,6,6.4,4.4,1.19,1.363],[60,'PEAD-M60JA2',6.1,7,6.2,4.2,1.487,1.59],[71,'PEAD-M71JA2',7.1,8,6.3,4.3,1.775,1.904],[100,'PEAD-M100JA2',9.5,11.2,6.6,4.4,2.262,2.546],[125,'PEAD-M125JA2',12.5,14,6.68,4.18,3.379,3.764],[140,'PEAD-M140JA2',13.4,16,6.53,4.16,3.702,4.103]].map(r=>[...r,{pe:r[0]<100?'35-50-70-100-150 Pa':'40-50-70-100-150 Pa'}]));
/* ---- Panasonic PACi NX Standard: misma unidad exterior para casete y conducto ---- hb = desnivel menor de los dos sentidos */
const PZ={36:['U-36PZ3E5',.87,7.5,10,3,15,15,15,q,m,.95,16,'4×1,5 mm²'],50:['U-50PZ3E5',1.14,7.5,15,3,20,15,15,q,m,1.33,16,'4×1,5 mm²'],60:['U-60PZ3E5A',1.15,30,15,3,40,30,15,q,m,1.30,20,'4×1,5 mm²'],71:['U-71PZ3E5A',1.32,30,17,3,40,30,20,q,c,1.49,20,'4×1,5 mm²'],100:['U-100PZ3E5',2.4,30,45,5,50,30,15,t,c,null,35,'4×2,5 mm²'],125:['U-125PZ3E5',2.8,30,45,5,50,30,15,t,c,null,40,'4×2,5 mm²'],140:['U-140PZ3E5',2.8,30,45,5,50,30,15,t,c,null,40,'4×2,5 mm²']};
const pz=(tipo,serie,src,pre,rows)=>rows.forEach(([n,ui,f,ca,se,sc,pf,pc,ex,tri])=>{const z=PZ[n]; add('Panasonic',serie,src,{tipo,por:'Unidad exterior',eo:PW},[[pre+n+(tri?'t':''),ui,tri?z[0].replace('E5','E8'):z[0],f,ca,se,sc,z[1],z[2],z[3],z[4],z[5],z[6],z[8],z[9],{hb:z[7],pf,pc,...(z[10]?{maxKg:z[10],maxO:'Documento de Panasonic'}:{}),pia:ex&&ex.pia||(tri?20:z[11]),inter:z[12],alim:null,fases:tri?3:1,...(ex||{})}]]);});
pz('Casete','PACi NX 60×60 (PY3)','pa_pu','pa-py',[[36,'S-36PY3E',3.6,null,null,null],[50,'S-50PY3E',5,null,null,null],[60,'S-60PY3E',null,null,null,null,null,null,{pia:16}]]);
pz('Casete','PACi NX 90×90 (PU3)','pa_pu','pa-pu',[[36,'S-3650PU3E',null,null,null,null],[50,'S-3650PU3E',5,5,8,4.7,1.28,1.08],[60,'S-6071PU3E',null,null,null,null],[71,'S-6071PU3E',7.1,7.1,6.8,null],[100,'S-1014PU3E',10,10,6.8,4.4,2.62,2.03],[125,'S-1014PU3E',null,null,null,null],[140,'S-1014PU3E',null,null,null,null]]);
const pf3=[[36,'S-3650PF3E',3.4,3.4,6,4,.9,.82,'30 (10-150) Pa'],[50,'S-3650PF3E',5,5,6.5,4,1.8,1.38,'30 (10-150) Pa'],[60,'S-6071PF3E',5.7,5.7,6.4,4.4,1.61,1.41,'30 (10-150) Pa'],[71,'S-6071PF3E',6.8,6.8,6,4.1,2.14,1.7,'30 (10-150) Pa'],[100,'S-1014PF3E',9.5,9.5,6.6,3.9,2.66,2.32,'40 (10-150) Pa'],[125,'S-1014PF3E',12.1,12.1,null,null,3.56,3.4,'50 (10-150) Pa'],[140,'S-1014PF3E',13.4,13.4,null,null,4.24,3.56,'50 (10-150) Pa']];
pz('Conducto','PACi NX (PF3)','pa_pf','pa-pf',pf3.map(r=>[...r.slice(0,8),{pe:r[8]}]));
pz('Conducto','PACi NX (PF3) trifásico','pa_pf','pa-pf',pf3.slice(4).map(r=>[...r.slice(0,4),r[0]===100?6.5:null,r[5],r[6],r[7],{pe:r[8]},true]));
/* ---- Giatsu conductos y casetes (catálogo 2026): carga extra a partir de 5 m ---- */
const gc=(tipo,serie,pre,rows)=>rows.forEach(([n,ui,ue,f,ca,se,sc,pf,pc,kg,gm,li,ga,lm,hm,al,mm,ex])=>add('Giatsu',serie,'gi',{tipo,inter:'3×1,5 mm² + T',por:'Unidad exterior',eo:'Catálogo Giatsu 2026'},[[pre+n,ui,ue,f,ca,se,sc,kg,5,gm,null,lm,hm,li,ga,{pf:pf/1000,pc:pc/1000,alim:al,mm,...(/^4/.test(al)?{fases:3}:{}),...(ex||{})}]]));
const A2='2×1,5 mm² + T',A25='2×2,5 mm² + T',A4='2×4 mm² + T',A6='2×6 mm² + T',T25='4×2,5 mm² + T',T4='4×4 mm² + T',T6='4×6 mm² + T';
gc('Conducto','Inspira','gi-di',[['12','GIA-DI-12INSPWF','GIA-UO-12INSP',3.5,3.56,6.5,4,1052,899,.53,15,q,t,25,10,A2,1.5,{pe:'25 (0-100) Pa'}],['18','GIA-DI-18INSPWF','GIA-UO-18INSP',4.7,4.7,6.1,4,1480,1390,.96,15,q,t,25,10,A2,1.5,{pe:'25 (0-160) Pa'}],['24','GIA-DI-24INSPWF','GIA-UO-24INSP',7.1,7.03,6.1,4,2080,1850,1.35,25,t,c,30,15,A25,2.5,{pe:'25 (0-160) Pa'}],['28','GIA-DI-28INSPWF','GIA-UO-28INSP',8.2,8.2,6.1,4,2740,2740,1.35,25,t,c,30,15,A25,2.5,{pe:'25 (0-160) Pa'}],['36','GIA-DI-36INSPWF','GIA-UO-36INSP',10.6,11.72,6.3,4.1,3270,3250,1.7,25,t,c,50,25,A25,2.5,{pe:'37 (0-200) Pa'}],['48t','GIA-DI-48INSPWF','GIA-UOT3-48INSP',14.1,16.12,6.1,4,4460,4560,1.9,25,t,c,60,30,T25,2.5,{pe:'50 (0-200) Pa'}],['60t','GIA-DI-60INSPWF','GIA-UOT3-60INSP',16.1,18.17,6.1,4,5450,5650,2.6,25,t,c,75,30,T25,2.5,{pe:'50 (0-200) Pa'}]]);
gc('Conducto','Admira Plus','gi-da',[['09','GIA-DI-09ADM2R32','GIA-UO-09ADM2R32',2.6,2.93,6.5,4.1,720,850,.65,12,q,t,25,10,A25,2.5],['12','GIA-DI-12ADM2R32','GIA-UO-12ADM2R32',3.5,3.81,6.5,4.1,1164,1285,.71,12,q,t,25,10,A25,2.5],['18','GIA-DI-18ADM2R32','GIA-UO-18ADM2R32',5.2,6.01,6.5,4.1,1590,1615,1.15,12,q,m,30,20,A4,4],['24','GIA-DI-24ADM2R32','GIA-UO-24ADM2R32',7.1,8,6.6,4.2,2280,2000,1.4,24,t,c,50,25,A4,4]]);
gc('Casete','Inspira','gi-ci',[['12','GIA-C6I-12INSPWF','GIA-UO-12INSP',3.5,3.56,6.5,4,1052,899,.53,15,q,t,25,10,A2,1.5],['18','GIA-C6I-18INSPWF','GIA-UO-18INSP',4.7,4.7,6.1,4,1480,1390,.96,15,q,t,25,10,A2,1.5],['24','GIA-C9I-24INSPWF','GIA-UO-24INSP',7,7.03,6.1,4,2080,1850,1.35,25,t,c,30,15,A25,2.5],['36','GIA-C9I-36INSPWF','GIA-UO-36INSP',10.6,11.72,6.2,4.1,3180,3280,1.7,25,t,c,50,25,A25,2.5],['48t','GIA-C9I-48INSPWF','GIA-UOT3-48INSP',14.1,16.12,6.1,4,4620,4820,1.9,25,t,c,60,30,T25,2.5],['60t','GIA-C9I-60INSPWF','GIA-UOT3-60INSP',16.1,18.17,6.1,4,5900,5800,2.6,25,t,c,75,30,T25,2.5]]);
gc('Casete','Admira Plus','gi-ca',[['09','GIA-C6I-09','GIA-UO-09',2.6,2.93,6.3,4.1,810,950,.65,12,q,t,25,10,A25,2.5],['12','GIA-C6I-12','GIA-UO-12',3.5,3.81,6.8,4.1,1015,1020,.71,12,q,t,25,10,A25,2.5],['18','GIA-C6I-18','GIA-UO-18',5.2,6.9,6.5,4.1,1550,1560,1.15,12,q,m,30,20,A4,4],['24','GIA-C9I-24','GIA-UO-24',7.1,7.62,6.3,4.1,2320,1900,1.4,24,t,c,50,25,A4,4],['30','GIA-C9I-30','GIA-UO-30',9,9.38,6.6,4.2,2750,2450,1.8,24,t,c,50,25,A4,4],['36','GIA-C9I-36','GIA-UO-36',10.5,11.14,6.7,4,3950,3000,2.4,24,t,c,75,30,A4,4],['42','GIA-C9I-42','GIA-UO-42',12,13.48,6.1,4,4200,3700,2.8,24,t,c,75,30,A6,6],['48','GIA-C9I-48','GIA-UO-48',14,16.12,6.1,4,4850,4500,2.9,24,t,c,75,30,A6,6],['36t','GIA-C9I-36','GIA-UOT3-36',10.5,11.14,6.4,4,4000,3000,2.4,24,t,c,75,30,T4,4],['48t','GIA-C9I-48','GIA-UOT3-48',14,16.12,6.1,4,4980,4580,2.9,24,t,c,75,30,T6,6],['60t','GIA-C9I-60','GIA-UOT3-60',16,18.17,6.1,4,5700,5700,3.2,24,t,c,75,30,T6,6]]);
/* ---- Multisplit: lmax = por unidad interior · ltot = suma de todas · pre = metros totales cubiertos (preU = por unidad) ---- */
const mu=(marca,serie,src,base,rows)=>rows.forEach(r=>{const [id,ue,n,f,ca,se,sc,kg,pre,gm,lmin,lmax,ltot,hm,li,ga,ex]=r; add(marca,serie,src,{tipo:'Multi',por:'Unidad exterior',...base},[[id,`${n} interiores máx.`,ue,f,ca,se,sc,kg,pre,gm,lmin,lmax,hm,li,ga,{n,ltot,...(ex||{})}]]);});
const mx=(i,ue,n,f,ca,se,sc,pf,pc,kg,lm,lt,hm,li,ga,pia,amax,ex)=>['me-mxz'+i,ue,n,f,ca,se,sc,kg,lt,0,null,lm,lt,hm,li,ga,{pf,pc,pia,amax,maxKg:kg,maxO:'Catálogo del fabricante: no lleva carga extra',hb:10,...(ex||{})}];
const i3={alim:'3×2,5 mm²',mm:2.5,inter:'4 hilos por interior',eo:'Manual de instalación MXZ'}, i2={alim:null,inter:'4 hilos por interior (sección no disponible)',eav:'15 A es el dato del catálogo, pero no es un calibre habitual en España.'};
mu('Mitsubishi Electric','MXZ','me_mxz',{eo:'Catálogo del fabricante'},[mx('2f33','MXZ-2F33VF4',2,3.3,4,6.1,4,.85,.91,.8,15,20,10,q+' ×2',t+' ×2',15,10,i2),mx('2f42','MXZ-2F42VF4',2,4.2,4.5,8.7,4.6,.98,.88,1,20,30,15,q+' ×2',t+' ×2',15,12.2,i2),mx('2f53','MXZ-2F53VFH4',2,5.3,6.4,8.6,4.5,1.4,1.56,1,20,30,15,q+' ×2',t+' ×2',15,12.2,i2),mx('3f54','MXZ-3F54VF4',3,5.4,7,8.5,4.6,1.32,1.4,2.4,25,50,15,q+' ×3',t+' ×3',25,18,i3),mx('3f68','MXZ-3F68VF4',3,6.8,8.6,7.9,4.1,1.84,1.91,2.4,25,60,15,q+' ×3',t+' ×3',25,18,i3),mx('4f72','MXZ-4F72VF4',4,7.2,8.6,8.1,4.1,1.85,1.87,2.4,25,60,15,q+' ×4',m+' ×1 + '+t+' ×3',25,18,i3),mx('4f80','MXZ-4F80VF4',4,8,8.8,7.6,4.1,2.25,2,2.4,25,60,15,q+' ×4',m+' ×1 + '+t+' ×3',25,18,i3),mx('4f83','MXZ-4F83VF2',4,8.3,9.3,8.5,4.7,1.97,2,2.4,25,70,15,q+' ×4',m+' ×1 + '+t+' ×3',25,21.4),mx('5f102','MXZ-5F102VF2',5,10.2,10.5,8.2,4.7,2.8,2.28,2.4,25,80,15,q+' ×5',m+' ×1 + '+t+' ×4',25,21.4),mx('6f120','MXZ-6F120VF2',6,12,14,6.86,4.06,3.6,3.31,2.4,25,80,15,q+' ×6',m+' ×1 + '+t+' ×5',32,29.8)]);
pon(/^me-mxz/,{aviso:'La tabla del catálogo se lee mal por columnas: confirma la carga con la placa.'});
const pm=(i,n,f,ca,se,sc,pf,pc,kg,pre,gm,lm,lt,hm,pia,al,mmv)=>['pa-'+i.toLowerCase(),'CU-'+i+'TBE',n,f,ca,se,sc,kg,pre,gm,3,lm,lt,hm,q+' ×'+n,t+' ×'+n,{pf,pc,pia,alim:al,mm:mmv,inter:'4×1,5 mm² por interior',ltmin:6}];
mu('Panasonic','Free Multi Z (TBE)','pa_m',{eo:PW},[pm('2Z35',2,3.5,4.2,8.5,4.6,.72,.86,1.12,20,15,20,30,10,16,'3×1,5 mm²',1.5),pm('2Z41',2,4.1,4.6,8.5,4.6,.9,.96,1.12,20,15,20,30,10,16,'3×1,5 mm²',1.5),pm('2Z50',2,5,5.6,8.5,4.6,1.18,1.21,1.12,20,15,20,30,10,16,'3×1,5 mm²',1.5),pm('3Z52',3,5.2,6.8,8.5,4.2,1.09,1.47,2.1,30,20,25,50,15,16,'3×2,5 mm²',2.5),pm('3Z68',3,6.8,8.5,8,4.2,1.86,2.15,2.1,30,20,25,60,15,16,'3×2,5 mm²',2.5),pm('4Z68',4,6.8,8.5,8,4.2,1.55,1.9,2.1,30,20,25,60,15,20,'3×2,5 mm²',2.5),pm('4Z80',4,8,9.4,7.9,4.7,1.98,2.03,2.72,45,20,25,70,15,20,'3×2,5 mm²',2.5),pm('5Z90',5,9,10.4,8.5,4.68,2.2,2.15,2.72,45,20,25,80,15,25,'3×4 mm²',4)]);
pon(/^pa-(2z|3z|4z|5z)/,{aviso:'Son los TBE. Los nuevos CBE llevan otra carga de fábrica: no uses esta ficha para ellos.'});
pon(/^pa-2z(35|41|50)$/,{eav:'El catálogo del equipo recomienda 2,5 mm²; los esquemas de conexión, 1,5 mm².'});
mu('Panasonic','Multi TZ (TBE)','pa_mt',{eo:PW},[pm('2TZ41',2,4.1,4.4,7.1,4.3,null,null,.9,20,15,20,30,10,16,'3×1,5 mm²',1.5),pm('2TZ50',2,5,5.7,7,4.2,null,null,.9,20,15,20,30,10,16,'3×1,5 mm²',1.5),pm('3TZ52',3,5.2,6.8,7.6,4.2,null,null,2.1,30,20,25,50,15,16,'3×2,5 mm²',2.5)]);
const am=(i,ue,n,kg,lm,lt,ga,pia,mmv)=>['ar-'+i,ue,n,null,null,null,null,kg,null,15,null,lm,lt,15,q+' ×'+n,ga,{preU:5,hb:10,hint:10,pia,alim:mmv===1.5?'3G1,5 mm² H07RN-F':'3G2,5 mm² H07RN-F',mm:mmv,inter:'4G1,5 mm² H07RN-F por interior'}];
mu('Ariston','Alys R32 multi','ar_m',{eo:'Manual de Ariston'},[am('dual50','Dual 50 XD0C-O',2,1.3,25,40,t+' ×2',20,1.5),am('trial80','Trial 80 XD0C-O',3,1.57,30,60,t+' ×3',30,1.5),am('quad110','Quad 110 XD0C-O',4,2.1,35,80,t+' ×3 + '+m+' ×1',30,2.5),am('penta121','Penta 121 XD0C-O',5,2.4,35,80,t+' ×4 + '+m+' ×1',30,2.5)]);
const gm_=(i,n,f,ca,se,sc,pf,pc,kg,lm,lt,al,mmv,ga)=>['gi-mo'+i,`GIA-MO${i}IX41B2R32`,n,f,ca,se,sc,kg,null,12,null,lm,lt,15,ga?null:q+' ×'+n,ga?null:t+' ×'+n,{pf:pf/1000,pc:pc/1000,hint:10,alim:al,mm:mmv,inter:'3×1,5 mm² + T por interior',aviso:'El catálogo dice 12 g/m a partir de 7,5 m, sin aclarar si son por unidad o en total. Mira el manual y escribe los metros totales cubiertos.'}];
mu('Giatsu','Multi IX41B2','gi',{eo:'Catálogo Giatsu 2026'},[gm_('2-14',2,4.1,4.3,6.6,3.8,1269,1144,1.1,25,40,A25,2.5),gm_('2-18',2,5.2,5.5,6.1,4,1641,1482,1.25,25,40,A4,4),gm_('3-18',3,5.3,5.3,7.1,3.9,1432,1233,1.5,30,60,A4,4),gm_('3-21',3,6.1,6.2,6.7,4,1848,1671,1.5,30,60,A4,4),gm_('3-27',3,7.91,7.91,6.3,3.8,2729,2133,1.85,30,60,A4,4),gm_('4-28',4,8.2,8.3,6.9,3.8,2538,2184,2.1,35,80,A4,4,1),gm_('4-36',4,10.6,10.6,6.5,4.1,3232,2857,2.1,35,80,A4,4,1),gm_('5-42',5,12.3,12.3,6.6,3.6,4100,3819,2.9,35,80,A6,6,1)]);
window.MODELOS=L;
})();
