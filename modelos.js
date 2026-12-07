/* Marcas y modelos: datos de instalación por equipo (1x1 de pared, R32).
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
window.MODELOS=L;
})();
