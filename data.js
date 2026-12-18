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
  {id:'umurtqa-umumiy', nom:'Umurtqa pog‘onasi (umumiy)', lat:'Columna vertebralis', f:'umurtqa-umumiy'},
  {id:'atlas', nom:'I bo‘yin umurtqasi — Atlas', lat:'Atlas', f:'atlas'},
  {id:'axis', nom:'II bo‘yin umurtqasi — Axis', lat:'Axis', f:'axis'},
  {id:'boyin-3-6', nom:'III–VI bo‘yin umurtqalari', lat:'Vertebrae cervicales III–VI', f:'boyin-3-6'},
  {id:'boyin-7', nom:'VII bo‘yin umurtqasi', lat:'Vertebra prominens', f:'boyin-7'},
  {id:'boyin-umurtqalari', nom:'Bo‘yin umurtqalari C1–C7 (umumiy)', lat:'Vertebrae cervicales', f:'boyin-umurtqalari', test:'umurtqa'},
  {id:'kokrak-umurtqalari', nom:'Ko‘krak umurtqalari T1–T12 (umumiy)', lat:'Vertebrae thoracicae', f:'kokrak-umurtqalari'},
  {id:'bel-umurtqalari', nom:'Bel umurtqalari L1–L5 (umumiy)', lat:'Vertebrae lumbales', f:'bel-umurtqalari'},
  {id:'dumgaza', nom:'Dumg‘aza suyagi', lat:'Os sacrum', f:'dumgaza'},
  {id:'dum', nom:'Dum suyagi', lat:'Os coccygis', f:'dum'},
  {id:'qovurgalar', nom:'Qovurg‘alar I–XII (umumiy)', lat:'Costae', f:'qovurgalar'},
  {id:'tosh', nom:'To‘sh suyagi', lat:'Sternum', f:'tosh'},
  {id:'qol-umumiy', nom:'Qo‘l suyaklari (umumiy)', lat:'Ossa membri superioris', f:'qol-umumiy'},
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
  {id:'q-falangalar', nom:'Qo‘l barmoqlari falangalari (umumiy)', lat:'Phalanges manus', f:'q-falangalar'},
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
  {id:'oyoq-umumiy', nom:'Oyoq suyaklari (umumiy)', lat:'Ossa membri inferioris', f:'oyoq-umumiy'},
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
  {id:'oyoq-kaft', nom:'Oyoq kafti suyaklari (umumiy)', lat:'Ossa metatarsi', f:'oyoq-kaft'},
  {id:'metatars-1', nom:'I oyoq kafti suyagi', lat:'Os metatarsi I', f:'metatars-1'},
  {id:'metatars-2', nom:'II oyoq kafti suyagi', lat:'Os metatarsi II', f:'metatars-2'},
  {id:'metatars-3', nom:'III oyoq kafti suyagi', lat:'Os metatarsi III', f:'metatars-3'},
  {id:'metatars-4', nom:'IV oyoq kafti suyagi', lat:'Os metatarsi IV', f:'metatars-4'},
  {id:'metatars-5', nom:'V oyoq kafti suyagi', lat:'Os metatarsi V', f:'metatars-5'},
  {id:'oyoq-falangalar', nom:'Oyoq barmoqlari falangalari (umumiy)', lat:'Phalanges pedis', f:'oyoq-falangalar'},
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
  {id:'birlashuvlar', nom:'Birlashuvlar jadvali (umumiy)', lat:'Juncturae ossium', f:'birlashuvlar'},
  {id:'birikma-turlari', nom:'Suyak birikmalari turlari', lat:'Juncturae ossium'},
  {id:'kalla-birlashuvlari', nom:'Kalla birlashuvlari', lat:'Juncturae cranii', f:'kalla-birlashuvlari'},
  {id:'umurtqa-birikma', nom:'Umurtqa pog‘onasi birlashuvlari', lat:'Articulationes columnae vertebralis', f:'umurtqa-birikma'},
  {id:'kokrak-qafasi-birlashuvlari', nom:'Ko‘krak qafasi birlashuvlari', lat:'Juncturae thoracis', f:'kokrak-qafasi-birlashuvlari'},
  {id:'chakka-jag-bogimi', nom:'Chakka-pastki jag‘ bo‘g‘imi', lat:'Art. temporomandibularis', f:'chakka-jag-bogimi'},
  {id:'qol-bogimlari', nom:'Qo‘l bo‘g‘imlari', lat:'Articulationes membri superioris', f:'qol-bogimlari'},
  {id:'oyoq-bogimlari', nom:'Oyoq bo‘g‘imlari', lat:'Articulationes membri inferioris', f:'oyoq-bogimlari'},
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
     "umurtqa-umumiy",
     "boyin-umurtqalari",
     "atlas",
     "axis",
     "boyin-3-6",
     "boyin-7"
    ]
   },
   {
    "nom": "Ko‘krak umurtqalari",
    "ids": [
     "kokrak-umurtqalari"
    ]
   },
   {
    "nom": "Bel umurtqalari",
    "ids": [
     "bel-umurtqalari"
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
     "qovurgalar"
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
     "qol-umumiy",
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
     "q-falangalar",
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
     "oyoq-umumiy",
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
     "oyoq-kaft",
     "metatars-1",
     "metatars-2",
     "metatars-3",
     "metatars-4",
     "metatars-5",
     "oyoq-falangalar",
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
 {f:'reel05', mavzu:'boyin-umurtqalari', nom:'Umurtqa pog‘onasi 3D’da: 33 ta umurtqa', tur:'3D'},
 {f:'reel06', mavzu:'boyin-umurtqalari', nom:'Umurtqa 3D’da: 7 qism', tur:'3D'},
 {f:'reel07', mavzu:'boyin-umurtqalari', nom:'Atlas (C1) 3D’da', tur:'3D'},
 {f:'reel08', mavzu:'boyin-umurtqalari', nom:'Axis (C2) — boshni burish o‘qi', tur:'3D'},
 {f:'reel09', mavzu:'boyin-umurtqalari', nom:'Bo‘yin umurtqasi (C3–C7) 3D’da', tur:'3D'},
 {f:'reel10', mavzu:'kokrak-umurtqalari', nom:'Ko‘krak umurtqalari 3D’da', tur:'3D'},
 {f:'reel11', mavzu:'bel-umurtqalari', nom:'Bel umurtqalari 3D’da', tur:'3D'},
 {f:'reel12', mavzu:'dumgaza', nom:'Dumg‘aza suyagi 3D’da', tur:'3D'},
 {f:'theory01', mavzu:'boyin-umurtqalari', nom:'Bo‘yin umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory02', mavzu:'boyin-umurtqalari', nom:'Ko‘krak umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory03', mavzu:'boyin-umurtqalari', nom:'Bel umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory04', mavzu:'boyin-umurtqalari', nom:'Dumg‘aza suyagi — konspekt', tur:'Konspekt'},
 {f:'compare01', mavzu:'boyin-umurtqalari', nom:'Bo‘yin vs ko‘krak umurtqasi', tur:'Taqqoslash'},
 {f:'compare02', mavzu:'boyin-umurtqalari', nom:'Ko‘krak vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'compare03', mavzu:'boyin-umurtqalari', nom:'Bel umurtqasi vs dumg‘aza', tur:'Taqqoslash'},
 {f:'compare04', mavzu:'boyin-umurtqalari', nom:'Bo‘yin vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'quiz01', mavzu:'boyin-umurtqalari', nom:'TEST: Bo‘yin umurtqalari', tur:'Test'},
 {f:'quiz02', mavzu:'boyin-umurtqalari', nom:'TEST: Ko‘krak umurtqalari', tur:'Test'},
 {f:'quiz03', mavzu:'boyin-umurtqalari', nom:'TEST: Bel umurtqalari', tur:'Test'},
 {f:'quiz04', mavzu:'boyin-umurtqalari', nom:'TEST: Dumg‘aza suyagi', tur:'Test'},
 {f:'guess01', mavzu:'boyin-umurtqalari', nom:'Bu qaysi suyak? 5 soniyada toping', tur:'Test'},
];
function mavzuVideolari(id){ return VIDEOLAR.filter(v=>v.mavzu===id); }
