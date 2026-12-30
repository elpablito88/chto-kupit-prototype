import React from 'react';
import view from './template.html';
class DCLogic extends React.Component { render() { return view(this.renderVals()); } }
const PHONE = () => Math.min(screen.width, window.innerWidth) < 600 && matchMedia('(pointer: coarse)').matches;
const B = 'assets/';
const LG = {chevron:'6e9d3d2d29c50733abf0f607a3927683.png',shell:'482a75e701d18262b03430f37ad0b76b.png',kinder:'9f1701831c9c73894c5d2fe7771ce9aa.png',gulf:'6c1b158c3bf573f1088159a713f3d463.png',eagl:'87fa7770167adcfc52b1cac33825387d.png',yandex:'c66d678ec20a4adcca3d538ac7c67d9c.png',rosneft:'a6b428fbd829d2d24b0b4d3c634bd537.png',apple:'f59b84c75572b449247fbeb245ceb5ea.png',ozon:'7a2018789b517fb7013a6d7d9613b862.png',irao:'ff1df554f28cd0d0a011233f8076ff55.png',bats:'5c0719d064a15b1159973f344bd76a06.png',as7:'581c50324795195c33cb7e3c5d04e822.png',nike:'b340847800ca8578d618e278ed066475.png',anto:'f86b05af7cf07f5abfa0fa37e627e3b0.png',moment:'ed7d27dccadd79adcdce812d6ac99870.png',temp:'2b731586102427026a1cbf329e71c675.png',rost:'f071a9d360ce07733d340326e859e1b7.png',check:'34943e7b68267b19725c297da77cd68c.png',raif:'bb6bc2fc4be51110abdaecba10249923.png',yd:'9c94738d319db62d965bf129e9f8a101.png',finam:'a19ac0a76e80c0480616e50d862d8955.png',x5:'2c53ed2a1e32eda4a64c885202136ca0.png',coca:'fa8d7223fd2d839ae0f17765f90672ed.png',usd:'474d1abcd71c057540af0cb4ec62fb4c.png',cny:'ad09f8889c9bec5f7488de8e8fe23569.png',moex:'d3b18300f4f46a770f3aafe2f910a6eb.png',stories:'7695b650501e55998118394afb91fed7.png'};
const src = (k) => B + LG[k];
Object.assign(LG, {"n_btc":"ae1c90f0b87aa6723ea89b0470642e58.png","n_eth":"df1691b794a9f3b0b9527443f027b9bc.png","n_sol":"9cb6c7a8eb2da9b7723489e0d09b8569.png","n_xrp":"5106ba6c1d87bea4637ef50e39ca8c8a.png","n_bnb":"a0e6d0badd765b47d3ec43c631a1c468.png","n_trx":"2b5a13b7d9f111ef9fdc8fa0273d64e2.png","n_link":"af5b869dc07a9be768b486f02402491f.png","n_doge":"36a5ccfd116f06551dcf7a3e3334c9ba.png","n_ada":"0fb45bb7a2bc78442860906789900df6.png","n_ltc":"b29df8870eefe750dafc1e08acb44b6a.png","n_coinbase":"74d24a0b421349debdd8f97bdab18e75.png","n_robinhood":"316b4650fd1c3f7bc685de9e39d33ab4.png","n_nvidia":"8a8451f202c8a5720d72274b4815944e.png","n_microsoft":"bfefd173a44ce0c072803bc346004e4f.png","n_google":"46eef5baf730b69b30052446c1b21350.png","n_meta":"7c86fee901d66a6d01d2ae0cd52c3d00.png","n_vk":"64b040da82883ccf0463ae41a3bbec7e.png","n_@t":"4e25a6f61fa97a452de812e1a2f20f1d.svg","n_amd":"21006aec8e070938eb9209651d67d031.png","n_broadcom":"739ebdf13247ccd3031fff39de036c9a.png","n_intel":"d782aea1032fa0c95bb41fcd860a5f60.png","n_qualcomm":"a0fbbeb6d148f43e3d865821cb38fa30.png","n_arm":"6562e249e47d1eb1cea3a92538bde981.png","n_palantir":"3c081237651b058eece6273200c27843.png","n_paloaltonetworks":"98dab071cbb5fe73805aea44dbd74e97.png","n_fortinet":"b4c43fe643832b9d9f1b4249beb0a8cd.png","n_cloudflare":"806314cbd2079b80935a53ace2f4dc77.png","n_okta":"6d4af47d507c6a1e3bd11c784854f3aa.png","n_sony":"c111ee4b2f9785502318a5e8d426b15e.png","n_roblox":"5940778f48e71c0ae579449e751451b5.png","n_unity":"19ad03661d661f5a7024a131e4432758.png","n_tesla":"8aa8606a96aa39d25a9eb842f06699dd.png","n_toyota":"4eb8607c0e855d0f1fdd2472394b2d58.png","n_ferrari":"152367510d9d5f0f68c1ab6213eed48c.png","n_ford":"7fe3771d6b5fcb8e288d1f9f9333be44.png","n_@sber":"307a74420d1e0a8a3a248d9135f98fa2.svg","n_@lkoh":"bea69c2792759b5b8644df7a1a3f7a79.svg","n_@gazp":"4969acbbee3614cd8a604236c5535359.svg","n_@vtb":"1b3d9fbc98ccd0887fbc35ec59bb658e.svg"});
// Знаков после запятой у бумаг дешевле единицы
const RDP = {"z_xrp": 4, "z_trx": 4, "z_doge": 4, "z_ada": 4, "z_elmt": 4};
let IS2 = false;
const N = '\u00a0';
const num = (v, d) => { const p = Math.abs(v).toFixed(d === undefined ? 2 : d).split('.'); return p[0].replace(/\B(?=(\d{3})+$)/g, N) + (p[1] ? ',' + p[1] : ''); };
// [название, подпись, логотип или буква, цена, валюта, изменение, %, теги]
const RAW = {
chevron:['Chevron','NSDQ • Chevron Corp.','chevron',153.61,'$',13.8,2.59,'int oil div exp'],
shell:['Shell','MEME • Shell LLC.','shell',815,'$',0,0,'int oil div exp'],
kinder:['Kinder Morgan','NYSE • Kinder Morgan','kinder',27.65,'$',-0.99,1,'int oil div'],
gulf:['Gulf Energy Dev. LTD','NYSE • Gulf LTD','gulf',56.56,'$',-9.55,3.17,'int oil'],
eagl:['The 2023 ETF Series Trust Eagle','NYSE • EAGL','eagl',210.24,'$',0.07,0.28,'int fund'],
yandex:['Яндекс','MOEX • Yandex','yandex',495.65,'₽',13.8,0.59,'ru tech'],
rosneft:['Роснефть','MOEX • ROSN','rosneft',495.65,'₽',13.8,0.59,'ru oil div exp'],
apple:['Apple Inc.','NSDQ • AAPL','apple',210.24,'$',-8.99,0.99,'int tech div'],
ozon:['OZON-адр','MOEX • OZON','ozon',3587.5,'₽',-119.5,3.17,'ru tech'],
coca:['Coca-Cola','MOEX • KO','coca',495.65,'₽',13.8,0.59,'int cons div'],
finam:['FINAM Bank','MOEX','finam',4125,'₽',22.1,0.54,'ru bank'],
x5:['X5 Retail Group','MOEX','x5',18.69,'₽',-0.01,0,'ru cons'],
raif:['Raiffeisen Bank Int.','NASDAQ','raif',18.69,'₽',-0.01,0,'int bank'],
yd:['YD1!','NASDAQ','yd',4257,'$',0,0,'int fut'],
lun:['Лунная пряжа','MOEX • LUNP','Л',284.3,'₽',-3.42,1.19,'ru cons div'],
zvl:['НПО «Звездный лен» — привилегированные','MOEX • ZVLNP','З',612.5,'₽',-8.1,1.31,'ru cons div'],
brz:['Березовый дом','MOEX • BRZD','Б',421.5,'₽',3.1,0.74,'ru cons div'],
mst:['Мастерская часов','MOEX • MSTC','М',268.9,'₽',-1.2,0.44,'ru cons div'],
svz:['Связь Поволжья','MOEX • SVPV','С',148.2,'₽',-0.6,0.4,'ru tech div'],
kod:['Кодовая мастерская','MOEX • KODM','К',2310,'₽',41,1.81,'ru tech'],
gli:['Глиняный дракон','MOEX • GLDR','Г',1846,'₽',22.5,1.23,'ru metal exp div'],
rud:['Рудная верста','MOEX • RUDV','Р',73.18,'₽',0.94,1.3,'ru metal exp div'],
zol:['Золотой запас','MOEX • ZLZP','З',12.84,'₽',0.11,0.86,'ru metal fund'],
iva:['Ива 001P-03','MOEX • Облигации','И',986.4,'₽',1.2,0.12,'ru bond short'],
zvb:['Звездный лен БО-02','MOEX • Облигации','З',1004.7,'₽',0,0,'ru bond short float'],
sev:['Северный причал 1P-05','MOEX • Облигации','С',1012.1,'₽',-2.3,0.23,'ru bond float'],
obl:['Облачный причал','MOEX • OBLP','О',312.4,'₽',2.6,0.84,'ru tech div'],
sig:['Сигнал Урала','MOEX • SGNU','С',87.15,'₽',-0.4,0.46,'ru tech div'],
ekr:['Экран и звук','MOEX • EKRZ','Э',640,'₽',5.5,0.87,'ru tech div'],
nit:['Цифровая нить','MOEX • CNIT','Ц',455.8,'₽',-3.1,0.68,'ru tech div'],
t1:['Paper Boat Tech','NASDAQ • PBTC','P',7.2,'$',0.11,1.55,'int tech div'],
t2:['Foxglove Soft','NASDAQ • FXGS','F',9.4,'$',-0.08,0.84,'int tech div'],
t3:['Acorn & Cloud','NASDAQ • ACLD','A',8.1,'$',0.05,0.62,'int tech div'],
t4:['Quiet Owl Data','NASDAQ • QOWL','Q',6.3,'$',0.02,0.32,'int tech div'],
t5:['Lantern Net','NASDAQ • LNTN','L',5.9,'$',-0.07,1.17,'int tech div'],
med:['Медный колокол','MOEX • MDKL','М',214.6,'₽',1.9,0.89,'ru metal div exp'],
ser:['Серебряный ручей','MOEX • SRRU','С',530,'₽',-4.2,0.79,'ru metal div'],
olo:['Оловянный солдатик','MOEX • OLSD','О',318.3,'₽',2.7,0.86,'ru metal div exp'],
sru:['Северная кузница','MOEX • SVKZ','С',96.4,'₽',0.5,0.52,'ru metal div exp'],
m1:['Copper Kettle','NYSE • CPKT','C',7.1,'$',0.06,0.85,'int metal div'],
m2:['Silver Thimble','NYSE • SLTM','S',8.8,'$',-0.1,1.12,'int metal div'],
m3:['Iron Acorn','NYSE • IRAC','I',6.4,'$',0.03,0.47,'int metal div'],
m4:['Golden Button','NYSE • GLDB','G',9.7,'$',0.14,1.46,'int metal div'],
m5:['Tin Whistle','NYSE • TNWH','T',5.9,'$',-0.02,0.34,'int metal div'],
skv:['Тихая скважина','MOEX • TSKV','Т',143.2,'₽',0.9,0.63,'ru oil div exp'],
fon:['Газовый фонарь','MOEX • GFNR','Г',88.7,'₽',-0.6,0.67,'ru oil div'],
pla:['Синее пламя','MOEX • SNPL','С',267.5,'₽',3.3,1.25,'ru oil div exp'],
ogo:['Дальний огонек','MOEX • DOGN','Д',391,'₽',-1.8,0.46,'ru oil div'],
o1:['Quiet Derrick','NYSE • QDRK','Q',6.6,'$',0.04,0.61,'int oil div'],
o2:['Blue Lamp Oil','NYSE • BLMP','B',8.2,'$',-0.09,1.08,'int oil div'],
o3:['Old Lighthouse Gas','NYSE • OLHG','O',7.7,'$',0.1,1.32,'int oil div'],
o4:['Red Kettle Oil','NYSE • RKTL','R',5.6,'$',0.01,0.18,'int oil div'],
o5:['Barrel & Rope','NYSE • BRLR','B',9.1,'$',-0.05,0.55,'int oil div'],
b1:['Банк «Копилка»','MOEX • KPLK','К',118.9,'₽',0.7,0.59,'ru bank div'],
b2:['Банк «Ключ»','MOEX • KLCH','К',342,'₽',-2.4,0.7,'ru bank div'],
b3:['Банк «Маяк»','MOEX • MAYK','М',76.3,'₽',0.3,0.39,'ru bank div'],
b4:['Банк «Ясень»','MOEX • YASN','Я',505.5,'₽',4.1,0.82,'ru bank div'],
b5:['Банк «Сундук»','MOEX • SNDK','С',231.7,'₽',-1.1,0.47,'ru bank div'],
n1:['Penny Jar Bank','NYSE • PJAR','P',8,'$',0.05,0.63,'int bank div'],
n2:['Old Oak Bank','NYSE • OOAK','O',6.2,'$',-0.04,0.64,'int bank div'],
n3:['Teapot Savings','NYSE • TPOT','T',9.3,'$',0.08,0.87,'int bank div'],
n4:['Willow Coin Bank','NYSE • WLCN','W',7.4,'$',0.02,0.27,'int bank div'],
n5:['Brass Key Bank','NYSE • BKEY','B',5.8,'$',-0.06,1.02,'int bank div'],
hle:['Теплый хлеб','MOEX • THLB','Т',189.4,'₽',1.4,0.74,'ru cons div'],
c1:['Cinnamon Bakery','NYSE • CNMB','C',7.9,'$',0.07,0.89,'int cons div'],
c2:['Woolly Sock','NYSE • WSCK','W',6.1,'$',-0.03,0.49,'int cons div'],
c3:['Button & Thread','NYSE • BTHR','B',8.6,'$',0.09,1.06,'int cons div'],
c4:['Morning Tea','NYSE • MTEA','M',5.7,'$',0.02,0.35,'int cons div'],
d1:['Лунная пряжа 001P-02','MOEX • Облигации','Л',991.3,'₽',0.8,0.08,'ru bond short'],
d2:['Рудная верста БО-01','MOEX • Облигации','Р',978.6,'₽',-1.4,0.14,'ru bond short float'],
d3:['Облачный причал 1P-01','MOEX • Облигации','О',995.2,'₽',0.6,0.06,'ru bond short float'],
d4:['Медный колокол БО-03','MOEX • Облигации','М',983.9,'₽',1.1,0.11,'ru bond float'],
f1:['Фонд «Широкий рынок»','MOEX • SHRN','Ш',11.42,'₽',0.05,0.44,'ru fund'],
f2:['Фонд «Дивидендный сад»','MOEX • DVSD','Д',9.86,'₽',-0.03,0.3,'ru fund'],
f3:['Фонд «Тихая гавань»','MOEX • TGVN','Т',13.07,'₽',0.02,0.15,'ru fund'],
f4:['Фонд «Цифровой лес»','MOEX • CLES','Ц',7.31,'₽',0.08,1.11,'ru fund'],
g1:['Paper Boat ETF','NYSE • PBTF','P',8.4,'$',0.06,0.72,'int fund'],
g2:['Lighthouse ETF','NYSE • LHSF','L',9.9,'$',-0.04,0.4,'int fund'],
g3:['Quiet Garden ETF','NYSE • QGRD','Q',7.6,'$',0.03,0.4,'int fund'],
g4:['Old Clock ETF','NYSE • OCLK','O',6.8,'$',0.01,0.15,'int fund'],
// ——— v2: темы помощника
z_btc:["Bitcoin","Крипто • BTC","n_btc",48937.59,"$",680.43,1.41,"crypto coin",""],
z_eth:["Ethereum","Крипто • ETH","n_eth",1571.91,"$",18.49,1.19,"crypto coin",""],
z_sol:["Solana","Крипто • SOL","n_sol",60.11,"$",1.01,1.71,"crypto coin",""],
z_xrp:["XRP","Крипто • XRP","n_xrp",0.7668,"$",-0.0124,1.59,"crypto coin",""],
z_bnb:["BNB","Крипто • BNB","n_bnb",462.73,"$",4.17,0.91,"crypto coin",""],
z_trx:["TRON","Крипто • TRX","n_trx",0.286,"$",0.0008,0.28,"crypto coin",""],
z_link:["Chainlink","Крипто • LINK","n_link",7.67,"$",0.07,0.97,"crypto coin",""],
z_doge:["Dogecoin","Крипто • DOGE","n_doge",0.0475,"$",-0.0001,0.14,"crypto coin",""],
z_ada:["Cardano","Крипто • ADA","n_ada",0.1242,"$",0.0005,0.41,"crypto coin",""],
z_ltc:["Litecoin","Крипто • LTC","n_ltc",39.76,"$",-1.91,4.58,"crypto coin",""],
z_ibit:["iShares Bitcoin Trust","NASDAQ • IBIT","B",27.75,"$",0.39,1.41,"int crypto fund","#0f7b6c"],
z_etha:["iShares Ethereum Trust","NASDAQ • ETHA","E",11.87,"$",0.14,1.19,"int crypto fund","#3b3b46"],
z_gbtc:["Grayscale Bitcoin Trust","NYSE • GBTC","G",38.17,"$",0.53,1.41,"int crypto fund","#5b2be0"],
z_fibit:["Фьючерс на Bitcoin Trust","MOEX • IBIT-3.27","Ф",28.14,"$",0.39,1.41,"ru crypto futx","#e5202e"],
z_fetha:["Фьючерс на Ethereum Trust","MOEX • ETHA-3.27","Ф",12.04,"$",0.14,1.19,"ru crypto futx","#e5202e"],
z_coin:["Coinbase","NASDAQ • COIN","n_coinbase",168.4,"$",3.88,2.36,"int crypto",""],
z_mstr:["Strategy","NASDAQ • MSTR","S",121.7,"$",3.68,3.12,"int crypto","#e0591a"],
z_hood:["Robinhood","NASDAQ • HOOD","n_robinhood",84.9,"$",-0.63,0.74,"int crypto",""],
z_mara:["MARA Holdings","NASDAQ • MARA","M",8.62,"$",-0.17,1.94,"int crypto","#8a1538"],
z_nvda:["Nvidia","NASDAQ • NVDA","n_nvidia",188.2,"$",2.31,1.24,"int tech ai chip div",""],
z_msft:["Microsoft","NASDAQ • MSFT","n_microsoft",486.1,"$",1.84,0.38,"int tech ai game div",""],
z_goog:["Alphabet","NASDAQ • GOOGL","n_google",312.6,"$",-1.63,0.52,"int tech ai div",""],
z_meta:["Meta","NASDAQ • META","n_meta",664.3,"$",5.99,0.91,"int tech ai div",""],
z_amzn:["Amazon","NASDAQ • AMZN","a",231.8,"$",-0.63,0.27,"int tech ai","#ff9900"],
z_vk:["ВК","MOEX • VKCO","n_vk",296.4,"₽",-2.81,0.94,"ru tech game",""],
z_t_:["Т-Технологии","MOEX • T","n_@t",254.68,"₽",-1.54,0.6,"ru tech bank div",""],
z_head:["Хэдхантер","MOEX • HEAD","h",2914,"₽",31.13,1.08,"ru tech div","#e0001b"],
z_astr:["Группа Астра","MOEX • ASTR","А",268.5,"₽",-3.7,1.36,"ru tech cyber div","#1b4ed8"],
z_posi:["Группа Позитив","MOEX • POSI","П",1086.4,"₽",23.07,2.17,"ru tech cyber div","#e5202e"],
z_sofl:["Софтлайн","MOEX • SOFL","С",81.2,"₽",-0.53,0.65,"ru tech cyber ai","#6d28d9"],
z_dias:["Диасофт","MOEX • DIAS","Д",1894,"₽",8.67,0.46,"ru tech div","#0f766e"],
z_data:["Аренадата","MOEX • DATA","А",97.6,"₽",0.8,0.83,"ru tech ai div","#0ea5a4"],
z_mtss:["МТС","MOEX • MTSS","М",214.8,"₽",0.75,0.35,"ru tech div","#e30611"],
z_rtkm:["Ростелеком","MOEX • RTKM","Р",61.3,"₽",-0.13,0.21,"ru tech cyber div","#7700ff"],
z_amd:["AMD","NASDAQ • AMD","n_amd",214.9,"$",-2.43,1.12,"int tech ai chip",""],
z_tsm:["TSMC","NYSE • TSM","T",302.4,"$",2.28,0.76,"int tech chip ai div","#c8102e"],
z_avgo:["Broadcom","NASDAQ • AVGO","n_broadcom",349.3,"$",4.86,1.41,"int tech chip ai div",""],
z_intc:["Intel","NASDAQ • INTC","n_intel",37.2,"$",-0.78,2.05,"int tech chip",""],
z_qcom:["Qualcomm","NASDAQ • QCOM","n_qualcomm",173.5,"$",0.5,0.29,"int tech chip div",""],
z_arm:["Arm","NASDAQ • ARM","n_arm",114.6,"$",-1.02,0.88,"int tech chip",""],
z_elmt:["Элемент","MOEX • ELMT","Э",0.1284,"₽",0.0009,0.71,"ru tech chip","#2563eb"],
z_pltr:["Palantir","NASDAQ • PLTR","n_palantir",181.3,"$",4.32,2.44,"int tech ai",""],
z_panw:["Palo Alto Networks","NASDAQ • PANW","n_paloaltonetworks",187.9,"$",1.19,0.64,"int tech cyber",""],
z_crwd:["CrowdStrike","NASDAQ • CRWD","C",478.2,"$",-6.15,1.27,"int tech cyber","#e01f3d"],
z_ftnt:["Fortinet","NASDAQ • FTNT","n_fortinet",81.4,"$",0.42,0.52,"int tech cyber",""],
z_net:["Cloudflare","NYSE • NET","n_cloudflare",201.7,"$",3.62,1.83,"int tech cyber",""],
z_okta:["Okta","NASDAQ • OKTA","n_okta",88.3,"$",-0.36,0.41,"int tech cyber",""],
z_sonyg:["Sony","NYSE • SONY","n_sony",26.4,"$",0.15,0.57,"int tech game div",""],
z_ntdoy:["Nintendo","OTC • NTDOY","N",17.9,"$",-0.15,0.83,"int game div","#e60012"],
z_ttwo:["Take-Two","NASDAQ • TTWO","T",247.1,"$",2.83,1.16,"int game","#1f2937"],
z_rblx:["Roblox","NYSE • RBLX","n_roblox",83.6,"$",-1.46,1.72,"int game",""],
z_unity:["Unity","NYSE • U","n_unity",44.2,"$",0.9,2.08,"int tech game",""],
z_tsla:["Tesla","NASDAQ • TSLA","n_tesla",451.7,"$",8.55,1.93,"int auto",""],
z_tm:["Toyota","NYSE • TM","n_toyota",214.3,"$",0.73,0.34,"int auto div",""],
z_race:["Ferrari","NYSE • RACE","n_ferrari",371.5,"$",-2.47,0.66,"int auto div",""],
z_ford:["Ford","NYSE • F","n_ford",13.2,"$",0.08,0.61,"int auto div",""],
z_kmaz:["КАМАЗ","MOEX • KMAZ","К",87.4,"₽",-0.5,0.57,"ru auto div","#0b5cab"],
z_svav:["Соллерс","MOEX • SVAV","С",518,"₽",4.01,0.78,"ru auto div","#334155"],
z_dcrm:["Делимобиль","MOEX • DELI","Д",104.6,"₽",-1.5,1.41,"ru auto tech","#16a34a"],
z_ozph:["Озон Фармацевтика","MOEX • OZPH","О",51.2,"₽",0.48,0.94,"ru health div","#0284c7"],
z_prmd:["Промомед","MOEX • PRMD","П",402.5,"₽",-2.92,0.72,"ru health","#7c3aed"],
z_mdmg:["Мать и дитя","MOEX • MDMG","М",1384,"₽",15.33,1.12,"ru health div","#db2777"],
z_gemc:["ЕМС","MOEX • GEMC","Е",826.3,"₽",1.9,0.23,"ru health div","#0d9488"],
z_lly:["Eli Lilly","NYSE • LLY","L",1042.6,"$",9.09,0.88,"int health div","#d52b1e"],
z_jnj:["Johnson & Johnson","NYSE • JNJ","J",206.4,"$",0.35,0.17,"int health div","#c8102e"],
z_nvo:["Novo Nordisk","NYSE • NVO","N",50.8,"$",-0.7,1.35,"int health div","#001965"],
z_pfe:["Pfizer","NYSE • PFE","P",25.3,"$",-0.06,0.24,"int health div","#0000c9"],
z_plzl:["Полюс","MOEX • PLZL","П",2286.4,"₽",35.34,1.57,"ru metal div exp","#b45309"],
z_gmkn:["Норникель","MOEX • GMKN","Н",146.2,"₽",0.99,0.68,"ru metal div exp","#0077c8"],
z_chmf:["Северсталь","MOEX • CHMF","С",948.6,"₽",-7.94,0.83,"ru metal div exp","#1d4ed8"],
z_nlmk:["НЛМК","MOEX • NLMK","Н",106.7,"₽",-0.45,0.42,"ru metal div exp","#0369a1"],
z_magn:["ММК","MOEX • MAGN","М",29.4,"₽",0.09,0.31,"ru metal div","#475569"],
z_rual:["Русал","MOEX • RUAL","Р",34.8,"₽",0.36,1.04,"ru metal exp","#dc2626"],
z_alrs:["Алроса","MOEX • ALRS","А",41.9,"₽",-0.5,1.18,"ru metal div exp","#0891b2"],
z_tgld:["Т-Капитал Золото","MOEX • TGLD","З",13.6,"₽",0.13,0.96,"ru metal fund","#ca8a04"],
z_sber:["Сбербанк","MOEX • SBER","n_@sber",274.28,"₽",2.18,0.8,"ru bank ai div",""],
z_lkoh:["Лукойл","MOEX • LKOH","n_@lkoh",4748,"₽",33.0,0.7,"ru oil div exp",""],
z_gazp:["Газпром","MOEX • GAZP","n_@gazp",83.32,"₽",0.61,0.74,"ru oil exp",""],
z_nvtk:["Новатэк","MOEX • NVTK","Н",1173,"₽",-6.96,0.59,"ru oil div exp","#0055a5"],
z_tatn:["Татнефть","MOEX • TATN","Т",583.7,"₽",2.56,0.44,"ru oil div exp","#15803d"],
z_sibn:["Газпром нефть","MOEX • SIBN","Г",492.3,"₽",-1.78,0.36,"ru oil div exp","#0369a1"],
z_sngs:["Сургутнефтегаз ап","MOEX • SNGSP","С",41.6,"₽",0.22,0.52,"ru oil div exp","#1d4ed8"],
z_vtbr:["ВТБ","MOEX • VTBR","n_@vtb",51.44,"₽",-0.26,0.51,"ru bank div",""],
z_svcb:["Совкомбанк","MOEX • SVCB","С",12.9,"₽",0.06,0.47,"ru bank div","#f05a22"],
z_bspb:["Банк Санкт-Петербург","MOEX • BSPB","Б",334.8,"₽",2.1,0.63,"ru bank div","#be123c"],
z_cbom:["МКБ","MOEX • CBOM","М",7.84,"₽",-0.03,0.38,"ru bank","#b91c1c"],
z_mgnt:["Магнит","MOEX • MGNT","М",3042,"₽",-26.39,0.86,"ru cons div","#e11d2a"],
z_lent:["Лента","MOEX • LENT","Л",1826,"₽",23.97,1.33,"ru cons","#003c96"],
z_belu:["НоваБев","MOEX • BELU","Н",407.5,"₽",1.18,0.29,"ru cons div","#1e3a8a"],
z_lqdt:["ВИМ Ликвидность","MOEX • LQDT","Л",1.9462,"₽",0.0,0.04,"ru fund","#4338ca"],
z_tmos:["Т-Капитал Индекс МосБиржи","MOEX • TMOS","И",6.42,"₽",0.02,0.31,"ru fund","#ca8a04"],
z_sbmx:["Первая Топ акций","MOEX • SBMX","П",18.27,"₽",0.05,0.28,"ru fund","#21a038"],
z_eqmx:["ВИМ Индекс МосБиржи","MOEX • EQMX","В",132.4,"₽",0.44,0.33,"ru fund","#4338ca"],
z_sbgb:["Первая ОФЗ","MOEX • SBGB","О",14.06,"₽",-0.02,0.12,"ru fund","#21a038"]
};
const PAL = [['#d9a8f7','#5c12a3'],['#f7c6a8','#7d2f0b'],['#a8d4f7','#0f4371'],['#f5e08a','#5e4700']];
const U = {};
Object.keys(RAW).forEach((id, i) => {
  const r = RAW[id], isLogo = !!LG[r[2]], up = r[5] > 0, z = r[5] === 0 || r[6] === 0;
  const s = r[5] < 0 ? '−' : '+', pal = PAL[i % 4];
  U[id] = { id, n: r[0], sub: r[1], ex: r[1].split(' ')[0], hasLg: isLogo, noLg: !isLogo, lg: isLogo ? src(r[2]) : '', letter: r[2], lbg: pal[0], lfg: pal[1],
    nu: id.startsWith('z_'), px: num(r[3], RDP[id]) + N + r[4], big: num(r[3], r[3] > 4000 ? (r[4] === '₽' ? 1 : 0) : 2), code: r[4] === '₽' ? 'RUB' : 'USD', rub: r[3] * (r[4] === '$' ? 96.23 : 1),
    chg: z ? '0,00%' : s + num(r[5], RDP[id]) + N + r[4] + ' (' + num(r[6]) + '%)', pct: (z ? (r[5] < 0 ? '↘ ' : '') : up ? '↗ ' : '↘ ') + num(r[6]) + '%',
    tc: r[5] > 0 ? '#1ea977' : r[5] < 0 ? '#fa5255' : '#8a8a98', gc: r[5] > 0 ? '#1d9169' : r[5] < 0 ? '#e84144' : '#6f6f7c', tags: r[7].split(' ') };
  if (r[8]) Object.assign(U[id], { lbg: r[8], lfg: '#fff' });
});
// Выдуманные бумаги: в v2 уступают место настоящим
Object.values(U).forEach((u) => { if (!u.tags.some((t) => /^(coin|futx|fut|fund|bond|idx)$/.test(t))) u.tags.push('stock'); });
const fict = (u) => !u.ref && !u.nu && u.noLg;
const CH = [[58,64,60,66,62,72,76,70,78,34,30,40,42,38,46,44,86,92,96,84,94,90],[88,92,86,95,82,78,80,60,58,44,40,46,42,50,38,44,36,48,40,30,36,28],[50,54,62,58,70,66,74,70,64,72,60,68,56,50,58,46,52,44,56,48,60,54]];
const chart = (i) => { const p = CH[i % 3].map((y, k) => (k ? 'L' : 'M') + (k * 10.48).toFixed(1) + ' ' + y).join(' '); return { line: p, area: p + ' L220 136 L0 136 Z' }; };
Object.keys(U).forEach((k, i) => Object.assign(U[k], chart(i)));
U.coca.glow = 'rgba(235,23,41,.3)'; U.ozon.glow = 'rgba(0,91,255,.35)';
U.coca.about = 'Компания обладает высокой ценовой устойчивостью, генерирует стабильные денежные потоки и более 60 лет подряд увеличивает дивидендные выплаты.';
U.ozon.about = 'Компания демонстрирует потенциал роста благодаря развитию онлайн-торговли, расширению сети доставки и увеличению числа пользователей';

U.x5.glow = 'rgba(95,175,45,.3)'; U.yandex.glow = 'rgba(252,63,29,.3)'; U.apple.glow = 'rgba(190,190,205,.25)';
U.x5.about = 'Управляет сетями «Пятерочка», «Перекресток» и «Чижик». Выручка зависит от потребительского спроса и цен на продукты';
U.yandex.about = 'Развивает поиск, рекламу, такси, доставку и облачные сервисы. Основная часть выручки приходит из России';
U.apple.about = 'Выпускает смартфоны, компьютеры и часы, зарабатывает на подписках и магазине приложений';

// Условия, которые понимает помощник
const T = {
tech:{l:'Технологии',g:'sec',re:/технолог|айти|\bit\b|софт|интернет|маркетплейс|разработ/},
oil:{l:'Нефть и газ',g:'sec',re:/нефт|(^|\s)газ/},
metal:{l:'Металлы и золото',g:'sec',re:/металл|золот|никел/},
cons:{l:'Потребительские товары',g:'sec',re:/потреб|ритейл|ретейл|магазин|одежд|продукт/},
bank:{l:'Банки',g:'sec',re:/банк/},
bond:{l:'Облигации',g:'kind',re:/облигац|купон|бонд/},
fund:{l:'Фонды',g:'kind',re:/фонд|etf|бпиф/},
float:{l:'Плавающий купон',g:'x1',re:/флоатер|плавающ/},
short:{l:'Погашение до года',g:'x2',re:/до года|коротк/},
div:{l:'Платят дивиденды',g:'x3',re:/дивид/},
exp:{l:'Экспортеры',g:'x4',re:/экспорт|валютн\S* выруч/},
ru:{l:'Российский рынок',g:'mkt',re:/росси/},
int:{l:'Иностранный рынок',g:'mkt',re:/иностран|зарубеж|сша|америк/}
};
Object.assign(T, {
crypto:{l:'Криптовалюты',g:'sec',v2:1,re:/крипт|биткоин|биткойн|bitcoin|эфириум|блокчейн|(^|\s)(btc|eth)(\s|$)/},
ai:{l:'Искусственный интеллект',g:'sec',v2:1,re:/искусствен|нейросет|(^|\s)(ии|ai)(\s|$)/},
chip:{l:'Полупроводники',g:'sec',v2:1,re:/полупровод|(^|\s)чип|микросх/},
cyber:{l:'Кибербезопасность',g:'sec',v2:1,re:/кибер|безопасност/},
game:{l:'Игры',g:'sec',v2:1,re:/(^|\s)игр|гейм/},
auto:{l:'Автопром',g:'sec',v2:1,re:/автопр|автомоб|(^|\s)авто(\s|$)|машин|электромоб/},
health:{l:'Здоровье',g:'sec',v2:1,re:/здоров|фарм|медиц|биотех|лекарст/},
coin:{l:'Монеты',g:'kind',v2:1,re:/(^|\s)монет/},
futx:{l:'Фьючерсы',g:'kind',v2:1,re:/фьючерс/},
stock:{l:'Акции',g:'kind',v2:1,re:/(^|\s)акци/}});
Object.assign(T, { idx: { l: 'Индексы', g: 'kind', v2: 1, re: /(^|\s)индекс/ }, up: { l: 'Растут', g: 'move', v2: 1, re: /растущ|(^|\s)растут|лидер\S* роста/ }, dn: { l: 'Падают', g: 'move', v2: 1, re: /падающ|(^|\s)падают|лидер\S* падения/ } });
const NEG = {idx:'Без индексов',up:'Без растущих',dn:'Без падающих',crypto:'Без криптовалют',ai:'Без ИИ',chip:'Без полупроводников',cyber:'Без кибербезопасности',game:'Без игр',auto:'Без автопрома',health:'Без медицины',coin:'Без монет',futx:'Без фьючерсов',stock:'Без акций',tech:'Без технологий',oil:'Без нефти и газа',metal:'Без металлов',cons:'Без потребительских товаров',bank:'Без банков',bond:'Без облигаций',fund:'Без фондов',div:'Без дивидендов',exp:'Без экспортеров',int:'Без иностранных',ru:'Без российских',float:'Без флоатеров',short:'Без коротких'};
const label = (c) => c.k === 'max' ? 'До ' + num(c.v, 0) + N + '₽' : c.neg ? NEG[c.k] : T[c.k].l;
const TKEYS = () => Object.keys(T).filter((k) => IS2 || !T[k].v2);
const parse = (text) => {
  let t = ' ' + text.toLowerCase().replace(/ё/g, 'е') + ' '; const out = [];
  const m = t.match(/(?:до|дешевле|меньше|не дороже)\s*(\d[\d\s\u00a0]*)\s*(тыс)?/);
  if (m) out.push({ k: 'max', v: parseInt(m[1].replace(/\D/g, ''), 10) * (m[2] ? 1000 : 1) });
  t = t.replace(/(?:без|кроме|убери|исключи)\s+([а-яa-z]+(?:\s+и\s+[а-яa-z]+)?)/g, (_, w) => { TKEYS().forEach((k) => { if (T[k].re.test(' ' + w)) out.push({ k, neg: true }); }); return ' '; });
  TKEYS().forEach((k) => { if (T[k].re.test(t)) out.push({ k }); });
  return out;
};
const newT = (cr, more) => !more && cr.some((c) => !c.neg && T[c.k] && T[c.k].g === 'sec');
const merge = (a, b) => { let r = a.slice(); b.forEach((c) => { r = r.filter((x) => !(x.k === c.k || (!c.neg && !x.neg && T[c.k] && T[x.k] && T[c.k].g === 'mkt' && T[x.k].g === 'mkt'))); r.push(c); }); return r; };
const find0 = (cr) => { const gr = {}; cr.forEach((c) => { if (c.k !== 'max' && !c.neg) (gr[T[c.k].g] = gr[T[c.k].g] || []).push(c.k); });
  return Object.keys(U).filter((id) => { const u = U[id]; if (!IS2 && u.nu || (u.ref || u.tags.includes('fut')) && !(IS2 && refOk(id, u, cr))) return false;
    if (cr.some((c) => c.k === 'max' ? u.rub > c.v : c.neg && u.tags.includes(c.k))) return false;
    return Object.keys(gr).every((g) => gr[g].some((k) => u.tags.includes(k))); }); };
// В v2 сначала настоящие бумаги, выдуманные остаются, только если настоящих меньше пяти
const find = (cr) => { const a = find0(cr); if (!IS2) return a; const st = cr.find((c) => !c.neg && /^in_/.test(c.k)); if (st) return a.sort((x, y) => T[st.k].ids.indexOf(x) - T[st.k].ids.indexOf(y)); const r = a.filter((k) => !fict(U[k])), z = r.length >= 5 ? r : a, own = cr.some((c) => c.k === 'crypto' || c.k === 'coin'), w = (k) => !own && U[k].tags.includes('crypto') ? 2 : U[k].nu ? 0 : 1; const mv = cr.find((c) => !c.neg && (c.k === 'up' || c.k === 'dn')); if (mv) return z.filter((k, i) => z.findIndex((x) => U[x].tick === U[k].tick) === i).sort((x, y) => (mv.k === 'up' ? 1 : -1) * (U[y].pct - U[x].pct)); return z.sort((x, y) => w(x) - w(y)); };
const MI = {"photo": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.500\" y=\"4.500\" width=\"17\" height=\"15\" rx=\"3\"></rect><circle cx=\"8.700\" cy=\"9.700\" r=\"1.500\"></circle><path d=\"M4 17l4.500-4 3 2.500L16 11l4.500 4.500\"></path></svg>", "file": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.500 3.500H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9zM13.500 3.500V9H19\"></path></svg>", "check": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\" d=\"M19.6757 6.01285C20.0828 6.38604 20.1103 7.01861 19.7372 7.42572L10.1122 17.9257C9.92785 18.1268 9.66941 18.2438 9.39672 18.2498C9.12403 18.2557 8.86076 18.15 8.66789 17.9571L4.29289 13.5821C3.90237 13.1916 3.90237 12.5584 4.29289 12.1679C4.68342 11.7774 5.31658 11.7774 5.70711 12.1679L9.34359 15.8044L18.2628 6.07428C18.636 5.66716 19.2686 5.63965 19.6757 6.01285Z\"/></svg>", "pencil": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"> <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4.89867 15.9825C4.93303 15.8387 5.00655 15.7073 5.11107 15.6028L16.0712 4.64264C16.5789 4.13495 17.402 4.13496 17.9097 4.64264L19.3239 6.05685C19.8316 6.56453 19.8316 7.38765 19.3239 7.89533L8.36376 18.8555C8.26193 18.9573 8.13449 19.0298 7.99489 19.0652L5.19683 19.7754C4.92539 19.8443 4.63769 19.7662 4.4383 19.5696C4.2389 19.373 4.15683 19.0864 4.22193 18.814L4.89867 15.9825ZM7.79808 17.1584L17.9804 6.97609L16.9905 5.98614L6.80813 16.1685L7.79808 17.1584Z\" fill=\"currentColor\"/> </svg>", "trash": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M12.5215 9.4449C12.5215 9.00307 12.1633 8.6449 11.7215 8.6449C11.2797 8.6449 10.9215 9.00307 10.9215 9.4449V17.7646C10.9215 18.2064 11.2797 18.5646 11.7215 18.5646C12.1633 18.5646 12.5215 18.2064 12.5215 17.7646V9.4449Z\" fill=\"currentColor\"/> <path d=\"M8.246 8.64615C8.68715 8.62164 9.06464 8.9594 9.08915 9.40054L9.55135 17.7202C9.57586 18.1614 9.23811 18.5388 8.79696 18.5634C8.35581 18.5879 7.97832 18.2501 7.95381 17.809L7.49161 9.4893C7.4671 9.04815 7.80485 8.67066 8.246 8.64615Z\" fill=\"currentColor\"/> <path d=\"M15.9516 9.4893C15.9761 9.04815 15.6384 8.67066 15.1972 8.64615C14.7561 8.62164 14.3786 8.9594 14.3541 9.40054L13.8919 17.7202C13.8674 18.1614 14.2051 18.5388 14.6463 18.5634C15.0874 18.5879 15.4649 18.2501 15.4894 17.809L15.9516 9.4893Z\" fill=\"currentColor\"/> <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.8 4.38894V5.17495H21C21.4418 5.17495 21.7999 5.53312 21.7999 5.97495C21.7999 6.41678 21.4418 6.77495 21 6.77495H19.8046L19.0244 19.5584C18.9407 20.9303 17.8037 22 16.4293 22H7.57051C6.19576 22 5.0586 20.9298 4.97529 19.5576L4.19921 6.77495H2.99995C2.55812 6.77495 2.19995 6.41678 2.19995 5.97495C2.19995 5.53312 2.55812 5.17495 2.99995 5.17495H8.19995V4.38894C8.19995 2.953 9.36401 1.78894 10.8 1.78894H13.2C14.6359 1.78894 15.8 2.953 15.8 4.38894ZM9.79995 4.38894C9.79995 3.83666 10.2477 3.38894 10.8 3.38894H13.2C13.7522 3.38894 14.2 3.83666 14.2 4.38894V5.17495H9.79995V4.38894ZM5.80215 6.77495H18.2017L17.4274 19.461C17.3952 19.9886 16.9579 20.4 16.4293 20.4H7.57051C7.04176 20.4 6.60439 19.9884 6.57235 19.4606L5.80215 6.77495Z\" fill=\"currentColor\"/> </svg>", "grid": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4.2\" y=\"4.2\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect x=\"13\" y=\"4.2\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect x=\"4.2\" y=\"13\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect x=\"13\" y=\"13\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect></svg>", "rows": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.500 6.200h10.300M9.500 12h10.300M9.500 17.800h10.300\"></path><path d=\"M4.900 6.200h.01M4.900 12h.01M4.900 17.800h.01\" stroke-width=\"2.6\"></path></svg>", "plus": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"></path></svg>", "minus": "<svg style=\"flex: none; display: block\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"></path></svg>"};
const BCR = { grow: [{ k: 'up' }, { k: 'stock' }, { k: 'ru' }], fall: [{ k: 'dn' }, { k: 'stock' }, { k: 'ru' }], world: [{ k: 'idx' }], blue: [{ k: 'in_blue' }, { k: 'stock' }, { k: 'ru' }] };
const critOf = (c) => c.crit || (preOf(c.id) || {}).crit || (setOf(c), BCR[c.id]) || (c.ids && c.ids.length && c.type !== 'dv' && c.id !== 'news' ? [{ k: 'in_' + c.id }] : []);
// Состав, собранный вручную, тоже условие: его видно, к нему можно добавить свои или убрать его
const setOf = (c) => { const k = 'in_' + c.id; if (!T[k] && c.ids) { T[k] = { l: c.title, g: 'set', v2: 1, ids: c.ids, re: /^\b$/ }; NEG[k] = 'Без «' + c.title + '»'; c.ids.forEach((x) => U[x].tags.push(k)); } };
// Бумаги из макетов: вид бумаги и рынок у индексов
const refOk = (id, u, cr) => cr.some((c) => !c.neg && (/^in_/.test(c.k) || c.k === 'idx' && /^(s3|w)_/.test(id)) && u.tags.includes(c.k));
// Состав: монеты, акции, фонды, фьючерсы, облигации
const KINDS = [['idx','Индексы',['индекс','индекса','индексов']],['coin','Монеты',['монета','монеты','монет']],['stock','Акции',['акция','акции','акций']],['fund','Фонды',['фонд','фонда','фондов']],['futx','Фьючерсы',['фьючерс','фьючерса','фьючерсов']],['bond','Облигации',['облигация','облигации','облигаций']]];
const plur = (n, w) => { const a = n % 10, b = n % 100; return n + N + (a === 1 && b !== 11 ? w[0] : a > 1 && a < 5 && (b < 12 || b > 14) ? w[1] : w[2]); };
const mixOf = (ids) => KINDS.map(([k, t, w]) => { const z = ids.filter((x) => U[x].tags.includes(k) || k === 'futx' && U[x].tags.includes('fut')); return { k, t, ids: z, s: plur(z.length, w) }; }).filter((g) => g.ids.length);
const mixS = (ids) => mixOf(ids).map((g) => g.s).join(', ');
const SH = { div: 'Дивиденды', float: 'Флоатеры', short: 'До года' };
const nameOf = (cr) => { const w = (c) => c.k === 'max' ? 2 : c.neg ? 1 : 0; const p = cr.filter((c) => c.k !== 'ru' && c.k !== 'int').sort((a, b) => w(a) - w(b)); const s = (p.length ? p : cr).slice(0, 2).map((c) => !c.neg && SH[c.k] || (c.neg && c.k === 'oil' ? 'Без нефти' : label(c))); return s.map((x, i) => i ? (/^Без /.test(x) && !/^Без /.test(s[0]) ? ' ' : ', ') + x.charAt(0).toLowerCase() + x.slice(1) : x).join('') || 'Новая подборка'; };
const wordN = (n) => { const a = n % 10, b = n % 100; return n + N + (a === 1 && b !== 11 ? 'бумага' : a > 1 && a < 5 && (b < 12 || b > 14) ? 'бумаги' : 'бумаг'); };
const C = (s) => parse(s);
// Отбор ниже считаем по правилам v1
const PRE = [
{id:'p_div',title:'Дивидендные компании',desc:'Платят дивиденды хотя бы раз в год',crit:C('дивиденды россия'),cat:'st'},
{id:'p_tech',title:'Технологии',desc:'Интернет-сервисы, маркетплейсы и связь',crit:C('технологии'),cat:'st'},
{id:'p_exp',title:'Экспортеры',desc:'Заметная часть выручки — в валюте',crit:C('экспорт'),cat:'st'},
{id:'p_bond',title:'Облигации до года',desc:'Эмитент вернет долг в ближайшие 12 месяцев, если не допустит дефолта',crit:C('облигации до года'),cat:'bo'},
{id:'float',title:'Флоатер',desc:'Облигации, у которых купон меняется вслед за ключевой ставкой',crit:C('облигации флоатер'),cat:'bo'},
{id:'p_metal',title:'Металлы и золото',desc:'Добыча металлов и фонды на золото',crit:C('металлы'),cat:'st'},
{id:'u1000',title:'Акции до 1000',desc:'Одна бумага стоит не больше 1'+N+'000'+N+'₽',crit:C('до 1000 без облигаций и фондов'),cat:'st'},
{id:'p_fund',title:'Фонды',desc:'Набор бумаг в одном пае',crit:C('фонды'),cat:'fu'}];
const BASE = [
{id:'invest',title:'Инвест привлекательность',type:'cards',ids:['raif','yd','x5','finam','kod'],on:true,ico:'check'},
{id:'a360',title:'Акции 360',type:'list',ids:['chevron','shell','kinder','gulf','eagl'],on:true,ico:'check'},
{id:'day',title:'Подборка дня',type:'big',ids:['coca','ozon'],on:true,ico:'check'},
{id:'moment',title:'Момент инвестирования',type:'cards',ids:['finam','x5','raif','yd'],on:true,ico:'moment'},
{id:'divs',title:'Предстоящие дивиденды',type:'div',ids:['rosneft','coca','chevron','shell','kinder'],on:true,ico:'check'},
{id:'mood',title:'Настрой трейдеров',type:'list',ids:['yandex','rosneft','apple','ozon','eagl'],on:true,ico:'check'},
{id:'temp',title:'Температура бумаги',type:'list',ids:['ozon','yandex','gulf','apple'],on:false,ico:'temp'},
{id:'rost',title:'Рост акций',type:'list',ids:['chevron','yandex','rosneft','coca'],on:false,ico:'rost'},
{id:'float',title:'Флоатер',type:'list',on:false,ico:'check',pre:true},
{id:'u1000',title:'Акции до 1000',type:'list',on:false,ico:'check',pre:true}];
const GL = {any:'M5 6h14M5 12h14M5 18h9',invest:'M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.700L7 19l1.100-5.500L4 9.700 9.600 9z',a360:'M19 12a7 7 0 1 1-2-4.900M19 4v4h-4',day:'M5 7h14v12H5zM5 11h14M9 4v4M15 4v4',divs:'M6 18L18 6M8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM16 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',mood:'M3 12h4l3-7 4 14 3-7h4',float:'M3 14c3-6 6-6 9 0s6 6 9 0',u1000:'M4 5h7l9 9-6 6-9-9zM8 9h.01'};
const SEC = [['bond','облигации'],['fund','фонды'],['fut','фьючерсы'],['oil','нефть и газ'],['metal','металлы'],['tech','технологии'],['bank','банки'],['cons','потребсектор'],['idx','индексы']];
const EXT = { invest: ['svz','lun','yandex'], a360: ['rosneft','zol'], moment: ['lun','zvl'], divs: ['lun','zvl'], mood: ['svz','kod','chevron'], temp: ['svz','rosneft'], rost: ['ozon','gulf'], day: ['x5','yandex','apple'] };
const preOf = (id) => PRE.find((p) => p.id === id);
const tagsOf = (id) => { const u = U[id], o = u.tick ? Object.values(U).filter((x) => x.tick === u.tick) : [u]; return { t: new Set(o.flatMap((x) => x.tags)), rub: (o.find((x) => x.rub) || {}).rub || (u.cur === '₽' ? u.last : u.cur ? u.last * 90 : 0) }; };
const idsBy = (c, cr) => {
  const b = IS2 && c.ids && BCR[c.id]; if (!b) return find(cr); critOf({ ...c, crit: null });
  const same = (x, y) => x.k === y.k && !x.neg === !y.neg, add = cr.filter((x) => !b.some((y) => same(x, y))), g = {};
  if (!b.every((y) => cr.some((x) => same(x, y))) || add.some((x) => !x.neg && x.k !== 'max' && b.some((y) => T[y.k].g === T[x.k].g))) return find(cr);
  add.forEach((x) => { if (!x.neg && x.k !== 'max') (g[T[x.k].g] = g[T[x.k].g] || []).push(x.k); });
  return c.ids.filter((id) => { const u = tagsOf(id); return add.every((x) => x.k === 'max' ? u.rub <= x.v : !x.neg || !u.t.has(x.k)) && Object.values(g).every((a) => a.some((k) => u.t.has(k))); });
};
const idsOf = (c) => c.crit ? idsBy(c, c.crit) : preOf(c.id) ? find(preOf(c.id).crit) : c.ids;
const secOf = (c) => { if (c.sec) return c.sec; if (IS2 && c.crit) return mixS(idsOf(c)); const ids = idsOf(c).slice(0, 5), n = {}; ids.forEach((k) => { const g = U[k].tags, x = SEC.find((q) => g.includes(q[0])); if (x) n[x[1]] = (n[x[1]] || 0) + 1; }); const a = Object.keys(n).sort((x, y) => n[y] - n[x]), t = a.join(', '); return t ? t[0].toUpperCase() + t.slice(1) : ''; };
const DEMO = 'Дивидендные акции до 1'+N+'000'+N+'₽, без нефти';
const AIW = ['индексы', 'криптовалюты', 'биткоин', 'искусственный интеллект', 'полупроводники', 'кибербезопасность', 'игры', 'автопром', 'здоровье', 'монеты', 'акции', 'фьючерсы', 'технологии', 'металлы', 'золото', 'облигации', 'фонды', 'банки', 'банков', 'дивиденды', 'российские', 'иностранные', 'иностранных', 'нефть', 'экспортеры', 'флоатер', 'потребительские'];
const HELLO = ['Технологии без иностранных', 'Облигации до года', 'Металлы до 2'+N+'000'+N+'₽'];


// ——— Данные актуальной вкладки «Что купить»
const IM = {"aapl":"166d22acc459ac390278577a742a5631.svg","card-aapl":"c00dcc8e91784ff3257e61b16880b5c8.svg","card-fall":"476cafeb1cbef1d8d571a875b34b4ac4.svg","card-grow":"939e1af0a6ae2c6b03213fc7bada1618.svg","card-neutral":"1ec1ba65ba2b512b8a37580d17ae3aff.svg","card-x5":"44dbe83e340453336885eca9f816efd8.svg","cffi":"34e1b64cc303231f82c81d6449833fcd.png","chip-4":"d969d31246e73c70775dfbbaaba80a72.svg","chip-5":"0072922c8af94f5ae3462b1b363acbaa.png","chip-cny":"7f299c564e430509a8e691144dfb5920.svg","chip-moex":"6f828430a22921265bb7c4b71a9c027a.svg","chip-usd":"35cbc8d0fc51d496186484ba9bfaf18e.svg","cny-option":"7de674d42060ad5ce5b6edc52516ad46.svg","ctbi":"7d5328cbf1055d4f09b70d0685d18f71.png","gazp":"4969acbbee3614cd8a604236c5535359.svg","gold":"0fb170d9d5ef49ba2a957e3a30ac2836.svg","imoex":"098782857cd7dbef65e2afbeb61903b5.svg","lkoh":"bea69c2792759b5b8644df7a1a3f7a79.svg","merck":"782e291e35df2716004be7a250c30395.svg","news-1":"87c1178f3e8ec2ae23fa5a35d9686389.svg","news-2":"cd2275ecb64dbd14cc8c2cdffea6a61a.svg","news-3":"64e62d731f09aa1bbfab2abea84080dd.svg","news-btc":"e4cbc85bb21923f3e87ae5c728e42a77.svg","news-eth":"88102a59e4f349584a04b290adfbdb74.svg","news-ofz":"230932e61e07d93ea74f36947fd3366f.svg","ofz":"00079eddc1036c307a11724b48108af4.svg","order-dot":"e45e243033fb1f6d0853ab2b694e550c.svg","order-ring":"473afe5f4eaf51cfe5b0dd66a068630d.svg","order-ring-dot":"15e89c71362265bc19ba32754d1c91f1.svg","ozon":"07f5915c81ed6bb2069ad4027d0a06bd.svg","rosn":"53be4906b5c609f4f0f7f74896136b10.svg","row9":"615ebb607cc338ada715fbde3e7d5646.svg","sber":"307a74420d1e0a8a3a248d9135f98fa2.svg","story-1":"ca5088cb590c4a233d161135235f04d8.png","story-2":"d0160e70e382c90b925c4a215f2a3348.png","story-3":"ee1440c1b5ecb98266bf923f5c03244b.png","story-4":"ed20f03796cf26b0f77a2e455bd03aff.png","story-5":"b332251b441f2bf7faaecb8fa06809dc.png","story-6":"480acb031a61d40c2078355aa5ba590e.png","story-7":"c0db04cc9ae61aa06b9111684aa44a81.png","strategy-1":"dc655f5851a15af0fc3fa794d8570fdb.svg","strategy-2":"fa8d5ea66499ecc5af80138d7d309438.svg","strategy-3":"262d6fc1b6ccaf363a80b843414de719.svg","strategy-4":"b30a93c6e0c5b05c19ed192b45a871a6.svg","t":"4e25a6f61fa97a452de812e1a2f20f1d.svg","tab-buy-off":"cb96896ad8a9516403119a98afca7f44.svg","tab-buy-on":"48d316307b7fe2226f1e98e7fbcbbd49.svg","tab-chat":"64eaa956d9a944d827b14ad15b667a74.svg","tab-portfolio":"a1c8c580886323fd4e21ed51262f5c34.svg","tab-products-off":"9e1656c067cfd4baf29594c25c7a588c.svg","tab-products-on":"63cbfb1bf3938b6141238a39dd41e888.svg","tab-profile":"6330d4a5e636013dba33fc3f2f11fae3.svg","usdrub":"35cbc8d0fc51d496186484ba9bfaf18e.svg","vtb":"1b3d9fbc98ccd0887fbc35ec59bb658e.svg","vtbr":"37b66c07fabbf9d29f7510f21245e417.svg"};
const img = (k) => B + IM[k];
const REF = [{"id":"s1_aapl","n":"Apple Inc.","ex":"NSDQ","tk":"AAPL","tick":"AAPL","lg":"aapl","last":278.28,"dp":2,"chg":1.56,"pct":0.99,"cur":"$","open":false,"st":"ring","tags":"int tech","type":"Акции"},{"id":"s1_ozon","n":"OZON-адр","ex":"MOEX","tk":"OZON","tick":"OZON","lg":"ozon","last":4099.5,"dp":1,"chg":1.56,"cdp":2,"pct":2.17,"cur":"₽","open":true,"tags":"ru tech","type":"Акции"},{"id":"s1_rosn","n":"Роснефть","ex":"MOEX","tk":"ROSN","tick":"ROSN","lg":"rosn","last":495.65,"dp":2,"chg":13.8,"pct":0.59,"cur":"₽","open":true,"st":"dot","tags":"ru oil","type":"Акции"},{"id":"s1_gold","n":"GOLD-12.25","ex":"MOEX","tk":"GDZ5","tick":"GDZ5","lg":"gold","last":4338.5,"dp":1,"chg":42.4,"pct":1.88,"cur":"₽","open":true,"tags":"fut","type":"Фьючерсы"},{"id":"s1_imoex","n":"Индекс МосБиржи","ex":"MOEX","tk":"IMOEX","tick":"IMOEX","lg":"imoex","last":2736.52,"dp":2,"chg":0.69,"pct":0.02,"cur":"₽","open":true,"st":"lock","tags":"idx","type":"Индексы"},{"id":"s2_aapl","n":"Apple Inc.","ex":"NSDQ","tk":"AAPL","tick":"AAPL","lg":"aapl","last":278.28,"dp":2,"chg":-3.25,"pct":-0.99,"cur":"$","open":false,"tags":"int tech","type":"Акции"},{"id":"s2_ozon","n":"OZON-адр","ex":"MOEX","tk":"OZON","tick":"OZON","lg":"ozon","last":4099.5,"dp":1,"chg":-59,"pct":-2.17,"cur":"₽","open":true,"tags":"ru tech","type":"Акции"},{"id":"s2_rosn","n":"Роснефть","ex":"MOEX","tk":"ROSN","tick":"ROSN","lg":"rosn","last":495.65,"dp":2,"chg":-13.8,"pct":-0.59,"cur":"₽","open":true,"tags":"ru oil","type":"Акции"},{"id":"s2_gold","n":"GOLD-12.25","ex":"MOEX","tk":"GDZ5","tick":"GDZ5","lg":"gold","last":542.9,"dp":2,"chg":-1.56,"pct":-1.51,"cur":"₽","open":true,"st":"lock","tags":"fut","type":"Фьючерсы"},{"id":"s2_imoex","n":"Индекс МосБиржи","ex":"MOEX","tk":"IMOEX","tick":"IMOEX","lg":"imoex","last":2736.52,"dp":2,"chg":-13.8,"pct":-0.02,"cur":"₽","open":true,"tags":"idx","type":"Индексы"},{"id":"s3_imoex","n":"Индекс МосБиржи","tk":"IMOEX","tick":"IMOEX","lg":"imoex","last":2036.13,"dp":2,"chg":4.56,"pct":0.99,"cur":"₽","open":true,"st":"lock","tags":"idx","type":"Индексы"},{"id":"s3_rtsi","n":"Индекс РТС","tk":"RTSI","tick":"RTSI","let":"И","bg":"#E5B6FB","fg":"#980CDA","last":796.55,"dp":2,"chg":1.9,"pct":0.25,"cur":"$","open":null,"st":"lock","tags":"idx","type":"Индексы"},{"id":"s3_csi","n":"CSI 300 INDEX","tk":"SHSZ300","tick":"SHSZ300","let":"C","bg":"#FBD3B6","fg":"#DA730C","last":4611.439,"dp":3,"chg":-13.647,"pct":-0.3,"cur":"CN¥","open":null,"st":"lock","tags":"idx","type":"Индексы"},{"id":"s3_spx","n":"S&P 500 INDEX","tk":"SPX","tick":"SPX","let":"S","bg":"#FBB6CC","fg":"#DA0C57","last":7692.78,"dp":2,"chg":-19.55,"pct":-0.25,"cur":"$","open":null,"tags":"idx","type":"Индексы"},{"id":"s3_ukx","n":"FTSE 100 INDEX","tk":"UKX","tick":"UKX","let":"F","bg":"#BDB6FB","fg":"#6F0CDA","last":10693.51,"dp":2,"chg":-13.8,"pct":-1.19,"cur":"£","open":null,"st":"lock","tags":"idx","type":"Индексы"},{"id":"s4_sber","n":"Сбербанк","ex":"MOEX","tk":"SBER","tick":"SBER","lg":"sber","last":274.28,"dp":2,"chg":2.19,"pct":0.8,"cur":"₽","open":true,"st":"ring","tags":"ru bank","type":"Акции"},{"id":"s4_gazp","n":"ГАЗПРОМ ао","ex":"MOEX","tk":"GAZP","tick":"GAZP","lg":"gazp","last":83.32,"dp":2,"chg":0.64,"pct":0.74,"cur":"₽","open":true,"st":"ring-dot","tags":"ru oil","type":"Акции"},{"id":"s4_vtbr","n":"ВТБ ао","ex":"MOEX","tk":"VTBR","tick":"VTBR","lg":"vtb","last":51.435,"dp":3,"chg":-0.3,"pct":-0.51,"cur":"₽","open":true,"st":"dot","tags":"ru bank","type":"Акции"},{"id":"s4_lkoh","n":"ЛУКОЙЛ","ex":"MOEX","tk":"LKOH","tick":"LKOH","lg":"lkoh","last":4748,"dp":1,"chg":32.5,"pct":0.7,"cur":"₽","open":true,"tags":"ru oil","type":"Акции"},{"id":"s4_t","n":"Т-Техно ао","ex":"MOEX","tk":"T","tick":"T","lg":"t","last":254.68,"dp":2,"chg":-1.52,"pct":-0.6,"cur":"₽","open":true,"tags":"ru bank","type":"Акции"},{"id":"i_rosn","n":"Роснефть","ex":"MOEX","tk":"ROSN","tick":"ROSN","lg":"rosn","last":495.65,"dp":2,"chg":13.8,"pct":0.59,"cur":"₽","open":true,"st":"dot","tags":"x","country":"Россия","type":"Акции","openPrice":482.1,"prevClose":481.85,"volume":12480000,"avgVolume":15200000,"mcap":5250000000000},{"id":"i_aapl","n":"Apple Inc.","ex":"NSDQ","tk":"AAPL","tick":"AAPL","lg":"aapl","last":278.28,"dp":2,"chg":-3.25,"pct":-0.99,"cur":"$","open":false,"st":"ring","tags":"x","country":"США","type":"Акции","openPrice":281.1,"prevClose":281.53,"volume":54300000,"avgVolume":58100000,"mcap":390000000000000},{"id":"i_ozon","n":"OZON-адр","ex":"MOEX","tk":"OZON","tick":"OZON","lg":"ozon","last":4099.5,"dp":1,"chg":-59,"pct":-2.17,"cur":"₽","open":true,"st":"ring-dot","tags":"x","country":"Россия","type":"Акции","openPrice":4160,"prevClose":4158.5,"volume":640000,"avgVolume":910000,"mcap":860000000000},{"id":"i_gold","n":"GOLD-12.25","ex":"MOEX","tk":"GDZ5","tick":"GDZ5","lg":"gold","last":4338.5,"dp":1,"chg":42.4,"pct":1.88,"cur":"₽","open":true,"tags":"x","country":"Россия","type":"Фьючерсы","openPrice":4301,"prevClose":4296.1,"volume":210000,"avgVolume":180000},{"id":"i_vtbr","n":"VTBR-3.24","ex":"MOEX","tk":"VTBR","tick":"VTBR","lg":"vtbr","last":null,"dp":2,"chg":null,"cur":"₽","open":true,"tags":"x","country":"Россия","type":"Фьючерсы","arch":true},{"id":"i_imoex","n":"Индекс МосБиржи","ex":"MOEX","tk":"IMOEX","tick":"IMOEX","lg":"imoex","last":2736.52,"dp":2,"chg":0.69,"pct":0.02,"cur":"₽","open":true,"st":"lock","tags":"x","country":"Россия","type":"Индексы","openPrice":2731.4,"prevClose":2735.83,"volume":41000000000,"avgVolume":52000000000},{"id":"i_eagl","n":"Eagle Capital Select Equity ETF","ex":"NYSE","tk":"EAGL","tick":"EAGL","let":"E","bg":"#E5B6FB","fg":"#980CDA","last":32.41,"dp":2,"chg":-0.25,"pct":-0.77,"cur":"$","open":false,"st":"lock","tags":"x","country":"США","type":"Фонды","openPrice":32.7,"prevClose":32.66,"volume":1150000,"avgVolume":990000,"mcap":11000000000},{"id":"i_cny_call","n":"CNY-9.25","ex":"MOEX","tk":"18.09.2025","tick":"CNY-9.25","lg":"cny-option","last":1194,"dp":0,"chg":-32,"pct":-1.51,"open":true,"tags":"x","country":"Россия","type":"Опционы","openPrice":1220,"prevClose":1226,"volume":3400,"avgVolume":2100,"strike":"2 950,00"},{"id":"i_ofz","n":"ОФЗ-7267РО-72","ex":"MOEX","tk":"До 15.02.2026","tick":"SU26238RMFS4","lg":"ofz","last":90.9021,"dp":4,"chg":0.048,"pct":0.02,"cur":"%","open":true,"tags":"x","country":"Россия","type":"Облигации","openPrice":90.85,"prevClose":90.8541,"volume":182000000,"avgVolume":240000000,"rate":"AA","yl":"14,78%"},{"id":"i_ofz_2","n":"Минфин РФ 26248","ex":"MOEX","tk":"До 16.05.2040","tick":"SU26248RMFS3","lg":"row9","last":84.115,"dp":4,"chg":-0.215,"pct":-0.25,"cur":"%","open":true,"tags":"x","country":"Россия","type":"Облигации","openPrice":84.33,"prevClose":84.33,"volume":96000000,"avgVolume":120000000,"rate":"AAA","yl":"13,92%"},{"id":"i_usdrub","n":"Доллар США","ex":"CETS","tk":"USDRUB_TOM","tick":"USDRUB_TOM","lg":"usdrub","last":96.23,"dp":2,"chg":2.07,"pct":2.2,"cur":"₽","open":true,"tags":"x","country":"США","type":"Валюта","openPrice":94.4,"prevClose":94.16,"volume":2100000000,"avgVolume":1800000000},{"id":"i_usdrub_tod","n":"Доллар США (TOD)","ex":"CETS","tk":"USDRUB_TOD","tick":"USDRUB_TOD","lg":"usdrub","last":96.18,"dp":2,"chg":1.98,"pct":2.1,"cur":"₽","open":false,"tags":"x","country":"США","type":"Валюта","openPrice":94.35,"prevClose":94.2,"volume":380000000,"avgVolume":410000000},{"id":"w_dax","n":"DAX INDEX","tk":"DAX","tick":"DAX","let":"D","bg":"#B6D1FB","fg":"#0C68DA","last":24310.4,"dp":2,"chg":81.2,"pct":0.34,"cur":"€","open":null,"tags":"idx","type":"Индексы"},{"id":"w_nky","n":"NIKKEI 225 INDEX","tk":"NKY","tick":"NKY","let":"N","bg":"#FBB6CC","fg":"#DA0C57","last":50120.7,"dp":2,"chg":-154.3,"pct":-0.31,"cur":"¥","open":null,"tags":"idx","type":"Индексы"},{"id":"w_hsi","n":"HANG SENG INDEX","tk":"HSI","tick":"HSI","let":"H","bg":"#FBD3B6","fg":"#DA730C","last":26240.1,"dp":2,"chg":97.5,"pct":0.37,"cur":"HK$","open":null,"tags":"idx","type":"Индексы"},{"id":"f_fin","n":"FINAM Bank","ex":"MOEX","tk":"FINAM","tick":"FINAM","lg":"chip-4","last":4125,"dp":2,"chg":22.1,"pct":0.54,"cur":"₽","open":true,"tags":"fut","type":"Фьючерсы","tone":"grow","fp":"0,54%","fv":"4 125,0","fc":"RUB"},{"id":"f_x5","n":"X5 Retail Group","ex":"MOEX","tk":"X5","tick":"X5","lg":"card-x5","last":18.69,"dp":2,"chg":-0.01,"pct":0,"cur":"₽","open":true,"tags":"fut","type":"Фьючерсы","tone":"fall","fp":"0,00%","fv":"18,69","fc":"RUB"},{"id":"f_yd","n":"YD1!","ex":"NASDAQ","tk":"YD1!","tick":"YD1!","let":"P","bg":"#E5B6FB","fg":"#980CDA","last":4257,"dp":2,"chg":0,"pct":0.5,"cur":"$","open":false,"tags":"fut","type":"Фьючерсы","tone":"neutral","fp":"0,50%","fv":"4 257","fc":"USD"},{"id":"f_aa","n":"AAPL4208641","ex":"FINRA","tk":"AAPL4208641","tick":"AAPL4208641","lg":"card-aapl","last":99.85,"dp":2,"chg":2.44,"pct":2.5,"cur":"$","open":false,"tags":"fut","type":"Фьючерсы","tone":"grow","fp":"2,50%","fv":"99,85","fc":"USD"},{"id":"f_si","n":"Si-12.26","ex":"MOEX","tk":"SiZ6","tick":"SiZ6","lg":"chip-usd","last":96840,"dp":2,"chg":1980,"pct":2.09,"cur":"₽","open":true,"tags":"fut","type":"Фьючерсы"},{"id":"f_cny","n":"CNY-12.26","ex":"MOEX","tk":"CRZ6","tick":"CRZ6","lg":"chip-cny","last":13.31,"dp":2,"chg":0.01,"pct":0.08,"cur":"₽","open":true,"tags":"fut","type":"Фьючерсы"},{"id":"dv_0","n":"MERCK & CO.INC.","ex":"NYSE","tk":"6MK","tick":"6MK","lg":"merck","last":96.4,"dp":2,"chg":0.72,"pct":0.75,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"14 сен","rg":"15 сен","yd":"0,59","dv":"0,73"},{"id":"dv_1","n":"Gilead Sciences, Inc.","ex":"NYSE","tk":"GILD","tick":"GILD","let":"G","bg":"#B6D1FB","fg":"#0C68DA","last":112.35,"dp":2,"chg":-0.84,"pct":-0.74,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"14 сен","rg":"15 сен","yd":"0,59","dv":"0,73"},{"id":"dv_2","n":"Capital Southwest Corporation","ex":"NYSE","tk":"CSWC","tick":"CSWC","let":"C","bg":"#E5B6FB","fg":"#980CDA","last":23.8,"dp":2,"chg":0.12,"pct":0.51,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"14 сен","rg":"15 сен","yd":"1,05","dv":"0,25"},{"id":"dv_3","n":"C&F Financial Corporation","ex":"NYSE","tk":"CFFI","tick":"CFFI","lg":"cffi","last":71.05,"dp":2,"chg":0.38,"pct":0.54,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"14 сен","rg":"15 сен","yd":"0,51","dv":"0,48","emb":true},{"id":"dv_4","n":"Community","ex":"NYSE","tk":"CTBI","tick":"CTBI","lg":"ctbi","last":18.27,"dp":2,"chg":-0.09,"pct":-0.49,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"14 сен","rg":"15 сен","yd":"0,51","dv":"0,48","emb":true},{"id":"dv_5","n":"Озон","ex":"NYSE","tk":"OZON","tick":"OZON","lg":"ozon","last":null,"dp":2,"chg":null,"cur":"$","open":null,"tags":"x","type":"Акции","dt":"9 сен","rg":"10 сен","yd":"2,13","dv":"0,15"}];
Object.keys(U).forEach((k) => { const r = RAW[k], o = r[1].split(' • '); Object.assign(U[k], { ex: o[0] === 'MOEX' || o[1] ? o[0] : '', tk: o[1] || r[0], tick: o[1] || r[0], last: r[3], dp: RDP[k] || 2, chg: r[5], pct: r[6] * (r[5] < 0 ? -1 : 1), cur: r[4], open: o[0] === 'MOEX' || o[0] === 'Крипто', st: '', type: U[k].tags.includes('coin') ? 'Криптовалюты' : U[k].tags.includes('futx') ? 'Фьючерсы' : U[k].tags.includes('bond') ? 'Облигации' : U[k].tags.includes('fund') ? 'Фонды' : U[k].tags.includes('fut') ? 'Фьючерсы' : 'Акции' }); });
REF.forEach((x) => { U[x.id] = { ...x, ref: true, st: x.st || '', cur: x.cur || '', tags: (x.tags || '').split(' '), sub: (x.ex ? x.ex + ' • ' : '') + (x.tk || ''), hasLg: !!x.lg, noLg: !x.lg, lg: x.lg ? img(x.lg) : '', letter: x.let, lbg: x.bg, lfg: x.fg }; });
// Строка котировки
const sig = (v) => v > 0 ? '+' : v < 0 ? '−' : '';
Object.keys(U).forEach((k) => { const u = U[k], has = u.last !== null && u.last !== undefined, c = u.cur ? N + u.cur : ''; Object.assign(u, { bg1: u.hasLg ? 'transparent' : u.lbg, emb: !!u.emb, hasEx: !!u.ex, isOpen: u.open === true, isShut: u.open === false, lock: u.st === 'lock', hasSt: !!u.st && u.st !== 'lock', stI: u.st && u.st !== 'lock' ? img('order-' + u.st) : '', stA: 'Есть заявки', opt: !!u.strike, arch: !!u.arch, tg: !!u.rate, nc: u.arch ? '#a4a4b2' : '#ebebf2',
  p1: has ? num(u.last, u.dp) + c : 'N/A', pc: has ? '#ebebf2' : '#4f4f59', cc: !has ? '#4f4f59' : u.chg > 0 ? '#1ea977' : u.chg < 0 ? '#fa5255' : '#ebebf2', c1: has ? sig(u.chg) + num(u.chg, u.cdp || (u.cur === '%' ? 4 : u.dp)) + c + ' (' + num(u.pct) + '%)' : 'N/A' });
  const tone = u.tone || (u.chg > 0 ? 'grow' : u.chg < 0 ? 'fall' : 'neutral'), nt = tone === 'neutral'; Object.assign(u, { tn: tone, fch: img('card-' + tone), fg: nt ? '#6f6f7c' : tone === 'grow' ? '#1d9169' : '#e84144', ft: nt ? '#4f4f59' : tone === 'grow' ? '#1ea977' : '#fa5255', fpd: nt ? '6px' : '2px', up: tone === 'grow', dn: tone === 'fall', fp: u.fp || num(u.pct || 0) + '%', fv: u.fv || (has ? num(u.last, u.dp) : ''), fc: u.fc || ({ '$': 'USD', '₽': 'RUB', 'CN¥': 'CNY', '£': 'GBP', '€': 'EUR', '¥': 'JPY', 'HK$': 'HKD' })[u.cur] || 'RUB' }); });
// ——— v.2: иконки и подписи
const SQ = {"00079eddc1036c307a11724b48108af4.svg":"5e5f549f047ba298c0d1e3264fa9f6ef.png","07f5915c81ed6bb2069ad4027d0a06bd.svg":"d927967a5c69af20cb7216dcbb87d886.png","098782857cd7dbef65e2afbeb61903b5.svg":"4ae8f7dee4774b6db9ca17cf32546aec.png","0fb170d9d5ef49ba2a957e3a30ac2836.svg":"e5fa812988ffdff92dd8c4b9f58a732c.png","166d22acc459ac390278577a742a5631.svg":"a7d78b2e52de8b7636d51515232c6bc3.png","c00dcc8e91784ff3257e61b16880b5c8.svg":"a7d78b2e52de8b7636d51515232c6bc3.png","1b3d9fbc98ccd0887fbc35ec59bb658e.svg":"583569ff4478e4622b7f1d8b3ec07444.png","37b66c07fabbf9d29f7510f21245e417.svg":"583569ff4478e4622b7f1d8b3ec07444.png","2c53ed2a1e32eda4a64c885202136ca0.png":"93867866dfd2bd21a167869d42acffb2.png","307a74420d1e0a8a3a248d9135f98fa2.svg":"a658461993e6ef95ce15b17daa7f38d6.png","34e1b64cc303231f82c81d6449833fcd.png":"c7d3be039dbdabbc46fc2f1eb097d196.png","35cbc8d0fc51d496186484ba9bfaf18e.svg":"7d17890c3d1e464450a27cd4f48deeef.png","44dbe83e340453336885eca9f816efd8.svg":"aa7d6e601c4b6b538dd38950da652b55.png","482a75e701d18262b03430f37ad0b76b.png":"b47f36c1c42b0d8f0cfba473fcce2a51.png","4969acbbee3614cd8a604236c5535359.svg":"70df6cf4a8dea14a43c3cf5c7b001ed9.png","615ebb607cc338ada715fbde3e7d5646.svg":"70df6cf4a8dea14a43c3cf5c7b001ed9.png","4e25a6f61fa97a452de812e1a2f20f1d.svg":"59e701456f39cb87b876c9c964d5ad71.png","53be4906b5c609f4f0f7f74896136b10.svg":"e80350b6b16d179e5f125df7c556da8d.png","6c1b158c3bf573f1088159a713f3d463.png":"6c0fd9b8031cda759f06df3831f42dd1.png","6e9d3d2d29c50733abf0f607a3927683.png":"6e2f8799667a4c2c7a02afbcb10ec747.png","782e291e35df2716004be7a250c30395.svg":"f1ece67486fffe5581c37ce4a12a4576.png","7a2018789b517fb7013a6d7d9613b862.png":"a5453fca8953e0d1d92f333a48cb5e02.png","7d5328cbf1055d4f09b70d0685d18f71.png":"2b88c110ba0d79ebcbe1a01233b77110.png","7de674d42060ad5ce5b6edc52516ad46.svg":"c2ed8a7615006caf468c750af0cd5f4d.png","7f299c564e430509a8e691144dfb5920.svg":"b57df95b96a9588d16ccc3920205fcc7.png","87fa7770167adcfc52b1cac33825387d.png":"c2def0e05b64f90f289e64defdc17e94.png","9c94738d319db62d965bf129e9f8a101.png":"ad7876d6b06973a28e4d1400161a708c.png","9f1701831c9c73894c5d2fe7771ce9aa.png":"8ab23d3d768a976b9ef6b23b2c7246c1.png","a19ac0a76e80c0480616e50d862d8955.png":"4ce2cbd78a41b1415439bca1c82d9e54.png","a6b428fbd829d2d24b0b4d3c634bd537.png":"655faf42b18e672c029b7a34010e3b81.png","bb6bc2fc4be51110abdaecba10249923.png":"59eb2afc8f7a62670fd32ae71e32d81e.png","bea69c2792759b5b8644df7a1a3f7a79.svg":"da672002175a24ab89535891e40b446b.png","c66d678ec20a4adcca3d538ac7c67d9c.png":"100084f026e25b2f6e2a6267b653bb89.png","d969d31246e73c70775dfbbaaba80a72.svg":"5fc0fb8708bc5a313f08589ca9b23ebe.png","f59b84c75572b449247fbeb245ceb5ea.png":"65d6fb88626c9813742dcccb2307f0b0.png","fa8d7223fd2d839ae0f17765f90672ed.png":"d0ae9f2e37462efb0bc3a204f67213d7.png"};
// Для логотипов в настройке и графиков в карточках: линия идет туда же, куда цена
Object.keys(U).forEach((k) => { const u = U[k]; let h = 7; for (const x of k + u.n) h = Math.imul(h ^ x.charCodeAt(0), 16777619); const rnd = () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, d = u.up ? -1 : u.dn ? 1 : 0, y = []; let v = 32 - d * 20;
  for (let i = 0; i < 23; i++) { y.push(Math.max(3, Math.min(62, v))); v += d * 1.6 + (rnd() - 0.5) * (rnd() > 0.72 ? 44 : 10); const m = 32 + d * (i * 1.8 - 20); if (Math.abs(v - m) > 20) v = (v + m) / 2; }
  const sl = y.map((q, i) => (i ? 'L' : 'M') + i * 10 + ' ' + q.toFixed(1)).join(' ');
  Object.assign(u, { lr: '50%', sq: u.hasLg ? B + (SQ[u.lg.split('/').pop()] || u.lg.split('/').pop()) : '', bg2: u.hasLg ? 'transparent' : u.lbg, sl, sa: sl + ' L220 134 L0 134 Z' }); });
// Не больше четырех экранов по три строки
const ROWS2 = 3, PAGES2 = 4;
const ALL2 = ['moment', 'temp', 'rost', 'invest', 'mood', 'float', 'u1000'];
const CAT2 = ['Избранное', 'Акции', 'Дивидендные акции', 'Облигации', 'Валюты', 'Металлы', 'Свопы', 'Спреды', 'Фьючерсы', 'БПИФ Финам', 'Опционы', 'Фонды', 'Индексы'];
// Одну подборку можно показать списком или карточками. У календаря, новостей и подборки дня вид свой
const flexV = (c) => !['dv', 'big', 'news'].includes(c.type);
const kindV = (c) => c.type === 'big' ? 'cards' : flexV(c) ? c.view || 'list' : 'list';
const viewOf = (c, cols) => { if (!flexV(c)) return ''; if (c.view) return c.view; const a = cols.filter((x) => x.on && x.id !== c.id), i = cols.filter((x) => x.on).findIndex((x) => x.id === c.id), n = i > 0 ? a[i - 1] : a[0]; return n && kindV(n) === 'cards' ? 'list' : 'cards'; };
const more2 = (c, dir) => { const seen = {}, base = c.ids.concat(Object.keys(U).filter((k) => { const u = U[k]; return !u.ref && !u.tags.includes('futx') && u.tags.includes('ru') && !u.tags.includes('bond') && !u.tags.includes('fund') && u.chg * dir > 0; })); return base.filter((k) => { const n = U[k].tick; if (fict(U[k])) return false; if (seen[n]) return false; seen[n] = 1; return true; }).sort((a, b) => dir * (U[b].pct - U[a].pct)).slice(0, 14); };
const BASE1 = [
{id:'divs1',title:'Календарь дивидендов',type:'dv',sec:'Ближайшие выплаты',ids:["dv_0","dv_1","dv_2","dv_3","dv_4","dv_5"]},
{id:'grow',title:'Лидеры роста в России',type:'list',ids:['s1_aapl','s1_ozon','s1_rosn','s1_gold','s1_imoex','kod','rud','gli']},
{id:'fall',title:'Лидеры падения в России',type:'list',ids:['s2_aapl','s2_ozon','s2_rosn','s2_gold','s2_imoex','zvl','lun','ser']},
{id:'world',title:'Мировые индексы',type:'list',ids:['s3_imoex','s3_rtsi','s3_csi','s3_spx','s3_ukx','w_dax','w_nky','w_hsi']},
{id:'blue',title:'Голубые фишки',type:'list',ids:['s4_sber','s4_gazp','s4_vtbr','s4_lkoh','s4_t','i_rosn','i_ozon']},
{id:'fut',title:'Фьючерсы Мосбиржи',type:'cards',show:4,ids:['f_fin','f_x5','f_yd','f_aa','i_gold','f_si','f_cny']}];
const COLS2 = BASE1.map((c) => ({ ...c, view: c.id === 'grow' ? 'cards' : 'list' })).map((c) => c.id === 'grow' ? { ...c, ids: more2({ ids: c.ids.filter((k) => k !== 's1_aapl').concat(['s4_sber', 's4_gazp', 's4_lkoh']) }, 1) } : c.id === 'fall' ? { ...c, ids: more2({ ids: ['s2_aapl', 's4_vtbr', 's4_t', 'z_astr'] }, -1).filter((k) => U[k].tick !== 'OZON') } : c.id === 'blue' ? { ...c, ids: c.ids.slice(0, 5).concat(['s1_rosn', 's1_ozon', 'yandex', 'x5']) } : c);
Object.values(U).forEach((u) => { if (u.chg) u.tags.push(u.chg > 0 ? 'up' : 'dn'); });
Object.keys(U).forEach((k) => { const u = U[k], t = u.tags; if (!t.some((x) => /^(coin|futx|fut|fund|bond|idx|stock)$/.test(x))) t.push(/-\d+\.\d\d$/.test(u.n) ? 'fut' : 'stock'); if (t.includes('idx')) t.push(/_(imoex|rtsi)$/.test(k) ? 'ru' : 'int'); });
const NEWS1 = [["Ozon Express запустил собственное производство готовых блюд","20 октября, 10:31",[]],["Чрезмерный оптимизм инвесторов после успешного IPO Ozon начинает ослабевать","20 октября, 10:31",["news-1","news-2","news-3"]],["Иран без урана. Мир близок к новому ядерному соглашению","20 октября, 10:31",[]],["На каждую подешевевшую акцию индекса МосБиржи приходилось пять прибавивших в цене бумаг","Сегодня, 17:50",["news-ofz"]],["Кабмин утвердил Концепцию законодательного регулирования оборота цифровых валют","Сегодня, 14:20",["news-btc","news-eth"]]];
const TICK1 = [["chip-usd","96,23 ₽","+2,20","pos",false],["chip-cny","13,26 ₽","+0,06","pos",false],["chip-moex","204,16 ₽","+0,43","pos",false],["chip-4","84,20 ₽","+14,32","pos",false],["chip-5","204,16 ₽","0,00","off",true]];
// Котировки в полосе сверху: пять на старте, остальные добавляют в настройке
const TK = (() => { const one = (id, g, t, tk, x) => ({ id, g, t, tk, bg1: 'transparent', lfg: '#ebebf2', emb: false, ...x, noLg: !x.hasLg }), old = (i) => { const c = TICK1[i]; return { hasLg: true, lg: img(c[0]), emb: c[4], p: c[1], d: c[2] + '%', c: c[3] === 'off' ? '#6f6f7c' : '#1ea977' }; }, u = (k) => { const x = U[k]; return { hasLg: x.hasLg, lg: x.lg, letter: x.letter, bg1: x.bg1, lfg: x.lfg, emb: x.emb, p: x.p1, d: sig(x.pct) + num(x.pct) + '%', c: x.cc }; };
  return [one('usd', 'Валюты', 'Доллар', 'USD/RUB', old(0)), one('cny', 'Валюты', 'Юань', 'CNY/RUB', old(1)), one('eur', 'Валюты', 'Евро', 'EUR/RUB', { hasLg: false, letter: '€', bg1: '#a8d4f7', lfg: '#0f4371', p: '104,62' + N + '₽', d: '+0,41%', c: '#1ea977' }),
    one('moex', 'Индексы', 'МосБиржа', 'IMOEX', old(2)), one('ndx', 'Индексы', 'Nasdaq 100', 'NDX', old(4)), one('spx', 'Индексы', 'S&P 500', 'SPX', u('s3_spx')), one('rtsi', 'Индексы', 'РТС', 'RTSI', { ...u('s3_rtsi'), letter: 'Р' }), one('csi', 'Индексы', 'CSI 300', 'SHSZ300', u('s3_csi')), one('hsi', 'Индексы', 'Hang Seng', 'HSI', u('w_hsi')), one('dax', 'Индексы', 'DAX', 'DAX', u('w_dax')), one('ukx', 'Индексы', 'FTSE 100', 'UKX', u('s3_ukx')), one('nky', 'Индексы', 'Nikkei 225', 'NKY', u('w_nky')),
    one('gold', 'Фьючерсы', 'Золото', 'GOLD-12.25', u('i_gold')), one('si', 'Фьючерсы', 'Доллар, фьючерс', 'Si-12.26', u('f_si')),
    one('fin', 'Акции', 'Финам', 'FINAM', old(3)), one('sber', 'Акции', 'Сбербанк', 'SBER', u('s4_sber')), one('gazp', 'Акции', 'Газпром', 'GAZP', u('s4_gazp')), one('lkoh', 'Акции', 'Лукойл', 'LKOH', u('s4_lkoh')), one('ydex', 'Акции', 'Яндекс', 'YDEX', u('yandex'))]; })();
const TKA = { ndx: 'насдак', spx: 'сипи эсэнпи', csi: 'китай', hsi: 'ханг сенг гонконг', dax: 'дакс германия', ukx: 'футси британия', nky: 'никкей япония', moex: 'мосбиржа московская', sber: 'сбер' };
const HINTS = ['По названию (Яндекс)', 'По тикеру (SBER)', 'По ISIN (RU0009029540)'];
const KEYS = { ru: ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю'], num: ['1234567890', '-/:;()₽&@+', '.,?!%'] };
const TKMAX = 10, TK0 = ['usd', 'cny', 'moex', 'fin', 'ndx'];
const STORY1 = [["ИИ теперь с вами на бирже","story-1"],["«Финам Знания» — 25 лет","story-2"],["AI-скринер в вашем AI-ассистенте","story-3"],["ИИС-3 и система страхования: что нужно знать инвестору","story-4"],["«Финам Бонус»: время участвовать","story-5"],["Урок №5. Готовые решения","story-6"],["Урок №4. Индексы, ПИФы, валюта","story-7"]];
const CAT1 = ["Избранное","Акции","Облигации","Валюты","Металлы","Свопы","Спреды","Фьючерсы","Опционы","Фонды","Индексы","Заблокированные","Другое"];
const LISTS1 = [["my","Мой список",["i_rosn","i_aapl","i_ozon","i_gold","i_vtbr","i_imoex","i_eagl","i_cny_call","i_ofz","i_ofz_2","i_usdrub","i_usdrub_tod"]],["us","Акции США держать",["i_aapl","i_eagl","i_usdrub"]],["crypto","Крипта",[]]], SMART1 = [["recent","Недавние",["i_ozon","i_rosn","i_gold","i_cny_call"]],["portfolio","В портфеле",["i_rosn","i_imoex","i_ofz","i_ozon"]]];
const RU12 = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'], RU12L = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const BONDS = [['ОФЗ-7267РО-72',90.9021,'15.02.2026','AA',14.78,0],['ОФЗ 26248',89.62,'16.05.2040','AAA',15.2,0],['Газпром капитал',98.1,'22.09.2027','A',12.92,1],['Москва 74',97.54,'11.06.2028','AA',13.8,2],['Республика Саха',99.8,'19.12.2028','BB',11.6,2],['РЖД 001Р',92.32,'12.04.2029','A',10.12,1],['ВТБ Б-1',98.31,'01.11.2027','B',14.2,1]].map((b) => ({ n: b[0], price: b[1], till: b[2], grade: b[3], yield: b[4], em: b[5], name: b[0] }));
const DIV1 = [['Лукойл','LUKOY','lkoh','08-03','08-09',4.69,20,426.44],['Озон','OZON','ozon','09-09','09-10',2.13,0.145152,6.81],['Полюс золото','PLZL','gold','07-22','07-28',6.73,11.59,172.21],['Яндекс','YDEX','','07-20','07-28',3.71,9.52,256.6],['Т-Техно ао','TGS','t','07-19','07-26',7.86,5.5,69.97],['Сбербанк','SBER','sber','07-15','07-22',8.61,0,311.2],['Роснефть','ROSN','rosn','07-13','07-15',7.01,0,520.3]].map((d, i) => ({ name: d[0], ticker: d[1], lg: d[2] ? img(d[2]) : '', hasLg: !!d[2], noLg: !d[2], letter: d[0][0], bg1: d[2] ? 'transparent' : '#202027', lfg: '#ebebf2', emb: false, buy: +d[3].replace('-', ''), registry: +d[4].replace('-', ''), yield: d[5], div: d[6], price: d[7], value: d[7] * 10, port: i % 2 === 0 }))
  .concat(BASE1[0].ids.slice(0, 5).map((k) => { const u = U[k], f = (x) => +x.replace(',', '.'); return { name: u.n, ticker: u.tick, lg: u.lg, hasLg: u.hasLg, noLg: u.noLg, letter: u.letter, bg1: u.bg1, lfg: u.lfg, emb: u.emb, buy: 914, registry: 915, yield: f(u.yd), div: f(u.dv), foreign: true }; }));
const STRAT = [['Ахиллес на фьючах',true,'pos',false,'142',142,67,'2'+N+'500'+N+'000',2500000],['Синергия New',false,'neg',true,'847',847,95,'370'+N+'000',370000],['Russian Bonds & Stocks',false,'pos',false,'2,5 тыс',2500,124,'500'+N+'000',500000],['Sber future Investing',true,'pos',false,'99',99,79,'100'+N+'000',100000]].map((s, i) => ({ title: s[0], qual: s[1], good: s[2] === 'pos', bad: s[2] === 'neg', iis: s[3], people: s[4], followers: s[5], yield: s[6], profit: s[6] + '%', min: 'от ' + s[7] + N + '₽', minSum: s[8], ch: img('strategy-' + (i + 1)) }));
// Сортировка: [ключ, подпись, текст?, направление первого нажатия]
const SORT = { fav: { p: [['tk','Тикер'],['n','Наименование'],['country','Страна'],['ex','Биржа'],['last','Последняя цена'],['pct','Изменение цены, %'],['chg','Изменение цены'],['openPrice','Открытие'],['prevClose','Предыдущее закрытие'],['volume','Объём'],['avgVolume','Средний объём (52W)'],['mcap','Рыночная капитализация']], def: null, man: true },
  bonds: { p: [['yield','Доходность'],['name','Наименование'],['price','Цена']], def: ['yield', 1], lab: true },
  dividends: { p: [['ticker','Тикер'],['name','Наименование'],['buy','Купить до'],['div','Дивиденды'],['yield','Доходность'],['price','Цена'],['value','Стоимость'],['registry','Реестр']], def: ['buy', 1], lab: true },
  follow: { p: [['yield','Среднегодовая доходность',-1],['followers','Количество подписчиков',-1],['minSum','Минимальная сумма']], def: ['yield', -1] } };
const sortBy = (a, s) => { if (!s) return a.slice(); const no = (v) => v === null || v === undefined; return a.slice().sort((x, y) => { const p = x[s[0]], q = y[s[0]]; if (no(p) || no(q)) return no(p) === no(q) ? 0 : no(p) ? 1 : -1; return (typeof p === 'string' ? p.localeCompare(q, 'ru') : p - q) * s[1]; }); };
const BQ = [[4,2],[2,2],[3,1],[2,1],[4,3],[5,6],[1,3],[2,1],[4,5],[24,12],[50,75],[34,23]], BV = [['XCHI','XNAC'],['XNAS','MEMX'],['BATS','XNAC'],['ZCHI','SNSX'],['XNSX','ERPL'],['XCHI','XNAC'],['BATS','XNAC'],['XNAS','MEMX'],['EDGE','XNAC'],['XNSX','BATS'],['ERPL','XNAC'],['XNAC','MEMX']];

Object.assign(MI, {"multi": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(2.2 2.2)\"><path d=\"M3.57129 1.66779H5.91906C6.0654 1.6237 6.22059 1.6 6.3813 1.6H15.7995C17.0145 1.6 17.9995 2.58497 17.9995 3.8V13.2182C17.9995 13.3789 17.9758 13.5341 17.9317 13.6805V16.0282C18.9255 15.4852 19.5995 14.4304 19.5995 13.2182V3.8C19.5995 1.70132 17.8982 0 15.7995 0H6.3813C5.16908 0 4.11429 0.674047 3.57129 1.66779Z\" fill=\"currentColor\"/><path d=\"M11.6544 9.87586C11.9529 9.55017 11.9309 9.04411 11.6052 8.74556C11.2795 8.44701 10.7735 8.46901 10.4749 8.7947L6.64194 12.9761L5.23385 11.5681C4.92143 11.2556 4.4149 11.2556 4.10248 11.5681C3.79006 11.8805 3.79006 12.387 4.10248 12.6994L6.10138 14.6983C6.25567 14.8526 6.46629 14.9372 6.68444 14.9325C6.9026 14.9277 7.10934 14.8341 7.25679 14.6732L11.6544 9.87586Z\" fill=\"currentColor\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M0 6.6678C0 5.1214 1.2536 3.8678 2.8 3.8678H12.9323C14.4787 3.8678 15.7323 5.1214 15.7323 6.6678V16.8001C15.7323 18.3465 14.4787 19.6001 12.9323 19.6001H2.8C1.2536 19.6001 0 18.3465 0 16.8001V6.6678ZM2.8 5.4678C2.13726 5.4678 1.6 6.00506 1.6 6.6678V16.8001C1.6 17.4628 2.13726 18.0001 2.8 18.0001H12.9323C13.595 18.0001 14.1323 17.4628 14.1323 16.8001V6.6678C14.1323 6.00506 13.595 5.4678 12.9323 5.4678H2.8Z\" fill=\"currentColor\"/></g></svg>", "sliders": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\"> <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15 11C16.3798 11 17.542 10.0685 17.8921 8.8H20C20.4418 8.8 20.8 8.44183 20.8 8C20.8 7.55817 20.4418 7.2 20 7.2H17.8921C17.542 5.93153 16.3798 5 15 5C13.6201 5 12.4579 5.93153 12.1078 7.2H3.99995C3.55812 7.2 3.19995 7.55817 3.19995 8C3.19995 8.44183 3.55812 8.8 3.99995 8.8H12.1078C12.4579 10.0685 13.6201 11 15 11ZM15 9.4C15.7731 9.4 16.4 8.7732 16.4 8C16.4 7.2268 15.7731 6.6 15 6.6C14.2268 6.6 13.6 7.2268 13.6 8C13.6 8.7732 14.2268 9.4 15 9.4Z\" fill=\"currentColor\"/> <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M3.19995 16C3.19995 15.5582 3.55812 15.2 3.99995 15.2H6.1078C6.4579 13.9315 7.62014 13 8.99995 13C10.3798 13 11.542 13.9315 11.8921 15.2H20C20.4418 15.2 20.8 15.5582 20.8 16C20.8 16.4418 20.4418 16.8 20 16.8H11.8921C11.542 18.0685 10.3798 19 8.99995 19C7.62014 19 6.4579 18.0685 6.1078 16.8H3.99995C3.55812 16.8 3.19995 16.4418 3.19995 16ZM10.4 16C10.4 16.7732 9.77315 17.4 8.99995 17.4C8.22675 17.4 7.59995 16.7732 7.59995 16C7.59995 15.2268 8.22675 14.6 8.99995 14.6C9.77315 14.6 10.4 15.2268 10.4 16Z\" fill=\"currentColor\"/> </svg>", "close": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M9.56564 8.43427C9.25322 8.12185 8.74669 8.12185 8.43427 8.43427C8.12185 8.74669 8.12185 9.25322 8.43427 9.56564L10.8686 12L8.43427 14.4343C8.12185 14.7467 8.12185 15.2532 8.43427 15.5656C8.74669 15.8781 9.25322 15.8781 9.56564 15.5656L12 13.1313L14.4343 15.5656C14.7467 15.8781 15.2532 15.8781 15.5656 15.5656C15.8781 15.2532 15.8781 14.7467 15.5656 14.4343L13.1313 12L15.5656 9.56564C15.8781 9.25322 15.8781 8.74669 15.5656 8.43427C15.2532 8.12185 14.7467 8.12185 14.4343 8.43427L12 10.8686L9.56564 8.43427Z\" fill=\"currentColor\"/> <path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM20.4 12C20.4 16.6392 16.6392 20.4 12 20.4C7.36081 20.4 3.6 16.6392 3.6 12C3.6 7.36081 7.36081 3.6 12 3.6C16.6392 3.6 20.4 7.36081 20.4 12Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"currentColor\"/> </svg>", "share": "<svg style=\"flex: none; display: block\" aria-hidden=\"true\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><g><g><path d=\"M12.5414 1.48826C12.2292 1.18128 11.7282 1.18234 11.4172 1.49063L8.44454 4.43816C8.13079 4.74925 8.12864 5.25578 8.43973 5.56952C8.75081 5.88327 9.25734 5.88542 9.57109 5.57433L11.1933 3.96587L11.1933 14.2557C11.1933 14.6975 11.5515 15.0557 11.9933 15.0557C12.4351 15.0557 12.7933 14.6975 12.7933 14.2557L12.7933 3.97975L14.4175 5.5767C14.7326 5.88647 15.2391 5.88218 15.5488 5.56712C15.8586 5.25207 15.8543 4.74556 15.5393 4.43579L12.5414 1.48826Z\" fill=\"currentColor\"></path><path d=\"M6.00354 8.795C5.3408 8.795 4.80354 9.33225 4.80354 9.995V20.0195C4.80354 20.6823 5.3408 21.2195 6.00354 21.2195H17.9831C18.6458 21.2195 19.1831 20.6823 19.1831 20.0195V9.995C19.1831 9.33225 18.6458 8.795 17.9831 8.795H15.4332C14.9914 8.795 14.6332 8.43682 14.6332 7.995C14.6332 7.55317 14.9914 7.195 15.4332 7.195H17.9831C19.5295 7.195 20.7831 8.4486 20.7831 9.995V20.0195C20.7831 21.5659 19.5295 22.8195 17.9831 22.8195H6.00354C4.45714 22.8195 3.20354 21.5659 3.20354 20.0195V9.995C3.20354 8.4486 4.45714 7.195 6.00354 7.195H8.55354C8.99537 7.195 9.35354 7.55317 9.35354 7.995C9.35354 8.43682 8.99537 8.795 8.55354 8.795H6.00354Z\" fill=\"currentColor\"></path></g></g></svg>"});
// Атрибуты облигаций для фильтра: ближайший купон, купонов в год, оферты (c — колл, p — пут), только для квалов
const BX = {"ОФЗ-7267РО-72": {"d": "2025-08-13", "k": 2}, "ОФЗ 26248": {"d": "2025-07-16", "k": 2}, "Газпром капитал": {"d": "2025-07-24", "k": 4, "o": "c"}, "Москва 74": {"d": "2025-09-05", "k": 4}, "Республика Саха": {"d": "2025-07-14", "k": 4, "o": "p"}, "РЖД 001Р": {"d": "2025-10-20", "k": 2, "o": "cp"}, "ВТБ Б-1": {"d": "2025-08-01", "k": 12, "o": "c", "q": 1}}, TODAY = '2025-07-10', MON = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'], MOG = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const dayF = (t, y) => { const [a, b, c] = t.split('-').map(Number); return c + '\u00a0' + MOG[b - 1] + (y ? ' ' + a : ''); };
const FV0 = () => ({ L: LISTS1.map((l) => [l[0], l[1], l[2].slice()]), tb: false, dt: false, pk: null, sh: null, full: false, bf: null, bd: null, dp: { a: null, b: null, ed: null, m: null }, dd: null, dr: null, nx: [] });
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.pp = { variant: 'v2', start: 'home', run: 0, device: true, wide: true, dev: 'ip' }; this.was = this.pp;
    this.state = { ...this.initial(this.pp), row: true, phZoom: 1 };
    this.fit = () => { if (PHONE()) { const r = document.documentElement, fw = r.clientWidth, fh = r.clientHeight; if (this.state.fh !== fh || this.state.fw !== fw) this.setState({ fh, fw, phZoom: 1, row: false }); return; } if (this.state.fh) this.setState({ fh: 0 }); const row = window.innerWidth >= 800, z = Math.max(0.5, Math.min(1, (window.innerHeight - 48 - (row ? 0 : 216)) / 1004, (window.innerWidth - 32) / 480)); if (row !== this.state.row || Math.abs(z - this.state.phZoom) > 0.005) this.setState({ row, phZoom: z }); };
    const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const anim = (kf) => (el) => { if (el && this.ready && el.animate && !calm()) el.animate(kf, { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
    this.pushRef = anim([{ transform: 'translateX(100%)' }, { transform: 'none' }]);
    this.upRef = anim([{ transform: 'translateY(100%)' }, { transform: 'none' }]);
    this.homeRef = (el) => { this.home = el; };
    this.listRef = (el) => { this.list = el; if (el && el.addEventListener) el.addEventListener('touchmove', (e) => { if (this.lift || this.tkL) e.preventDefault(); }, { passive: false }); };
    this.pillRef = (el) => { this.pill = el; };
    this.onRef = (el) => { this.onBox = el; };
    this.slotRef = (el) => { this.slot = el; };
    this.sheetRef = (el) => { this.sheet = el; };
    this.pageRef = (el) => { this.page = el; };
    this.talkRef = (el) => { this.talk = el; if (el) this.seat(); };
    this.chatRef = (el) => { this.chat = el; if (el) this.seat(); };
  }
  v() { const v = this.pp.variant ?? 'v1'; return v === 'v2' ? 'v1' : v; }
  is2() { return this.pp.variant === 'v2'; }
  initial(p) {
    if (['v1', 'v2'].includes(p.variant ?? 'v1')) return this.init1(p);
    const s = { stack: [], cols: BASE.map((c) => ({ ...c })), msgs: [], q: '', sheetTab: 'chat', cat: 'all', mkt: 'all', toast: null, det: null, menu: null, pend: null, editId: null, busy: false, news: true, open: false };
    const st = p.start ?? 'home', crit = merge(parse(DEMO), [{ k: 'ru' }]);
    const talk = [{ me: true, t: DEMO }, { t: 'Какой рынок смотреть?', chips: ['Российский', 'Иностранный', 'Любой'] }];
    const done = talk.concat([{ me: true, t: 'Российский' }, this.draftMsg(crit)]);
    const own = { id: 'own1', title: nameOf(crit), type: 'list', crit, own: true, on: true };
    if (st === 'chat') s.stack = ['chat'];
    if (st === 'ask') { s.stack = ['chat']; s.msgs = talk; s.pend = parse(DEMO); }
    if (st === 'result') { s.stack = ['chat']; s.msgs = done; }
    if (st === 'none') { s.stack = ['chat']; const q = 'Иностранные металлы до 500'+N+'₽'; s.msgs = [{ me: true, t: q }, this.draftMsg(parse(q))]; }
    if (st === 'advice') { s.stack = ['chat']; s.msgs = [{ me: true, t: 'Что купить, чтобы точно выросло?' }, this.adviceMsg()]; }
    if (st === 'added') { s.cols = [own].concat(s.cols); s.toast = { t: 'Подборка появилась на экране', a: 'Отменить', id: 'own1' }; }
    if (st === 'settings') { s.cols = [own].concat(s.cols); s.stack = ['settings']; }
    if (st === 'catalog') s.stack = ['catalog'];
    if (st === 'preset') { s.stack = ['catalog', 'detail']; s.det = 'p_metal'; }
    if (st === 'menu') { s.stack = ['menu']; s.menu = 'invest'; }
    if (st === 'detail') { s.cols = [own].concat(s.cols); s.stack = ['detail']; s.det = 'own1'; }
    if (st === 'sheet') s.stack = ['sheet'];
    if (st === 'sheet-result') { s.stack = ['sheet']; s.msgs = done; }
    if (st === 'sheet-manage') { s.cols = [own].concat(s.cols); s.stack = ['sheet']; s.sheetTab = 'manage'; }
    if (st === 'allhidden') s.cols = s.cols.map((c) => ({ ...c, on: false }));
    return s;
  }
  componentDidMount() { this.fit(); window.addEventListener('resize', this.fit); this.ready = true; this.settle1(); if ((this.pp.start ?? 'home') === 'added') this.reveal('own1'); this.tell(); }
  componentWillUnmount() { if (this.vcOff) this.vcOff(); clearTimeout(this.vt); this.menuKill(); window.removeEventListener('resize', this.fit); clearTimeout(this.ts); clearTimeout(this.tm); clearTimeout(this.tt); }
  // Смена устройства оставляет экран и действия как есть
  dv(dev) { this.menuKill(); this.pp = { ...this.pp, dev }; if (this.sheet) this.sheet.style.height = ''; this.setState({ dev }, () => { if (this.v() === 'v1') this.dock(true); }); }
  fold() { return this.pp.dev === 'fold'; }
  // Смена версии и «Новая сессия» начинают с чистого листа
  ver(variant) { this.menuKill(); this.ret = null; this.pp = { ...this.pp, variant, run: this.pp.run + 1 }; this.setState({ fresh0: this.pp.run }); }
  componentDidUpdate() {
    const prev = this.was; this.was = this.pp;
    const p = this.pp;
    if (prev && (prev.variant !== p.variant || prev.start !== p.start || prev.run !== p.run)) {
      clearTimeout(this.tm); clearTimeout(this.tt); this.last = null; this.len = 0;
      if (this.home) this.home.scrollTop = 0;
      this.setState(this.initial(p), () => { this.settle1(); if (p.start === 'added') this.reveal('own1'); });
      return;
    }
    const len = this.state.msgs.length + (this.state.busy ? 0.5 : 0);
    if (len !== this.len) { this.len = len; this.seat(); }
    const ty = !!this.state.q.trim(); if (ty !== !!this.ty) { this.ty = ty; if (this.is2()) { if (!ty) this.seat(); else if (this.talk) this.talk.scrollTop = 0; } }
    if (this.v() === 'v1') this.dock();
    this.aiSync();
    if (this.is2()) { this.keepV(); const o = this.state.cols.filter((c) => c.on).map((c) => c.id).join(); if (this.ord && this.ord !== o) this.shelf0(); this.ord = o; }
    this.tell();
  }
  tell() { const s = this.state, top = s.stack[s.stack.length - 1]; let id = top || 'home';
    if (top === 'chat' && s.msgs.length) id = s.msgs.some((m) => m.crit) ? 'result' : 'ask';
    if (top === 'sheet') id = s.sheetTab === 'manage' ? 'sheet-manage' : s.msgs.some((m) => m.crit) ? 'sheet-result' : 'sheet';
    if (top === 'detail') id = s.stack.includes('catalog') ? 'preset' : 'detail';
    if (!top && s.cols.some((c) => c.own)) id = 'added';
    if (this.v() === 'v1') id = ['fav','bonds','dividends','profile','products','follow'].includes(top) ? top : top === 'detail' ? 'detail' : top === 'panel' ? (s.view === 'list' ? 'panel' : s.cols.some((c) => c.own && c.on && s.msgs.some((m) => m.tile === c.id)) ? 'talk-added' : s.msgs.some((m) => m.tile) ? 'talk-result' : 'talk') : s.cols.some((c) => c.own && c.on) ? 'added' : { top: 'home', mid: 'scrolled', end: 'end' }[s.zone];
    if (id !== this.last) { this.last = id; if (typeof this.pp.onNav === 'function') this.pp.onNav(id); } }
  reveal(id) { setTimeout(() => { const h = this.home; if (!h) return; const el = h.querySelector('[data-col="' + id + '"]'); if (el) h.scrollTop = Math.max(0, el.offsetTop - 118); }, 30); }
  // Пустой чат стоит на начале, высокий черновик — на своем названии, остальное — на последнем сообщении
  seat() { clearTimeout(this.ts); this.ts = setTimeout(() => { if (this.v() === 'v1') { const t = this.talk; if (t && this.is2()) { const g = t.querySelectorAll('[data-g]'), l = g[g.length - 1]; t.scrollTo({ top: g.length > 1 ? l.offsetTop - (l.offsetParent === t.offsetParent ? t.offsetTop : 0) - 12 : 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } else if (t) t.scrollTop = t.scrollHeight; return; } const c = this.chat, s = this.state; if (!c) return;
    if (!s.msgs.length && !s.busy) { c.scrollTop = 0; return; }
    c.scrollTop = c.scrollHeight; const card = c.querySelector('[data-draft]'); if (!card || s.busy) return;
    const r = c.getBoundingClientRect(), k = (c.offsetHeight / r.height) || 1, d = (card.getBoundingClientRect().top - r.top) * k; if (d < 8) c.scrollTop += d - 8; }, 0); }
  push(x, extra) { this.setState((s) => ({ stack: s.stack.concat([x]), ...(extra || {}) })); }
  back() { if (this.v() === 'v1') { this.back1(); return; } this.setState((s) => ({ stack: s.stack.slice(0, -1) })); }
  note(t, a, fn) { clearTimeout(this.tt); this.setState({ toast: { t, a, fn } }); this.tt = setTimeout(() => this.setState({ toast: null }), 5000); }
  draftMsg(crit) { const ids = find(crit); return { t: ids.length ? 'Отобрал по вашим условиям: ' + wordN(ids.length) + '. Условие можно убрать или дописать новое' : 'По этим условиям бумаг не нашлось. Уберите одно из них — покажу, что получится', crit, name: nameOf(crit) }; }
  adviceMsg() { return { t: 'Прогнозов и советов по сделкам я не даю. Мнения аналитиков — в разделе «Аналитика». Могу отобрать бумаги по условиям: отрасли, рынку, цене', chips: HELLO }; }
  startAI(text) { const c = this.v() === 'c'; this.setState((s) => ({ msgs: [], pend: null, editId: null, open: false, sheetTab: 'chat', stack: s.stack.filter((x) => x !== 'chat' && x !== 'sheet').concat([c ? 'sheet' : 'chat']) }), () => { if (text) this.say(text); }); }
  say(raw) {
    const text = (raw || '').trim(); if (!text || this.state.busy) return;
    const top = this.state.stack[this.state.stack.length - 1];
    if (top !== 'chat' && top !== 'sheet') { this.setState({ q: '' }); this.startAI(text); return; }
    this.setState((s) => ({ q: '', busy: true, sheetTab: 'chat', msgs: s.msgs.concat([{ me: true, t: text }]) }));
    this.tm = setTimeout(() => this.answer(text), 800);
  }
  answer(text) {
    const s = this.state, low = text.toLowerCase().replace(/ё/g, 'е'), add = (m, x) => this.setState((q) => ({ busy: false, msgs: q.msgs.concat([m]), ...(x || {}) }));
    const live = s.msgs.slice().reverse().find((m) => m.crit);
    const col = !live && !s.pend && s.cols.find((c) => c.title.toLowerCase().split(/[\s,]+/).some((w) => w.length > 2 && !/^(бумаг|подбор|акци)/.test(w) && low.includes(w.slice(0, 5))));
    if (!live && !s.pend && /новост/.test(low) && /(убер|скро|выключ|верн|покаж|включ)/.test(low)) { const on = /верн|покаж|включ/.test(low) && !/выключ/.test(low); add({ t: on ? 'Вернул новости на экран' : 'Скрыл новости. Чтобы вернуть, напишите «верни новости»' }, { news: on }); return; }
    if (col && /(убер|скро|выключ)/.test(low)) { this.setCol(col.id, { on: false }); add({ t: 'Скрыл «' + col.title + '». Вернуть можно на вкладке «На экране»' }); return; }
    if (col && /(верн|покаж|включ)/.test(low)) { this.setCol(col.id, { on: true }); add({ t: '«' + col.title + '» снова на экране' }); return; }
    if (col && /(подним|выше|наверх|перв)/.test(low)) { this.setState((q) => ({ cols: [{ ...col, on: true }].concat(q.cols.filter((c) => c.id !== col.id)) })); add({ t: 'Поднял «' + col.title + '» на первое место' }); return; }
    if (s.pend) { const any = /люб/.test(low); const crit = merge(s.pend, parse(text)); if (any || crit.length > s.pend.length) { add(this.draftMsg(crit), { pend: null }); return; } }
    const got = parse(text);
    if (!got.length) { add(/вырас|вырос|посовет|что купить|лучш|выгодн|прибыл|заработ/.test(low) ? this.adviceMsg() : { t: 'Не нашел в запросе условий. Назовите отрасль, рынок, цену или тип бумаги', chips: HELLO }); return; }
    if (live) { add(this.draftMsg(merge(live.crit, got))); return; }
    if (got.some((c) => ['ru', 'int', 'bond', 'float'].includes(c.k))) { add(this.draftMsg(got)); return; }
    add({ t: 'Какой рынок смотреть?', chips: ['Российский', 'Иностранный', 'Любой'] }, { pend: got });
  }
  setCol(id, patch) { this.setState((s) => ({ cols: s.cols.map((c) => c.id === id ? { ...c, ...patch } : c) })); }
  toggle(id) { const c = this.state.cols.find((x) => x.id === id); if (c) this.setCol(id, { on: !c.on }); else this.addPreset(id, true); }
  addPreset(id, quiet) { const p = preOf(id); this.setState((s) => { const ex = s.cols.find((c) => c.id === id); const col = ex ? { ...ex, on: true } : { id, title: p.title, type: 'list', on: true, pre: true, own: false }; return { cols: [col].concat(s.cols.filter((c) => c.id !== id)) }; });
    if (!quiet) this.note('«' + p.title + '» на экране', 'Отменить', () => this.setCol(id, { on: false })); }
  hide(id) { const c = this.state.cols.find((x) => x.id === id); this.setCol(id, { on: false }); this.note('«' + c.title + '» скрыта', 'Вернуть', () => this.setCol(id, { on: true })); }
  move(id, d) { this.setState((s) => { const on = s.cols.filter((c) => c.on), off = s.cols.filter((c) => !c.on), i = on.findIndex((c) => c.id === id), j = i + d; if (i < 0 || j < 0 || j >= on.length) return null; const x = on[i]; on[i] = on[j]; on[j] = x; return { cols: on.concat(off) }; }); }
  save(m, i) {
    const s = this.state, title = (m.name || '').trim() || nameOf(m.crit);
    if (s.editId) { const old = s.cols.find((c) => c.id === s.editId); this.setCol(s.editId, { title, crit: m.crit }); this.setState({ stack: [], editId: null, msgs: [] }); this.note('Подборка изменена', 'Отменить', () => this.setCol(old.id, old)); this.reveal(old.id); return; }
    const id = 'own' + Date.now(); this.setState({ cols: [{ id, title, type: 'list', crit: m.crit, own: true, on: true }].concat(s.cols), stack: [], msgs: [] });
    this.note('Подборка появилась на экране', 'Отменить', () => this.setState((q) => ({ cols: q.cols.filter((c) => c.id !== id) }))); this.reveal(id);
  }
  edit(id) { const c = this.state.cols.find((x) => x.id === id), p = preOf(id), crit = (c && c.crit) || p.crit, own = !!(c && c.own);
    const msg = { t: own ? 'Вот текущие условия. Уберите лишнее или допишите новое' : 'Взял готовую подборку за основу. Уберите лишнее или допишите новое', crit, name: own ? c.title : p.title + ': моя версия' };
    this.setState((s) => ({ msgs: [msg], pend: null, editId: own ? id : null, menu: null, sheetTab: 'chat', open: false, stack: s.stack.filter((x) => x !== 'menu').concat([this.v() === 'c' ? 'sheet' : 'chat']) })); }
  patchMsg(i, p) { this.setState((s) => ({ msgs: s.msgs.map((m, k) => k === i ? { ...m, ...p } : m) })); }
  // ——— v.1: свои подборки сверху (свайп влево — удалить), готовые ниже («+» — добавить), чат — шторка
  init1(p) {
    const st = p.start ?? 'home';
    const old = ['a360', 'invest', 'day', 'moment', 'mood', 'temp', 'rost', 'float', 'u1000'].map((id) => { const c = BASE.find((x) => x.id === id); return { ...c, on: false, ids: (c.ids || []).concat(EXT[id] || []) }; });
    const v2 = p.variant === 'v2', cols = (v2 ? COLS2.filter((c) => c.id !== 'fut').concat(old.filter((c) => c.id === 'day')) : BASE1).map((c) => ({ ...c, on: true })).concat([{ id: 'news', title: 'Новости', type: 'news', ids: [], on: true }], v2 ? [{ ...COLS2.find((c) => c.id === 'fut'), view: null, on: false }].concat(old.filter((c) => c.id !== 'day')) : old);
    PRE.forEach((x) => { if (!cols.some((c) => c.id === x.id)) cols.push({ id: x.id, title: x.title, type: 'list', on: false, pre: true }); });
    const s = { fv: FV0(), fl: 'my', fq: '', grp: false, sorts: null, bq: '', dq: '', dc: 0, dpast: false, ft: 0, pop: null, ss: false, feQ: '', feB: false, feU: false, feN: false, stack: [], cols, tick: TK0, tkS: false, tkQ: '', tkB: false, tkU: false, tkN: false, hdS: false, hdF: false, hdQ: '', msgs: [], q: '', sheetTab: 'chat', cat: 'all', mkt: 'all', toast: null, det: null, menu: null, pend: null, editId: null, busy: false, news: true, open: false, view: 'list', sw: null, red: null, pull: false, shut: false, pullH: null, live: null, ren: null, aiB: false, aiU: false, aiN: false, zone: st === 'scrolled' || st === 'paged' ? 'mid' : st === 'end' ? 'end' : 'top' };
    const crit = merge(parse(DEMO), [{ k: 'ru' }]), own = { id: 'own1', title: nameOf(crit), type: 'list', crit, own: true, on: false, draft: true };
    const set = (id, x) => { s.cols = s.cols.map((c) => c.id === id ? { ...c, ...x } : c); };
    const talk = () => { s.stack = ['panel']; s.view = 'talk'; s.msgs = [this.hello1()]; };
    const ask = () => { talk(); s.msgs.push({ me: true, t: DEMO }, { t: 'Какой рынок смотреть?', chips: ['Российский', 'Иностранный', 'Любой'] }); };
    const draft = () => { ask(); s.cols = [own].concat(s.cols); s.live = 'own1'; s.msgs.push({ me: true, t: 'Российский' }, this.draft1(own)); };
    if (/^panel|^talk-pull/.test(st)) s.stack = ['panel'];
    if (st === 'panel-swipe') s.sw = s.red = 'world';
    if (st === 'panel-removed') { const was = s.cols; s.cols = this.cut1(was, 'world'); s.toast = this.gone1(was, 'world'); }
    if (st === 'talk-pull') { s.pull = true; s.pullH = 470; s.msgs = [this.hello1()]; }
    if (st === 'talk') talk();
    if (st === 'talk-ask') { ask(); s.pend = parse(DEMO); }
    if (st === 'talk-result' || st === 'talk-added') draft();
    if (st === 'talk-added') { set('own1', { on: true, draft: false }); s.msgs.push(this.done1(own.title)); }
    if (st === 'talk-cmd') { talk(); s.cols = this.cut1(s.cols, 'news'); s.msgs.push({ me: true, t: 'Скрой новости' }, { t: 'Убрал «Новости»', tile: 'news' }); }
    if (st === 'talk-none') { talk(); const q = 'Иностранные металлы до 500' + N + '₽', c = parse(q), o = { ...own, crit: c, title: nameOf(c) }; s.cols = [o].concat(s.cols); s.live = 'own1'; s.msgs.push({ me: true, t: q }, this.draft1(o)); }
    if (st === 'talk-advice') { talk(); s.msgs.push({ me: true, t: 'Что купить, чтобы точно выросло?' }, this.adviceMsg()); }
    if (st === 'added') s.cols = [{ ...own, on: true, draft: false }].concat(s.cols);
    if (st === 'detail' && v2) { s.stack = ['detail']; s.det = 'blue'; } else if (st === 'detail') { s.cols = [{ ...own, on: true, draft: false }].concat(s.cols); s.stack = ['panel', 'detail']; s.det = 'own1'; }
    if (['fav', 'bonds', 'dividends', 'products'].includes(st)) s.stack = [st];
    if (st === 'follow') s.stack = ['products', 'follow'];
    if (st === 'profile') { s.stack = ['profile']; s.prof = 's4_sber'; }
    if (st === 'allhidden') s.cols = s.cols.map((c) => ({ ...c, on: false }));
    return s;
  }
  // Убранная подборка сразу уходит в конец готовых, отмена возвращает прежний порядок
  cut1(cols, id) { return cols.filter((c) => c.id !== id).concat([{ ...cols.find((c) => c.id === id), on: false }]); }
  few(crit, c) { return (c ? idsBy(c, crit) : find(crit)).length < 5; }
  gone1(was, id) { return { t: 'Вы убрали «' + was.find((c) => c.id === id).title + '»', a: 'Отменить', fn: () => this.setState({ cols: was }) }; }
  drop1(id) { const was = this.state.cols, g = this.gone1(was, id); if (this.fresh === id) this.fresh = null; this.setState({ cols: this.cut1(was, id), sw: null, red: null }); this.note(g.t, g.a, g.fn); }
  // Свайп карточки влево: поле 56 px с корзиной, как в Channel.Swipe
  // Зажали плитку на 350 мс или взялись за ручку — плитка едет за пальцем, соседи расступаются
  // off — плитка из готовых: едет вверх, в список, и встает туда, где отпустили
  liftOn(id, front, pid, y, off) {
    const w = front.parentElement, all = Array.from(w.parentElement.children).filter((x) => x.offsetHeight > 0), i = all.indexOf(w); if (this.lift || i < 0) return;
    const r = w.getBoundingClientRect(), T = 'transform .2s ease-out'; if (pid !== null) try { front.setPointerCapture(pid); } catch (_) {}
    const onBox = this.onBox, ons = off && onBox ? Array.from(onBox.children).filter((x) => x.offsetHeight > 0) : [], mids = [];
    if (off) { if (!onBox) return; for (let x = onBox.nextElementSibling; x && x !== w.parentElement; x = x.nextElementSibling) mids.push(x); }
    const clear = () => { all.concat(ons, mids).forEach((x) => { x.style.transition = 'none'; x.style.transform = ''; x.style.zIndex = ''; }); front.style.transition = T; front.style.transform = 'translateX(0px)'; front.style.background = '#27272f'; front.style.boxShadow = ''; };
    this.lift = { id, w, front, all, i, to: i, y, ly: y, k: r.height / w.offsetHeight || 1, step: w.offsetHeight + 6, s0: this.list ? this.list.scrollTop : 0, clear, ons, mids, off };
    if (off) { this.lift.to = -1; this.lift.top = (r.top - onBox.getBoundingClientRect().top) / this.lift.k; ons.concat(mids).forEach((x) => { x.style.transition = T; }); }
    all.forEach((x) => { x.style.transition = x === w ? 'none' : T; }); w.style.zIndex = '2';
    front.style.transition = T + ', background-color .2s, box-shadow .2s'; front.style.transform = 'scale(1.03)'; front.style.background = '#37373f'; front.style.boxShadow = '0 12px 24px #00000066';
    if (pid !== null) { try { navigator.vibrate && navigator.vibrate(10); } catch (_) {} this.edge = setInterval(() => this.liftEdge(), 16); }
  }
  liftMove(y) {
    const L = this.lift; if (!L || L.end) return; L.ly = y;
    if (L.off) {
      const m = L.ons.length, dy = Math.max(-L.top - 10, Math.min((L.all.length - 1 - L.i) * L.step + 10, (y - L.y) / L.k + (this.list ? this.list.scrollTop - L.s0 : 0))), at = L.top + dy, over = at < m * L.step + 28, go = (x, on) => { x.style.transform = 'translateY(' + (on ? L.step : 0) + 'px)'; };
      L.w.style.transform = 'translateY(' + dy + 'px)'; L.to = over ? Math.max(0, Math.min(m, Math.round(at / L.step))) : -1;
      L.ons.forEach((x, i) => go(x, over && i >= L.to)); L.mids.forEach((x) => go(x, over)); L.all.forEach((x, i) => { if (x !== L.w) go(x, over && i < L.i); }); return;
    }
    const n = L.all.length, d = (y - L.y) / L.k + (this.list ? this.list.scrollTop - L.s0 : 0), dy = Math.max(-L.i * L.step - 10, Math.min((n - 1 - L.i) * L.step + 10, d));
    L.w.style.transform = 'translateY(' + dy + 'px)'; L.to = Math.max(0, Math.min(n - 1, Math.round(L.i + dy / L.step)));
    L.all.forEach((x, j) => { if (x !== L.w) x.style.transform = 'translateY(' + (j > L.i && j <= L.to ? -L.step : j < L.i && j >= L.to ? L.step : 0) + 'px)'; });
  }
  liftEdge() {
    const L = this.lift, el = this.list, sh = this.is2() && el ? el.closest('[data-dev]').querySelector('[data-src=pill]') : this.sheet; if (!L || L.end || !el || !sh) return; const top = el.getBoundingClientRect().top, bot = sh.getBoundingClientRect().top, z = 36 * L.k;
    if (L.ly < top + z && el.scrollTop > 0) el.scrollTop -= 6; else if (L.ly > bot - z && L.w.parentElement.getBoundingClientRect().bottom > bot - 8) el.scrollTop += 6; else return; this.liftMove(L.ly);
  }
  liftOff() {
    const L = this.lift; if (!L || L.end) return; L.end = true; clearInterval(this.edge); this.hush();
    L.w.style.transition = 'transform .2s ease-out'; L.w.style.transform = 'translateY(' + (L.off ? (L.to < 0 ? 0 : L.to * L.step - L.top) : (L.to - L.i) * L.step) + 'px)'; L.front.style.transform = 'scale(1)'; L.front.style.background = '#27272f'; L.front.style.boxShadow = '';
    setTimeout(() => { const fin = () => { L.clear(); this.lift = null; }; if (L.off) { if (L.to < 0) fin(); else this.put1(L.id, L.to, fin); } else if (L.to === L.i) fin(); else this.setState((s) => { const a = s.cols.filter((c) => c.on), x = a.find((c) => c.id === L.id); if (!x) return null; const b = a.filter((c) => c !== x); b.splice(this.place(b, L.to), 0, x); return { cols: b.concat(s.cols.filter((c) => !c.on)) }; }, fin); }, 200);
  }
  put1(id, to, fin) {
    const was = this.state.cols, c = was.find((x) => x.id === id); if (!c) { fin(); return; } this.fresh = id;
    this.setState((s) => { const a = s.cols.filter((x) => x.on); a.splice(this.place(a, to), 0, { ...c, on: true, draft: false }); return { cols: a.concat(s.cols.filter((x) => !x.on && x.id !== id)) }; }, fin);
    this.note('Вы добавили «' + c.title + '»', 'Отменить', () => { this.fresh = null; this.setState({ cols: was }); });
  }
  // Фильтр в настройке: новости, индексы и фьючерсы видны только во «Все»
  seen(c) { const k = this.state.cat; if (!this.is2() || k === 'all') return true; const p = !c.crit && preOf(c.id), q = (c.crit || []).filter((x) => !x.neg).map((x) => x.k); return (p ? p.cat : ['news', 'world', 'fut'].includes(c.id) ? '' : q.includes('bond') || q.includes('float') ? 'bo' : q.includes('fund') ? 'fu' : 'st') === k; }
  place(a, to) { const v = a.filter((c) => this.seen(c)); return !v.length ? 0 : to < v.length ? a.indexOf(v[to]) : a.indexOf(v[v.length - 1]) + 1; }
  offDown(id, e, off = true) {
    if (e.button || this.lift) return; if (this.pose) { this.pose(); this.pose = null; } this.swClose();
    const front = e.currentTarget, pid = e.pointerId, y0 = e.clientY; this.swp = { id, off: true, x: e.clientX, y: y0 }; clearTimeout(this.hold);
    this.hold = setTimeout(() => { if (!this.swp || !this.swp.off) return; this.swp = null; this.liftOn(id, front, pid, y0, off); }, 350);
  }
  swDown(id, e) {
    if (e.button || this.lift) return; if (this.pose) { this.pose(); this.pose = null; }
    const front = e.currentTarget, pid = e.pointerId, y0 = e.clientY; clearTimeout(this.hold); if (this.state.sw !== id) this.hold = setTimeout(() => { if (!this.swp || this.swp.on) return; this.swp = null; this.swClose(); this.liftOn(id, front, pid, y0); }, 350);
    const el = e.currentTarget, r = el.getBoundingClientRect(); this.swp = { id, el, x: e.clientX, y: e.clientY, k: r.width / el.offsetWidth || 1, from: this.state.sw === id ? -56 : 0, at: 0, on: false }; }
  swMove(e) {
    if (this.lift) { this.liftMove(e.clientY); return; }
    const p = this.swp; if (!p) return; if (p.off) { if (Math.abs(e.clientX - p.x) > 6 || Math.abs(e.clientY - p.y) > 6) { clearTimeout(this.hold); this.swp = null; } return; } const dx = (e.clientX - p.x) / p.k, dy = (e.clientY - p.y) / p.k;
    if (!p.on) { if (Math.abs(dy) > 8 || Math.abs(dx) > 8) clearTimeout(this.hold); if (Math.abs(dy) > 10) { this.swp = null; return; } if (Math.abs(dx) < 8) return; p.on = true; try { p.el.setPointerCapture(e.pointerId); } catch (_) {} p.el.style.transition = 'none'; clearTimeout(this.tr); this.setState((s) => ({ red: p.id, sw: s.sw === p.id ? s.sw : null })); }
    p.at = Math.max(-72, Math.min(0, p.from + dx)); p.el.style.transform = 'translateX(' + p.at + 'px)';
  }
  swUp() {
    clearTimeout(this.hold); if (this.lift) { this.liftOff(); return; }
    const p = this.swp; this.swp = null; if (!p || !p.on) return; const open = p.at < (p.from ? -40 : -24); this.hush();
    p.el.style.transition = 'transform .2s ease-out'; p.el.style.transform = 'translateX(' + (open ? -56 : 0) + 'px)'; this.setState({ sw: open ? p.id : null });
    if (!open) this.tr = setTimeout(() => this.setState((s) => s.sw ? null : { red: null }), 220);
  }
  swClose() { if (!this.state.sw) return; this.setState({ sw: null }); clearTimeout(this.tr); this.tr = setTimeout(() => this.setState((s) => s.sw ? null : { red: null }), 220); }
  hush() { this.skip = true; setTimeout(() => { this.skip = false; }, 60); }
  // Шторка чата: тянем за шапку с граббером
  shMax() { const el = this.sheet; return el.parentElement.offsetHeight - (this.fold() ? 44 : 62); }
  shDown(e) { const el = this.sheet; if (!el) return; const r = el.getBoundingClientRect(); this.shp = { y: e.clientY, h: el.offsetHeight, k: r.height / el.offsetHeight || 1, ly: e.clientY, lt: Date.now(), v: 0, on: false }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} }
  shMove(e) {
    const p = this.shp; if (!p) return; const dy = (p.y - e.clientY) / p.k, el = this.sheet, t = Date.now();
    if (!p.on) { if (Math.abs(dy) < 6) return; p.on = true; el.style.transition = 'background-color .3s'; this.setState((s) => ({ pull: true, sw: null, red: null, msgs: s.msgs.length ? s.msgs : [this.hello1()] })); }
    if (t > p.lt) { p.v = (p.ly - e.clientY) / p.k / (t - p.lt); p.ly = e.clientY; p.lt = t; }
    p.at = Math.max(142, Math.min(this.shMax(), p.h + dy)); el.style.height = p.at + 'px';
  }
  shUp() {
    const p = this.shp; this.shp = null; if (!p || !p.on) return; this.hush(); const q = (p.at - 142) / (this.shMax() - 142), was = this.state.view === 'talk';
    const open = Math.abs(p.v) > 0.4 ? p.v > 0 : q > (was ? 0.75 : 0.25), el = this.sheet;
    el.style.transition = 'height .3s cubic-bezier(.2,.8,.2,1), background-color .3s'; el.style.height = open ? 'calc(100% - var(--t) - 8px)' : '142px';
    if (open) this.openTalk(); else this.shut1();
  }
  shut1() {
    if (this.vcOff) this.vcOff(); if (this.state.vc) this.setState({ vc: null });
    if (this.state.rn) this.rnEnd(true);
    if (this.aiOn && this.aiSh) this.aiFrom = this.aiBox(this.aiSh);
    if (typeof document !== 'undefined' && document.activeElement && document.activeElement.blur) document.activeElement.blur();
    this.setState({ view: 'list', pull: false, pullH: null, shut: true, q: '' }); clearTimeout(this.tc); this.tc = setTimeout(() => { const z = !this.aiOn && this.aiEnd; this.aiEnd = false; this.setState({ shut: false, ...(z ? { msgs: [], live: null, base: null, pend: null, ren: null } : {}) }); }, 380); this.behind(false);
    const r = this.ret; this.ret = null; this.aiEnd = !!r; if (r && this.is2()) this.setState((s) => { const l = s.cols.find((c) => c.id === s.live), ok = l && l.crit && find(l.crit).length >= 5 && JSON.stringify(l.crit) !== r.crit; return { stack: r.stack.concat(r.dv ? ['dividends'] : []), det: r.go || (ok ? l.id : r.det)}; });
  }
  behind(off) { const pg = this.aiSh && this.aiSh.closest('[data-dev]').querySelector('[data-page=col]'); [this.page, this.list, pg].forEach((el) => { if (el) el.inert = off; }); }
  settle1() {
    const st = this.pp.start; if (this.v() !== 'v1') return; if (this.pose) { this.pose(); this.pose = null; }
    setTimeout(() => {
      this.behind(this.state.view === 'talk'); const h = this.home; if (this.is2()) this.shelf0(); if (h && this.is2() && (st === 'scrolled' || st === 'paged')) { const el = h.querySelector('[data-col="' + (st === 'paged' ? 'blue' : 'grow') + '"]'); if (el) { h.scrollTop = el.offsetTop - 118; const f = st === 'paged' && el.querySelector('[data-shelf]'); if (f) f.scrollLeft = f.children[1].offsetLeft - f.children[0].offsetLeft; } } else if (h && st === 'scrolled') h.scrollTop = 132; if (h && st === 'end') h.scrollTop = h.scrollHeight; this.dock(true);
      if (st === 'panel-drag' && this.list) { const f = this.list.querySelectorAll('[data-tile]')[2]; if (f) { this.liftOn('fall', f, null, 0); this.liftMove(44 * this.lift.k); this.pose = this.lift.clear; this.lift = null; } }
      if (st === 'panel-end' && this.list) this.list.scrollTop = this.list.scrollHeight;
      if (st === 'panel-add' && this.list) { const a = this.state.cols.filter((c) => c.on).length, f = this.list.querySelectorAll('[data-tile]')[a]; if (f) { this.liftOn('a360', f, null, 0, true); this.liftMove((2 * this.lift.step + 14 - this.lift.top) * this.lift.k); this.pose = this.lift.clear; this.lift = null; } }
    }, 30);
  }
  // Чипс разворачивается из точки над таббаром (240 мс) и превращается в кнопку, когда доходит до ее места в конце ленты (300 мс).
  // p: 0 — чипс, 1 — кнопка; h: 0 — спрятан, 1 — виден. Оба идут к цели линейно, плавность добавляет ease()
  dock(now) {
    const H = this.home, B = this.pill, S = this.slot; if (!H || !B || !S || !B.parentElement) return;
    const f = this.fly || (this.fly = { p: { v: 0, to: 0 }, h: { v: 0, to: 0 } }), root = B.parentElement, still = now || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const at = () => { const r = root.getBoundingClientRect(), k = r.height / root.offsetHeight || 1, s = S.getBoundingClientRect(); return { slot: (s.top + s.height / 2 - r.top) / k, home: root.offsetHeight - (this.is2() ? 90 : 94) - (this.fold() ? 24 : 34) }; };
    const a = at(), p = a.slot <= a.home ? 1 : 0, go = (x, to) => { if (still) { x.v = x.to = to; x.t = 0; } else if (x.to !== to) { x.from = x.v; x.to = to; x.t = performance.now(); } };
    go(f.p, p); go(f.h, p || H.scrollTop >= 60 ? 1 : 0);
    const draw = () => {
      const t = performance.now(); [[f.p, 300], [f.h, 240]].forEach(([x, ms]) => { if (!x.t) return; const d = (t - x.t) / ms, s = x.to > x.from ? 1 : -1; x.v = x.from + s * d; if (s * (x.v - x.to) >= 0) { x.v = x.to; x.t = 0; } });
      const cut = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cut(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, out = (x) => 1 - Math.pow(1 - cut(x), 3);
      const c = at(), P = ease(f.p.v), V = f.h.v, mix = (m, n, q) => m + (n - m) * q, done = f.p.v === 1 && V === 1;
      const N2 = this.is2(), dot = mix(8, N2 ? 48 : 40, out(V / 0.6)), w = mix(N2 ? dot : Math.max(dot, mix(8, Math.round(B.firstElementChild.offsetWidth * 0.875) + 44, ease((V - 0.1) / 0.9))), root.offsetWidth - 32, P), hh = mix(dot, 48, P), y = c.home + (c.slot - c.home) * P + (1 - out(V)) * 34, L = B.firstElementChild;
      S.style.visibility = done ? 'visible' : 'hidden'; B.style.visibility = done || V === 0 ? 'hidden' : 'visible'; B.style.pointerEvents = V === 1 ? 'auto' : 'none'; B.style.opacity = cut(V / 0.4);
      B.style.width = w + 'px'; B.style.height = hh + 'px'; B.style.transform = 'translate(calc(-50% + ' + (N2 ? (root.offsetWidth - w) / 2 - mix(this.fold() ? 16 : 28, 16, P) : 0) + 'px), ' + (y - hh / 2) + 'px)'; B.style.borderRadius = mix(hh / 2, N2 ? 24 : 10, P) + 'px';
      S.style.background = N2 ? '#27272f' : '#27272d'; S.style.color = B.style.color = N2 ? '#a4a4b2' : '#ebebf2'; S.style.borderRadius = N2 ? '24px' : '10px'; B.style.border = '0'; B.style.backdropFilter = B.style.webkitBackdropFilter = N2 ? 'none' : 'blur(40px)'; B.style.background = N2 ? '#27272f' : 'rgba(39, 39, 45, ' + mix(0.88, 1, P) + ')'; B.style.boxShadow = N2 ? 'none' : '0 15px 30px rgba(0,0,0,' + mix(0.24, 0, P) + '), 0 5px 10px rgba(0,0,0,' + mix(0.24, 0, P) + ')';

      L.style.opacity = cut((V - 0.5) / 0.4); L.style.transform = 'scale(' + mix(0.875, 1, P) * mix(0.85, 1, out((V - 0.4) / 0.6)) + ')'; if (N2) { const X = L.lastElementChild; L.style.transform = 'translateX(' + (L.offsetWidth / 2 - 12) * (1 - P) + 'px) scale(' + mix(0.7, 1, out((V - 0.4) / 0.6)) + ')'; L.style.transformOrigin = mix(12, L.offsetWidth / 2, P) + 'px 50%'; if (X) X.style.opacity = cut((P - 0.45) / 0.45); } else L.style.transformOrigin = '';
      if (f.p.t || f.h.t) f.raf = requestAnimationFrame(draw); else f.raf = 0;
    };
    if (f.raf) cancelAnimationFrame(f.raf); draw();
  }
  scroll1(e) { this.dock(); const h = e.currentTarget, z = h.scrollTop < 60 ? 'top' : h.scrollTop > h.scrollHeight - h.clientHeight - 130 ? 'end' : 'mid'; if (z !== this.state.zone) this.setState({ zone: z }); }
  hello1() { return { t: 'Напишите, какие бумаги вам интересны, — соберу подборку. Могу убрать лишнее или поднять нужное', chips: HELLO.concat(['Скрой новости']) }; }
  draft1(c) { const n = find(c.crit).length; return n >= 5 ? { t: 'Собрал подборку. Нажмите «+», чтобы добавить ее, или уточните условия', tile: c.id, sug: true } : { t: n ? 'По этим условиям меньше 5 бумаг, для подборки этого мало. Уберите одно из них' : 'По этим условиям бумаг не нашлось. Уберите одно из них', tile: c.id }; }
  done1(t) { return { t: '«' + t + '» теперь первая в списке', chips: [{ t: 'Посмотреть', act: 'see' }, { t: 'Отменить', act: 'undo' }, { t: 'Собрать еще одну', act: 'new' }] }; }
  // Вход строго через чипс или кнопку: нажатие началось и закончилось на них, лента при этом не ехала
  press(e) { this.arm = { el: e.currentTarget, top: this.home ? this.home.scrollTop : 0 }; }
  enter(e) {
    const a = this.arm, el = e && e.currentTarget; this.arm = null; if (this.state.stack.length) return;
    if (e && e.detail !== 0) { if (!a || a.el !== el || Math.abs((this.home ? this.home.scrollTop : 0) - a.top) > 4) return; const r = el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return; }
    this.openPanel();
  }
  openPanel() { this.fresh = null; this.setState({ stack: ['panel'], view: 'list', cat: 'all', sw: null, red: null, pull: false, shut: false }); }
  openTalk() { if (!this.aiOn && this.aiSh && (this.aiA || []).some((a) => a.playState === 'running')) this.aiFrom = this.aiBox(this.aiSh); this.behind(true); this.setState((s) => s.view === 'talk' && !s.pull ? null : { view: 'talk', aiB: true, aiU: false, aiN: false, pull: false, pullH: null, sw: null, red: null, toast: null, msgs: s.msgs.length ? s.msgs : [this.hello1()] }); }
  back1() {
    const s = this.state, top = s.stack[s.stack.length - 1];
    if (top === 'panel' && s.view === 'talk') { this.shut1(); return; }
    if (top === 'panel') { this.setState({ stack: [] }); this.see(); return; }
    this.setState({ stack: s.stack.slice(0, -1) });
  }
  see() { const c = this.fresh && this.state.cols.find((x) => x.id === this.fresh); this.fresh = null; if (c && c.on) this.reveal(c.id); }
  flip1(id, inTalk) {
    const c = this.state.cols.find((x) => x.id === id); if (!c) return; if (c.on) { this.setState((s) => ({ cols: this.cut1(s.cols, id) })); return; }
    const was = this.state.cols; this.fresh = id; this.setState((s) => ({ cols: [{ ...c, on: true, draft: false }].concat(s.cols.filter((x) => x.id !== id)) }));
    if (inTalk) this.setState((s) => ({ msgs: s.msgs.concat([this.done1(c.title)]) })); else this.note('Вы добавили «' + c.title + '»', 'Отменить', () => { this.fresh = null; this.setState({ cols: was }); });
  }
  move1(id, d) { this.setState((s) => { const a = s.cols.filter((c) => c.on), i = a.findIndex((c) => c.id === id); let j = i + d; while (a[j] && !this.seen(a[j])) j += d; if (i < 0 || j < 0 || j >= a.length) return null; const t = a[i]; a[i] = a[j]; a[j] = t; return { cols: a.concat(s.cols.filter((c) => !c.on)) }; }); }
  act1(a) {
    if (a === 'see') { this.ret = null; this.setState({ stack: [], view: 'list' }); this.see(); }
    if (a === 'undo') { const c = this.state.cols.find((x) => x.id === this.fresh) || this.state.cols.find((x) => x.on); this.fresh = null; if (c) this.setState((s) => ({ cols: this.cut1(s.cols, c.id), msgs: s.msgs.concat([{ t: 'Убрал «' + c.title + '»', tile: c.id }]) })); }
    if (a === 'new') this.setState((s) => ({ live: null, pend: null, ren: null, msgs: s.msgs.concat([{ t: 'Какие бумаги отобрать? Назовите отрасль, рынок, цену или тип', chips: HELLO }]) }));
    if (a === 'ren' && this.is2() && this.aiIn) this.aiIn.focus({ preventScroll: true }); if (a === 'ren') this.setState((s) => ({ ren: s.live, msgs: s.msgs.concat([{ t: 'Как назвать подборку?' }]) }));
  }
  send1(raw) {
    const t = (raw || '').trim(); if (this.state.busy) return;
    if (!t) { this.openTalk(); this.setState({ q: DEMO }); return; }
    this.openTalk(); if (this.is2()) { if (this.aiIn) this.aiIn.blur(); this.setState({ aiB: false, aiAll: null }); } this.setState((s) => ({ q: '', busy: true, msgs: s.msgs.concat([{ me: true, t }]) })); this.tm = setTimeout(() => this.answer1(t), 800);
  }
  answer1(text) {
    const s = this.state, low = text.toLowerCase().replace(/ё/g, 'е'), more = /^(без|только|до |с |со |еще|и |убер|кроме|дешевле)/.test(low) || IS2 && low === 'дивиденды', got = s.base && more && parse(text).length ? merge(preOf(s.base).crit, parse(text)) : parse(text), add = (m, x) => this.setState((q) => ({ busy: false, base: null, msgs: q.msgs.concat([m]), ...(x || {}) }));
    const inE = IS2 && !!this.ret, live = !(IS2 && !inE && newT(got, more)) && s.live && s.cols.find((c) => c.id === s.live), put = (id, p) => this.setState((q) => ({ cols: q.cols.map((c) => c.id === id ? { ...c, ...p } : c) }));
    if (s.ren) { const id = s.ren, title = text.slice(0, 40); put(id, { title, named: true }); add({ t: 'Назвал «' + title + '»', tile: id, sug: true }, { ren: null }); return; }
    const hide = /(убер|убра|скро|скры|выключ|спря)/.test(low), show = /(верн|покаж|включ|добав)/.test(low) && !/выключ/.test(low), up = /(подним|выше|наверх|перв)/.test(low);
    const hit = (c) => c.title.toLowerCase().split(/[\s,]+/).filter((w) => w.length > 2 && !/^(бумаг|подбор|акци|компан|росси|до$|без$)/.test(w) && low.includes(w.slice(0, 5))).length;
    const col = (hide || show || up) && s.cols.filter((c) => !c.draft && hit(c)).sort((a, b) => hit(b) - hit(a))[0];
    if (col && !s.pend && (!(live && (live.draft || inE)) || !got.length)) {
      if (up) { this.fresh = col.id; this.setState((q) => ({ cols: [{ ...col, on: true }].concat(q.cols.filter((c) => c.id !== col.id)) })); add({ t: '«' + col.title + '» теперь первая в списке', tile: col.id }); return; }
      if (hide) { if (col.on) this.setState((q) => ({ cols: this.cut1(q.cols, col.id) })); add({ t: col.on ? 'Убрал «' + col.title + '»' : '«' + col.title + '» и так нет в списке', tile: col.id }); return; }
      if (!col.on) this.fresh = col.id; if (!col.on && (col.pre || col.own)) this.setState((q) => ({ cols: [{ ...col, on: true }].concat(q.cols.filter((c) => c.id !== col.id)) })); else put(col.id, { on: true }); add({ t: col.on ? '«' + col.title + '» уже в списке' : 'Добавил «' + col.title + '»', tile: col.id }); return;
    }
    const make = (crit) => { let title = nameOf(crit); const mk = crit.find((c) => c.k === 'int' || c.k === 'ru'); if (mk && s.cols.some((c) => !c.draft && c.title === title)) title += (mk.neg ? ' ' : ', ') + label(mk).toLowerCase(); const id = 'own' + Date.now(), c = { id, title, type: 'list', crit, own: true, on: false, draft: true }; this.setState((q) => ({ cols: [c].concat(q.cols) })); add(this.draft1(c), { live: id, pend: null }); };
    if (s.pend) { const crit = merge(s.pend, got); if (/люб/.test(low) || got.length) { make(crit); return; } }
    if (!got.length) { add(/вырас|вырос|посовет|что купить|лучш|выгодн|прибыл|заработ/.test(low) ? this.adviceMsg() : { t: 'Не нашел в сообщении условий. Назовите отрасль, рынок, цену или тип бумаги', chips: HELLO }); return; }
    if (live && (live.draft || more || inE)) { const crit = merge(IS2 ? critOf(live) : live.crit, got), n = IS2 ? this.recrit(live, crit) : { ...live, crit, title: live.named ? live.title : nameOf(crit) }; if ((IS2 ? !live.draft : live.on) && this.few(crit, live)) { add({ t: 'С такими условиями останется меньше 5 бумаг, поэтому подборку не менял', tile: live.id, sug: true }); return; } put(live.id, n); add(live.draft ? this.draft1(n) : { t: 'Обновил подборку', tile: live.id, sug: true }); return; }
    const key = (a) => a.map((c) => c.k + (c.neg ? '-' : '') + (c.v || '')).sort().join(), pre = PRE.find((p) => key(p.crit) === key(got) && !(IS2 && (s.cols.find((x) => x.id === p.id) || {}).crit));
    if (pre) { const c = s.cols.find((x) => x.id === pre.id); add({ t: c.on ? 'Такая подборка уже добавлена' : 'Такая подборка уже есть. Добавьте ее или допишите свои условия', tile: pre.id, sug: true }, IS2 ? { live: pre.id, base: null } : { live: null, base: pre.id }); return; }
    if (s.base && more || got.some((c) => ['ru', 'int', 'bond', 'float'].includes(c.k)) || IS2) { make(got); return; }
    add({ t: 'Какой рынок смотреть?', chips: ['Российский', 'Иностранный', 'Любой'] }, { pend: got, live: null });
  }
  editN(id) { const s = this.state; this.ret = { stack: s.stack, det: id, crit: JSON.stringify(critOf(s.cols.find((c) => c.id === id))) }; this.setState({ msgs: [], pop: null, q: '' }, () => { this.edit1(id); this.behind(true); }); }
  edit1(id) {
    const s = this.state, c = s.cols.find((x) => x.id === id), base = { ...(this.ret ? { aiB: true, aiU: false, aiN: false, toast: null } : { stack: ['panel'] }), view: 'talk', pend: null, ren: null }, m0 = s.msgs.length ? s.msgs : [this.hello1()];
    if (IS2) { this.setState({ ...base, live: id, rn: null, msgs: [{ t: 'Что поменять? Уберите условие или допишите новое', tile: id, sug: true }] }); return; }
    if (c.own) { this.setState({ ...base, live: id, msgs: m0.concat([{ t: 'Что поменять в «' + c.title + '»? Уберите условие или допишите новое', tile: id, sug: true }]) }); return; }
    const n = { id: 'own' + Date.now(), title: c.title + ': моя версия', type: 'list', crit: this.is2() ? critOf(c) : preOf(id).crit, ...(this.is2() ? { view: flexV(c) ? viewOf(c, s.cols) : c.pv || 'list' } : {}), own: true, named: true, on: false, draft: true };
    this.setState({ ...base, live: n.id, cols: [n].concat(s.cols), msgs: m0.concat([{ t: 'Взял готовую подборку за основу. Уберите условие или допишите новое', tile: n.id, sug: true }]) });
  }
  vals1() {
    const s = this.state, get = (id) => s.cols.find((c) => c.id === id), talk = s.view === 'talk';
    const catOf = (c) => { const p = preOf(c.id); if (p) return p.cat; const k = (c.crit || []).filter((x) => !x.neg).map((x) => x.k); return k.includes('bond') || k.includes('float') ? 'bo' : k.includes('fund') ? 'fu' : 'st'; };
    const tile = (c, inTalk) => { const ids = idsOf(c), p = preOf(c.id), news = c.id === 'news'; return { rnOn: s.rn === c.id, rnOff: s.rn !== c.id, canRn: this.is2() && !news && c.type !== 'dv', rnL: 'Изменить название «' + c.title + '»', rnGo: (e) => { e.stopPropagation(); this.rnGo(c); }, ...((w) => { const z = w.pop(); return { tA: w.length ? w.join(' ') + ' ' : '', tZ: z, tW: z.length > 16 ? 'normal' : 'nowrap' }; })(c.title.split(' ')), id: c.id, title: c.title, desc: p && !(IS2 && c.crit) ? p.desc : news ? 'Лента «Финама»' : secOf(c), sec: news ? 'Лента «Финама»' : secOf(c), hasLg: ids.length > 0, x: s.sw === c.id ? '-56px' : '0px', redO: s.red === c.id || s.sw === c.id ? '1' : '0', logos: ids.slice(0, 3).map((k) => this.is2() ? { ...U[k], lg: U[k].sq, lbg: U[k].lbg, lr: '50%' } : U[k]), added: !!c.on, notAdded: !c.on, aria: 'Добавить «' + c.title + '»', delL: 'Убрать «' + c.title + '»', del: () => this.drop1(c.id), peek: () => { if (s.sw !== c.id) this.setState({ sw: c.id, red: c.id }); }, swDown: (e) => this.swDown(c.id, e), offDown: (e) => this.offDown(c.id, e), swMove: (e) => this.swMove(e), swUp: () => this.swUp(), flip: () => { if (!this.skip) this.flip1(c.id, inTalk); }, open: () => { if (this.skip) return; if (!inTalk && s.sw) { this.swClose(); return; } if (news) { if (this.is2()) this.hint('Все новости — в работе'); } else this.openN(c); },
      hLabel: 'Переместить «' + c.title + '»: зажмите и перетащите или нажмите стрелку', key: (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); this.move1(c.id, -1); } if (e.key === 'ArrowDown') { e.preventDefault(); this.move1(c.id, 1); } },
      down: (e) => { e.stopPropagation(); if (e.button) return; if (this.pose) { this.pose(); this.pose = null; } this.swClose(); this.liftOn(c.id, e.currentTarget.parentElement, e.pointerId, e.clientY); }, noMenu: (e) => e.preventDefault(), ...this.look2(c, inTalk), hold2: (e) => this.offDown(c.id, e, !c.on), minus: () => { if (!this.skip) this.drop1(c.id); }, gLabel: c.on ? 'Переместить «' + c.title + '»: перетащите или нажмите стрелку' : 'Перетащить «' + c.title + '» в ленту: потяните вверх или нажмите стрелку вверх', grab2: (e) => { e.stopPropagation(); if (e.button) return; if (this.pose) { this.pose(); this.pose = null; } this.liftOn(c.id, e.currentTarget.parentElement, e.pointerId, e.clientY, !c.on); }, key2: (e) => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); if (c.on) this.move1(c.id, e.key === 'ArrowUp' ? -1 : 1); else if (e.key === 'ArrowUp') this.flip1(c.id); } }; };
    const lit = talk || s.pull, last = {}; s.msgs.forEach((m, i) => { if (m.tile) last[m.tile] = i; });
    const onN = s.cols.filter((c) => c.on).length;
    return { pTitle: 'Настройка экрана', pTalk: lit || s.shut, pChat: talk, pLit: lit, shT: lit ? 'AI-помощник' : 'Создайте свою подборку', shL: talk ? 'AI-помощник. Потяните вниз, чтобы свернуть чат' : 'Развернуть чат с AI-помощником', sheetH: talk ? 'calc(100% - var(--t) - 8px)' : s.pullH ? s.pullH + 'px' : '142px', dimO: lit ? '0.5' : '0', dimP: talk ? 'auto' : 'none', shDown: (e) => this.shDown(e), shMove: (e) => this.shMove(e), shUp: () => this.shUp(), shTap: () => { if (!this.skip && !talk) this.openTalk(); }, shut1: () => this.shut1(), listScroll: () => this.swClose(), sheetRef: this.sheetRef, pageRef: this.pageRef, pEmpty: !onN, create1: () => { if (!this.skip) this.openTalk(); }, pOn: s.cols.filter((c) => c.on && this.seen(c)).map((c) => tile(c)), pOff: s.cols.filter((c) => !c.on && !c.draft && (this.is2() ? this.seen(c) : s.cat === 'all' || catOf(c) === s.cat)).map((c) => tile(c)),
      barBg: lit ? '#1a1a1f' : '#27272f', ph1: lit ? 'Напишите сообщение' : 'Например, металлы до 2' + N + '000' + N + '₽', hasQ: !!s.q.trim(), noQ: !s.q.trim(), sendL: s.q.trim() ? 'Отправить' : 'Сказать голосом', focus1: () => this.openTalk(), send1: (e) => { e.preventDefault(); this.send1(this.state.q); }, listRef: this.listRef, onRef: this.onRef, talkRef: this.talkRef,
      talk: this.last1 = s.msgs.map((m, i) => { const c = m.tile && last[m.tile] === i ? get(m.tile) : null, n = c ? idsOf(c).length : 0, end = i === s.msgs.length - 1 && !s.busy, has = (k) => c.crit.some((x) => x.k === k), crit = c && IS2 ? critOf(c) : c && c.own ? c.crit : [];
        const sug = IS2 ? (end && c && m.sug ? this.sugs(c) : []) : end && c && c.own && m.sug ? [!has('max') && 'До 1' + N + '000' + N + '₽', !has('bank') && !has('bond') && 'Без банков', !has('metal') && !has('bond') && 'Без металлов'].filter(Boolean).slice(0, 2).concat([{ t: 'Переименовать', act: 'ren' }]) : [], ch = end ? (m.chips || sug) : [];
        return { me: !!m.me, ai: !m.me, t: m.t, card: !!c && (c.id === 'news' || n >= 5 || crit.length > 0), hasTile: !!c && (n >= 5 || c.id === 'news'), tiles: c ? [tile(c, true)] : [], hasCrit: crit.length > 0, risk: n >= 5, crit: crit.map((k) => ({ label: label(k), aria: 'Убрать условие «' + label(k) + '»', del: () => { const cr = crit.filter((x) => x !== k); if ((IS2 ? !c.draft : c.on) && this.few(cr, c)) { this.setState((q) => ({ msgs: q.msgs.map((y, j) => j === i ? { ...y, t: 'Останется меньше 5 бумаг, поэтому условие не убрал' } : y) })); return; } this.setState((q) => ({ cols: q.cols.map((x) => x.id === c.id ? IS2 ? this.recrit(x, cr) : { ...x, crit: cr, title: c.named ? c.title : cr.length ? nameOf(cr) : 'Все бумаги' } : x), msgs: q.msgs.map((y, j) => j === i ? { ...y, t: this.few(cr) ? 'Убрал условие, но бумаг все еще меньше 5. Уберите еще одно' : 'Убрал условие', sug: true } : y) })); } })),
          hasChips: ch.length > 0, chips: ch.map((x) => typeof x === 'string' ? { t: x, go: () => this.send1(x) } : { t: x.t, go: () => this.act1(x.act) }) }; }) };
  }
  // ——— v.2
  valsB() {
    const s = this.state, tap = (fn) => () => { if (Date.now() - (this.slid || 0) > 80) fn(); };
    const prof = (k) => tap(() => this.push('profile', { prof: U[k].yd && U[k].tick === 'OZON' ? 's1_ozon' : k, ptab: 0, prng: '1M' }));
    const rows = (ids) => ids.map((k, i) => ({ ...U[k], ...(U[k].yd ? { yd: U[k].yd + N + '%' } : {}), tk: U[k].tk && U[k].tk !== U[k].n ? U[k].tk : U[k].tick, ln: i === ids.length - 1 ? '0' : '1', open: prof(k) }));
    const top = (c) => idsOf(c).slice(0, ROWS2 * PAGES2);
    const pages = (ids) => { const p = []; for (let i = 0; i < ids.length; i += ROWS2) p.push(ids.slice(i, i + ROWS2)); return p.map((x, i) => ({ w: i === p.length - 1 ? '100%' : 'calc(100% - 33px)', items: rows(x) })); };
    const dc = s.stack.includes('detail') && s.cols.find((c) => c.id === s.det), dv = dc && dc.type === 'dv', inP = s.stack.includes('panel'), look = dc ? this.look2(dc, inP) : {}, dCard = inP && look.hasSeg && viewOf(dc, s.cols) === 'cards';
    const day = (v) => v % 100 + N + RU12[Math.floor(v / 100) - 1], ru = [[3, 'yandex'], [0, 's4_lkoh'], [1, 's1_ozon']].map(([i, k]) => { const d = DIV1[i]; return { ...d, n: d.name, tk: d.ticker, dt: day(d.buy), rg: day(d.registry), yd: num(d.yield) + N + '%', dv: num(d.div, 2) + N + '₽', open: prof(k) }; }), us = rows(BASE1[0].ids.slice(0, 3)).map((d) => ({ ...d, dv: d.dv + N + '$' }));
    const dv2 = (s.mkt === 'ru' ? ru : s.mkt === 'int' ? us : [ru[1], ru[2], us[0]]).map((d, i) => ({ ...d, dot: d.tk === 'LUKOY', ln: i === 2 ? '0' : '1' }));
    return { is1: false, has2: true, ftop: '0px', fgap: '8px', slotP: '8px 16px 0', secs1: [], dv2, ...this.valsT(), ...this.valsH(),
      mk2: [['all', 'Все акции'], ['ru', 'Российские'], ['int', 'Иностранные']].map(([k, t]) => ({ t, on: s.mkt === k, bg: s.mkt === k ? '#4f4f5966' : '#4f4f5929', c: s.mkt === k ? '#ebebf2' : '#a4a4b2', go: () => this.setState({ mkt: k }) })),
      cat1: CAT2.map((t) => { const cal = t === 'Дивидендные акции', fin = t === 'БПИФ Финам', star = t === 'Избранное'; return { t, star, cal, fin, pl: star || cal || fin ? '12px' : '16px', on: false, bg: '#27272f', go: star ? () => this.push('fav') : cal ? () => this.push('detail', { det: 'p_div' }) : t === 'Облигации' ? () => this.push('bonds') : () => this.hint(t + ' — раздел в работе') }; }),
      secs2: s.cols.filter((c) => c.on).map((c) => { const w = viewOf(c, s.cols), big = c.type === 'big', n = c.type === 'news', card = w === 'cards', row = w === 'list'; return { id: c.id, title: c.title, pad: n ? '16px' : card || big ? '0px' : '8px', go1: !big, noGo: big, isNews: n, isBig: big, isDv: c.type === 'dv', isCard: card, isRow: row, pages: row ? pages(top(c)) : [], items: card ? rows(top(c)) : big ? rows(idsOf(c)) : [], grab: (e) => this.grab2(e), open: () => n ? this.hint('Все новости — в работе') : c.type === 'dv' ? this.push('dividends') : this.push('detail', { det: c.id }) }; }),
      det1: dc ? { isDv: dv, isRow: !dv && !dCard, isCard: dCard, seg: inP && !!look.hasSeg, segs: look.segs || [], rows: rows(idsOf(dc)) } : { rows: [], segs: [] } };
  }
  // Котировки: полоса в ленте, полоса в настройке и список для добавления
  valsT() {
    const s = this.state, get = (id) => TK.find((x) => x.id === id), cut = (id) => s.tick.filter((x) => x !== id), q = (s.tkQ || '').trim().toLowerCase(), hit = (x) => !q || (x.t + ' ' + x.tk + ' ' + x.g + ' ' + (TKA[x.id] || '')).toLowerCase().includes(q), last = s.tick.length < 2, full = s.tick.length >= TKMAX;
    const step = (id, i, back, fwd) => (e) => { const d = e.key === back ? -1 : e.key === fwd ? 1 : 0; if (!d) return; e.preventDefault(); if (i + d < 0 || i + d >= s.tick.length) return; const a = cut(id); a.splice(i + d, 0, id); this.setState({ tick: a }); };
    const act = s.tick.map(get).filter(hit), az = (a, b) => a.localeCompare(b, 'ru'), rest = TK.filter((x) => !s.tick.includes(x.id) && hit(x)).sort((a, b) => az(a.t, b.t)), gs = Array.from(new Set(rest.map((x) => x.g))).sort(az);
    return { tick1: s.tick.map(get), tkRef: this.tkRef || (this.tkRef = (el) => { this.tkEl = el; }), tkGrab: (e) => this.grab2(e),
      tkOn: s.tick.map((id, i) => { const c = get(id); return { ...c, mvL: c.t + ', ' + c.p + '. Изменить котировки', noMenu: (e) => e.preventDefault(), tap: () => { if (!this.skip && Date.now() - (this.slid || 0) > 80) this.setState({ tkS: true, tkQ: '', tkB: false, tkU: false, tkN: false }); }, down: (e) => this.tkDown(id, e), key: step(id, i, 'ArrowLeft', 'ArrowRight') }; }),
      tks: { on: !!s.tkS, off: () => this.setState({ tkS: false, tkB: false }), q: s.tkQ || '', has: !!s.tkQ, setQ: (e) => this.setState({ tkQ: e.target.value }), ...this.keys(), none: !act.length && !rest.length, hasA: act.length > 0, hasG: rest.length > 0, min: last, max: full,
        act: act.map((c, i) => ({ ...c, last, dimO: last ? '0.3' : '1', gripO: q || last ? '0' : '1', delL: 'Убрать «' + c.t + '»', gL: 'Переместить «' + c.t + '»: перетащите или нажмите стрелку', del: () => { if (!last && !this.skip) this.setState({ tick: cut(c.id) }); }, grip: (e) => { if (!q && !last) this.tkDown(c.id, e, true); }, keyV: step(c.id, s.tick.indexOf(c.id), 'ArrowUp', 'ArrowDown') })),
        groups: gs.map((t, i) => ({ t, pt: i ? '16px' : act.length ? '24px' : '8px', items: rest.filter((x) => x.g === t).map((x) => ({ ...x, full, dimO: full ? '0.3' : '1', addL: 'Добавить «' + x.t + '»', add: () => { if (!full) this.setState({ tick: s.tick.concat([x.id]) }); } })) })) } };
  }
  // Клавиатура: выезжает по нажатию на поиск, шторка подрастает, чтобы список остался виден
  keys(ai) {
    const F = ai === 'fe' ? { q: 'feQ', B: 'feB', U: 'feU', N: 'feN', el: 'feIn' } : ai && this.state.rn ? { q: 'rnQ', B: 'aiB', U: 'aiU', N: 'aiN', el: 'rnIn' } : ai ? { q: 'q', B: 'aiB', U: 'aiU', N: 'aiN', el: 'aiIn' } : { q: 'tkQ', B: 'tkB', U: 'tkU', N: 'tkN', el: 'tkIn' }, s = this.state, on = !!s[F.B], up = !s[F.N] && (s[F.U] || !s[F.q]), say = (ch) => this.setState((v) => ({ [F.q]: (v[F.q] || '') + ch, [F.U]: false })), M = '.3s cubic-bezier(.32,.72,0,1)', rows = KEYS[s[F.N] ? 'num' : 'ru'].map((r) => r.split('').map((x) => { const t = up ? x.toUpperCase() : x; return { t, hit: () => say(t) }; })), keep = (e) => e.preventDefault(), hide = () => { if (this[F.el]) this[F.el].blur(); };
    return { k1: rows[0], k2: rows[1], k3: rows[2], up, shB: up ? '#d4d4d4' : '#3f3f3f', shF: up ? '#fff' : 'none', numT: s[F.N] ? 'АБВ' : '123', num: () => this.setState({ [F.N]: !s[F.N] }), shift: () => this.setState({ [F.U]: !s[F.U] }), space: () => say(' '), back: () => this.setState((v) => ({ [F.q]: (v[F.q] || '').slice(0, -1) })), done: hide, hide: () => { if (on) hide(); }, clr: () => this.setState({ [F.q]: '' }),
      inR: this.tkInR || (this.tkInR = (el) => { this.tkIn = el; }), foc: () => this.setState({ [F.B]: true }), blr: () => this.setState({ [F.B]: false }), ent: (e) => { if (e.key === 'Enter') hide(); }, keep, keepB: (e) => { if (on && !(ai && ai !== 'fe' && s.rn)) e.preventDefault(); },
      h: on ? '820px' : '640px', hM: 'height ' + M, pb: on ? (this.fold() ? '294px' : '307px') : '40px', kbT: on ? 'none' : 'translateY(100%)', kbV: on ? 'visible' : 'hidden', kbM: 'transform ' + M + ', visibility 0s ' + (on ? '0s' : '.3s') };
  }
  // Карточка помощника растет из кнопки: каркас меняет размер, содержимое уже стоит на месте и открывается маской
  aiFly(open) {
    const sh = this.aiSh, card = this.sheet; (this.aiA || []).forEach((a) => a.cancel()); this.aiA = []; const was = this.aiFrom; this.aiFrom = null;
    if (!sh || !card || !sh.isConnected || !sh.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = sh.closest('[data-dev]'), src = [...root.querySelectorAll('[data-page=col] [data-grp], [data-src=pill]')].pop(), full = this.aiBox(card), cs = getComputedStyle(card), R = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((k) => parseFloat(cs['border' + k + 'Radius']) || 0), b = src ? this.aiBox(src) : { l: full.l + full.w / 2 - 24, t: full.t + full.h - 48, w: 48, h: 48, r: 24 }, big = { ...full, r: R };
    const from = was || (open ? b : big), to = open ? big : b, ms = open ? 480 : 360, o = { duration: ms, easing: 'cubic-bezier(.32,.72,0,1)' }, rr = (x) => [].concat(x.r).concat(Array.isArray(x.r) ? [] : [x.r, x.r, x.r]).map((v) => v + 'px').join(' '), bx = (x) => ({ left: x.l + 'px', top: x.t + 'px', width: x.w + 'px', height: x.h + 'px', borderRadius: rr(x) }), cl = (x) => ({ clipPath: 'inset(' + [x.t - full.t, full.l + full.w - x.l - x.w, full.t + full.h - x.t - x.h, x.l - full.l].map((v) => v.toFixed(2) + 'px').join(' ') + ' round ' + rr(x) + ')' });
    const go = (e, kf, opt) => { const a = e.animate(kf, opt); this.aiA.push(a); return a; };
    go(sh, [{ ...bx(from), backgroundColor: open && !was ? '#27272f' : '#202027' }, { ...bx(to), backgroundColor: open ? '#202027' : '#27272f' }], o); go(card, [cl(from), cl(to)], o);
    // содержимое едет вместе с верхним краем и серединой каркаса
    const sl = (x) => ({ transform: 'translate(' + (x.l + x.w / 2 - full.l - full.w / 2).toFixed(2) + 'px, ' + (x.t - full.t).toFixed(2) + 'px)' }); if (card.firstElementChild) go(card.firstElementChild, [sl(from), sl(to)], o);
    if (open) go(sh, [{ opacity: was ? 1 : 0 }, { opacity: 1 }], { duration: 80 }); else go(sh, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: ms });
    if (src) go(src, open ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], open ? { duration: 80, fill: 'forwards' } : { duration: ms });
  }
  aiBox(e) { const root = e.closest('[data-dev]'), R = root.getBoundingClientRect(), k = R.width / root.offsetWidth || 1, a = e.getBoundingClientRect(); return { l: (a.left - R.left) / k, t: (a.top - R.top) / k, w: a.width / k, h: a.height / k, r: Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, a.height / k / 2) }; }
  aiSync() { const on = !!this.aiOn; if (on === !!this.aiWas) return; this.aiWas = on; this.aiFly(on); }
  // Недописанное последнее слово достраиваем, чтобы результаты шли с первых букв
  fullQ(q) { const m = q.match(/([а-яё]{3,})$/i); if (!m || this.state.ren) return q; const w = m[1].toLowerCase(), neg = /(без|кроме)\s+$/i.test(q.slice(0, -w.length)), x = AIW.find((y) => y.startsWith(w) && (!neg || !/^банки$/.test(y))); return x ? q + x.slice(w.length) : q; }
  // Голос: удержание пишет, отпускание распознает в поле, сдвиг влево отменяет. Распознанный текст в прототипе один и тот же
  voice(has) {
    const v = this.state.vc || {}, rec = v.s === 'rec', load = v.s === 'load', x = rec ? v.x : 0, on = rec || load;
    return { rec, load, mic: rec || !has && !load, send: has && !on, vis: rec ? 'hidden' : 'visible', o: on ? '0' : '1', t: Math.floor((v.t || 0) / 60) + ':' + String((v.t || 0) % 60).padStart(2, '0'), co: String(Math.max(0, 1 + x / 60)), gap: rec ? '20px' : '8px', pr: 12 - x + 'px', bg: rec ? '#e08f05' : '#ffba30', cz: rec ? 'scale(1.667)' : 'none', mz: rec ? 'scale(1.4)' : 'none', down: (e) => this.vcDown(e), tap: (e) => { if (!e.detail) this.vcRead(); } };
  }
  vcDown(e) {
    if (e.button || this.state.busy || this.state.vc) return; const id = e.pointerId, x0 = e.clientX, at = Date.now(), root = e.currentTarget.closest('[data-dev]'), k = root.getBoundingClientRect().width / root.offsetWidth || 1;
    const put = (p) => this.setState((s) => s.vc && s.vc.s === 'rec' ? { vc: { ...s.vc, ...p } } : null), tm = setInterval(() => put({ t: Math.floor((Date.now() - at) / 1000) }), 250);
    const off = this.vcOff = () => { this.vcOff = null; clearInterval(tm); window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', no, true); }, no = (v) => { if (v && v.pointerId !== id) return; off(); this.setState({ vc: null }); };
    const mv = (v) => { if (v.pointerId !== id) return; const x = Math.min(0, (v.clientX - x0) / k); if (x < -80) no(v); else put({ x }); }, up = (v) => { if (v.pointerId !== id) return; off(); if (Date.now() - at < 400) { this.setState({ vc: null }); this.hint('Удерживайте, чтобы записать сообщение'); } else this.vcRead(); };
    window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', no, true); this.setState({ vc: { s: 'rec', t: 0, x: 0 } });
  }
  vcRead() { if (this.state.busy) return; this.setState({ vc: { s: 'load' } }); clearTimeout(this.vt); this.vt = setTimeout(() => this.setState((s) => s.vc && s.vc.s === 'load' ? { vc: null, q: DEMO } : null), 1100); }
  // Название правится на месте: ввод, «Готово» и нажатие мимо сохраняют, пустое поле и Escape оставляют прежнее
  rnGo(c) { this.setState({ rn: c.id, rnQ: c.title, aiB: true, aiU: false, aiN: false }); }
  rnEnd(ok) { const id = this.state.rn, t = (this.state.rnQ || '').trim().replace(/\s+/g, ' ').slice(0, 40); if (!id) return; this.setState((v) => ({ rn: null, rnQ: '', aiB: false, cols: ok && t ? v.cols.map((c) => c.id === id && c.title !== t ? { ...c, title: t, named: true } : c) : v.cols })); }
  // Правка меняет саму подборку: место в ленте, название и вид остаются
  recrit(c, crit) { const ids = idsBy(c, crit), big = c.type === 'big' && ids.some((x) => !U[x].fp); return { ...c, crit, sec: undefined, ...(big ? { type: 'list', view: 'cards' } : {}), title: c.named || !c.draft ? c.title : crit.length ? nameOf(crit) : 'Все бумаги' }; }
  // Подсказки после ответа: только те, что меняют состав и оставляют не меньше 5 бумаг
  sugs(c) { const cr = critOf(c); if (!cr.length) return []; const n = idsOf(c).length, mk = cr.some((x) => x.k === 'ru' || x.k === 'int'), ok = ['Только монеты', 'Только акции', 'Только российские', 'Только иностранные', 'Без фьючерсов', 'Дивиденды', 'До 1' + N + '000' + N + '₽', 'Без банков'].filter((t) => { if (mk && /российские|иностранные/.test(t)) return false; const z = idsBy(c, merge(cr, parse(t))).length; return z >= 5 && z < n; }).slice(0, 4); return ok; }
  // Помощник-поиск: что показать в карточке при наборе, в ответах и в подсказках
  valsA() {
    const s = this.state, on = this.aiOn = this.is2() && s.view === 'talk' && (s.stack.includes('panel') || !!this.ret), kb = on && !!s.aiB, k = { ...this.keys(true), done: () => { if (this.state.rn) this.rnEnd(true); else if (this.state.q.trim()) this.send1(this.fullQ(this.state.q.trim())); else if (this.aiIn) this.aiIn.blur(); } }, q = s.q.trim(), low = q.toLowerCase().replace(/ё/g, 'е');
    const live = s.live && s.cols.find((c) => c.id === s.live), more = /^(без|только|до |с |со |еще|и |убер|кроме|дешевле)/.test(low), full = this.fullQ(q), own = parse(full), ref = !!own.length && !!live && (!!this.ret || !newT(own, more)) && (live.draft || more || !!this.ret), crit = ref ? merge(critOf(live), own) : s.pend ? merge(s.pend, own) : own, ids = own.length ? ref ? idsBy(live, crit) : find(crit) : [], n = ids.length;
    const row2 = (x) => ({ lg: U[x].sq || U[x].lg, c2: sig(U[x].chg) + num(U[x].pct) + '%', open: () => this.push('profile', { prof: x, ptab: 0, prng: '1M' }) });
    const main = s.ren ? { t: 'Назвать «' + q + '»', s: 'Новое название подборки' } : own.length ? { t: (ref ? 'Уточнить: ' : 'Собрать: ') + full, s: n < 5 ? 'Меньше 5 бумаг, добавьте или измените условия' : mixS(ids) } : { t: 'Отправить: ' + q, s: 'Ассистент ответит здесь же' };
    const ws = low.split(/[\s,]+/).filter((w) => w.length > 1 && !/^(без|до|из|на|не|и|или)$/.test(w)), has = (t) => { const a = t.toLowerCase().replace(/ё/g, 'е').split(/[\s,«»()-]+/); return ws.some((w) => a.some((x) => x.startsWith(w.length > 5 ? w.slice(0, 5) : w))); };
    const cols = !q || s.ren ? [] : s.cols.filter((c) => !c.draft && has(c.title)).slice(0, 3).map((c) => { const z = idsOf(c), news = c.id === 'news'; return { title: c.title, sec: news ? 'Лента «Финама»' : secOf(c), logos: z.slice(0, 3).map((x) => ({ ...U[x], lg: U[x].sq })), added: !!c.on, notAdded: !c.on, aria: 'Добавить «' + c.title + '»', flip: () => { this.setState({ q: '' }); this.flip1(c.id, true); }, open: () => { if (!news) this.openN(c); } }; });
    const seen = {}, named = !q || s.ren || own.length ? [] : Object.keys(U).filter((x) => { const u = U[x], key = u.n; if (u.ref || !u.p1 || seen[key] || !(has(u.n) || has(u.tk || ''))) return false; seen[key] = 1; return true; }), list = s.ren ? [] : own.length ? (n < 5 ? [] : ids) : named;
    const us = list.slice(0, own.length ? 5 : 4).map((x) => ({ ...U[x], ...row2(x) }));
    // Ответы собираем по запросам, свежий сверху. Приветствие заменяют примеры
    const all = this.last1 || [], hi = this.hello1().t, groups = []; all.forEach((m, i) => { if (!i && m.ai && m.t === hi) return; const same = groups.length && m.ai && !(m.tiles.length && groups[groups.length - 1].items.length) && !/^(Какие бумаги|Как назвать)/.test(m.t); if (m.me) groups.push({ q: m.t, hasQ: true, items: [] }); else if (same) groups[groups.length - 1].items.push(m); else groups.push({ q: '', hasQ: false, items: [m] }); });
    // Состав ответа по видам: по три бумаги, остальное по кнопке
    const rich = (m, top) => { const c = m.tiles.length && s.cols.find((x) => x.id === m.tiles[0].id), ids = c && c.id !== 'news' ? idsOf(c) : [], full = top && ids.length >= 5; return { ...m, few: m.hasCrit && !m.hasTile, full, mix: c && c.id === 'news' ? 'Лента «Финама»' : mixS(ids), big: ids.slice(0, 5).map((x) => ({ ...U[x], lg: U[x].sq || U[x].lg })), hasMore: ids.length > 5, more: 'и еще ' + (ids.length - 5), riskT: ids.some((x) => U[x].tags.includes('crypto')) ? 'Криптовалюта может резко подешеветь.' : 'Цена бумаг может снизиться.',
      kinds: !full ? [] : mixOf(ids).map((g, i, a) => { const max = a.length > 1 ? 3 : 5, open = (s.aiAll || '') === c.id + g.k; return { t: g.t, items: (open ? g.ids : g.ids.slice(0, max)).map((x) => ({ ...U[x], ...row2(x) })), hasMore: !open && g.ids.length > max, moreT: 'Показать все ' + g.ids.length, all: () => this.setState({ aiAll: c.id + g.k }) }; }) }; };
    const themes = this.thm || (this.thm = ['Криптовалюты', 'Искусственный интеллект', 'Технологии', 'Полупроводники', 'Кибербезопасность', 'Игры', 'Автопром', 'Здоровье', 'Металлы и золото', 'Нефть и газ', 'Банки', 'Фонды'].map((t) => { const z = find(parse(t)); return { t, s: mixS(z), logos: z.slice(0, 3).map((x) => ({ ...U[x], lg: U[x].sq || U[x].lg })), go: () => this.send1(t) }; }));
    const asked = s.busy && groups.length ? groups.pop().q : '', dialog = !q && (groups.length > 0 || s.busy), tail = all[all.length - 1];
    const put = (t) => this.setState((v) => ({ q: (v.q.trim() ? v.q.trim() + ' ' + t.charAt(0).toLowerCase() + t.slice(1) : t) + ' ' })), used = (t) => { const z = parse(t)[0]; return z && own.some((c) => c.k === z.k); }, words = ['Технологии', 'Криптовалюты', 'Металлы', 'Облигации', 'Фонды', 'Российские', 'Дивиденды', 'Без банков', 'До 1' + N + '000' + N + '₽'].filter((t) => !used(t)).map((t) => ({ t, go: () => put(t) }));
    const E = 'cubic-bezier(.2,.9,.24,1)', geo = (ms, d) => ['left', 'right', 'top', 'bottom', 'border-radius'].map((p) => p + ' ' + ms + 'ms ' + E + ' ' + d + 'ms').join(', ');
    return { ...(this.is2() ? { dimO: '0', send1: (e) => { e.preventDefault(); k.done(); } } : {}), ai: { k, on, okT: s.rn ? 'Готово' : 'Отправить', rnQ: s.rnQ || '', rnSet: (e) => this.setState({ rnQ: e.target.value }), rnBlr: () => this.rnEnd(true), rnKey: (e) => { if (e.key !== 'Enter' && e.key !== 'Escape') return; e.preventDefault(); e.stopPropagation(); this.rnEnd(e.key === 'Enter'); }, rnR: this.rnR || (this.rnR = (el) => { this.rnIn = el; if (el) { el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); } }), title: this.ret ? 'Изменить условия' : 'AI-ассистент', lm: this.is2() ? '0px' : '60px', lp: this.is2() ? '8px 16px calc(var(--b) + 96px)' : '8px 16px 102px', shR: this.aiShR || (this.aiShR = (el) => { this.aiSh = el; }), zp: on ? '1' : 'auto', zd: on && !this.ret ? '1' : 'auto', bot: on && !kb ? '8px' : 'calc(var(--kb) + 8px)', rad: on && !kb ? 'var(--sr)' : '36px', hb: on && !kb, cpb: kb ? '12px' : 'calc(var(--b) - 8px)', v: this.voice(!!q), plus: this.menuBtn(() => [{ t: 'Фото или скриншот', ic: 'photo', go: () => this.hint('Выбор фото — в работе') }, { t: 'Файл', ic: 'file', go: () => this.hint('Выбор файла — в работе') }]).tap, trB: on ? 'bottom .3s cubic-bezier(.32,.72,0,1), border-radius .3s cubic-bezier(.32,.72,0,1)' : 'none', chB: kb ? 'calc(var(--kb) + 6px)' : 'var(--b)', dim: on ? '1' : '0', dimP: on ? 'auto' : 'none', inR: this.aiR || (this.aiR = (el) => { this.aiIn = el; if (el) setTimeout(() => { if (this.aiIn === el && this.state.view === 'talk') el.focus({ preventScroll: true }); }, 0); }), esc: (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (e.nativeEvent && e.nativeEvent.stopImmediatePropagation) e.nativeEvent.stopImmediatePropagation(); this.shut1(); } }, ph: s.ren ? 'Новое название' : dialog ? 'Уточните или спросите еще' : 'Какие бумаги собрать?',
      idle: !q && !dialog, ex: themes, typing: !!q, main: { ...main, go: () => this.send1(full) }, hasC: cols.length > 0, cols, hasU: us.length > 0, us, uT: own.length ? 'Войдут в подборку' : 'Бумаги', dialog, asked, groups: groups.map((g, i) => ({ ...g, items: g.items.map((m, j) => rich(m, i === groups.length - 1 && !s.busy && j === g.items.map((x) => x.card).lastIndexOf(true))), o: '1' })), chips: s.ren || s.rn || s.busy ? [] : dialog && tail && tail.hasChips ? tail.chips : !q && !dialog ? HELLO.concat(['Скрой новости']).map((t) => ({ t, go: () => this.send1(t) })) : words } };
  }
  // Шапка: в начале прокрутки поле сжимается в круглую кнопку, иконки уходят в капсулу
  head1(el) { const y = el.scrollTop, on = this.state.hdS ? y > 4 : y > 12; if (on !== !!this.state.hdS) this.setState({ hdS: on }); }
  // Подсказка в поиске: старая уходит вверх и гаснет, новая поднимается снизу
  spin(el) {
    clearInterval(this.phT); this.phE = el; if (!el) return;
    let n = 0, [a, b] = el.children; a.textContent = HINTS[0];
    this.phT = setInterval(() => {
      const s = this.state; if (s.hdS || s.hdF || s.hdQ || s.stack.length || document.hidden || !a.animate) return;
      const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches, y = (v) => still ? 'none' : 'translateY(' + v + 'px)', o = { duration: 360, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' };
      n = (n + 1) % HINTS.length; b.textContent = HINTS[n];
      a.animate([{ opacity: 1, transform: y(0) }, { opacity: 0, transform: y(-20) }], o); b.animate([{ opacity: 0, transform: y(20) }, { opacity: 1, transform: y(0) }], o); [a, b] = [b, a];
    }, 2800);
  }
  valsH() {
    const s = this.state, c = !!s.hdS && !s.hdF, M = ' .27s cubic-bezier(.16,1,.3,1)', tr = (...a) => a.map((x) => x + M).join(', ');
    return { hd: { w: c ? '44px' : 'calc(100% - 100px)', r: '20px', bg: c ? '#1a1a1f8f' : '#4f4f5929', bd: c ? '#373740' : '#37374000', bar: c ? '0' : '1', cap: c ? '1' : '0', pop: c ? 'hdpop .27s ease-out' : 'none', q: s.hdQ || '', setQ: (e) => this.setState({ hdQ: e.target.value }), phO: s.hdQ ? '0' : '1', phR: this.phR || (this.phR = (el) => this.spin(el)), txt: c ? '0' : '1', cur: c ? 'pointer' : 'text', t1: tr('width', 'background-color', 'border-color'), t2: tr('opacity'),  foc: () => this.setState({ hdF: true }), blr: () => this.setState({ hdF: false }) }, onScroll: (e) => { const el = e.currentTarget; this.scroll1(e); this.head1(el); } };
  }
  // Перенос котировки: в полосе — зажать и тянуть вбок, в шторке — тянуть за граббер вверх и вниз
  tkDown(id, e, up) {
    if (e.button || this.tkL) return; const w = e.currentTarget.parentElement, box = w.parentElement, sc = up ? box.parentElement : box, ax = up ? 'translateY(' : 'translateX(', sp = up ? 'scrollTop' : 'scrollLeft', pid = e.pointerId, x0 = e.clientX, y0 = e.clientY; let x = x0, y = y0, L = null, tm = 0, edge = 0;
    const lay = () => { const d = (up ? y - y0 : x - x0) / L.k + sc[sp] - L.s0, mid = L.c[L.i] + d; L.to = L.c.reduce((n, c, j) => n + (j !== L.i && c < mid ? 1 : 0), 0); w.style.transform = ax + d + 'px) scale(' + (up ? 1.03 : 1.04) + ')'; L.all.forEach((el, j) => { if (j !== L.i) el.style.transform = ax + (j > L.i && j <= L.to ? -L.w : j < L.i && j >= L.to ? L.w : 0) + 'px)'; }); };
    const lift = () => { const all = Array.from(box.children).filter((el) => el.dataset && el.dataset.tick), r = w.getBoundingClientRect(); L = this.tkL = { all, i: all.indexOf(w), to: 0, k: r.width / w.offsetWidth || 1, w: (up ? w.offsetHeight + 6 : w.offsetWidth + 8), s0: sc[sp], c: all.map((el) => up ? el.offsetTop + el.offsetHeight / 2 : el.offsetLeft + el.offsetWidth / 2) }; L.to = L.i;
      all.forEach((el) => { el.style.transition = el === w ? 'background-color .2s, box-shadow .2s' : 'transform .2s ease-out'; }); w.style.position = 'relative'; w.style.zIndex = '2'; w.style.background = up ? '#37373f' : '#27272f'; w.style.boxShadow = '0 8px 20px #00000066'; lay(); try { navigator.vibrate && navigator.vibrate(10); } catch (_) {}
      edge = setInterval(() => { const b = sc.getBoundingClientRect(), m = 44 * L.k, p = up ? y : x, v = p < (up ? b.top : b.left) + m ? -5 : p > (up ? b.bottom : b.right) - m ? 5 : 0; if (v) { const was = sc[sp]; sc[sp] += v; if (sc[sp] !== was) lay(); } }, 16); };
    const move = (m) => { if (m.pointerId !== pid) return; x = m.clientX; y = m.clientY; if (L) { m.preventDefault(); lay(); } else if (Math.abs(x - x0) > 6 || Math.abs(m.clientY - y0) > 6) end(); };
    const end = () => { clearTimeout(tm); clearInterval(edge); ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => window.removeEventListener(n, i ? end : move)); if (!L) return; const { all, i, to } = L; this.hush();
      all.forEach((el) => { el.style.transition = 'none'; el.style.transform = ''; }); w.style.zIndex = ''; w.style.background = up ? '#27272f' : ''; w.style.boxShadow = ''; this.tkL = null; if (to !== i) this.setState((s) => { const a = s.tick.filter((t) => t !== id); a.splice(to, 0, id); return { tick: a }; }); };
    ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => window.addEventListener(n, i ? end : move)); if (up) { e.preventDefault(); lift(); } else tm = setTimeout(lift, 300);
  }
  // Вид подборки: списком или карточками
  look2(c, inTalk) {
    if (!this.is2() || !flexV(c)) return { hasSeg: false, segs: [] };
    const w = viewOf(c, this.state.cols), set = (view) => () => { if (!this.skip) this.setState((s) => ({ cols: s.cols.map((x) => x.id === c.id ? { ...x, view } : x) })); };
    return { hasSeg: !!inTalk,
      segs: [['list', 'Список'], ['cards', 'Карточки']].map(([k, t]) => ({ t, on: w === k, li: k === 'list', ca: k === 'cards', bg: w === k ? '#4f4f5980' : 'transparent', c: w === k ? '#ebebf2' : '#a4a4b2', go: set(k) })) };
  }
  // У добавленной подборки закрепляем вид: он чередуется с соседней
  keepV() { const a = this.state.cols; if (a.some((c) => c.on && flexV(c) && !c.view)) this.setState((s) => ({ cols: s.cols.map((c) => c.on && flexV(c) && !c.view ? { ...c, view: viewOf(c, s.cols) } : c) }));   }
  // Подпись над «Настроить экран»: подборки, которых нет на экране, и логотипы их бумаг
  valsR() {
    const off = this.is2() ? this.state.cols.filter((c) => !c.on && !c.draft) : [], seen = {}, lg = [], n = off.length, a = n % 10, b = n % 100;
    off.forEach((c) => { if (lg.length > 2 || c.id === 'news') return; const x = idsOf(c).find((k) => U[k].hasLg && !seen[U[k].sq || U[k].lg]); if (x) { const g = U[x].sq || U[x].lg; seen[g] = 1; lg.push({ ...U[x], lg: g }); } });
    return { rest: { on: n > 0, lg, t: 'Еще ' + n + N + (a === 1 && b !== 11 ? 'подборка' : a > 1 && a < 5 && (b < 12 || b > 14) ? 'подборки' : 'подборок') } };
  }
  // Контекстное меню вырастает из плашки кнопки: у каждого края своя пружина, палец ведет по пунктам
  menuOpen(btn, items) {
    if (this.M) { this.menuKill(); } if (!btn || !btn.isConnected) return;
    const root = btn.closest('[data-dev]'), src = btn.closest('[data-grp]') || btn, k = root.getBoundingClientRect().width / root.offsetWidth || 1, R = root.getBoundingClientRect(), a = src.getBoundingClientRect(), s = { x: (a.left - R.left) / k, y: (a.top - R.top) / k, w: a.width / k, h: a.height / k };
    const mk = (c, p) => { const e = document.createElement('div'); e.className = c; p.appendChild(e); return e; }, sh = mk('bm-sh', root), el = mk('bm', root), body = mk('bm-b', el); body.setAttribute('role', 'menu'); body.setAttribute('aria-label', btn.getAttribute('aria-label') || 'Меню');
    items.forEach((it) => { if (it === '-') { const i = document.createElement('i'); i.className = 'bm-d'; i.setAttribute('role', 'separator'); body.appendChild(i); return; } const b = document.createElement('button'); b.type = 'button'; b.className = 'bm-i' + (it.neg ? ' neg' : ''); b.setAttribute('role', it.sel === undefined ? 'menuitem' : 'menuitemcheckbox'); if (it.sel !== undefined) b.setAttribute('aria-checked', String(it.sel)); b.innerHTML = '<span class="bm-c">' + (it.sel ? MI.check : it.ic ? MI[it.ic] : '') + '</span><span class="bm-t"></span>'; b.lastChild.textContent = it.t; if (it.s) { const u = document.createElement('span'); u.textContent = it.s; u.style.cssText = 'display:block;color:#a4a4b2;font-size:12px;line-height:16px;letter-spacing:0'; b.lastChild.appendChild(u); } b.onclick = (e) => { e.stopPropagation(); if (this.M !== M) return; this.menuShut(); it.go(); }; body.appendChild(b); });
    const W = 248, h = body.offsetHeight, SW = root.offsetWidth, left = Math.min(SW - 16 - W, Math.max(16, s.x + s.w / 2 < SW / 2 ? s.x : s.x + s.w - W)), top = s.y + s.h - 16 - h, H = h + 16;
    Object.assign(el.style, { left: left + 'px', top: top + 'px', height: H + 'px' }); Object.assign(sh.style, { left: left + 'px', top: top + 'px', height: h + 'px' });
    const M = this.M = { el, sh, body, btn, src, W, h, H, from: { t: s.y - top, b: s.y - top + s.h, l: s.x - left, r: s.x - left + s.w }, to: { t: 0, b: h, l: 0, r: W }, x: null, v: { t: 0, r: 0, b: 0, l: 0 }, q: 0, qv: 0, goal: 1, raf: 0, last: performance.now() };
    M.x = { ...M.from }; const ox = (M.from.l + M.from.r) / 2, oy = (M.from.t + M.from.b) / 2; body.style.transformOrigin = el.style.transformOrigin = sh.style.transformOrigin = ox + 'px ' + oy + 'px';
    btn.setAttribute('aria-expanded', 'true'); M.key = (e) => { const l = [...body.querySelectorAll('button')], i = l.indexOf(document.activeElement); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); l[(i + (e.key === 'ArrowDown' ? 1 : l.length - (i < 0 ? 0 : 1))) % l.length].focus(); } if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); this.menuShut(); btn.focus({ preventScroll: true }); } };
    // нажатие мимо закрывает меню и ничего под ним не нажимает
    M.out = (e) => { if (el.contains(e.target)) { this.menuLead(M, e.pointerId, null); this.menuHl(M, this.menuRow(M, e.clientX, e.clientY)); return; } if (root.contains(e.target)) { e.preventDefault(); e.stopPropagation(); this.menuEat(); } this.menuShut(); };
    window.addEventListener('keydown', M.key, true); window.addEventListener('pointerdown', M.out, true);
    this.menuDraw(M); this.menuRun(M); return M;
  }
  menuEat() { const f = (e) => { e.preventDefault(); e.stopPropagation(); off(); }, off = () => { window.removeEventListener('click', f, true); clearTimeout(t); }, t = setTimeout(off, 400); window.addEventListener('click', f, true); }
  menuDraw(M) {
    const { x, to: d, from: s, el, body, sh, src } = M, cl = (z) => Math.max(0, Math.min(1, z)), mix = (p, q, t) => p + (q - p) * t;
    const o = { t: d.t < s.t ? Math.max(0, d.t - x.t) : 0, b: 0, l: d.l < s.l ? Math.max(0, d.l - x.l) : 0, r: d.r > s.r ? Math.max(0, x.r - d.r) : 0 }, c = { t: x.t + o.t, b: x.b, l: x.l + o.l, r: x.r - o.r }, w = c.r - c.l, h = c.b - c.t, sw = s.r - s.l, s0 = s.b - s.t;
    const p = cl(Math.min((w - sw) / (M.W - sw), (h - s0) / (M.h - s0 || 1))), half = Math.max(0, Math.min(w, h) / 2), r = Math.min(half, mix(half, 24, p * p)), sx = 1 + (o.l + o.r) / M.W, sy = 1 + o.t / M.h, tf = sx > 1.0005 || sy > 1.0005 ? 'scale(' + sx.toFixed(4) + ', ' + sy.toFixed(4) + ')' : 'none', q = cl(M.q);
    el.style.clipPath = 'inset(' + c.t + 'px ' + (M.W - c.r) + 'px ' + (M.H - c.b) + 'px ' + c.l + 'px round ' + r + 'px)'; el.style.transform = sh.style.transform = tf; el.style.setProperty('--edge', cl((p - 0.85) / 0.15)); el.style.opacity = M.goal ? 1 : cl(p / 0.4);
    body.style.opacity = cl((q - 0.1) / 0.6); body.style.filter = q < 0.99 ? 'blur(' + (6 * (1 - q)).toFixed(2) + 'px)' : 'none'; body.style.transform = 'scale(' + mix(0.55, 1, q) + ')'; sh.style.opacity = cl((q - 0.65) / 0.35);
    const z = 1 - cl(M.q / 0.6); src.style.opacity = z; src.style.filter = z < 0.995 ? 'blur(' + (5 * (1 - z)).toFixed(2) + 'px)' : 'none';
  }
  menuRun(M) {
    const sp = (r, d) => [Math.pow(2 * Math.PI / r, 2), 4 * Math.PI * d / r], P = { t: [sp(0.34, 0.7), sp(0.3, 0.94)], l: [sp(0.4, 0.74), sp(0.28, 0.96)], r: [sp(0.4, 0.74), sp(0.28, 0.96)], b: [sp(0.46, 0.86), sp(0.26, 1)], q: [sp(0.38, 0.84), sp(0.2, 1)] };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, step = (now) => {
      M.raf = 0; const dt = Math.min(0.05, (now - M.last) / 1000), i = M.goal ? 0 : 1, g = M.goal ? M.to : M.from, E = ['t', 'r', 'b', 'l'], n = Math.max(1, Math.round(dt * 240)), u = dt / n; M.last = now;
      for (let j = 0; j < n; j++) { E.forEach((e) => { const [k, c] = P[e][i]; M.v[e] += (-k * (M.x[e] - g[e]) - c * M.v[e]) * u; M.x[e] += M.v[e] * u; }); const [k, c] = P.q[i]; M.qv += (-k * (M.q - M.goal) - c * M.qv) * u; M.q += M.qv * u; }
      if (still || E.every((e) => Math.abs(M.x[e] - g[e]) < 0.3 && Math.abs(M.v[e]) < 6) && Math.abs(M.q - M.goal) < 0.004 && Math.abs(M.qv) < 0.05) { if (!M.goal) { this.menuFree(M); return; } M.x = { ...g }; M.q = 1; this.menuDraw(M); return; }
      this.menuDraw(M); M.raf = requestAnimationFrame(step); };
    if (!M.raf) { M.last = performance.now(); M.raf = requestAnimationFrame(step); }
  }
  menuShut() { const M = this.M; if (!M) return; this.M = null; if (M.stop) M.stop(); window.removeEventListener('keydown', M.key, true); window.removeEventListener('pointerdown', M.out, true); M.btn.setAttribute('aria-expanded', 'false'); M.el.style.pointerEvents = 'none'; M.goal = 0; (this.Mz = this.Mz || new Set()).add(M); this.menuRun(M); }
  menuFree(M) { cancelAnimationFrame(M.raf); M.el.remove(); M.sh.remove(); M.src.style.opacity = M.src.style.filter = ''; if (this.Mz) this.Mz.delete(M); }
  menuKill() { const M = this.M; if (M) this.menuShut(); [...(this.Mz || [])].forEach((x) => this.menuFree(x)); }
  menuRow(M, x, y) { const m = M.body.getBoundingClientRect(), G = 24; if (x < m.left - G || x > m.right + G || y < m.top - G || y > m.bottom + G) return null; let b = null, d = 1e9; M.body.querySelectorAll('button').forEach((e) => { const r = e.getBoundingClientRect(), z = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; if (z < d) { d = z; b = e; } }); return b; }
  menuHl(M, row) {
    if (row === M.row) return; const had = M.row; M.row = row; let hl = M.hl; if (!hl) { hl = M.hl = document.createElement('i'); hl.className = 'bm-hl'; M.body.prepend(hl); }
    if (had && this.fold() && navigator.vibrate) { try { navigator.vibrate(6); } catch (e) { /* без отклика */ } } if (!row) { hl.style.opacity = 0; return; }
    if (!had) hl.style.transition = 'opacity 140ms ease-out'; hl.style.transform = 'translateY(' + row.offsetTop + 'px)'; hl.style.height = row.offsetHeight + 'px'; if (!had) { void hl.offsetWidth; hl.style.transition = ''; } hl.style.opacity = 1;
  }
  menuLead(M, id, from) {
    if (M.stop) M.stop(); let on = !from; const move = (e) => { if (e.pointerId !== id) return; if (!on && Math.hypot(e.clientX - from.x, e.clientY - from.y) <= 8) return; on = true; this.menuHl(M, this.menuRow(M, e.clientX, e.clientY)); }, up = (e) => { if (e.pointerId !== id) return; const r = M.row; stop(); if (r || from) this.menuEat0(r); }, no = (e) => { if (e.pointerId === id) stop(); }, still = (e) => { if (e.cancelable) e.preventDefault(); };
    const stop = M.stop = () => { M.stop = null; this.menuHl(M, null); window.removeEventListener('pointermove', move, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', no, true); window.removeEventListener('touchmove', still, { capture: true }); };
    window.addEventListener('pointermove', move, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', no, true); window.addEventListener('touchmove', still, { capture: true, passive: false });
  }
  menuEat0(row) { if (row) row.click(); this.menuEat(); }
  // Удержание 300 мс или сдвиг больше 10 открывают меню тем же касанием, короткое нажатие открывает обычным щелчком
  menuBtn(items) {
    return { down: (e) => { if (e.button || this.M) return; const b = e.currentTarget, id = e.pointerId, at = { x: e.clientX, y: e.clientY }, fire = () => { off(); const M = this.menuOpen(b, items()); if (M) this.menuLead(M, id, at); }, mv = (v) => { if (v.pointerId === id && Math.hypot(v.clientX - at.x, v.clientY - at.y) > 10) fire(); }, end = (v) => { if (v.pointerId === id) off(); }, t = setTimeout(fire, 300), off = () => { clearTimeout(t); window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', end, true); window.removeEventListener('pointercancel', end, true); }; window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', end, true); window.addEventListener('pointercancel', end, true); },
      tap: (e) => { if (!this.M) this.menuOpen(e.currentTarget, items()); } };
  }
  // Страница подборки: одна для входа с главного экрана, из настройки и из помощника
  valsN() {
    // Меню «Избранного» открывается так же
    const s = this.state, on = s.stack.includes('detail'), c = on && this.is2() && s.cols.find((x) => x.id === s.det); if (!c) return { dn: { on: false, old: on, rows: [], mk: [] } };
    const k = s.dk && s.dk.id === c.id ? s.dk : { id: c.id, m: 'all', q: '' }, put = (x) => this.setState({ dk: { ...k, ...x } }), all = idsOf(c), has = (g) => all.some((x) => U[x].tags.includes(g)), two = has('ru') && has('int'), q = k.q.trim().toLowerCase();
    const ids = all.filter((x) => (!two || k.m === 'all' || U[x].tags.includes(k.m)) && (!q || (U[x].n + ' ' + (U[x].tick || '')).toLowerCase().includes(q))), flex = flexV(c), view = flex ? viewOf(c, s.cols) : c.pv || 'list', cards = view === 'cards';
    const crit = critOf(c), kinds = all.every((x) => U[x].tags.includes('stock'));
    return { dn: { on: true, old: false, title: c.title, q: k.q, setQ: (e) => put({ q: e.target.value }), hasM: two, mk: [['all', kinds ? 'Все акции' : 'Все'], ['ru', 'Российские'], ['int', 'Иностранные']].map(([g, t]) => ({ t, on: k.m === g, bg: k.m === g ? '#4f4f5966' : '#4f4f5929', c: k.m === g ? '#ebebf2' : '#a4a4b2', go: () => put({ m: g }) })),
      rows: ids.map((x, i) => ({ ...U[x], ...(U[x].yd ? { yd: U[x].yd + N + '%' } : {}), ln: i === ids.length - 1 ? '0' : '1', open: () => this.push('profile', { prof: x, ptab: 0, prng: '1M' }) })), none: !ids.length, isRow: !cards, isCard: cards,
      toCards: !cards, toList: cards, vL: cards ? 'Показать списком' : 'Показать карточками', flipV: () => this.flipN(c.id),
      canEdit: true, edit: () => this.editN(c.id) } };
  }
  // Из правки подборка открывается на той же странице, а не поверх помощника
  openN(c) { const dv = c.type === 'dv'; if (this.ret && this.aiOn) { if (dv) this.ret.dv = true; else this.ret.go = c.id; this.shut1(); return; } this.push(this.is2() && dv ? 'dividends' : 'detail', { det: c.id }); }
  flipN(id) { this.setState((v) => ({ cols: v.cols.map((x) => x.id !== id ? x : flexV(x) ? { ...x, view: viewOf(x, v.cols) === 'cards' ? 'list' : 'cards' } : { ...x, pv: x.pv === 'cards' ? 'list' : 'cards' }) })); }
  // Состав ленты поменялся — списки снова с начала
  shelf0() { if (this.home) this.home.querySelectorAll('[data-shelf]').forEach((x) => { x.scrollLeft = 0; }); }
  // Мышью список тянется так же, как пальцем
  grab2(e) {
    if (e.pointerType !== 'mouse' || e.button) return; const el = e.currentTarget, k = el.getBoundingClientRect().width / el.offsetWidth || 1, x0 = e.clientX, l0 = el.scrollLeft; let on = false, dx = 0;
    const move = (m) => { if (this.tkL) return; dx = (m.clientX - x0) / k; if (!on && Math.abs(dx) > 6) { on = true; el.style.scrollSnapType = 'none'; } if (on) { m.preventDefault(); el.scrollLeft = l0 - dx; } };
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); if (!on) return; this.slid = Date.now();
      const st = Array.from(el.children).map((c) => c.offsetLeft - el.children[0].offsetLeft), near = (v) => st.reduce((a, c, i) => Math.abs(c - v) < Math.abs(st[a] - v) ? i : a, 0), at = near(l0), to = Math.max(0, Math.min(st.length - 1, Math.abs(dx) > 40 && near(el.scrollLeft) === at ? at - Math.sign(dx) : near(el.scrollLeft)));
      el.scrollTo({ left: st[to], behavior: 'smooth' }); setTimeout(() => { el.style.scrollSnapType = 'x mandatory'; }, 450); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  }
  // ——— Лента и экраны вкладки
  hint(t) { clearTimeout(this.tp); this.setState({ tip: t }); this.tp = setTimeout(() => this.setState({ tip: null }), 1600); }
  sortOf(k) { const s = this.state.sorts; return s && k in s ? s[k] : SORT[k].def; }
  vals2() {
    const s = this.state, top = s.stack[s.stack.length - 1], has = (k) => s.stack.includes(k), hint = (t) => () => this.hint(t), set = (x) => () => this.setState(x);
    const rows = (ids) => ids.map((k, i) => ({ ...U[k], ...(U[k].yd ? { yd: U[k].yd + N + '%' } : {}), ln: i === ids.length - 1 ? '0' : '1', open: () => this.push('profile', { prof: k, ptab: 0, prng: '1M' }) }));
    const pill = (t, on, go) => ({ t, on, go, bg: on ? '#4f4f593d' : '#27272f' }), tab = (t, on, go) => ({ t, on, go, bg: on ? '#ffba30' : '#4f4f5929', c: on ? '#000' : '#a4a4b2' });
    const tabs = (on) => [['Что купить', 'buy', () => { if (s.stack.length) this.setState({ stack: [] }); else if (this.home) this.home.scrollTo({ top: 0, behavior: 'smooth' }); }], ['Портфель', 'portfolio'], ['Продукты', 'products', () => { if (!has('products')) this.push('products'); }], ['Чат', 'chat'], ['Профиль', 'profile']].map(([t, k, go]) => ({ t, on: k === on, c: k === on ? '#f9a605' : '#a4a4b2', src: img('tab-' + k + (k === 'buy' || k === 'products' ? (k === on ? '-on' : '-off') : '')), go: go || hint('«' + t + '» — вне прототипа') }));
    const tips = { bell: 'Уведомления — в работе', mail: 'Сообщения — в работе', help: 'Справка — в работе', brief: 'Портфель — в работе', quote: 'Котировка — в работе', story: 'Сторис — в работе', fut: 'Фьючерс — в работе', news: 'Новость — в работе', share: 'Поделиться — в работе', filter: 'Фильтры — в работе', table: 'Табличный вид — в работе', strat: 'Стратегия — в работе', ipo: 'Первичные размещения — в работе', invest: 'Инвестиции — в работе', alert: 'Уведомление о цене — вне прототипа', fav: 'Избранное — вне прототипа', buy: 'Заявка на покупку — вне прототипа', sell: 'Заявка на продажу — вне прототипа', tool: 'Инструменты графика — вне прототипа' };
    Object.keys(tips).forEach((k) => { tips[k] = hint(tips[k]); });
    const on = s.cols.filter((c) => c.on), dc = has('detail') && s.cols.find((c) => c.id === s.det), sk = SORT[top] ? top : null, cur = sk ? this.sortOf(sk) : null, S = sk ? SORT[sk] : null, same = (a, b) => (a && a.join()) === (b && b.join());
    const out = { tips, tip1: { on: !!s.tip, t: s.tip, b: s.stack.length ? 'calc(var(--b) + 64px)' : 'calc(var(--b) + 126px)' }, tabs1: tabs('buy'), tabsP: tabs('products'), toFollow: () => this.push('follow'),
      tick1: TICK1.map((c) => ({ lg: img(c[0]), hasLg: true, noLg: false, emb: c[4], bg1: 'transparent', p: c[1], d: c[2] + '%', c: c[3] === 'off' ? '#4f4f59' : '#1ea977' })), story1: STORY1.map((x, i) => ({ t: x[0], src: img(x[1]), b: i ? '0px' : '2px' })),
      cat1: CAT1.map((t, i) => ({ t, star: !i, pl: i ? '16px' : '12px', on: false, bg: '#27272f', go: !i ? () => this.push('fav') : t === 'Облигации' ? () => this.push('bonds') : hint(t + ' — раздел в работе') })),
      secs1: on.map((c) => ({ id: c.id, title: c.title, go1: c.id !== 'news', noGo: c.id === 'news', isDv: c.type === 'dv', isRow: c.type === 'list' || c.type === 'big', isFut: c.type === 'cards', isNews: c.type === 'news', items: rows(idsOf(c).slice(0, c.show || 5)), open: () => c.type === 'dv' ? this.push('dividends') : this.push('detail', { det: c.id }) })),
      news1: NEWS1.map((n, i) => ({ t: n[0], d: n[1], has: n[2].length > 0, sy: n[2].map((y) => ({ s: img(y) })), ln: i === NEWS1.length - 1 ? '0' : '1' })), more1: ['Акции', 'Валюты', 'Сырьевые рынки'].map((t, i) => ({ t, ln: i === 2 ? '0' : '1', go: hint(t + ' — в работе') })),
      det1: dc ? { isDv: dc.type === 'dv', isRow: dc.type !== 'dv', rows: rows(idsOf(dc)) } : { rows: [] }, popOff: set({ pop: null }), fav: { groups: [], menuL: [], menuM: [] }, bnd: { chips: [], cells: [], rows: [] }, dvd: { tabs: [], chips: [], rows: [] }, flw: { tabs: [], rows: [] }, prf: { tabs: [], rng: [], rng2: [], acc: [], book: [], trades: [], m1: [], m2: [], m3: [] } };
    // сортировка
    const lab = S && cur && (S.lab || !same(cur, S.def)) ? S.p.find((p) => p[0] === cur[0])[1] : null, dir = cur && cur[1] < 0 ? '180deg' : '0deg', favE = top === 'fav' && !this.lists().find((l) => l[0] === s.fl)[2].length;
    const pick = (v) => () => this.setState((q) => ({ sorts: { ...(q.sorts || {}), [sk]: v } }));
    Object.assign(out, { hasSort: !!S && !favE, noSort: !S || favE, sortB: { open: () => { this.put({ full: false }); this.setState({ ss: true, pop: null }); }, idle: !lab, lit: !!lab, t: lab, rot: dir, pad: lab ? '16px' : '12px' } });
    out.srt = S && s.ss ? { on: true, off: set({ ss: false }), sub: cur ? S.p.find((p) => p[0] === cur[0])[1] + (sk === 'follow' ? ' ' : ': ') + (cur[1] < 0 ? 'по убыванию' : 'по возрастанию') : 'По умолчанию', lists: (S.man ? [{ it: [{ t: 'Вручную', on: !cur, chk: !cur, arr: false, rot: '0deg', c: cur ? '#ebebf2' : '#f9a605', ln: '0', go: pick(null) }] }] : []).concat([{ it: S.p.map((p, i) => { const o = !!cur && cur[0] === p[0]; return { t: p[1], on: o, arr: o, chk: false, rot: o ? dir : '0deg', c: o ? '#f9a605' : '#ebebf2', ln: i === S.p.length - 1 ? '0' : '1', go: pick([p[0], o ? -cur[1] : p[2] || 1]) }; }) }]) } : { on: false, lists: [] };
    if (has('fav')) {
      const L = this.lists(), l = L.find((x) => x[0] === s.fl), q = (s.fq || '').trim().toLowerCase(), ids = sortBy(l[2].map((k) => U[k]).filter((u) => !q || (u.n + ' ' + u.tick).toLowerCase().includes(q)), this.sortOf('fav')).map((u) => u.id), types = Array.from(new Set(ids.map((k) => U[k].type)));
      const it = (t, o, go, c) => ({ it: true, div: false, t, on: !!o, c: c || '#ebebf2', go: () => { this.setState({ pop: null }); go(); } }), dv = { div: true, it: false }, li = (x) => it(x[1], x[0] === l[0], set({ fl: x[0] }));
      out.fav = { title: l[1], q: s.fq || '', setQ: (e) => this.setState({ fq: e.target.value }), any: ids.length > 0, none: !ids.length && l[2].length > 0, empty: !l[2].length, groups: s.grp ? types.map((t) => { const a = ids.filter((k) => U[k].type === t); return { has: true, t, k: a.length, items: rows(a) }; }) : [{ has: false, items: rows(ids) }], lists: set({ pop: 'l' }), more: set({ pop: 'm' }), isL: s.pop === 'l', isM: s.pop === 'm',
        menuL: LISTS1.map(li).concat([dv], SMART1.map(li), [dv, it('Управлять списками', 0, hint('Управление списками — в работе')), it('Новый список', 0, hint('Новый список — в работе'))]),
        menuM: [it('Вид списком', 1, () => {}), it('Табличный вид', 0, hint('Табличный вид — в работе')), dv, it('Группировка по типу', s.grp, set({ grp: !s.grp })), dv, it('Переименовать', 0, hint('Переименование — в работе')), it('Выбрать', 0, hint('Выбор строк — в работе')), dv, it('Удалить список', 0, hint('Удаление списка — в работе'), '#fa5255')] };
    }
    if (has('bonds')) {
      const Y = [[87.82, 88.21, 88.02, 86.8], [90.12, 90.01, 91.85, 87.82], [95.54, 97.54, 99.54, 92.32], [null, 98.31], [null, null, 99.8, 98.52], [null, 98.31], [99.99, null, null, 98.52]], cat = s.bc === undefined ? -1 : s.bc, list = sortBy(BONDS.filter((b) => cat < 0 || b.em === cat), this.sortOf('bonds'));
      out.bnd = { chips: ['ОФЗ', 'Корпоративные', 'Региональные', 'Календарь'].map((t, i) => pill(t, cat === i, i === 3 ? hint('Фильтры — в работе') : set({ bc: cat === i ? -1 : i }))), none: !list.length,
        cells: Y.reduce((a, r, i) => a.concat([{ st: '★ ', t: ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC'][i], bg: 'transparent', c: '#a4a4b2', al: 'left', fs: '11px', w: '500' }], [0, 1, 2, 3].map((x) => ({ st: '', t: r[x] ? num(r[x]) : '', bg: r[x] ? '#1ea97729' : '#4f4f5929', c: '#1ea977', al: 'center', fs: '12px', w: '400' }))), []), rows: list.map((b) => ({ n: b.n, s: 'MOEX · До ' + b.till, g: b.grade, y: num(b.yield) + ' %', p: num(b.price, 4) + ' %' })) };
    }
    if (has('dividends')) {
      const past = !!s.dpast, cat = s.dc || 0, list = sortBy(DIV1.filter((d) => [true, !d.foreign, d.foreign, d.port][cat]), this.sortOf('dividends')), day = (v, m) => v % 100 + ' ' + m[Math.floor(v / 100) - 1], n2 = (v) => { const t = String(+v.toFixed(6)).split('.')[1] || ''; return num(v, Math.max(2, t.length)); };
      out.dvd = { tabs: ['Утверждённые', 'Прошедшие'].map((t, i) => { const o = past === !!i; return { t, on: o, c: o ? '#ebebf2' : '#a4a4b2', u: o ? '#ffba30' : 'transparent', go: set({ dpast: !!i }) }; }), chips: ['Все', 'Российские', 'Иностранные', 'В портфеле'].map((t, i) => pill(t, cat === i, set({ dc: i }))), any: list.length > 0, none: !list.length, year: past ? 2024 : 2025, rows: list.map((d) => ({ ...d, n: d.name, tk: d.ticker, a1: day(d.buy, RU12L), a2: day(d.registry, RU12), a3: n2(d.yield) + ' %', a4: n2(d.div) + ' ' + (d.foreign ? '$' : '₽') })) };
    }
    if (has('follow')) out.flw = { tabs: ['Все', 'Время начинать', 'Самые надежные', 'Перспективные новинки', 'Проверено временем', 'Инвестиции по-крупному', 'Финам Бонус'].map((t, i) => tab(t, (s.ft || 0) === i, set({ ft: i }))), rows: sortBy(STRAT, this.sortOf('follow')) };
    if (has('profile') && U[s.prof]) out.prf = this.prof1(U[s.prof], tab);
    return out;
  }
  prof1(u, tab) {
    const s = this.state, has = u.last !== null && u.last !== undefined, dp = u.dp || 0, last = has ? u.last : 0, op = u.openPrice || last, pr = u.prevClose || last - (u.chg || 0), hi = Math.max(op, last, pr) * 1.004, lo = Math.min(op, last, pr) * 0.996, st = Math.max(Math.pow(10, -dp), +(last * 0.0004).toFixed(dp)), f = (v) => has ? num(v, dp) : '—', c = u.cur ? N + u.cur : '', at = s.ptab || 0;
    const big = (v) => v ? v >= 1e6 ? num(v / 1e6, 0) + ' млн' : num(v, 0) : '—', ls = (a) => a.map((x, i) => ({ l: x[0], v: x[1], ln: i === a.length - 1 ? '0' : '1' })), R = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'ALL'], pf = ['rosn', 'imoex', 'ofz', 'ozon'].some((k) => u.id.endsWith('_' + k));
    const rng = (a) => a.map((t) => { const on = (s.prng || '1M') === t; return { t, on, bg: on ? '#4f4f5952' : 'transparent', c: on ? '#ebebf2' : '#a4a4b2', go: () => this.setState({ prng: t }) }; }), pc = Math.abs(u.pct || 0);
    return { ...u, tag: (({ '$': 'USD', 'CN¥': 'CNY', '£': 'GBP', '€': 'EUR', '¥': 'JPY', 'HK$': 'HKD' })[u.cur] || 'RUB') + ': ' + (!u.ex || u.ex === 'MOEX' ? ({ 'Облигации': 'TQOB', 'Фонды': 'TQTF', 'Фьючерсы': 'FORTS', 'Опционы': 'FORTS', 'Индексы': 'SNDX', 'Валюта': 'CETS' })[u.type] || 'TQBR' : u.ex), c2: has ? sig(u.chg) + num(u.chg, u.cdp || dp) + c + ' (' + num(pc) + '%)' : 'Нет торгов', o: f(op), hi: f(hi), lo: f(lo), lo52: f(lo * 0.82), hi52: f(hi * 1.24), b1: f(last - st) + ' × 48', s1: f(last + st) + ' × 6',
      tabs: ['Обзор', 'График', 'Стакан', 'Торги', 'Прогнозы', 'История', 'Инфо', 'Дивиденды', 'Эмитент', 'Новости'].map((t, i) => tab(t, at === i, i < 4 ? () => this.setState({ ptab: i, prng: i === 1 ? '1D' : '1M' }) : () => this.hint('«' + t + '» — вне прототипа'))), t1: at === 0, t2: at === 1, t3: at === 2, t4: at === 3, btns: at < 2, rng: rng(R), rng2: rng(R.slice(0, 7)),
      pos: has && pf, sum: '600 Лот • ' + num(last * 600, 0) + c, acc: [['Кубышка', 100, 0.946], ['Мой основной счёт', 500, 0.986]].map(([n, k, m]) => ({ n, a: f(last * m) + ' → ' + f(last) + c, b: k + ' лот • ' + (u.ex || 'MOEX'), s: num(last * k) + c, p: '+' + num(last * (1 - m) * k) + c, q: '+' + num((1 / m - 1) * 100) + ' %' })),
      book: BQ.map(([a, b], i) => ({ bid: f(last - (i + 1) * st), ask: f(last + (i + 1) * st), q1: a, q2: b, v1: BV[i][0], v2: BV[i][1], w: 8 + 4 * i + 'px' })), trades: Array.from({ length: 12 }, (_, i) => ({ p: f(last + (i % 2 ? st : 0)), q: [34, 12, 5, 80][i % 4], t: '16:27:' + (54 - i), bg: i % 2 ? '#e8414414' : 'transparent', c: i % 2 ? '#fa5255' : '#1ea977' })),
      m1: ls([['Тикер', u.tick], ['Последняя цена', has ? f(last) + ' × 81' : '—'], ['Открытие', f(op)], ['Максимум', f(hi)], ['Минимум', f(lo)], ['Дневной диапазон, %', has ? num((hi - lo) / lo * 100) + '%' : '—'], ['Объём', big(u.volume)], ['Средний объём (52 недели)', big(u.avgVolume)], ['Время', '16:20:18']]), m2: ls([['Пред. закрытие', f(pr)], ['Офиц. закрытие', f(pr)], ['Дата', '18 ноября 2026']]), m3: ls([['Биржа', u.ex || 'MOEX'], ['Статус торгов', u.arch ? 'В архиве' : u.open === false ? 'Торги закрыты' : 'Основная торг. сессия']]) };
  }
  // Избранное, облигации, календарь дивидендов и позиция по макету «Proto»: для обеих версий
  lists() { return this.state.fv.L.concat(SMART1); }
  put(x) { this.setState((v) => ({ fv: { ...v.fv, ...(typeof x === 'function' ? x(v.fv) : x) } })); }
  editL(id, f) { this.put((F) => ({ L: F.L.map((l) => l[0] === id ? f(l) : l) })); }
  sheetF(sh, q) { this.setState((v) => ({ pop: null, toast: null, feQ: q || '', feU: false, feN: false, feB: !!sh && sh.k === 'name', fv: { ...v.fv, sh } })); }
  dropL(id) {
    const v = this.state, F = v.fv, l = F.L.find((x) => x[0] === id), L = F.L.filter((x) => x[0] !== id), was = { L: F.L, fl: v.fl };
    this.setState({ fl: v.fl === id ? (L[0] || SMART1[0])[0] : v.fl, fq: '', fv: { ...F, L, pk: null } });
    this.note('Список «' + l[1] + '» удалён', 'Вернуть', () => this.setState((z) => ({ toast: null, fl: was.fl, fv: { ...z.fv, L: was.L } })));
  }
  saveL() {
    const v = this.state, F = v.fv, sh = F.sh, t = (v.feQ || '').trim(); if (!t || this.dupL(t, sh.id)) return;
    if (sh.id) { this.editL(sh.id, (l) => [l[0], t, l[2]]); this.sheetF(sh.back ? { k: sh.back } : null); return; }
    const id = 'l' + Date.now().toString(36); this.setState({ feQ: '', feB: false, fl: sh.back ? v.fl : id, fq: '', fv: { ...F, L: F.L.concat([[id, t, sh.ids || []]]), pk: null, sh: sh.back ? { k: sh.back } : null } });
    if (sh.ids) this.note('Скопировали в «' + t + '»: ' + wordN(sh.ids.length), 'Понятно', () => this.setState({ toast: null }));
  }
  dupL(t, id) { return this.lists().some((l) => l[0] !== id && l[1].toLowerCase() === t.toLowerCase()); }
  copyL(id) {
    const F = this.state.fv, l = F.L.find((x) => x[0] === id), add = F.pk.filter((k) => !l[2].includes(k)), was = F.L; this.editL(id, (x) => [x[0], x[1], x[2].concat(add)]); this.put({ pk: null });
    this.note(add.length ? 'Скопировали в «' + l[1] + '»: ' + wordN(add.length) : 'Бумаги уже есть в «' + l[1] + '»', add.length ? 'Отменить' : 'Понятно', () => { this.setState({ toast: null }); this.put({ L: was }); });
  }
  dropU(id) {
    const F = this.state.fv, l = F.L.find((x) => x[0] === id), n = F.pk.length, was = F.L; if (!l || !n) return;
    this.editL(id, (x) => [x[0], x[1], x[2].filter((k) => !F.pk.includes(k))]); this.put({ pk: null });
    this.note('Убрали из списка: ' + wordN(n), 'Вернуть', () => { this.setState({ toast: null }); this.put({ L: was }); });
  }
  starF(u) {
    const v = this.state, F = v.fv, was = F.L, same = (k) => U[k].n === u.n && U[k].ex === u.ex, on = F.L.some((l) => l[2].some(same)), l = F.L.find((x) => x[0] === v.fl) || F.L[0];
    if (!on && !l) { this.put({ L: [['my', 'Мой список', [u.id]]] }); this.note('Добавили в «Мой список»', 'Отменить', () => { this.setState({ toast: null }); this.put({ L: was }); }); return; }
    this.put({ L: on ? was.map((x) => [x[0], x[1], x[2].filter((k) => !same(k))]) : was.map((x) => x === l ? [x[0], x[1], x[2].concat([u.id])] : x) });
    this.note(on ? 'Убрали из избранного' : 'Добавили в «' + l[1] + '»', on ? 'Вернуть' : 'Отменить', () => { this.setState({ toast: null }); this.put({ L: was }); });
  }
  // Порядок списков: тянем за ручку
  moveL(id, d) { this.put((F) => { const L = F.L.slice(), i = L.findIndex((l) => l[0] === id), j = i + d; if (j < 0 || j >= L.length) return {}; L.splice(j, 0, L.splice(i, 1)[0]); return { L }; }); }
  dragL(e, id) {
    if (e.button) return; e.preventDefault(); const row = e.currentTarget.closest('[data-lrow]'), h = row.getBoundingClientRect().height; let y = e.clientY; const pid = e.pointerId; this.put({ dr: id });
    const mv = (v) => { if (v.pointerId !== pid) return; const d = v.clientY - y; if (Math.abs(d) > h * 0.6) { this.moveL(id, d > 0 ? 1 : -1); y += d > 0 ? h : -h; } }, up = (v) => { if (v.pointerId !== pid) return; window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true); this.put({ dr: null }); };
    window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
  }
  // Период: две даты, месяц раскрывается под выбранной строкой
  calF(p, set, end, all) {
    const iso = (d) => d.toISOString().slice(0, 10), D = (t) => new Date(t + 'T00:00:00Z'), add = (t, n) => { const d = D(t); d.setUTCDate(d.getUTCDate() + n); return iso(d); }, m = p.m || (p.ed && p[p.ed] || TODAY).slice(0, 7), [Y, M] = m.split('-').map(Number), step = (n) => () => set({ ...p, m: iso(new Date(Date.UTC(Y, M - 1 + n, 1))).slice(0, 7) });
    const lead = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7, len = new Date(Date.UTC(Y, M, 0)).getUTCDate(), tap = (t) => { const q = { ...p, [p.ed]: t, m }; if (q.a && q.b && q.a > q.b) q[p.ed === 'a' ? 'b' : 'a'] = null; q.ed = p.ed === 'a' && !q.b ? 'b' : null; if (!q.ed) q.m = null; set(q); };
    const range = (n) => end ? { a: add(end, -n), b: end } : { a: TODAY, b: add(TODAY, n) }, on = (r) => p.a === r.a && p.b === r.b, chip = (t, o, go) => ({ t, on: o, go, bg: o ? '#ffba30' : '#4f4f5929', c: o ? '#000' : '#a4a4b2' });
    return { rows: [['a', 'Начало'], ['b', 'Конец']].map(([k, t]) => ({ t, v: p[k] ? dayF(p[k], true) : 'Не выбрано', c: p.ed === k ? '#f9a605' : '#a4a4b2', on: p.ed === k, ln: k === 'a' ? '1' : '0', go: () => set({ ...p, ed: p.ed === k ? null : k, m: null }) })), open: !!p.ed, mt: MON[M - 1] + ' ' + Y, prev: step(-1), next: step(1),
      days: Array.from({ length: Math.ceil((lead + len) / 7) * 7 }, (_, i) => { const d = i - lead + 1, ok = d > 0 && d <= len, t = m + '-' + String(d).padStart(2, '0'), edge = ok && (t === p.a || t === p.b), mid = ok && p.a && p.b && t > p.a && t < p.b; return { t: ok ? d : '', l: ok ? dayF(t, true) : '', off: !ok, bg: edge ? '#ffba30' : mid ? '#ffba3029' : 'transparent', c: edge ? '#000' : '#ebebf2', go: () => { if (ok) tap(t); } }; }),
      pre: (all ? [chip('За всё время', !p.a && !p.b, () => set({ a: null, b: null, ed: null, m: null }))] : []).concat([7, 30, 90].map((n) => { const r = range(n); return chip(n + ' дней', on(r), () => set({ ...r, ed: null, m: null })); })) };
  }
  cutF(p) { return !p.a && !p.b ? '' : p.a && p.b ? dayF(p.a) + ' – ' + dayF(p.b) : p.a ? 'С ' + dayF(p.a) : 'До ' + dayF(p.b); }
  tabF(sk, cols, w) { const c = this.sortOf(sk); return cols.map(([k, t, x, d]) => { const o = !!c && c[0] === k; return { t, w: x + 'px', on: o, c: o ? '#ebebf2' : '#a4a4b2', rot: o && c[1] < 0 ? '180deg' : '0deg', go: k ? () => this.setState((q) => ({ sorts: { ...(q.sorts || {}), [sk]: [k, o ? -c[1] : d || 1] } })) : () => {} }; }); }
  slideF(e, lo, hi, put, get) {
    if (e.button) return; e.preventDefault(); const T = e.currentTarget, at = (x) => { const R = T.getBoundingClientRect(), v = lo + Math.max(0, Math.min(1, (x - R.left) / R.width)) * (hi - lo); return Math.round(v / 10) * 10; }, v0 = at(e.clientX), g = get(), k = Math.abs(v0 - g.mn) < Math.abs(v0 - g.mx) || v0 < g.mn ? 'mn' : 'mx', id = e.pointerId;
    const go = (x) => { const v = at(x), q = get(); put({ [k]: k === 'mn' ? Math.min(v, q.mx - 10) : Math.max(v, q.mn + 10) }); }, mv = (z) => { if (z.pointerId === id) go(z.clientX); }, up = (z) => { if (z.pointerId !== id) return; window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true); };
    go(e.clientX); window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
  }
  // Шторка сортировки: половина и полная высота
  grabF(e) {
    if (e.button) return; const y = e.clientY, id = e.pointerId; let d = 0; const mv = (v) => { if (v.pointerId === id) d = v.clientY - y; }, up = (v) => { if (v.pointerId !== id) return; window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true); const f = this.state.fv.full; if (Math.abs(d) < 8) this.put({ full: !f }); else if (d < -24) this.put({ full: true }); else if (d > 24 && f) this.put({ full: false }); else if (d > 24) this.setState({ ss: false }); };
    window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
  }
  menuF(key, items) { const M = this.mf || (this.mf = {}); M[key] = items; const k = '_' + key; return M[k] || (M[k] = this.menuBtn(() => M[key]())); }
  valsF(app) {
    const s = this.state, F = s.fv, top = s.stack[s.stack.length - 1], has = (k) => s.stack.includes(k), sh = F.sh || {}, off = () => this.sheetF(null), big = (v) => v ? v >= 1e12 ? num(v / 1e12) + N + 'трлн' : v >= 1e9 ? num(v / 1e9) + N + 'млрд' : v >= 1e6 ? num(v / 1e6) + N + 'млн' : num(v, 0) : '—', cut = (u) => F.nx.includes(u.n);
    const G = { c1: '#ebebf2', c2: '#a4a4b2' }, cell = (w, a, b, x) => ({ w: w + 'px', a, b: b || '', hb: !!b, c: G.c1, d: G.c2, tx: true, ch: false, ...(x || {}) }), O = {}, hint = (t) => () => this.hint(t);
    O.tips = { ...app.tips, share: hint('Ссылка скопирована') };
    // --- шторка сортировки
    if (app.srt.on) { const n = app.srt.lists.reduce((a, l) => a + l.it.length, 0), H = 84 + n * 48 + (app.srt.lists.length - 1) * 16 + 40, det = H > 420; O.srt = { ...app.srt, det, h: det ? (F.full ? Math.min(H, 820) : 420) + 'px' : 'auto', grab: (e) => this.grabF(e), gl: F.full ? 'Свернуть' : 'Развернуть' }; }
    // --- избранное
    if (has('fav')) {
      const L = this.lists(), l = L.find((x) => x[0] === s.fl) || L[0], own = F.L.includes(l), pk = F.pk, tb = F.tb && !pk, f = app.fav, any = f.any, all = f.groups.reduce((a, g) => a.concat(g.items), []), tog = (id) => this.put((z) => ({ pk: z.pk.includes(id) ? z.pk.filter((x) => x !== id) : z.pk.concat([id]) }));
      const row = (q) => { const o = !!pk && pk.includes(q.id), up = /^M0 (\S+)/.exec(q.sl || ''); return { ...q, hasSt: q.hasSt && !cut(q), sp: !q.arch && !q.opt && !q.tg && !!up, sb: 'M0 ' + (up ? up[1] : 0) + ' H220', pk: !!pk, np: !pk, ck: o, nck: !o, dl: pk ? '100px' : '60px', open: pk ? () => tog(q.id) : q.open }; };
      const W = [['last', 'Посл. цена', 108], ['pct', 'Измен.', 96, -1], [null, '2 дня', 88], ['openPrice', 'Открытие', 104], ['prevClose', 'Пред. закрытие', 112], ['volume', 'Объём', 104, -1], ['avgVolume', 'Ср. объём (52W)', 112, -1], ['mcap', 'Капитализация', 112, -1], ['country', 'Страна', 88], ['ex', 'Биржа', 72]], pr = (u, v) => v || v === 0 ? num(v, u.dp || 0) : '—';
      const cells = (q) => { const u = U[q.id], no = u.last === null || u.last === undefined, dim = { c: '#4f4f59', d: '#4f4f59' }; let h = 0; for (const c of q.id) h = (h * 7 + c.charCodeAt(0)) % 60; return [cell(108, u.p1, u.open === false ? '23:00:00' : '16:20:' + String(h).padStart(2, '0'), no ? dim : {}), cell(96, no ? '0,00%' : sig(u.pct) + num(u.pct) + '%', no ? 'N/A' : sig(u.chg) + num(u.chg, u.cdp || u.dp || 0) + (u.cur ? N + u.cur : ''), no ? dim : { c: u.cc, d: u.cc }), { ...cell(88, '', ''), tx: false, ch: !no, sl: q.sl, sb: q.sb, sc: u.cc }, cell(104, pr(u, u.openPrice)), cell(112, pr(u, u.prevClose)), cell(104, big(u.volume)), cell(112, big(u.avgVolume)), cell(112, big(u.mcap)), cell(88, u.country || '—'), cell(72, u.ex || '—')]; };
      const groups = f.groups.map((g) => ({ ...g, items: g.items.map(row).map((q) => tb ? { ...q, cells: cells(q) } : q) })), M = [{ t: 'Вид списком', sel: !F.tb, go: () => this.put({ tb: false }) }, { t: 'Табличный вид', sel: F.tb, go: () => this.put({ tb: true }) }, '-', { t: 'Группировка по типу', sel: !!s.grp, go: () => this.setState({ grp: !s.grp }) }];
      const ed = [].concat(own ? [{ t: 'Переименовать', ic: 'pencil', go: () => this.sheetF({ k: 'name', id: l[0] }, l[1]) }] : [], l[2].length ? [{ t: 'Выбрать', ic: 'multi', go: () => this.put({ pk: [] }) }, { t: 'Поделиться списком', ic: 'share', go: hint('Ссылка на список скопирована') }] : []), mb = this.menuF('fav', () => M.concat(ed.length ? ['-'] : [], ed, own ? ['-', { t: 'Удалить список', ic: 'trash', neg: true, go: () => this.dropL(l[0]) }] : [])), cp = this.menuF('copy', () => this.state.fv.L.filter((x) => x[0] !== l[0]).map((x) => ({ t: x[1], go: () => this.copyL(x[0]) })).concat(this.state.fv.L.some((x) => x[0] !== l[0]) ? ['-'] : [], [{ t: 'Новый список', ic: 'plus', go: () => this.sheetF({ k: 'name', ids: this.state.fv.pk.slice() }) }])), n = pk ? pk.length : 0;
      const it = (t, o, go, x) => ({ it: true, div: false, t, on: !!o, c: '#ebebf2', iS: x === 's', iP: x === 'p', go: () => { this.setState({ pop: null }); go(); } }), dv = { div: true, it: false }, li = (x) => it(x[1], x[0] === l[0], () => { this.setState({ fl: x[0] }); this.put({ pk: null }); });
      O.fav = { ...f, title: l[1], groups: tb ? [] : groups, tg: tb && any ? groups : [], cols: tb ? this.tabF('fav', W) : [], isT: tb && any, any: any && !tb, isM: false, mDown: mb.down, more: mb.tap, shr: !tb && !pk && l[2].length > 0, pk: !!pk, np: !pk, shareL: hint('Ссылка на список скопирована'), own, cnt: n ? 'Выбрано: ' + n : 'Выберите бумаги', ink: n ? '#a4a4b2' : '#4f4f59', dis: String(!n), all: () => this.put({ pk: n === all.length ? [] : all.map((q) => q.id) }), allL: n && n === all.length ? 'Снять выбор' : 'Выбрать все', done: () => this.put({ pk: null }), drop: () => this.dropU(l[0]), cDown: (e) => { if (n) cp.down(e); }, copy: (e) => { if (n) cp.tap(e); },
        canAdd: own, add: () => this.sheetF({ k: 'add', id: l[0] }), find: () => this.sheetF({ k: 'add', id: l[0] }, s.fq), menuM: [],
        menuL: F.L.map(li).concat(F.L.length ? [dv] : [], SMART1.map(li), [dv, it('Управлять списками', 0, () => this.sheetF({ k: 'mng' }), 's'), it('Новый список', 0, () => this.sheetF({ k: 'name' }), 'p')]) };
      if (top === 'fav' && pk) Object.assign(O, { hasSort: false, noSort: false });
    } else O.fav = { ...app.fav, tg: [], cols: [] };
    // --- облигации
    const lo = 800, hi = 1100, rub = (b) => b.price * 10, bz = { em: [], per: { a: null, b: null, ed: null, m: null }, mn: lo, mx: hi, of: null, kp: null, tm: 0, nq: false }, act = (x) => x.em.length || x.per.a || x.per.b || x.mn > lo || x.mx < hi || x.of || x.kp || x.tm || x.nq;
    const bf = F.bf || bz, fit = (b, x) => { const e = BX[b.n] || {}, y = b.till.split('.').reverse().join('-'), yr = (new Date(y) - new Date(TODAY)) / 31557600000; return (!x.em.length || x.em.includes(b.em)) && (!x.per.a || e.d >= x.per.a) && (!x.per.b || e.d <= x.per.b) && rub(b) >= x.mn && rub(b) <= x.mx && (!x.of || !(e.o || '').includes(x.of)) && (!x.kp || e.k === x.kp) && (!x.tm || (yr > x.tm - 1 && (x.tm === 4 || yr <= x.tm))) && (!x.nq || !e.q); };
    if (has('bonds')) {
      const q = (s.bq || '').trim().toLowerCase(), rows = sortBy(BONDS.filter((b) => fit(b, bf) && (!q || b.n.toLowerCase().includes(q))), this.sortOf('bonds')), pill = (t, on, go) => ({ t, on, go, bg: on ? '#4f4f5966' : '#27272f' }), per = this.cutF(bf.per);
      O.bnd = { q: s.bq || '', setQ: (e) => this.setState({ bq: e.target.value }), chips: ['ОФЗ', 'Корпоративные', 'Региональные'].map((t, i) => pill(t, bf.em.includes(i), () => this.put({ bf: { ...bf, em: bf.em.includes(i) ? bf.em.filter((x) => x !== i) : bf.em.concat([i]) } }))).concat([pill(per || 'Календарь', !!per, () => { this.put({ bd: bf }); this.sheetF({ k: 'bf' }); })]), none: !rows.length, act: !!act(bf), open: () => { this.put({ bd: bf }); this.sheetF({ k: 'bf' }); }, reset: () => this.put({ bf: null }),
        cells: app.bnd.cells.map((c) => { if (c.st || !c.t) return c; const v = Math.max(0, Math.min(1, (parseFloat(c.t.replace(',', '.')) - 86.5) / 11)); return { ...c, bg: 'rgba(30, 169, 119, ' + (0.14 + v * 0.36).toFixed(2) + ')', c: v > 0.5 ? '#3ecb98' : '#1ea977', w: '500' }; }),
        rows: rows.map((b, i) => ({ n: b.n, s: 'До ' + b.till, g: b.grade, y: num(b.yield) + ' %', p: num(b.price, 4) + ' %', ln: i === rows.length - 1 ? '0' : '1' })) };
    }
    if (sh.k === 'bf') {
      const d = F.bd || bf, set = (x) => this.put((z) => ({ bd: { ...(z.bd || bf), ...x } })), pos = (v) => (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * 100, dig = (e) => +e.target.value.replace(/\D/g, '') || 0, T = ['Любой', 'До 1 года', '1–2 года', '2–3 года', '3+ года'], tm = this.menuF('term', () => T.map((t, i) => ({ t, sel: (this.state.fv.bd || bf).tm === i, go: () => set({ tm: i }) })));
      const one = (t, o, go, ln) => ({ t, on: o, off: !o, go, ln, c: o ? '#f9a605' : '#ebebf2' }), key = (k) => (e) => { const v = { ArrowLeft: -10, ArrowDown: -10, ArrowRight: 10, ArrowUp: 10 }[e.key]; if (!v) return; e.preventDefault(); set({ [k]: k === 'mn' ? Math.max(lo, Math.min(d.mx - 10, d.mn + v)) : Math.min(hi, Math.max(d.mn + 10, d.mx + v)) }); };
      O.bf = { on: true, off, em: ['ОФЗ', 'Корпоративные', 'Региональные'].map((t, i) => one(t, d.em.includes(i), () => set({ em: d.em.includes(i) ? d.em.filter((x) => x !== i) : d.em.concat([i]) }), i < 2 ? '1' : '0')), per: this.calF(d.per, (per) => set({ per }), null, true), mn: num(d.mn, 0), mx: num(d.mx, 0), setMn: (e) => set({ mn: dig(e) }), setMx: (e) => set({ mx: dig(e) }), l: pos(d.mn) + '%', r: 100 - pos(d.mx) + '%', w: pos(d.mx) + '%', vn: d.mn, vx: d.mx, kn: key('mn'), kx: key('mx'),
        drag: (e) => this.slideF(e, lo, hi, set, () => ({ ...bf, ...this.state.fv.bd })), of: [['c', 'Без коллов'], ['p', 'Без путов']].map(([k, t], i) => one(t, d.of === k, () => set({ of: d.of === k ? null : k }), i ? '0' : '1')), kp: [[1, '1 купон'], [2, '2 купона'], [4, '4 купона'], [12, '12 купонов']].map(([k, t]) => ({ t, on: d.kp === k, bg: d.kp === k ? '#ffba30' : '#4f4f5929', c: d.kp === k ? '#000' : '#a4a4b2', go: () => set({ kp: d.kp === k ? null : k }) })), tm: T[d.tm], tmD: tm.down, tmT: tm.tap, nq: d.nq, ...this.tog(d.nq), flip: () => set({ nq: !d.nq }),
        reset: () => this.put({ bd: bz }), ok: () => { const a = Math.max(lo, Math.min(d.mn, hi - 10)), b = Math.min(hi, Math.max(d.mx, a + 10)); this.put({ bf: { ...d, mn: a, mx: b, per: { ...d.per, ed: null, m: null } }, bd: null }); this.sheetF(null); } };
    } else O.bf = { on: false, em: [], of: [], kp: [], per: { rows: [], days: [], pre: [] } };
    // --- календарь дивидендов
    if (has('dividends')) {
      const cu = (d) => N + (d.foreign ? '$' : '₽'), past = !!s.dpast, yr = past ? 2024 : 2025, p = F.dp, q = (s.dq || '').trim().toLowerCase(), dt = (v) => yr + '-' + String(Math.floor(v / 100)).padStart(2, '0') + '-' + String(v % 100).padStart(2, '0'), at = new Map(DIV1.map((d) => [d.ticker + d.name, d])), stI = { Лукойл: 'dot', Озон: 'ring-dot', Сбербанк: 'ring' }, im = (t) => (Object.values(U).find((u) => u.st === t) || {}).stI;
      const rows = app.dvd.rows.filter((d) => (!p.a || dt(d.buy) >= p.a) && (!p.b || dt(d.buy) <= p.b) && (!q || (d.n + ' ' + d.tk).toLowerCase().includes(q))).map((d, i, a) => ({ ...d, a4: d.div >= 0.01 ? d.a4 : num(d.price * d.yield / 100) + cu(d), hasSt: !!stI[d.n], stI: stI[d.n] ? im(stI[d.n]) : '', lock: /Полюс/.test(d.n), ln: i === a.length - 1 ? '0' : '1' })), per = this.cutF(p), W = [['buy', 'Купить до', 112], ['registry', 'Реестр', 88], ['yield', 'Доходность', 96, -1], ['div', 'Дивиденды', 104, -1], ['price', 'Цена', 104], ['value', 'Стоимость', 112, -1]];
      const mb = this.menuF('dvd', () => [{ t: 'Вид списком', sel: !F.dt, go: () => this.put({ dt: false }) }, { t: 'Табличный вид', sel: F.dt, go: () => this.put({ dt: true }) }, '-', { t: 'Период', ic: 'sliders', s: per || undefined, go: () => { this.put({ dd: this.state.fv.dp }); this.sheetF({ k: 'per' }); } }]);
      O.dvd = { ...app.dvd, q: s.dq || '', setQ: (e) => this.setState({ dq: e.target.value }), rows: F.dt ? [] : rows, any: rows.length > 0 && !F.dt, none: !rows.length, isL: !F.dt, isT: F.dt && rows.length > 0, cols: F.dt ? this.tabF('dividends', W) : [], tr: F.dt ? rows.map((d) => ({ ...d, nc: '#ebebf2', sub: d.tk, cells: [cell(112, d.a1), cell(88, d.a2), cell(96, d.a3), cell(104, d.a4), cell(104, num(d.price) + cu(d)), cell(112, num(d.value) + cu(d))] })) : [], mDown: mb.down, more: mb.tap, act: !!per, chips: (per ? [{ t: per, on: true, bg: '#ffba30', c: '#000', go: () => { this.put({ dd: p }); this.sheetF({ k: 'per' }); } }] : []).concat(app.dvd.chips.map((c) => ({ ...c, bg: c.on ? '#4f4f5966' : '#4f4f5929', c: c.on ? '#ebebf2' : '#a4a4b2' }))) };
    } else O.dvd = { ...app.dvd, cols: [], tr: [] };
    if (sh.k === 'per') { const d = F.dd || F.dp; O.per = { on: true, off, per: this.calF(d, (dd) => this.put({ dd }), s.dpast ? '2024-09-15' : null), reset: () => this.put({ dd: { a: null, b: null, ed: null, m: null } }), ok: () => { this.put({ dp: { ...d, ed: null, m: null }, dd: null }); this.sheetF(null); } }; } else O.per = { on: false, per: { rows: [], days: [], pre: [] } };
    // --- название списка, добавление бумаг, управление списками: одна клавиатура на всех
    const k = this.keys('fe'), q = (s.feQ || '').trim(), dup = sh.k === 'name' && !!q && this.dupL(q, sh.id), nameOn = sh.k === 'name';
    O.fe = { ...k, q: s.feQ || '', has: !!s.feQ, setQ: (e) => this.setState({ feQ: e.target.value }), off: () => { if (sh.back) this.sheetF({ k: sh.back }); else off(); }, inR: this.feR || (this.feR = (el) => { this.feIn = el; if (el && this.state.fv.sh && this.state.fv.sh.k === 'name') setTimeout(() => el.isConnected && el.focus({ preventScroll: true }), 60); }), done: nameOn ? () => this.saveL() : k.done, ent: nameOn ? (e) => { if (e.key === 'Enter') { e.preventDefault(); this.saveL(); } } : k.ent, ...(nameOn ? { kbT: 'none', kbV: 'visible', kbM: 'none', blr: () => {} } : {}),
      name: nameOn, t: sh.id ? 'Переименовать список' : 'Новый список', btn: sh.id ? 'Сохранить' : 'Создать', save: () => this.saveL(), dup, bd: dup ? '#fa5255' : 'transparent', bbg: q && !dup ? '#ffba30' : '#4f4f5929', bc: q && !dup ? '#000' : '#4f4f59', dis: String(!q || dup), add: sh.k === 'add', rows: [], none: false, mng: sh.k === 'mng', ls: [] };
    if (sh.k === 'add') {
      const l = F.L.find((x) => x[0] === sh.id), low = q.toLowerCase(), seen = {}; l[2].forEach((i) => { seen[U[i].n] = i; }); const uni = Object.values(U).filter((u) => { if (fict(u) || u.nu || u.arch) return false; if (seen[u.n]) return seen[u.n] === u.id; seen[u.n] = u.id; return true; });
      O.fe.rows = uni.filter((u) => !low || (u.n + ' ' + (u.tick || '')).toLowerCase().includes(low)).sort((a, b) => a.n.localeCompare(b.n, 'ru')).map((u, i, a) => { const o = l[2].includes(u.id); return { ...u, on: o, off: !o, ln: i === a.length - 1 ? '0' : '1', al: (o ? 'Убрать «' : 'Добавить «') + u.n + '»', go: () => this.editL(l[0], (x) => [x[0], x[1], x[2].includes(u.id) ? x[2].filter((z) => z !== u.id) : x[2].concat([u.id])]) }; }); O.fe.none = !O.fe.rows.length; O.fe.sub = 'В «' + l[1] + '» ' + (l[2].length ? wordN(l[2].length) : 'пока пусто');
    }
    if (sh.k === 'mng') Object.assign(O, { toastB: 'calc(var(--b) + 68px)' }), Object.assign(O.fe, { lpb: s.toast ? 'calc(var(--b) + 132px)' : 'calc(var(--b) + 82px)', ls: F.L.map((l, i) => ({ t: l[1], n: l[2].length ? wordN(l[2].length) : 'Пусто', ln: i === F.L.length - 1 ? '0' : '1', bg: F.dr === l[0] ? '#373740' : '#27272f', down: (e) => this.dragL(e, l[0]), key: (e) => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); this.moveL(l[0], d); } }, hl: 'Переместить «' + l[1] + '»', el: 'Переименовать «' + l[1] + '»', dl: 'Удалить «' + l[1] + '»', edit: () => this.sheetF({ k: 'name', id: l[0], back: 'mng' }, l[1]), del: () => this.dropL(l[0]) })), lsE: !F.L.length, fresh: () => this.sheetF({ k: 'name', back: 'mng' }) });
    // --- позиция
    const u = has('profile') && U[s.prof]; O.ps = { on: false, a: [], b: [], c: [] };
    if (u) { O.prf = { ...app.prf, hasSt: app.prf.hasSt && !cut(u), acc: app.prf.acc.map((a, i) => ({ ...a, go: () => this.sheetF({ k: 'pos', i }) })), fvY: F.L.some((l) => l[2].some((x) => U[x].n === u.n && U[x].ex === u.ex)), star: () => this.starF(u) }; O.prf.fvN = !O.prf.fvY; }
    if (u && sh.k === 'pos') {
      const [n, lots, m, no] = [['Кубышка', 100, 0.946, '15185R2F9N'], ['Мой основной счёт', 500, 0.986, '20471M7K2C']][sh.i], c = u.cur ? N + u.cur : '', S = u.last * lots, P = u.last * (1 - m) * lots, D = (u.chg || 0) * lots, col = (v) => v > 0 ? '#1ea977' : v < 0 ? '#fa5255' : '#ebebf2', r = (l, v, x, cc) => ({ l, v, x: x || '', hx: !!x, c: cc || '#ebebf2', xc: cc || '#a4a4b2' }), ln = (a) => a.map((x, i) => ({ ...x, ln: i === a.length - 1 ? '0' : '1' })), d = DIV1.find((x) => x.ticker === u.tick), lot = (v) => v + ' лот', ord = !cut(u) && u.hasSt;
      const mb = this.menuF('pos', () => [{ t: 'Закрыть позицию', ic: 'close', go: hint('Заявка на закрытие — вне прототипа') }].concat(ord ? [{ t: 'Отменить заявки', s: 'Всего активных: 3', ic: 'multi', go: () => { this.put((z) => ({ nx: z.nx.concat([u.n]) })); this.hint('Отменили 3 заявки'); } }] : []));
      O.ps = { on: true, off, u, lots, sh: num(sh.i ? 32.44 : 6.49) + ' %', mDown: mb.down, more: mb.tap, cart: hint('Заявка — вне прототипа'), chart: () => { this.sheetF(null); this.setState({ ptab: 1, prng: '1D' }); }, sub: u.tick, ex: u.ex || 'MOEX', open: u.isOpen, shut: !u.isOpen,
        a: ln([r('Оценка', num(S) + c), r('Прибыль', '+' + num(P) + c, '+' + num((1 / m - 1) * 100) + ' %', '#1ea977'), r('Прибыль за день', sig(D) + num(D) + c, sig(u.pct || 0) + num(u.pct || 0) + ' %', col(D))]),
        b: ln([r('Количество', lot(lots)), r('Цена', num(u.last, u.dp || 0) + c), r('Средняя цена', num(u.last * m, u.dp || 0) + c), r('Расчёты T0', lot(lots / 2)), r('Расчёты Y1', lot(0)), r('Обеспечение', num(S * 0.3759) + c), r('Ставка риска', '37,59 %')]),
        c: ln((d ? [r('Ставка дивидендов', num(d.yield) + ' %'), r('Дата дивидендов', dayF('2025-' + String(Math.floor(d.buy / 100)).padStart(2, '0') + '-' + String(d.buy % 100).padStart(2, '0'), true))] : []).concat([r('Вид бумаги', u.type || 'Акции'), r('Счёт', n, no)])) };
    }
    return O;
  }
  tog(on) { return { bg: on ? '#1d9169' : '#4f4f59', x: on ? '20px' : '0px' }; }
  renderVals() {
    IS2 = this.is2(); const s = this.state, on1 = this.pp.variant;
    const app = this.appVals();
    const FR = { ip: { id: 'ip', ip: true, fold: false, w: '440px', h: '956px', r: '62px', pad: '15px', br: '77px', bg: 'linear-gradient(100deg, #ffb27c 0%, #ee7a35 6%, #e06c28 50%, #ee7a35 94%, #ffb27c 100%)', sh: 'inset 0 0 0 1px #b4521a, inset 0 0 2px 2px #ffc39a80, 0 40px 80px #000000a0' }, fold: { id: 'fold', ip: false, fold: true, w: '411px', h: '960px', r: '22px', pad: '21px 20px 21px 29px', br: '14px 38px 38px 14px', bg: 'linear-gradient(100deg, #8b8d96 0%, #5a5c64 6%, #4a4c53 50%, #5a5c64 94%, #8b8d96 100%)', sh: 'inset 0 0 0 1px #303136, inset 0 0 2px 2px #a4a6ae66, 0 40px 80px #000000a0' } }, dev = this.pp.dev;
    const devs = [['ip', 'iPhone 17 Pro Max'], ['fold', 'Galaxy Z Fold8 Ultra']].map(([id, t]) => ({ t, on: id === dev, go: () => { if (id !== dev) this.dv(id); }, bg: id === dev ? '#ebebf2' : '#27272f', fg: id === dev ? '#1a1a1f' : '#ebebf2' }));
    const ct = app.cat1 || [], hf = Math.floor(ct.length / 2);
    return { ...app, catR: this.is2() ? [ct.slice(0, hf), ct.slice(hf)].map((items) => ({ items, wrap: 'nowrap', w: 'max-content' })) : [{ items: ct, wrap: 'wrap', w: '768px' }], ...this.valsA(), ...this.valsN(), ...this.valsR(), ...this.valsF(app), dv: { ...FR[dev], ver: on1, ...(s.fh ? { w: s.fw + 'px', h: s.fh + 'px', r: '0', pad: '0', br: '0', bg: 'none', sh: 'none', ip: dev === 'ip', fold: dev === 'fold' } : {}) }, desk: s.fh ? 'phone' : 'desk', deskH: s.fh ? '0' : '100vh', deskP: s.fh ? '0' : '24px', devs, phZoom: s.phZoom, blockH: s.row ? '110px' : '56px', anew: () => this.ver(on1), vers: ['v1', 'v2'].map((t) => ({ t, on: t === on1, go: () => { if (t !== on1) this.ver(t); }, bg: t === on1 ? '#ebebf2' : '#27272f', fg: t === on1 ? '#1a1a1f' : '#ebebf2' })) };
  }
  appVals() {
    const s = this.state, v = this.v(), full = this.pp.start === 'feed', top = s.stack[s.stack.length - 1];
    const seg = (t, on, go) => ({ t, on, go, bg: on ? '#4f4f5966' : '#4f4f5929', fg: on ? '#ebebf2' : '#a4a4b2' });
    const crow = (c) => { const n = idsOf(c).length, on = !!c.on; return { id: c.id, title: c.title, sub: (c.own ? 'Собрана с AI, ' : '') + wordN(n), isImg: !c.own && !!c.ico && (v === 'now' || c.ico !== 'check'), isAi: !!c.own, isPre: !c.own && (!c.ico || v !== 'now' && c.ico === 'check'), d: GL[c.id] || GL.any, src: c.ico ? src(c.ico) : src('check'), on, ...this.tog(on), flip: () => this.toggle(c.id), swLabel: 'Показывать «' + c.title + '»', open: () => this.push('detail', { det: c.id }),
      hLabel: 'Переместить «' + c.title + '»: перетащите или нажмите стрелку', key: (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); this.move(c.id, -1); } if (e.key === 'ArrowDown') { e.preventDefault(); this.move(c.id, 1); } },
      down: (e) => { this.drag = { id: c.id, y: e.clientY }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {} }, drag: (e) => { const d = this.drag; if (!d || d.id !== c.id) return; const dy = e.clientY - d.y; if (Math.abs(dy) > 44) { this.move(c.id, dy > 0 ? 1 : -1); d.y += dy > 0 ? 64 : -64; } }, up: () => { this.drag = null; } }; };
    const on = s.cols.filter((c) => c.on), rowsOn = on.map(crow), rowsOff = s.cols.filter((c) => !c.on).map(crow);
    const lastDraft = s.msgs.reduce((a, m, i) => m.crit ? i : a, -1);
    const pres = PRE.filter((p) => s.cat === 'all' || p.cat === s.cat).map((p) => { const c = s.cols.find((x) => x.id === p.id), added = !!(c && c.on), ids = find(p.crit); return { ...p, n: wordN(ids.length), logos: ids.slice(0, 3).map((k) => U[k]), added, notAdded: !added, btn: added ? '#37373f' : '#ffba30', ico: added ? '#1ea977' : '#1a1a1f', aria: (added ? 'Убрать «' : 'Добавить «') + p.title + '»', open: () => this.push('detail', { det: p.id }), flip: () => added ? this.hide(p.id) : this.addPreset(p.id) }; });
    const dc = s.det && (s.cols.find((c) => c.id === s.det) || preOf(s.det)), dp = s.det && preOf(s.det), inCols = s.cols.some((c) => c.id === s.det), dOn = !!(dc && dc.on), dcrit = dc ? dc.crit || (dp && dp.crit) || [] : [];
    const inP = v !== 'v1' || s.stack.includes('panel'), det = dc ? { title: dc.title, desc: v === 'v1' ? (dp ? dp.desc : dc.own ? '' : secOf(dc)) : (dc.own ? 'Собрана с AI-помощником' : dp ? dp.desc : 'Подборка «Финама»') + '. ' + wordN(idsOf(dc).length), chips: v === 'now' ? [] : dcrit.map((c) => ({ label: label(c) })), items: idsOf(dc).map((k) => U[k]), own: !!dc.own && inP, foot: inP && v !== 'now', showToggle: v !== 'now' && v !== 'v1' && (dOn || inCols && !dp), on: dOn, ...this.tog(dOn), flip: () => v === 'v1' ? this.flip1(dc.id) : this.toggle(dc.id), swLabel: 'Показывать на экране', canEdit: inP && v !== 'now' && dcrit.length > 0, canAdd: v === 'v1' ? inP && !dOn : v !== 'now' && !!dp && !dOn, canOff: v === 'v1' && inP && dOn, addT: v === 'v1' ? 'Добавить подборку' : 'Добавить на экран', add: () => { if (v === 'v1') { this.flip1(dc.id, false); this.setState((q) => ({ stack: q.stack.length > 1 ? q.stack.slice(0, -1) : q.stack })); return; } this.addPreset(dc.id); this.setState({ stack: [] }); this.reveal(dc.id); }, edit: () => v === 'v1' ? this.edit1(dc.id) : this.edit(dc.id),
      del: () => { const old = s.cols; this.setState((q) => ({ cols: q.cols.filter((c) => c.id !== dc.id), stack: q.stack.slice(0, -1), det: null })); this.note('Подборка удалена', 'Вернуть', () => this.setState({ cols: old })); } } : { chips: [], items: [] };
    const mc = s.menu && s.cols.find((c) => c.id === s.menu), shut = (f) => () => { this.setState((q) => ({ stack: q.stack.slice(0, -1) })); f(); };
    const menu = mc ? { title: mc.title, acts: [
      { t: 'Поднять выше', d: 'M12 19V5M6 11l6-6 6 6', go: shut(() => { this.move(mc.id, -1); this.reveal(mc.id); }) },
      { t: 'Опустить ниже', d: 'M12 5v14M6 13l6 6 6-6', go: shut(() => { this.move(mc.id, 1); this.reveal(mc.id); }) },
      (mc.own || preOf(mc.id)) && { t: 'Изменить условия', d: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', go: () => this.edit(mc.id) },
      { t: 'Скрыть с экрана', d: 'M3 3l18 18M10 5.200A9.500 9.500 0 0 1 12 5c6 0 9.500 7 9.500 7a16 16 0 0 1-3 3.800M6.500 6.800A16 16 0 0 0 2.500 12S6 19 12 19a9 9 0 0 0 4.500-1.200', go: shut(() => this.hide(mc.id)) },
      { t: 'Настроить все подборки', d: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', go: () => this.setState((q) => ({ stack: q.stack.slice(0, -1).concat(['settings']) })) }].filter(Boolean) } : { acts: [] };
    const D = [['Роснефть','IRAO','irao','10'+N+'сент.','ru'],['Роснефть','BATS','bats','11'+N+'апр.','int'],['Роснефть','AS7','as7','10'+N+'мая','int'],['Роснефть','NIKE DRN','nike','29'+N+'мая','int'],['Роснефть','ANTO','anto','03'+N+'июн.','int']];
    const chat = s.msgs.map((m, i) => { const live = i === lastDraft && !!m.crit, ids = live ? find(m.crit) : [], show = s.open ? ids : ids.slice(0, 4);
      const has = (k) => (m.crit || []).some((c) => c.k === k);
      const more = live ? [!has('ru') && !has('int') && 'Только российские', !has('div') && !has('bond') && 'С дивидендами', !has('max') && 'До 1'+N+'000'+N+'₽', !has('oil') && 'Без нефти', !has('bank') && !has('oil') && 'Без банков', !has('metal') && 'Без металлов'].filter(Boolean).slice(0, 4) : [];
      return { me: !!m.me, ai: !m.me, t: m.t, live, found: live && ids.length > 0, name: m.name, rename: (e) => this.patchMsg(i, { name: e.target.value }), n: wordN(ids.length), items: show.map((k) => U[k]), rest: ids.length > show.length, restT: 'Показать еще ' + (ids.length - show.length), openAll: () => this.setState({ open: true }),
        crit: live ? m.crit.map((c) => ({ label: label(c), aria: 'Убрать условие «' + label(c) + '»', del: () => { const cr = m.crit.filter((x) => x !== c); this.patchMsg(i, { crit: cr, t: cr.length ? this.draftMsg(cr).t : 'Условий не осталось, поэтому показываю все бумаги. Добавьте отрасль, рынок или цену' }); } })) : [],
        save: () => this.save(m, i), saveT: s.editId ? 'Сохранить изменения' : 'Добавить на экран', chips: (live ? more : i === s.msgs.length - 1 && m.chips ? m.chips : []).map((t) => ({ t, go: () => this.say(t) })) }; });
    const own = v === 'v1' ? s.cols.filter((c) => c.own && !c.draft) : s.cols.filter((c) => c.own || (c.pre && !c.ico));
    return {
      isV1: v === 'v1', notV1: v !== 'v1', isOld: v !== 'now' && v !== 'v1', slotRef: this.slotRef, pillRef: this.pillRef, dimO: '0', press: (e) => this.press(e), enter: (e) => this.enter(e), inPanel: s.stack.includes('panel'), onScroll: (e) => { if (v === 'v1') this.scroll1(e); }, ...(v === 'v1' ? { ...((a) => ({ ...a, ...this.vals2(), ...(this.is2() ? { ...this.valsB(), pOn2: a.pOn, pOff2: a.pOff, onNo: !a.pEmpty && !a.pOn.length, offNo: !a.pOff.length, pOn: [], pOff: [] } : { is1: true, has2: false, tkOn: [], hd: {}, tks: { on: false, act: [], groups: [] }, ftop: '8px', fgap: '20px', slotP: '0 16px 8px', secs2: [], pOn2: [], pOff2: [] }) }))(this.vals1()) } : {}),
      rootW: '100%', rootH: '100%', homeH: '100%', homeOv: full ? 'visible' : 'auto', homeRef: this.homeRef, pushRef: this.pushRef, upRef: this.upRef, chatRef: this.chatRef,
      isA: v === 'a', isB: v === 'b', isNew: v !== 'now', fab: v === 'c' && !s.stack.length, storiesSrc: src('stories'), stW: this.fold() ? '406px' : '435px', stH: this.pp.wide ? '112px' : '102px', pill: this.pp.device ? 'transparent' : 'linear-gradient(#15161a, #08090b)', island: this.pp.device ? '#000' : 'transparent', sbBg: v === 'v1' || top === 'sheet' || top === 'menu' ? 'transparent' : '#1a1a1f',
      rates: [['usd','96,23'+N+'₽','+2,20%','Доллар'],['cny','13,26'+N+'₽','+0,06%','Юань'],['moex','204,16'+N+'₽','+0,43%','Мосбиржа']].map((r) => ({ src: src(r[0]), v: r[1], c: r[2], alt: r[3] })),
      nav: ['Избранное','Акции','Дивидендные акции','Валюты','Металлы','Свопы','Спреды','Фьючерсы','БПИФ Финам','Опционы','Фонды','Индексы'].map((t, i) => ({ t, star: i === 0, cal: i === 2, fin: i === 8, pl: [0, 2, 8].includes(i) ? '12px' : '16px' })),
      examples: ['Дивидендные до 1'+N+'000'+N+'₽'].concat(HELLO).map((t) => ({ t, go: () => this.startAI(t) })),
      tiles: own.concat(on.filter((c) => !own.includes(c))).slice(0, 6).map((c) => ({ title: c.title, logos: idsOf(c).slice(0, 3).map((k) => U[k]), open: () => this.push('detail', { det: c.id }) })),
      noCols: !on.length,
      sections: on.map((c) => ({ id: c.id, title: c.title, own: !!c.own && v !== 'v1', sub: 'Собрана с AI, ' + wordN(idsOf(c).length), more: c.id !== 'day' && c.id !== 'news', hpr: v === 'b' ? '4px' : '16px', isCards: c.type === 'cards', isBig: c.type === 'big', isDiv: c.type === 'div', isList: c.type === 'list', isNews: c.type === 'news', items: idsOf(c).slice(0, 5).map((k) => U[k]), open: () => this.push('detail', { det: c.id }), menu: () => this.push('menu', { menu: c.id }), menuLabel: 'Действия с подборкой «' + c.title + '»' })),
      mkts: [['all','Все акции'],['ru','Российские'],['int','Иностранные']].map((m) => seg(m[1], s.mkt === m[0], () => this.setState({ mkt: m[0] }))),
      divs: D.filter((d) => s.mkt === 'all' || d[4] === s.mkt).map((d) => ({ n: d[0], t: d[1], lg: src(d[2]), d: d[3] })),
      showNews: v !== 'v1' && s.news, news: [['События предстоящих дней: пройдут советы директоров «ФосАгро» и «Энел Россия»','Сегодня, 18:21'],['Иран без урана. Мир близок к новому ядерному соглашению','Сегодня, 17:50'],['На каждую подешевевшую акцию индекса МосБиржи приходилось пять прибавивших в цене бумаг','Сегодня, 17:50'],['Кабмин утвердил Концепцию законодательного регулирования оборота цифровых валют','Сегодня, 14:20']].map((n) => ({ t: n[0], d: n[1] })),
      allCols: own.map(crow).concat(['moment','temp','rost','invest','mood','float','u1000'].map((id) => crow(s.cols.find((c) => c.id === id)))),
      scr: Object.fromEntries(['catalog','settings','detail','chat','sheet','menu','panel','fav','bonds','dividends','profile','products','follow'].map((k) => [k, s.stack.includes(k)])),
      openSettings: () => v === 'c' ? this.push('sheet', { sheetTab: 'manage', msgs: [], pend: null, editId: null }) : this.push('settings'), openChat: () => this.startAI(), openCatalog: () => this.setState((q) => ({ stack: q.stack.filter((x) => !['chat','sheet','catalog'].includes(x)).concat(['catalog']) })), openSheet: () => this.startAI(), openNew: () => v === 'b' ? this.setState({ stack: ['catalog'] }) : this.startAI(), back: () => this.back(),
      cats: [['all','Все'],['st','Акции'],['bo','Облигации'],['fu','Фонды']].map((m) => seg(m[1], s.cat === m[0], () => this.setState({ cat: m[0] }))), presets: pres, presets3: pres.slice(0, 4),
      on: rowsOn, off: rowsOff, hasOn: rowsOn.length > 0, hasOff: rowsOff.length > 0, det, menu,
      sheetTabs: [seg('Собрать', s.sheetTab === 'chat', () => this.setState({ sheetTab: 'chat' })), seg('На экране', s.sheetTab === 'manage', () => this.setState({ sheetTab: 'manage' }))], sheetChat: s.sheetTab === 'chat', sheetManage: s.sheetTab === 'manage',
      chatEmpty: !s.msgs.length && !s.busy, chatNotEmpty: s.msgs.length > 0 || s.busy, chat, busy: s.busy, hello: HELLO.map((t) => ({ t, go: () => this.say(t) })),
      q: s.q, setQ: (e) => this.setState({ q: e.target.value }), send: (e) => { e.preventDefault(); this.say(this.state.q); },
      hasToast: !!s.toast, toastB: v === 'v1' && top === 'panel' ? (this.is2() ? 'calc(var(--b) + 76px)' : '154px') : top && top !== 'menu' ? (top === 'catalog' ? '150px' : this.is2() ? 'calc(var(--bb) + 60px)' : '104px') : ((v === 'c' || v === 'v1') && !top ? '160px' : '96px'),
      toast: s.toast ? { t: s.toast.t, a: s.toast.a, undo: () => { const t = s.toast; this.setState({ toast: null }); if (t.fn) t.fn(); else if (t.id) this.setState((q) => ({ cols: q.cols.filter((c) => c.id !== t.id) })); } } : {}
    };
  }
}
export default Component;
