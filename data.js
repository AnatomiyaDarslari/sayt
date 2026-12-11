// anatomiyadarslari.uz — o'quv dasturi.
// Yangi nazariya qo'shish: darslar/<id>.html faylini qo'ying va mavzuga  f:'<id>'  yozing.
// Keyinchalik: video:'youtube-id', rasmlar:[...], model3d:'fayl.glb' qo'shiladi.
const SITE = { nom: 'anatomiyadarslari.uz', telegram: 'https://t.me/IMS_LC', instagram: 'https://instagram.com/anatomiya_darslari' };

const BOLIMLAR = [
 { id:'kirish', ico:'🧭', nom:'Anatomiyaga kirish', lat:'Introductio', izoh:'Tekisliklar, yo‘nalishlar, umumiy tushunchalar', rang:'#8ecae6', mavzular:[
  {id:'tekislik', nom:'Tekisliklar va yo‘nalishlar', lat:'Plana et directiones'},
  {id:'suyak-umumiy', nom:'Suyaklar haqida umumiy ma’lumot', lat:'Osteologia generalis'},
 ]},
 { id:'osteo', ico:'🦴', nom:'Osteologiya', lat:'Osteologia', izoh:'Suyaklar haqidagi ta’limot', rang:'#f2c14e', mavzular:[
  {id:'boyin-umurtqalari', nom:'Bo‘yin umurtqalari C1–C7 (umumiy)', lat:'Vertebrae cervicales', f:'boyin-umurtqalari'},
  {id:'umurtqa-c1', nom:'1-bo‘yin umurtqasi — Atlas', lat:'Vertebra cervicalis 1', f:'umurtqa-c1', test:'umurtqa'},
  {id:'umurtqa-c2', nom:'2-bo‘yin umurtqasi — Axis', lat:'Vertebra cervicalis 2', f:'umurtqa-c2'},
  {id:'umurtqa-c3', nom:'3-bo‘yin umurtqasi — Tipik umurtqa', lat:'Vertebra cervicalis 3', f:'umurtqa-c3'},
  {id:'umurtqa-c4', nom:'4-bo‘yin umurtqasi — Tipik umurtqa', lat:'Vertebra cervicalis 4', f:'umurtqa-c4'},
  {id:'umurtqa-c5', nom:'5-bo‘yin umurtqasi — Tipik umurtqa', lat:'Vertebra cervicalis 5', f:'umurtqa-c5'},
  {id:'umurtqa-c6', nom:'6-bo‘yin umurtqasi — Tipik umurtqa', lat:'Vertebra cervicalis 6', f:'umurtqa-c6'},
  {id:'umurtqa-c7', nom:'7-bo‘yin umurtqasi — Prominens', lat:'Vertebra cervicalis 7', f:'umurtqa-c7'},
  {id:'kokrak-umurtqalari', nom:'Ko‘krak umurtqalari T1–T12 (umumiy)', lat:'Vertebrae thoracicae', f:'kokrak-umurtqalari'},
  {id:'umurtqa-t1', nom:'I ko‘krak umurtqasi', lat:'Vertebra thoracica I', f:'umurtqa-t1'},
  {id:'umurtqa-t2', nom:'II ko‘krak umurtqasi', lat:'Vertebra thoracica II', f:'umurtqa-t2'},
  {id:'umurtqa-t3', nom:'III ko‘krak umurtqasi', lat:'Vertebra thoracica III', f:'umurtqa-t3'},
  {id:'umurtqa-t4', nom:'IV ko‘krak umurtqasi', lat:'Vertebra thoracica IV', f:'umurtqa-t4'},
  {id:'umurtqa-t5', nom:'V ko‘krak umurtqasi', lat:'Vertebra thoracica V', f:'umurtqa-t5'},
  {id:'umurtqa-t6', nom:'VI ko‘krak umurtqasi', lat:'Vertebra thoracica VI', f:'umurtqa-t6'},
  {id:'umurtqa-t7', nom:'VII ko‘krak umurtqasi', lat:'Vertebra thoracica VII', f:'umurtqa-t7'},
  {id:'umurtqa-t8', nom:'VIII ko‘krak umurtqasi', lat:'Vertebra thoracica VIII', f:'umurtqa-t8'},
  {id:'umurtqa-t9', nom:'IX ko‘krak umurtqasi', lat:'Vertebra thoracica IX', f:'umurtqa-t9'},
  {id:'umurtqa-t10', nom:'X ko‘krak umurtqasi', lat:'Vertebra thoracica X', f:'umurtqa-t10'},
  {id:'umurtqa-t11', nom:'XI ko‘krak umurtqasi', lat:'Vertebra thoracica XI', f:'umurtqa-t11'},
  {id:'umurtqa-t12', nom:'XII ko‘krak umurtqasi', lat:'Vertebra thoracica XII', f:'umurtqa-t12'},
  {id:'bel-umurtqalari', nom:'Bel umurtqalari L1–L5 (umumiy)', lat:'Vertebrae lumbales', f:'bel-umurtqalari'},
  {id:'umurtqa-l1', nom:'I bel umurtqasi', lat:'Vertebra lumbalis I', f:'umurtqa-l1'},
  {id:'umurtqa-l2', nom:'II bel umurtqasi', lat:'Vertebra lumbalis II', f:'umurtqa-l2'},
  {id:'umurtqa-l3', nom:'III bel umurtqasi', lat:'Vertebra lumbalis III', f:'umurtqa-l3'},
  {id:'umurtqa-l4', nom:'IV bel umurtqasi', lat:'Vertebra lumbalis IV', f:'umurtqa-l4'},
  {id:'umurtqa-l5', nom:'V bel umurtqasi', lat:'Vertebra lumbalis V', f:'umurtqa-l5'},
  {id:'dumgaza', nom:'Dumg‘aza suyagi', lat:'Os sacrum', f:'dumgaza'},
  {id:'dum', nom:'Dum suyagi', lat:'Os coccygis', f:'dum'},
  {id:'qovurga-1', nom:'I qovurg‘a jufti', lat:'Costa I', f:'qovurga-1'},
  {id:'qovurga-2', nom:'II qovurg‘a jufti', lat:'Costa II', f:'qovurga-2'},
  {id:'qovurga-3', nom:'III qovurg‘a jufti', lat:'Costa III', f:'qovurga-3'},
  {id:'qovurga-4', nom:'IV qovurg‘a jufti', lat:'Costa IV', f:'qovurga-4'},
  {id:'qovurga-5', nom:'V qovurg‘a jufti', lat:'Costa V', f:'qovurga-5'},
  {id:'qovurga-6', nom:'VI qovurg‘a jufti', lat:'Costa VI', f:'qovurga-6'},
  {id:'qovurga-7', nom:'VII qovurg‘a jufti', lat:'Costa VII', f:'qovurga-7'},
  {id:'qovurga-8', nom:'VIII qovurg‘a jufti', lat:'Costa VIII', f:'qovurga-8'},
  {id:'qovurga-9', nom:'IX qovurg‘a jufti', lat:'Costa IX', f:'qovurga-9'},
  {id:'qovurga-10', nom:'X qovurg‘a jufti', lat:'Costa X', f:'qovurga-10'},
  {id:'qovurga-11', nom:'XI qovurg‘a jufti', lat:'Costa XI', f:'qovurga-11'},
  {id:'qovurga-12', nom:'XII qovurg‘a jufti', lat:'Costa XII', f:'qovurga-12'},
  {id:'tosh', nom:'To‘sh suyagi', lat:'Sternum', f:'tosh'},
  {id:'omrov', nom:'O‘mrov suyagi', lat:'Clavicula', f:'omrov', test:'kurak-omrov'},
  {id:'kurak', nom:'Kurak suyagi', lat:'Scapula', f:'kurak'},
  {id:'yelka', nom:'Yelka suyagi', lat:'Humerus', f:'yelka', test:'humerus'},
  {id:'tirsak', nom:'Tirsak suyagi', lat:'Ulna', f:'tirsak', test:'bilak-panja'},
  {id:'bilak', nom:'Bilak suyagi', lat:'Radius', f:'bilak'},
  {id:'kaft', nom:'Kaft sohasi suyaklari (umumiy)', lat:'Ossa manus', f:'kaft'},
  {id:'q-qayiqsimon', nom:'Qayiqsimon suyak', lat:'Os scaphoideum', f:'q-qayiqsimon'},
  {id:'q-yarimoysimon', nom:'Yarimoysimon suyak', lat:'Os lunatum', f:'q-yarimoysimon'},
  {id:'q-uchqirrali', nom:'Uch qirrali suyak', lat:'Os triquetrum', f:'q-uchqirrali'},
  {id:'q-noxatsimon', nom:'No‘xatsimon suyak', lat:'Os pisiforme', f:'q-noxatsimon'},
  {id:'q-katta-kopqirrali', nom:'Katta ko‘p qirrali suyak', lat:'Os trapezium', f:'q-katta-kopqirrali'},
  {id:'q-kichik-kopqirrali', nom:'Kichik ko‘p qirrali suyak', lat:'Os trapezoideum', f:'q-kichik-kopqirrali'},
  {id:'q-boshchali', nom:'Boshchali suyak', lat:'Os capitatum', f:'q-boshchali'},
  {id:'q-ilmoqli', nom:'Ilmoqli suyak', lat:'Os hamatum', f:'q-ilmoqli'},
  {id:'metakarp-1', nom:'I kaft suyagi — Bosh barmoq', lat:'Os metacarpale I', f:'metakarp-1'},
  {id:'metakarp-2', nom:'II kaft suyagi — Ko‘rsatkich barmoq', lat:'Os metacarpale II', f:'metakarp-2'},
  {id:'metakarp-3', nom:'III kaft suyagi — O‘rta barmoq', lat:'Os metacarpale III', f:'metakarp-3'},
  {id:'metakarp-4', nom:'IV kaft suyagi — Nomsiz barmoq', lat:'Os metacarpale IV', f:'metakarp-4'},
  {id:'metakarp-5', nom:'V kaft suyagi — Jimjiloq', lat:'Os metacarpale V', f:'metakarp-5'},
  {id:'q-falanga-1-prox', nom:'Bosh barmoqning proksimal falangasi', lat:'Phalanx proximalis pollicis', f:'q-falanga-1-prox'},
  {id:'q-falanga-1-dist', nom:'Bosh barmoqning distal falangasi', lat:'Phalanx distalis pollicis', f:'q-falanga-1-dist'},
  {id:'q-falanga-2-prox', nom:'Ko‘rsatkich barmoqning proksimal falangasi', lat:'Phalanx proximalis digiti indicis', f:'q-falanga-2-prox'},
  {id:'q-falanga-2-orta', nom:'Ko‘rsatkich barmoqning o‘rta falangasi', lat:'Phalanx media digiti indicis', f:'q-falanga-2-orta'},
  {id:'q-falanga-2-dist', nom:'Ko‘rsatkich barmoqning distal falangasi', lat:'Phalanx distalis digiti indicis', f:'q-falanga-2-dist'},
  {id:'q-falanga-3-prox', nom:'O‘rta barmoqning proksimal falangasi', lat:'Phalanx proximalis digiti medii', f:'q-falanga-3-prox'},
  {id:'q-falanga-3-orta', nom:'O‘rta barmoqning o‘rta falangasi', lat:'Phalanx media digiti medii', f:'q-falanga-3-orta'},
  {id:'q-falanga-3-dist', nom:'O‘rta barmoqning distal falangasi', lat:'Phalanx distalis digiti medii', f:'q-falanga-3-dist'},
  {id:'q-falanga-4-prox', nom:'Nomsiz barmoqning proksimal falangasi', lat:'Phalanx proximalis digiti annularis', f:'q-falanga-4-prox'},
  {id:'q-falanga-4-orta', nom:'Nomsiz barmoqning o‘rta falangasi', lat:'Phalanx media digiti annularis', f:'q-falanga-4-orta'},
  {id:'q-falanga-4-dist', nom:'Nomsiz barmoqning distal falangasi', lat:'Phalanx distalis digiti annularis', f:'q-falanga-4-dist'},
  {id:'q-falanga-5-prox', nom:'Jimjiloqning proksimal falangasi', lat:'Phalanx proximalis digiti minimi', f:'q-falanga-5-prox'},
  {id:'q-falanga-5-orta', nom:'Jimjiloqning o‘rta falangasi', lat:'Phalanx media digiti minimi', f:'q-falanga-5-orta'},
  {id:'q-falanga-5-dist', nom:'Jimjiloqning distal falangasi', lat:'Phalanx distalis digiti minimi', f:'q-falanga-5-dist'},
  {id:'chanoq', nom:'Chanoq suyagi', lat:'Os coxae', f:'chanoq'},
  {id:'yonbosh', nom:'Yonbosh suyagi', lat:'Os ilium', f:'yonbosh'},
  {id:'otirgich', nom:'O‘tirg‘ich suyagi', lat:'Os ischii', f:'otirgich'},
  {id:'qov', nom:'Qov suyagi', lat:'Os pubis', f:'qov'},
  {id:'son', nom:'Son suyagi', lat:'Femur', f:'son'},
  {id:'tizza-qopqogi', nom:'Tizza qopqog‘i', lat:'Patella', f:'tizza-qopqogi'},
  {id:'katta-boldir', nom:'Katta boldir suyagi', lat:'Tibia', f:'katta-boldir'},
  {id:'kichik-boldir', nom:'Kichik boldir suyagi', lat:'Fibula', f:'kichik-boldir'},
  {id:'oshiq', nom:'Oshiq suyagi', lat:'Talus', f:'oshiq'},
  {id:'tovon', nom:'Tovon suyagi', lat:'Calcaneus', f:'tovon'},
  {id:'qayiqsimon', nom:'Qayiqsimon suyak', lat:'Os naviculare', f:'qayiqsimon'},
  {id:'kubsimon', nom:'Kubsimon suyak', lat:'Os cuboideum', f:'kubsimon'},
  {id:'ponasimon-medial', nom:'Medial ponasimon suyak', lat:'Os cuneiforme mediale', f:'ponasimon-medial'},
  {id:'ponasimon-oraliq', nom:'Oraliq ponasimon suyak', lat:'Os cuneiforme intermedium', f:'ponasimon-oraliq'},
  {id:'ponasimon-lateral', nom:'Lateral ponasimon suyak', lat:'Os cuneiforme laterale', f:'ponasimon-lateral'},
  {id:'metatars-1', nom:'I oyoq kafti suyagi', lat:'Os metatarsi I', f:'metatars-1'},
  {id:'metatars-2', nom:'II oyoq kafti suyagi', lat:'Os metatarsi II', f:'metatars-2'},
  {id:'metatars-3', nom:'III oyoq kafti suyagi', lat:'Os metatarsi III', f:'metatars-3'},
  {id:'metatars-4', nom:'IV oyoq kafti suyagi', lat:'Os metatarsi IV', f:'metatars-4'},
  {id:'metatars-5', nom:'V oyoq kafti suyagi', lat:'Os metatarsi V', f:'metatars-5'},
  {id:'falanga-1-prox', nom:'Bosh barmoqning proksimal falanga', lat:'Phalanx proximalis hallucis', f:'falanga-1-prox'},
  {id:'falanga-1-dist', nom:'Bosh barmoqning distal falanga', lat:'Phalanx distalis hallucis', f:'falanga-1-dist'},
  {id:'falanga-2-prox', nom:'Ikkinchi barmoqning proksimal falanga', lat:'Phalanx proximalis digiti II pedis', f:'falanga-2-prox'},
  {id:'falanga-2-orta', nom:'Ikkinchi barmoqning o‘rta falanga', lat:'Phalanx media digiti II pedis', f:'falanga-2-orta'},
  {id:'falanga-2-dist', nom:'Ikkinchi barmoqning distal falanga', lat:'Phalanx distalis digiti II pedis', f:'falanga-2-dist'},
  {id:'falanga-3-prox', nom:'Uchinchi barmoqning proksimal falanga', lat:'Phalanx proximalis digiti III pedis', f:'falanga-3-prox'},
  {id:'falanga-3-orta', nom:'Uchinchi barmoqning o‘rta falanga', lat:'Phalanx media digiti III pedis', f:'falanga-3-orta'},
  {id:'falanga-3-dist', nom:'Uchinchi barmoqning distal falanga', lat:'Phalanx distalis digiti III pedis', f:'falanga-3-dist'},
  {id:'falanga-4-prox', nom:'To‘rtinchi barmoqning proksimal falanga', lat:'Phalanx proximalis digiti IV pedis', f:'falanga-4-prox'},
  {id:'falanga-4-orta', nom:'To‘rtinchi barmoqning o‘rta falanga', lat:'Phalanx media digiti IV pedis', f:'falanga-4-orta'},
  {id:'falanga-4-dist', nom:'To‘rtinchi barmoqning distal falanga', lat:'Phalanx distalis digiti IV pedis', f:'falanga-4-dist'},
  {id:'falanga-5-prox', nom:'Beshinchi barmoqning proksimal falanga', lat:'Phalanx proximalis digiti V pedis', f:'falanga-5-prox'},
  {id:'falanga-5-orta', nom:'Beshinchi barmoqning o‘rta falanga', lat:'Phalanx media digiti V pedis', f:'falanga-5-orta'},
  {id:'falanga-5-dist', nom:'Beshinchi barmoqning distal falanga', lat:'Phalanx distalis digiti V pedis', f:'falanga-5-dist'},
  {id:'kalla', nom:'Butun kalla suyagi', lat:'Cranium', f:'kalla'},
  {id:'peshona', nom:'Peshona suyagi', lat:'Os frontale', f:'peshona'},
  {id:'tepa', nom:'Tepa suyagi', lat:'Os parietale', f:'tepa'},
  {id:'ensa', nom:'Ensa suyagi', lat:'Os occipitale', f:'ensa'},
  {id:'chakka', nom:'Chakka suyagi', lat:'Os temporale', f:'chakka'},
  {id:'ponasimon', nom:'Ponasimon suyak', lat:'Os sphenoidale', f:'ponasimon'},
  {id:'galvirsimon', nom:'G‘alvirsimon suyak', lat:'Os ethmoidale', f:'galvirsimon'},
  {id:'yuqori-jag', nom:'Yuqori jag‘ suyagi', lat:'Maxilla', f:'yuqori-jag'},
  {id:'pastki-jag', nom:'Pastki jag‘ suyagi', lat:'Mandibula', f:'pastki-jag'},
  {id:'yonoq', nom:'Yonoq suyagi', lat:'Os zygomaticum', f:'yonoq'},
  {id:'tanglay', nom:'Tanglay suyagi', lat:'Os palatinum', f:'tanglay'},
  {id:'burun-suyagi', nom:'Burun suyagi', lat:'Os nasale', f:'burun-suyagi'},
  {id:'koz-yosh', nom:'Ko‘z yosh suyagi', lat:'Os lacrimale', f:'koz-yosh'},
  {id:'chiganoq', nom:'Pastki burun chig‘anog‘i', lat:'Concha nasalis inferior', f:'chiganoq'},
  {id:'dimog', nom:'Dimog‘ suyagi', lat:'Vomer', f:'dimog'},
  {id:'bolgacha', nom:'Bolg‘acha', lat:'Malleus', f:'bolgacha'},
  {id:'sandoncha', nom:'Sandoncha', lat:'Incus', f:'sandoncha'},
  {id:'uzangi', nom:'Uzangi', lat:'Stapes', f:'uzangi'},
  {id:'til-osti', nom:'Til osti suyagi', lat:'Os hyoideum', f:'til-osti'},
  {id:'yuz', nom:'Yuz qism suyaklari', lat:'Ossa faciei', f:'yuz'},
  {id:'orbita', nom:'Ko‘z kosasi', lat:'Orbita', f:'orbita'},
  {id:'burun', nom:'Burun bo‘shlig‘i', lat:'Cavitas nasi', f:'burun'},
 ]},
 { id:'artro', ico:'🔗', nom:'Artrologiya', lat:'Arthrologia', izoh:'Suyaklar birikmasi', rang:'#7bd389', mavzular:[
  {id:'birikma-turlari', nom:'Suyak birikmalari turlari', lat:'Juncturae ossium'},
  {id:'umurtqa-birikma', nom:'Umurtqalar birikmasi', lat:'Articulationes columnae vertebralis'},
  {id:'chakka-jag-bogimi', nom:'Chakka-pastki jag‘ bo‘g‘imi', lat:'Art. temporomandibularis'},
  {id:'qol-bogimlari', nom:'Qo‘l bo‘g‘imlari', lat:'Articulationes membri superioris'},
  {id:'oyoq-bogimlari', nom:'Oyoq bo‘g‘imlari', lat:'Articulationes membri inferioris'},
 ]},
 { id:'mio', ico:'💪', nom:'Miologiya', lat:'Myologia', izoh:'Muskullar', rang:'#ef6f6c', mavzular:[
  {id:'bosh-muskul', nom:'Bosh muskullari', lat:'Musculi capitis'},
  {id:'boyin-muskul', nom:'Bo‘yin muskullari', lat:'Musculi colli'},
  {id:'gavda-muskul', nom:'Ko‘krak, qorin va orqa muskullari', lat:'Musculi trunci'},
  {id:'qol-muskul', nom:'Qo‘l muskullari', lat:'Musculi membri superioris'},
  {id:'oyoq-muskul', nom:'Oyoq muskullari', lat:'Musculi membri inferioris'},
 ]},
 { id:'splanx', ico:'🫁', nom:'Splanxnologiya', lat:'Splanchnologia', izoh:'Ichki a’zolar', rang:'#f49cbb', mavzular:[
  {id:'ogiz', nom:'Og‘iz bo‘shlig‘i va til', lat:'Cavitas oris, lingua'},
  {id:'ovqat-hazm', nom:'Ovqat hazm qilish tizimi', lat:'Systema digestorium'},
  {id:'jigar', nom:'Jigar va me’da osti bezi', lat:'Hepar et pancreas'},
  {id:'nafas', nom:'Nafas olish tizimi', lat:'Systema respiratorium'},
  {id:'siydik', nom:'Siydik ayirish tizimi', lat:'Systema urinarium'},
  {id:'jinsiy', nom:'Jinsiy a’zolar', lat:'Systema genitale'},
 ]},
 { id:'angio', ico:'❤️', nom:'Angiologiya', lat:'Angiologia', izoh:'Yurak va qon tomirlar', rang:'#e63946', mavzular:[
  {id:'yurak', nom:'Yurak', lat:'Cor'},
  {id:'aorta', nom:'Aorta va uning tarmoqlari', lat:'Aorta'},
  {id:'venalar', nom:'Venalar tizimi', lat:'Systema venosum'},
  {id:'limfa', nom:'Limfa tizimi', lat:'Systema lymphoideum'},
 ]},
 { id:'nevro', ico:'🧠', nom:'Nevrologiya', lat:'Neurologia', izoh:'Nerv tizimi', rang:'#9b8cff', mavzular:[
  {id:'orqa-miya', nom:'Orqa miya', lat:'Medulla spinalis'},
  {id:'uzunchoq-miya', nom:'Uzunchoq miya', lat:'Medulla oblongata'},
  {id:'miyacha', nom:'Miyacha va ko‘prik', lat:'Cerebellum et pons'},
  {id:'katta-miya', nom:'Katta yarim sharlar', lat:'Hemispheria cerebri'},
  {id:'uchlik-nerv', nom:'Uch shoxli nerv', lat:'N. trigeminus (V)', f:'uchlik-nerv'},
  {id:'kalla-nervlari', nom:'Kalla nervlari (I–XII)', lat:'Nervi craniales'},
  {id:'orqa-miya-nervlari', nom:'Orqa miya nervlari', lat:'Nervi spinales'},
 ]},
 { id:'sezgi', ico:'👁️', nom:'Sezgi a’zolari', lat:'Organa sensuum', izoh:'Ko‘rish, eshitish, hid, ta’m', rang:'#4fd1c5', mavzular:[
  {id:'koz', nom:'Ko‘rish a’zosi', lat:'Organum visus'},
  {id:'quloq', nom:'Eshitish va muvozanat a’zosi', lat:'Organum vestibulocochleare'},
  {id:'teri', nom:'Teri', lat:'Integumentum commune'},
 ]},
 { id:'endo', ico:'🧬', nom:'Endokrin tizim', lat:'Glandulae endocrinae', izoh:'Ichki sekretsiya bezlari', rang:'#ffa94d', mavzular:[
  {id:'qalqonsimon', nom:'Qalqonsimon bez', lat:'Glandula thyroidea'},
  {id:'buyrak-usti', nom:'Buyrak usti bezi', lat:'Glandula suprarenalis'},
  {id:'gipofiz', nom:'Gipofiz va epifiz', lat:'Hypophysis et epiphysis'},
 ]},
];

const ATAMALAR = [
 ['Foramen magnum','Katta teshik — ensa suyagida, uzunchoq miya o‘tadi'],
 ['Sella turcica','Turk egari — ponasimon suyak tanasida, gipofiz joylashadi'],
 ['Processus mastoideus','So‘rg‘ichsimon o‘simta — chakka suyagida'],
 ['Lamina cribrosa','G‘alvirsimon plastinka — hid nervi tolalari o‘tadi'],
 ['Sinus maxillaris','Gaymor bo‘shlig‘i — yuqori jag‘ tanasida'],
 ['Canalis opticus','Ko‘ruv kanali — ko‘ruv nervi va ko‘z arteriyasi o‘tadi'],
 ['Fossa pterygopalatina','Qanot-tanglay chuqurchasi — yuqori jag‘ nervi tarmoqlanadi'],
 ['Ganglion trigeminale','Uch shoxli nerv tuguni — chakka piramidasi cho‘qqisida'],
];


// Osteologiya ichidagi guruhlar (darslar ro‘yxatida yig‘iladigan bo‘limlar).
const GURUHLAR = [
 {
  "ico": "🦴",
  "nom": "Umurtqa pog‘onasi",
  "lat": "Columna vertebralis",
  "qism": [
   {
    "nom": "Bo‘yin umurtqalari",
    "ids": [
     "boyin-umurtqalari",
     "umurtqa-c1",
     "umurtqa-c2",
     "umurtqa-c3",
     "umurtqa-c4",
     "umurtqa-c5",
     "umurtqa-c6",
     "umurtqa-c7"
    ]
   },
   {
    "nom": "Ko‘krak umurtqalari",
    "ids": [
     "kokrak-umurtqalari",
     "umurtqa-t1",
     "umurtqa-t2",
     "umurtqa-t3",
     "umurtqa-t4",
     "umurtqa-t5",
     "umurtqa-t6",
     "umurtqa-t7",
     "umurtqa-t8",
     "umurtqa-t9",
     "umurtqa-t10",
     "umurtqa-t11",
     "umurtqa-t12"
    ]
   },
   {
    "nom": "Bel umurtqalari",
    "ids": [
     "bel-umurtqalari",
     "umurtqa-l1",
     "umurtqa-l2",
     "umurtqa-l3",
     "umurtqa-l4",
     "umurtqa-l5"
    ]
   },
   {
    "nom": "Dumg‘aza va dum suyagi",
    "ids": [
     "dumgaza",
     "dum"
    ]
   }
  ]
 },
 {
  "ico": "🫁",
  "nom": "Ko‘krak qafasi",
  "lat": "Thorax",
  "qism": [
   {
    "nom": "Qovurg‘alar",
    "ids": [
     "qovurga-1",
     "qovurga-2",
     "qovurga-3",
     "qovurga-4",
     "qovurga-5",
     "qovurga-6",
     "qovurga-7",
     "qovurga-8",
     "qovurga-9",
     "qovurga-10",
     "qovurga-11",
     "qovurga-12"
    ]
   },
   {
    "nom": "To‘sh suyagi",
    "ids": [
     "tosh"
    ]
   }
  ]
 },
 {
  "ico": "💪",
  "nom": "Qo‘l suyaklari",
  "lat": "Ossa membri superioris",
  "qism": [
   {
    "nom": "Yelka kamari",
    "ids": [
     "omrov",
     "kurak"
    ]
   },
   {
    "nom": "Yelka va bilak",
    "ids": [
     "yelka",
     "tirsak",
     "bilak"
    ]
   },
   {
    "nom": "Qo‘l panjasi suyaklari",
    "ids": [
     "kaft",
     "q-qayiqsimon",
     "q-yarimoysimon",
     "q-uchqirrali",
     "q-noxatsimon",
     "q-katta-kopqirrali",
     "q-kichik-kopqirrali",
     "q-boshchali",
     "q-ilmoqli",
     "metakarp-1",
     "metakarp-2",
     "metakarp-3",
     "metakarp-4",
     "metakarp-5",
     "q-falanga-1-prox",
     "q-falanga-1-dist",
     "q-falanga-2-prox",
     "q-falanga-2-orta",
     "q-falanga-2-dist",
     "q-falanga-3-prox",
     "q-falanga-3-orta",
     "q-falanga-3-dist",
     "q-falanga-4-prox",
     "q-falanga-4-orta",
     "q-falanga-4-dist",
     "q-falanga-5-prox",
     "q-falanga-5-orta",
     "q-falanga-5-dist"
    ]
   }
  ]
 },
 {
  "ico": "🦵",
  "nom": "Oyoq suyaklari",
  "lat": "Ossa membri inferioris",
  "qism": [
   {
    "nom": "Chanoq kamari",
    "ids": [
     "chanoq",
     "yonbosh",
     "otirgich",
     "qov"
    ]
   },
   {
    "nom": "Son va boldir",
    "ids": [
     "son",
     "tizza-qopqogi",
     "katta-boldir",
     "kichik-boldir"
    ]
   },
   {
    "nom": "Oyoq panjasi suyaklari",
    "ids": [
     "oshiq",
     "tovon",
     "qayiqsimon",
     "kubsimon",
     "ponasimon-medial",
     "ponasimon-oraliq",
     "ponasimon-lateral",
     "metatars-1",
     "metatars-2",
     "metatars-3",
     "metatars-4",
     "metatars-5",
     "falanga-1-prox",
     "falanga-1-dist",
     "falanga-2-prox",
     "falanga-2-orta",
     "falanga-2-dist",
     "falanga-3-prox",
     "falanga-3-orta",
     "falanga-3-dist",
     "falanga-4-prox",
     "falanga-4-orta",
     "falanga-4-dist",
     "falanga-5-prox",
     "falanga-5-orta",
     "falanga-5-dist"
    ]
   }
  ]
 },
 {
  "ico": "💀",
  "nom": "Kalla suyaklari",
  "lat": "Cranium",
  "qism": [
   {
    "nom": "Umumiy",
    "ids": [
     "kalla",
     "yuz",
     "orbita",
     "burun"
    ]
   },
   {
    "nom": "Miya qismi suyaklari",
    "ids": [
     "peshona",
     "tepa",
     "ensa",
     "chakka",
     "ponasimon",
     "galvirsimon"
    ]
   },
   {
    "nom": "Yuz qismi suyaklari",
    "ids": [
     "yuqori-jag",
     "pastki-jag",
     "yonoq",
     "tanglay",
     "burun-suyagi",
     "koz-yosh",
     "chiganoq",
     "dimog",
     "til-osti"
    ]
   },
   {
    "nom": "Eshitish suyakchalari",
    "ids": [
     "bolgacha",
     "sandoncha",
     "uzangi"
    ]
   }
  ]
 }
];

function barchaMavzular(){ return BOLIMLAR.flatMap(b=>b.mavzular.map(m=>({...m,bolim:b}))); }

// Instagram videolari (video/<fayl>.mp4, vertikal 9:16). mavzu — data'dagi mavzu id si.
const VIDEOLAR = [
 {f:'reel01', mavzu:'suyak-umumiy', nom:'Chaqaloqda nechta suyak bor?', tur:'Qiziqarli'},
 {f:'reel02', mavzu:'tekislik', nom:'Anatomiyaning 3 ta tekisligi', tur:'Nazariya'},
 {f:'reel03', mavzu:'tekislik', nom:'Medial, lateral, proksimal, distal', tur:'Nazariya'},
 {f:'reel04', mavzu:'peshona', nom:'Peshona suyagi 3D’da', tur:'3D'},
 {f:'reel05', mavzu:'umurtqa-c1', nom:'Umurtqa pog‘onasi 3D’da: 33 ta umurtqa', tur:'3D'},
 {f:'reel06', mavzu:'umurtqa-c1', nom:'Umurtqa 3D’da: 7 qism', tur:'3D'},
 {f:'reel07', mavzu:'umurtqa-c1', nom:'Atlas (C1) 3D’da', tur:'3D'},
 {f:'reel08', mavzu:'umurtqa-c2', nom:'Axis (C2) — boshni burish o‘qi', tur:'3D'},
 {f:'reel09', mavzu:'umurtqa-c3', nom:'Bo‘yin umurtqasi (C3–C7) 3D’da', tur:'3D'},
 {f:'reel10', mavzu:'umurtqa-t1', nom:'Ko‘krak umurtqalari 3D’da', tur:'3D'},
 {f:'reel11', mavzu:'umurtqa-l1', nom:'Bel umurtqalari 3D’da', tur:'3D'},
 {f:'reel12', mavzu:'dumgaza', nom:'Dumg‘aza suyagi 3D’da', tur:'3D'},
 {f:'theory01', mavzu:'umurtqa-c1', nom:'Bo‘yin umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory02', mavzu:'umurtqa-c1', nom:'Ko‘krak umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory03', mavzu:'umurtqa-c1', nom:'Bel umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory04', mavzu:'umurtqa-c1', nom:'Dumg‘aza suyagi — konspekt', tur:'Konspekt'},
 {f:'compare01', mavzu:'umurtqa-c1', nom:'Bo‘yin vs ko‘krak umurtqasi', tur:'Taqqoslash'},
 {f:'compare02', mavzu:'umurtqa-c1', nom:'Ko‘krak vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'compare03', mavzu:'umurtqa-c1', nom:'Bel umurtqasi vs dumg‘aza', tur:'Taqqoslash'},
 {f:'compare04', mavzu:'umurtqa-c1', nom:'Bo‘yin vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'quiz01', mavzu:'umurtqa-c1', nom:'TEST: Bo‘yin umurtqalari', tur:'Test'},
 {f:'quiz02', mavzu:'umurtqa-c1', nom:'TEST: Ko‘krak umurtqalari', tur:'Test'},
 {f:'quiz03', mavzu:'umurtqa-c1', nom:'TEST: Bel umurtqalari', tur:'Test'},
 {f:'quiz04', mavzu:'umurtqa-c1', nom:'TEST: Dumg‘aza suyagi', tur:'Test'},
 {f:'guess01', mavzu:'umurtqa-c1', nom:'Bu qaysi suyak? 5 soniyada toping', tur:'Test'},
];
function mavzuVideolari(id){ return VIDEOLAR.filter(v=>v.mavzu===id); }
