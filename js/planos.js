/* PLANOS: el guion técnico de «El Otoño Quieto». Dice qué se ve en cada escena; no contiene ni cambia textos.
   e(escena, lugar, luz, "personajes y objetos", {ajustes})
   Figuras: nombre[!][*tamaño]:lado,cerca[,altura] · «!» la gira · lado: − izquierda / + derecha · cerca: + hacia la cámara */
window.PALETAS={
 tarde:   {cen:"#231a3a",hor:"#a8543f",glo:"#ffb45e",luz:"#ffd09a",hilo:"#d8924e",pulso:"#ffe9c0",suelo:"#3a2a26",ac:"#f3b173",tin:"#f7dcc4"},
 anochece:{cen:"#11142f",hor:"#6a4560",glo:"#f08e64",luz:"#ffc09a",hilo:"#a98aa8",pulso:"#ffe2cc",suelo:"#26202c",ac:"#efae8c",tin:"#d6c3cc"},
 noche:   {cen:"#060a1c",hor:"#26345c",glo:"#8aa4d6",luz:"#c3d5ff",hilo:"#7f9cd0",pulso:"#eef4ff",suelo:"#121726",ac:"#bccff2",tin:"#b3bcd8"},
 candil:  {cen:"#070a1c",hor:"#2c2f54",glo:"#ffb765",luz:"#ffcf8e",hilo:"#8a8fb8",pulso:"#fff0d0",suelo:"#1a1822",ac:"#ffc885",tin:"#e6cfb6"},
 manana:  {cen:"#2f4a6a",hor:"#b79a86",glo:"#ffdca6",luz:"#fff0cc",hilo:"#cfae7a",pulso:"#fff8dc",suelo:"#3e3a34",ac:"#f5cf96",tin:"#f3e6d6"},
 dia:     {cen:"#34506c",hor:"#a89a92",glo:"#ffcf96",luz:"#ffe8c4",hilo:"#c89a66",pulso:"#fff2d4",suelo:"#40372f",ac:"#f2c28c",tin:"#f0e0ce"},
 brillo:  {cen:"#1c1640",hor:"#5a7a86",glo:"#a0f0c4",luz:"#d8b8ff",hilo:"#7f8fc0",pulso:"#e0ffe8",suelo:"#24262e",ac:"#b4ecca",tin:"#e0e4e6"},
 mareo:   {cen:"#0a0714",hor:"#4a3466",glo:"#b48ae0",luz:"#d8c0ff",hilo:"#7a62a0",pulso:"#f0e4ff",suelo:"#17131f",ac:"#d6bdf2",tin:"#c2b2d2"},
 tierra:  {cen:"#150c08",hor:"#4c2c18",glo:"#ff9c48",luz:"#ffcb84",hilo:"#c98444",pulso:"#ffe4ae",suelo:"#3e281c",ac:"#f3b67c",tin:"#ecd2b4"},
 tierraN: {cen:"#0c0809",hor:"#2f1d1a",glo:"#d8763c",luz:"#ffb870",hilo:"#8a5a3c",pulso:"#ffd6a0",suelo:"#291b18",ac:"#eaab7c",tin:"#d0b09a"},
 rio:     {cen:"#1c2f3c",hor:"#6f8a8a",glo:"#c2ddd0",luz:"#e8fff2",hilo:"#7fb0a4",pulso:"#eefff6",suelo:"#33393a",ac:"#b4dccd",tin:"#dce4dc"},
 lluvia:  {cen:"#121c28",hor:"#435764",glo:"#93b0b8",luz:"#cfe6ea",hilo:"#5f8a94",pulso:"#def2f4",suelo:"#22292e",ac:"#b2d0d6",tin:"#bccace"},
 copa:    {cen:"#3a4f6e",hor:"#a7a6a4",glo:"#f3e2c6",luz:"#fff6e2",hilo:"#c2b9a4",pulso:"#ffffff",suelo:"#4a4a44",ac:"#e9d9b8",tin:"#eeeae0"},
 frio:    {cen:"#1f3a54",hor:"#8aa6b6",glo:"#e0f4ff",luz:"#ffffff",hilo:"#a4c8dc",pulso:"#ffffff",suelo:"#3b4a52",ac:"#c6e4f4",tin:"#d8e4ea"},
 estrellas:{cen:"#040718",hor:"#1b2a56",glo:"#7f9ae0",luz:"#c8d6ff",hilo:"#6f86c4",pulso:"#eef2ff",suelo:"#161a2c",ac:"#bccbfa",tin:"#aeb6d8"},
 sueno:   {cen:"#1a1038",hor:"#7a4a6a",glo:"#ffc98a",luz:"#ffe4b8",hilo:"#c088a0",pulso:"#fff0da",suelo:"#2a1c30",ac:"#f4c4a8",tin:"#ecd6d0"},
 papel:   {cen:"#1c1210",hor:"#5a3a24",glo:"#ffbe66",luz:"#ffdc9e",hilo:"#c08a4e",pulso:"#ffeec4",suelo:"#4a3224",ac:"#f6c584",tin:"#f0dcc0"},
 mercado: {cen:"#2a2440",hor:"#a86450",glo:"#ffbe78",luz:"#ffdcac",hilo:"#c08a64",pulso:"#ffecd0",suelo:"#40302c",ac:"#f5ba8c",tin:"#f2d8c4"},
 flor:    {cen:"#231338",hor:"#86527e",glo:"#dba0ff",luz:"#f4dcff",hilo:"#a878b8",pulso:"#fbeaff",suelo:"#33253a",ac:"#e2b8f4",tin:"#e4d2e6"},
 cobre:   {cen:"#33405a",hor:"#b56c42",glo:"#ffc56c",luz:"#ffe2a8",hilo:"#d6904a",pulso:"#fff0cc",suelo:"#4a3022",ac:"#f7be7c",tin:"#f6dec2"},
 alba:    {cen:"#2f4466",hor:"#d09a7c",glo:"#ffe0a0",luz:"#fff4d0",hilo:"#d8a864",pulso:"#fffbe0",suelo:"#40362e",ac:"#f9cf94",tin:"#f7e6d2"}
};
(function(){
const PI=Math.PI;
/* Lugares: punto del mundo y hacia dónde mira la cámara. El árbol está en el centro; el suelo es 0. */
const L={
 claro:{o:[0,0,9],az:0},izq:{o:[-6.5,0,8],az:-.55},porche:{o:[12,0,11.5],az:.72},dentro:{o:[17,0,15],az:.72},linde:{o:[-14,0,13],az:-.78},corteza:{o:[0,0,6.4],az:0},
 gal:{o:[0,-11.5,9],az:0},gal2:{o:[8,-11.5,7],az:.8},gal3:{o:[-8,-11.5,7],az:-.8},
 repisa:{o:[-1,9,5.6],az:-.25},terraza:{o:[0,9,6.4],az:0},ter2:{o:[4.6,9,4.6],az:.8},ter3:{o:[-4.8,9,4.4],az:-.8},sexto:{o:[4.6,9,6],az:.12},
 copa:{o:[0,20,7.5],az:0},copa2:{o:[7,20,3.5],az:1.1},copa3:{o:[-7,20,3.5],az:-1.1},borde:{o:[0,20,14.6],az:PI},
 miedo:{o:[-4.75,9,8],az:.1},ira:{o:[-2.85,9,8.4],az:.06},alegria:{o:[-.95,9,8.6],az:0},preocupa:{o:[.95,9,8.6],az:0},tristeza:{o:[2.85,9,8.4],az:-.06},
 biblio:{o:[0,15,-8.5],az:PI},biblio2:{o:[-3,15,-8.5],az:PI+.3},mercado:{o:[-7,15,-6.5],az:PI+.85},bordeH:{o:[4.5,15,-12.5],az:0},
 bosque:{o:[-18,0,17],az:-.62},bosque2:{o:[-24,0,9],az:-1.2},camino:{o:[-12,0,22],az:-.35}
};
const luces={ // cielo de cada paleta
 tarde:{sol:1,nubes:.55,hojas:.07},anochece:{estrellas:.4,nubes:.5,hojas:.05},noche:{estrellas:1,nubes:.35,luna:.8,hojas:.04},candil:{estrellas:1,nubes:.3,hojas:.03},manana:{sol:.6,nubes:.5,hojas:.05},dia:{nubes:.6,hojas:.05},
 brillo:{nubes:.6,estrellas:.2,aire:"purpurina"},mareo:{nubes:.4,estrellas:.7,aire:"giro"},tierra:{aire:"polvo"},tierraN:{aire:"polvo"},rio:{nubes:.8,rios:1,aire:"polvo",viento:.4},lluvia:{nubes:.9,rios:1,aire:"lluvia",viento:.6},
 copa:{nubes:.75,viento:1},frio:{nubes:.7,viento:.9,aire:"nieve"},estrellas:{estrellas:1,nubes:.15,viento:.5},sueno:{estrellas:.4,nubes:.5,aire:"plumas"},papel:{aire:"polvo",nubes:.3},mercado:{nubes:.5,sol:.5},flor:{nubes:.5,aire:"esporas",viento:.4},
 cobre:{nubes:.45,sol:.6,hojas:.75,alfombra:1},alba:{nubes:.45,sol:1,hojas:.3,alfombra:.35}
};
const P={},e=(ids,l,pal,fig="",x={})=>ids.split(" ").forEach(k=>P[k]=Object.assign({l,pal,fig},x));

e("inicio","claro","tarde","tu:.9,3.4 lin:-1.9,-.3 teo_tocon!:3.4,-.6",{d:16,y:4.4,el:-.17});
e("mapa","claro","noche","",{d:34,y:12,el:-.16,luna:.9});
e("cuaderno","porche","candil","cuaderno*.62:0,.2",{d:5,y:.95});

/* I · El Claro */
e("p1_01","claro","anochece","tu:.2,2.6 lin:-1.7,-.6 teo_tocon!:2.3,-.2",{d:12.5,y:3.6,el:-.17,nubes:.6});
e("p1_02","claro","anochece","teo_tocon:.5,0 lin:-2.4,-1.5",{d:5.6,y:.95});
e("p1_02a","claro","anochece","teo_tocon:.3,0",{d:4.2,y:.9});
e("p1_03","claro","candil","lin_linterna:.9,0 piedras*1.3:-.5,.5 teo:2.4,-.8",{d:6.8,luna:0});
e("p1_03a","claro","candil","piedra_amarilla*1:-.4,0 lin_mira:1.4,-1",{d:5.6,y:.95});e("p1_03r","claro","candil","piedra_roja*1:-.4,0 lin_mira:1.4,-1",{d:5.6,y:.95});e("p1_03v","claro","candil","piedra_verde*1:-.4,0 lin_mira:1.4,-1",{d:5.6,y:.95});
e("p1_03n","claro","mareo","piedra_negra*1.2:-.4,0 lin_linterna:1.5,-.9",{d:5.6,y:.95,aire:"polvo"});
e("p1_04","porche","noche","lin_mira:.9,.2 tu:-1.1,.7 cabaña:.6,-5",{d:7.6,y:1.6});
e("p1_05","porche","manana","cabaña:.3,-1.6 lin:-1.7,.9",{d:9.5,y:1.9});
e("p1_05a","corteza","manana","teo_oreja:.8,.2 tu_oreja:-.7,.5 lin:2.6,-.2",{d:6.6,y:1.4,signo:"cuenta"});
e("p1_05b","claro","dia","tu:-.6,.6 teo_reloj:1,.1 lin_mira:2.5,-.6",{d:7.2,signo:"apoyo"});
e("p1_05c","claro","dia","papel*.95:-.5,.2,.15 lin_dedo:1.3,-.4",{d:5.8,y:1.1});
e("p1_05d","claro","dia","tu_sentado:-.6,.6 lin_suelo:.9,.1 teo:2.5,-.9",{d:6.4,y:.95});
e("p1_06","linde","brillo","mauro_brillo:.2,.2 lin_mira:2.1,-.4 teo:-1.5,-.3 rojo1*1.6:-3,-4 rojo2*1.7:3.4,-5",{d:7.4,y:1.35});
e("p1_06a","linde","mareo","tu_tumbado:-.3,.5 mauro_brillo:1.2,-.7 teo!:-1.6,-.4",{d:6.4,y:1,signo:"espiral"});
e("p1_06b","linde","noche","mauro_brillo:1.1,-.3 tu:-.8,.6 teo!:-2,-.6",{d:7,luna:.5});
e("p1_06c","linde","anochece","mauro_brillo*1:1.9,-4.5 tu:-.6,.7 teo:.7,.2 lin:-2,-.8",{d:8,y:1.5});
e("p1_07","porche","candil","papel*.75:.1,.7,.2 lin_sentada:1.5,-.1 teo!:-1.5,-.2 cabaña:.4,-5",{d:6.8,y:1.25});
e("p1_08","dentro","candil","interior:0,-1.8 mesa_linterna:0,0 lin_sentada:1.65,.05 teo!:-1.75,-.5",{d:8.6,y:1.65,estrellas:.8});
e("p1_09","corteza","manana","brote*1.3:-.3,.5,.55 teo:1.4,0",{d:4.6,y:1.3});
e("p1_cuaderno","claro","anochece","cuaderno*.62:-.1,.2",{d:5.2,y:1});

/* II · Las Galerías */
e("p2_01","porche","dia","escalera*1.15:.1,-.6 lin_linterna:1.7,.4 teo!:-1.8,.4",{d:8,y:1.5});
e("p2_02","gal","tierra","galeria*1.15:0,-2.2 berta:1.5,.1 caldero:.4,.5 niño:-1.5,.6 vecino!:-2.4,-.8",{d:9.2,y:1.7});
e("p2_03","gal","tierra","galeria*1.15:0,-2.2 lin_mira:-1.2,.2 berta:1.2,0 caldero:.2,.5 teo:2.4,-.4",{d:8.6,y:1.6});
e("p2_03a","gal2","tierra","ocho_cuenco:.2,0 tu:-1.6,1 lin:2.1,-.7",{d:7.2,signo:"ocho"});
e("p2_03a2","gal2","tierra","ocho_arco:.1,0 ocho_cielo*.9:2,-1.4 teo!:-2,-.6",{d:7.4,signo:"ocho"});
e("p2_03b","gal3","tierra","tu:-.7,.6 teo:.7,.2 lin_mira:2,-.5 botas*.8:-.2,1.4",{d:7,y:1.15});
e("p2_03b1","gal3","tierraN","tu_sentado:-.5,.5 lin_suelo:.8,.2 teo:2.2,-.5 lampara:-1.7,.5",{d:6.2,y:.95});
e("p2_03b2","gal3","tierra","lin_linterna:.9,0 tu:-.9,.5 teo:2.3,-.6",{d:6.6});
e("p2_03c","gal","tierra","berta_pliegue:.7,0 teo_ríe!:-1,.2 galeria*1.15:0,-2.4 caldero:2.1,-.4",{d:7.2,y:1.3});
e("p2_03d","gal2","tierraN","hoja_pared*.9:-.7,.1,.35 tomasa:1.2,0 lampara*1.3:.2,-.3,1.5",{d:5.8,y:1.2});
e("p2_04 p2_04b","gal3","tierraN","mauro_gris:.6,0 tu:-1.1,.8 lampara:2,-.4,.9 lampara:-2.2,-.8,1.1",{d:6.6});
e("p2_04a","gal3","tierraN","mauro_gris:.1,0 tu:-.7,.35 lin:2.4,-2.6",{d:6.2});
e("p2_04c","gal","tierra","lin_frente:.4,0 tu:-1,.8 caldero:1.7,.1",{d:6});
e("p2_05","gal","tierraN","maestro:.3,-.2 pizarra:1.9,-.5 teo_dentro:-1.1,.2 seguidor1:2.9,-1.2 seguidor2:-2.1,-.8 seguidor3:-.4,-1.3",{d:8,y:1.4});
e("p2_05a","gal","tierraN","teo_dentro:.5,0 tu:-1,.7 pizarra:2.1,-1",{d:6});
e("p2_05b","gal","tierraN","maestro:.5,-1 sienta1:-.7,.2 sienta2:.4,.4 sienta1:1.5,.2 tu:-2,1.7",{d:8,y:1.3});
e("p2_06","gal2","tierraN","teo_mochila:.3,0 lin_mira:-1.6,.3 escalera*1.1:.9,-2.4 reloj*.5:1.9,.6,.1",{d:7.2,y:1.4});
e("p2_07","gal","tierraN","lin_sentada:.9,0 lampara*1.4:-.2,.3,.55 mesa_larga*.62:-.6,.1 tu:-1.9,.9",{d:6,y:1.05});
e("p2_07b","gal2","tierraN","escalera*1.3:.3,-.6 tu:0,.6,.25",{d:7,y:1.5});
e("p2_08","gal3","tierra","raiz_blanca*1.5:-.3,.2 tomasa:1.5,-.3",{d:5,y:.95});
e("p2_cuaderno","gal","tierra","cuaderno*.62:-.1,.2 lampara:1.9,-.2",{d:5.2,y:1});

/* III · El Tronco y los ríos */
e("p3_01","repisa","rio","lin_mira:-.9,0 tu_anda:.8,.6",{d:9.5,y:2.1,rios:0,el:-.08});
e("p3_02","terraza","rio","tu:-1.2,1.6 lin_mira:.2,1 tablon*.9:2,-.5 barca*.9:.9,-1.2",{d:11,y:1.6,el:.16});
e("p3_02m","miedo","frio","tu_anda:0,.2",{d:6.8,rios:1,aire:"polvo",el:.1});
e("p3_02i","ira","tarde","tu_anda:0,.2",{d:6.8,rios:1,el:.1,aire:"esporas"});
e("p3_02a","alegria","manana","tu_anda:0,.4",{d:6.8,rios:1,el:.1,aire:"purpurina"});
e("p3_02p","preocupa","rio","tu:0,.4 lin_mira:1.9,-1.2",{d:7,el:.1,signo:"ruido"});
e("p3_02t","tristeza","lluvia","tu:0,.4",{d:7.4,el:.1});
e("p3_03","terraza","rio","tablon*.9:1.9,-1 rosendo:.9,.1 anciana:-1.3,.6 vecina:-2.4,-.6 niño:0,1.1",{d:8.8,y:1.4,el:.06});
e("p3_03a","terraza","rio","barca*1.05:.3,0 barquera:1.1,-.3 tu:-1.5,.7 tablon*.8:-.6,-2.2 lin_suelo:2.9,-1.4",{d:7.6,y:1.3});
e("p3_03b","ter2","rio","puesto_plantas*.95:.1,0 rosendo:1.8,-.3 tu:-1.7,.9",{d:7,y:1.25});
e("p3_03c","ter3","dia","vaso*1.4:-.6,.4 lin_mira:1.3,-.4",{d:5.2,y:1.05,rios:0});
e("p3_03d","terraza","rio","puentes*.95:0,-.8 anciana:0,.8 tu:-1.7,.7",{d:8,y:1.25,rios:0});
e("p3_04","ter2","tarde","carro_agua*.95:.2,-.3 mauro_camarero:1.2,.5 lin_linterna:-2.3,-1 vecina:-.9,.9",{d:8,y:1.45,rios:.6});
e("p3_04a","ter2","lluvia","mauro_camarero:.9,0 tu:-.9,.7",{d:6.4});
e("p3_04b","ter2","anochece","mauro_camarero:1,0 tu:-.8,.7 vecina!:-2,-.2 carro_agua*.9:1.8,-1.9",{d:7,rios:.6});
e("p3_04c","ter2","anochece","mauro_camarero:1.2,-.1 tu:-.6,.6 lin_linterna:2.8,-2.2",{d:6.8,rios:.6});
e("p3_05","sexto","lluvia","tu:0,.4 lin_mira:-2.2,-1.6",{d:9,y:1.6,el:.12,aire:"polvo",sexto:1});
e("p3_05a","sexto","lluvia","tu_sentado:-.2,.9",{d:7,y:1.1,el:.12,sexto:1});
e("p3_05b","sexto","lluvia","lin_suelo:.7,.3 tu_sentado:-.7,.5",{d:6,y:1,el:.08,aire:"polvo",sexto:1});
e("p3_06","repisa","manana","hojitas*1.1:-.3,.4,.2 lin_mira:1.3,0",{d:5.4,y:1.2});
e("p3_cuaderno","terraza","rio","cuaderno*.62:-.1,.2",{d:5.2,y:1});

/* IV · La Copa */
e("p4_01","copa","copa","tu:-.4,1.1 lin_mira:1.5,.1",{d:12,y:3.2,el:-.1});
e("p4_02","copa","copa","lin_mira:.7,.2 tu:-1,.8",{d:9.5,y:2.2,el:-.04});
e("p4_02a","borde","copa","meditadora:.7,0 tu_sentado:-.7,.1",{d:6.8,y:1.05,signo:"ondas",viento:.4});
e("p4_02b","copa2","frio","laguna*1.05:0,-.4 frio:1.3,.2 chico:-.2,.5 lin_mira:-1.9,.7",{d:7.8,y:1.25,el:.06});
e("p4_02b1","copa2","frio","chico_manta:-.2,.4 tu:-1.4,.7 frio:2.3,-2.8 laguna*1.05:0,-1.2",{d:6.8,y:1.1,aire:"polvo"});
e("p4_02b2","copa2","frio","chico_caido:-.2,.5 lin_suelo:1.1,.1 frio:2.4,-1.4 laguna*1.05:0,-1.2",{d:6.6,y:1});
e("p4_02b3","copa2","frio","lin_suelo:.8,.1 chico_caido:-.3,.5 tu:-2.2,1.6 laguna*1.05:0,-1.2",{d:7.4,y:1.1});
e("p4_02c","copa3","sueno","anillos*1.05:0,-1.4,.7 soñadora*.85:.1,.4 telefono*.35:0,-1.2,2.2",{d:8,y:1.8});
e("p4_02d","borde","copa","espaldas:.9,-.8 roca:.9,-.9 lin_mira:-.9,.3",{d:7,y:1.15,viento:.5});
e("p4_02d1","borde","mareo","ventanilla*.95:0,-.6,.5 lin_suelo:1.5,.5 tu_sentado:-1.4,.6",{d:7,y:1.4,signo:"espejo",aire:"polvo"});
e("p4_02dp","copa","copa","lin_mira:.3,.3 tu:-.6,.5 piedra_verde*.35:1.6,.4",{d:7});
e("p4_03","borde","estrellas","mauro_estrellas:.6,0 tu:-1.1,.7 lin:2.3,-1.4",{d:7,y:1.5,el:-.08});
e("p4_03a","borde","estrellas","llama*1.1:.1,.2 tu_sentado:-1.1,.9 mauro_estrellas:1.7,-.9",{d:6.4,y:1.15,aire:"giro"});
e("p4_03b","borde","estrellas","mauro_estrellas:1.2,-.4 tu:-.8,.6 lin_mira:2.6,-2",{d:7});
e("p4_03c","borde","estrellas","tu_sentado:0,.4",{d:9,y:2.2,el:-.14});
e("p4_04","borde","tarde","telefono*.95:-.4,0,.35 tu:1.2,-.6",{d:6,y:1.35,viento:.6});
e("p4_04a","borde","tarde","tu:-.6,0 lin_mira:1.2,.8",{d:7.4});
e("p4_04b","borde","tarde","tu_borde:-.6,0 lin_suelo!:.6,0",{d:7,y:1.1});
e("p4_05","borde","anochece","reloj*1:-.1,0,.35",{d:5.6,y:1.4,signo:"cuenta"});
e("p4_cuaderno","copa","copa","cuaderno*.62:-.1,.2",{d:5.2,y:1});

/* V · La Biblioteca y el Mercado */
e("p5_01","biblio","papel","estanteria*1.2:0,-2 sello:.4,.2 tu:-1.2,1 lin_mira:2.6,1.2",{d:9.4,y:2});
e("p5_02","biblio","papel","estanteria*1.2:0,-2 sello:.5,.3",{d:7.6,y:1.7});
e("p5_02a","biblio","papel","ficha*.85:-.6,.3,.45 sello:1.3,-.2 estanteria*1.2:0,-2.2",{d:6.4,y:1.35});
e("p5_02b","biblio2","tierraN","aurora*1.05:0,0 sello:1.9,-.6 estanteria*1.2:0,-2.6",{d:7.2,y:1.3});
e("p5_02b1","biblio2","tierraN","aurora*1.05:.1,0 tu_borde:-1.3,.6,.05 medica:1.9,-.5 hermano:2.7,-1",{d:7,y:1.2});
e("p5_02b2","biblio2","candil","medica:.7,0 tu:-.8,.6 hermano:2,-.6 aurora*.9:.4,-2.6",{d:7.4,y:1.3});
e("p5_02c","bordeH","flor","flor*1.05:0,-.3 sienta1:-1.1,.9 sienta2:.6,1 sello:2,-.2",{d:8,y:1.6});
e("p5_02d","mercado","mercado","puesto_doce:.4,0 tendera:1.6,-.3 sello:-.8,.4",{d:6.8,y:1.3});
e("p5_03","biblio","candil","teo_vuelve:.7,0 lin_frente:-1.4,-.5 estanteria*1.2:0,-2.6",{d:7,y:1.4});
e("p5_03a","biblio","candil","teo_banco:.6,0 lin_frente:-1.2,-.4 tu_sentado:-.5,1.3 estanteria*1.2:0,-2.6",{d:7.2,y:1.3});
e("p5_03b","biblio","candil","reloj*.9:-.6,.3,.3 teo_banco:1.1,-.2",{d:5.8,y:1.15});
e("p5_04","mercado","mercado","mauro:.6,0 carro_vacio:1.9,-.7 lin_mira:-1.8,-.2 toldos*1.05:.4,-3.4",{d:8.2,y:1.55});
e("p5_04a","mercado","tarde","mauro:.8,0 tu:-.8,.6 toldos*1.05:.4,-3.4",{d:6.8});
e("p5_04d","mercado","anochece","mauro:.8,0 tu:-.8,.6 carro_vacio:2.1,-1",{d:6.6});
e("p5_04b","mercado","candil","mauro_suelo:1.1,0 lin_suelo!:-1.1,0 tu_sentado:0,.8 carro_vacio:2,-.9",{d:6.6,y:1});
e("p5_04c","mercado","anochece","tu_anda:-.3,1.4 mauro:1.6,-2.4 lin_mira!:.5,-2.6",{d:8.2,y:1.4});
e("p5_05","bordeH","estrellas","tu_borde:-.3,0 telefono*.55:1.1,.1,.4",{d:7.4,y:1.5});
e("p5_06","mercado","manana","florecillas*1.4:-.4,.4,.2 teo_banco:1.4,-.5",{d:5.8,y:1.1});
e("p5_cuaderno","biblio","papel","cuaderno*.62:-.1,.2 estanteria*1.2:0,-2.6",{d:5.8,y:1.1});

/* VI · El Bosque que cae */
e("p6_01","bosque","cobre","tu:-.6,.8 lin_mira:1.2,0 rojo1*1.7:-3.6,-3.5 rojo2*1.8:3.2,-4.5 rojo3*1.6:.6,-7",{d:10,y:2.8,el:-.12,hojas:1});
e("p6_02","bosque","cobre","casa_hojas*1.1:.9,-1 casa_hojas*.9:-2.3,-3.5 lin_mira:-.8,.7 rojo3*1.7:3.8,-4",{d:9,y:1.9});
e("p6_02a","bosque2","cobre","papelera:.8,0 tu_sentado:-.8,.6 rojo2*1.7:2.8,-3.5",{d:6.4,y:1.05});
e("p6_02b","bosque2","cobre","esterillas*1.05:0,-.2 facilitadora:.7,-.3 lin_mira:-1.6,.6 sienta1:2,-.2 rojo1*1.7:-3,-4.5",{d:8,y:1.3,el:.05});
e("p6_02b1","bosque2","noche","esterillas*1.05:0,-.2 lin_suelo:.6,.4 tu_sentado:-.5,.6 sienta1:-1.9,-.4 sienta2:1.8,-.6",{d:7.4,y:1.2,el:.05,signo:"umbral",hojas:.4,alfombra:1});
e("p6_02b2","bosque2","tarde","botas*1.2:.5,.3 tu_sentado:-1,.5 rojo1*1.7:3,-4",{d:6,y:.95,hojas:.7,alfombra:1});
e("p6_02c","bosque","manana","casa_hojas*1.15:.9,-1.4 tu:-.7,.5 teo_vuelve:1.9,.3 rojo2*1.7:-3.4,-4",{d:8.4,y:1.7,hojas:.7,alfombra:1,viaje:2});
e("p6_02d","bosque","dia","llanten*1.25:-.5,.4 cesto:1.4,-.4",{d:5.2,y:1.05,hojas:.5,alfombra:1});
e("p6_03","camino","cobre","mauro_barre:.9,0 lin_frente:-1.1,-.3 rojo3*1.7:3,-4.5 rojo1*1.6:-3.6,-5",{d:7.4,y:1.5});
e("p6_03a","camino","noche","lin_mira:.7,0 tu:-.7,.5 mauro_barre:2.8,-3.6",{d:7,hojas:.5,alfombra:1});
e("p6_03b","camino","tarde","lin_mira:.7,0 tu:-.7,.5 mauro_barre:2.8,-3.6",{d:7,hojas:.6,alfombra:1});
e("p6_03c","camino","manana","lin_mira:.7,0 tu:-.7,.5 mauro_barre:2.8,-3.6",{d:7,hojas:.6,alfombra:1});
e("p6_04","bosque","tarde","tu:0,.8 rojo1*1.7:-3.4,-4 rojo2*1.7:3,-5 casa_hojas*.8:1.6,-4",{d:11,y:2.8,el:-.1,hojas:.9,alfombra:1});
e("p6_04l","bosque","cobre","lin:.4,0 monton:-1.1,.4 rojo3*1.7:3,-4",{d:6.2,y:1.2});
e("p6_04m","camino","cobre","mauro_barre:.7,0 monton*1.2:-.8,.4 rojo1*1.7:-3,-4.5",{d:6.2,y:1.2});
e("p6_04t","bosque","tarde","teo_banco:.7,0 casa_hojas*1:1.4,-2.4 tu:-1,.6",{d:6.8,y:1.3,hojas:.7,alfombra:1});
e("p6_05","dentro","candil","interior:0,-1.8 mesa_linterna:-.4,-.2 lin_sentada:1.7,-.3 telefono_vivo*.55:-.5,.9,.35",{d:7.4,y:1.45});
e("p6_cuaderno","bosque","cobre","cuaderno*.62:-.1,.2",{d:5.2,y:1});
e("p6_final","corteza","alba","tu_oreja:0,.5",{d:10,y:3,el:-.14,signo:"cuenta"});
e("p6_fA","corteza","alba","tu_oreja:-.9,.5 hojitas*1:.9,.3,1.5",{d:8,y:2.2,el:-.12,signo:"cuenta"});
e("p6_fB","corteza","sueno","anillos*1.15:0,.4,.3",{d:7.4,y:2.2,signo:"cuenta"});
e("p6_fC","corteza","alba","llanten*1:.5,.8 tu_sentado:-.9,.9",{d:6.4,y:1.2,signo:"cuenta"});
e("p6_fD","corteza","tarde","tu_oreja:0,.5",{d:7,y:1.6,el:-.06,signo:"cuenta",hojas:.3,alfombra:.35});

const base={d:7,y:1.25,az:0,el:-.02,savia:.98,viento:.25,rios:0,estrellas:0,nubes:.3,aurora:0,luna:0,sol:0,hojas:0,alfombra:0,aire:"polvo",signo:"",sexto:0};
window.PLANO=k=>{const p=P[k]||P.inicio,l=L[p.l],q=Object.assign({},base,luces[p.pal],p);
 const c=Math.cos(l.az),s=Math.sin(l.az),en=(a,b,h=0)=>[l.o[0]+a*c+b*s,l.o[1]+h,l.o[2]-a*s+b*c];
 q.lugar=p.l;q.m=en(0,0,q.y);q.piso=l.o[1];q.az=l.az+(p.az||0);const n={};q.figs=(p.fig||"").split(" ").filter(Boolean).map(t=>{const m=/^([^:!*]+)(!)?(?:\*([\d.]+))?:(.+)$/.exec(t),v=m[4].split(",").map(Number);n[m[1]]=(n[m[1]]||0)+1;return{a:v[0],b:v[1],id:m[1]+"#"+n[m[1]],n:m[1],gira:!!m[2],s:+(m[3]||1),p:en(v[0],v[1],v[2]||0)}});return q};
window.PLANOS_LISTA=Object.keys(P);window.LUGARES=L;
})();
