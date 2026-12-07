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
  {id:'umurtqa', nom:'Umurtqa pog‘onasi', lat:'Columna vertebralis', f:'umurtqa', test:'umurtqa'},
  {id:'kokrak-qafasi', nom:'Ko‘krak qafasi', lat:'Thorax', f:'kokrak-qafasi'},
  {id:'kurak-omrov', nom:'Kurak va o‘mrov suyagi', lat:'Scapula et clavicula', f:'kurak-omrov', test:'kurak-omrov'},
  {id:'yelka', nom:'Yelka suyagi', lat:'Humerus', f:'yelka', test:'humerus'},
  {id:'bilak-panja', nom:'Bilak va panja suyaklari', lat:'Ossa antebrachii et manus', f:'bilak-panja', test:'bilak-panja'},
  {id:'chanoq', nom:'Chanoq suyagi', lat:'Os coxae', f:'chanoq'},
  {id:'oyoq', nom:'Oyoq suyaklari', lat:'Ossa membri inferioris', f:'oyoq'},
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

function barchaMavzular(){ return BOLIMLAR.flatMap(b=>b.mavzular.map(m=>({...m,bolim:b}))); }

// Instagram videolari (video/<fayl>.mp4, vertikal 9:16). mavzu — data'dagi mavzu id si.
const VIDEOLAR = [
 {f:'reel01', mavzu:'suyak-umumiy', nom:'Chaqaloqda nechta suyak bor?', tur:'Qiziqarli'},
 {f:'reel02', mavzu:'tekislik', nom:'Anatomiyaning 3 ta tekisligi', tur:'Nazariya'},
 {f:'reel03', mavzu:'tekislik', nom:'Medial, lateral, proksimal, distal', tur:'Nazariya'},
 {f:'reel04', mavzu:'peshona', nom:'Peshona suyagi 3D’da', tur:'3D'},
 {f:'reel05', mavzu:'umurtqa', nom:'Umurtqa pog‘onasi 3D’da: 33 ta umurtqa', tur:'3D'},
 {f:'reel06', mavzu:'umurtqa', nom:'Umurtqa 3D’da: 7 qism', tur:'3D'},
 {f:'reel07', mavzu:'umurtqa', nom:'Atlas (C1) 3D’da', tur:'3D'},
 {f:'reel08', mavzu:'umurtqa', nom:'Axis (C2) — boshni burish o‘qi', tur:'3D'},
 {f:'reel09', mavzu:'umurtqa', nom:'Bo‘yin umurtqasi (C3–C7) 3D’da', tur:'3D'},
 {f:'reel10', mavzu:'umurtqa', nom:'Ko‘krak umurtqalari 3D’da', tur:'3D'},
 {f:'reel11', mavzu:'umurtqa', nom:'Bel umurtqalari 3D’da', tur:'3D'},
 {f:'reel12', mavzu:'umurtqa', nom:'Dumg‘aza suyagi 3D’da', tur:'3D'},
 {f:'theory01', mavzu:'umurtqa', nom:'Bo‘yin umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory02', mavzu:'umurtqa', nom:'Ko‘krak umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory03', mavzu:'umurtqa', nom:'Bel umurtqalari — konspekt', tur:'Konspekt'},
 {f:'theory04', mavzu:'umurtqa', nom:'Dumg‘aza suyagi — konspekt', tur:'Konspekt'},
 {f:'compare01', mavzu:'umurtqa', nom:'Bo‘yin vs ko‘krak umurtqasi', tur:'Taqqoslash'},
 {f:'compare02', mavzu:'umurtqa', nom:'Ko‘krak vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'compare03', mavzu:'umurtqa', nom:'Bel umurtqasi vs dumg‘aza', tur:'Taqqoslash'},
 {f:'compare04', mavzu:'umurtqa', nom:'Bo‘yin vs bel umurtqasi', tur:'Taqqoslash'},
 {f:'quiz01', mavzu:'umurtqa', nom:'TEST: Bo‘yin umurtqalari', tur:'Test'},
 {f:'quiz02', mavzu:'umurtqa', nom:'TEST: Ko‘krak umurtqalari', tur:'Test'},
 {f:'quiz03', mavzu:'umurtqa', nom:'TEST: Bel umurtqalari', tur:'Test'},
 {f:'quiz04', mavzu:'umurtqa', nom:'TEST: Dumg‘aza suyagi', tur:'Test'},
 {f:'guess01', mavzu:'umurtqa', nom:'Bu qaysi suyak? 5 soniyada toping', tur:'Test'},
];
function mavzuVideolari(id){ return VIDEOLAR.filter(v=>v.mavzu===id); }
