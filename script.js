/* ═══════════════════════════════════════════
   BEREKET ET DÜNYASI — interactions + i18n
   Content source: t.me/Bereket_eet · t.me/BerekEt_Katalog
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));

  /* ─────────── 1. i18n ─────────── */
  const I18N = {

    /* ══════ O'ZBEKCHA ══════ */
    uz: {
      _title: "Bereket Et Dünyası — Halol go'sht, sut mahsulotlari va import oziq-ovqat marketi",
      skip: "Asosiy qismga o'tish",
      topHours: 'Har kuni 09:00 – 22:00',
      topAddr: 'Bayramtepe va Park Mavera, İstanbul',

      navHome: 'Bosh sahifa', navCats: 'Kategoriyalar', navCatalog: 'Mahsulotlar',
      navWhy: 'Nega biz', navStores: "Do'konlar", navContact: 'Aloqa', navOrder: 'Buyurtma berish',

      heroEyebrow: 'Sifatli mahsulot, ishonchli market',
      heroT1: 'Bereket Et', heroT2: 'Dünyası',
      heroLead: "O'zbekiston, MDH, Yevropa va Gruziyadan keltirilgan sevimli mahsulotlar. Halol go'sht mahsulotlari, 43 dan ortiq kategoriya — barchasi bitta manzilda.",
      pill1: 'Halol mahsulot', pill2: '43+ kategoriya', pill3: 'Yetkazib berish bor',
      heroBtn1: "Mahsulotlarni ko'rish", heroBtn2: 'Telegram bot orqali',
      st1: 'mahsulot kategoriyasi', st2: "do'kon — İstanbul", st3: 'kun ochiq',
      fA1: '100% Halol', fA2: "Ishonchli go'sht mahsulotlari",
      fB1: 'Har kuni yangi', fB2: '09:00 dan 22:00 gacha',
      fC1: 'kategoriya katalogda',

      catsTag: 'Kategoriyalar',
      catsH: 'Marketimizda nimalar bor?',
      catsSub: '43 kategoriya, minglab mahsulot — har biri Telegram katalogimizda rasm va narxi bilan.',
      catsBtn: "To'liq katalog",
      cat1H: "Go'sht va baliq",    cat1P: "Qazi, go'sht, tovuq va baliq mahsulotlari",
      cat2H: 'Sut mahsulotlari',   cat2P: "Qaymoq, tvorog, pishloq, sariyog'",
      cat3H: 'Non va shirinliklar',cat3P: 'Somsa, tort, pishiriq va zefir',
      cat4H: "O'zbekiston va MDH", cat4P: 'Yorma, asal, qurt, choy, tuzlama',
      cat5H: 'Yevropa va Gruziya', cat5P: 'Zaytun moyi, qahva, pishloq, shirinlik',
      cat6H: "Gazak va yong'oqlar",cat6P: "Yong'oq, pista, suxari, lapsha",

      cgTag: 'Mahsulotlar katalogi', cgH: 'Javonlarimizdan',
      cgSub: "Narxlar Telegram katalogimizdan olingan va yetkazuvga qarab yangilanadi. Savat tuzing — buyurtma formasiga o'zi tushadi.",
      fAll: 'Barchasi', fMeat: "Go'sht va baliq", fDairy: 'Sut mahsulotlari',
      fGrocery: 'Baqqol', fSweet: 'Shirinliklar', fDrink: 'Ichimliklar',

      bHelal: 'HALOL', bPop: 'OMMABOP', bNew: 'YANGI', bImp: 'IMPORT',
      bFresh: 'UYDA TAYYORLANGAN', bUz: "O'ZBEKISTON", bRu: 'ROSSIYA', bNat: 'TABIIY',
      bSharp: 'ACHCHIQ', bUa: 'UKRAINA', bGift: "SOVG'ABOP", bGe: 'GRUZIYA',

      gMeat: "Go'sht mahsulotlari", gFish: 'Baliq mahsulotlari', gDairy: 'Sut mahsulotlari',
      gGrocery: 'Baqqol', gSweet: 'Shirinliklar', gDrink: 'Ichimliklar',
      gHome: "Uy-ro'zg'or", gSnack: 'Gazaklar',
      rail1: "Go'sht va baliq", rail2: 'Sut mahsulotlari', rail3: 'Non, tort va shirinliklar',
      rail4: "O'zbekiston va MDH", rail5: 'Yevropa va Gruziya', rail6: "Gazak va yong'oqlar",
      railHint: 'Yonga suring', askPrice: "Narxi do'konda", u300: '₺/300 g',

      q1: 'Qazi',                      d1: 'Uy sharoitida tayyorlangan, vakuumli qadoqda.',
      q2: "Yosh novvos go'shti",       d2: "Har kuni yangi so'yiladi — yumshoq va shirali.",
      q3: 'Dudlangan tovuq',           d3: "Uy sharoitida dudlangan, yoqimli ta'mli tovuq.",
      q4: 'Krab tayoqchalari',         d4: 'Salatlar va turli taomlar uchun ajoyib tanlov.',
      q5: 'De Luxe shprot',            d5: 'Sifatli dudlangan shprot baliqlari, moyda.',
      q6: 'Selyodka 500 g',            d6: 'Mazali tuzlangan selyodka. 350 g qadoq — 300 ₺.',
      q7: 'Tabiiy qaymoq',             d7: 'Uy sharoitida tayyorlangan, har kuni yangisi.',
      q8: 'Tvorog',                    d8: 'Yumshoq, mayin, oqsilga boy. Mayizlisi ham bor.',
      q9: "Sariyog'",                  d9: 'Tabiiy qaymoqdan eritilgan, nonushta uchun.',
      q10: 'Qatlama somsa',            d10: 'Tosh pechda pishiriladi, har kuni peshindan keyin.',
      q11: 'Napoleon',                 d11: 'Nozik qatlamlar va qaymoqli krem — choy yoniga.',
      q12: 'Medovik',                  d12: 'Asalli qatlamlar va mayin krem.',
      q13: 'Spartak',                  d13: "Shokoladli qatlamlar, o'zgacha yoqimli ta'm.",
      q14: 'Sneakers torti',           d14: "Shokolad va yong'oq uyg'unligi.",
      q15: 'Maxroviy tort',            d15: 'Bayram dasturxoni uchun sifatli va mazali tort.',
      q16: 'Muraveynik',               d16: "Shirin, chiroyli ko'rinishli an'anaviy pishiriq.",
      q17: 'Fransuzki torti',          d17: 'Nozik krem qatlami va nafis bezak.',
      q18: 'Zefir (Jako)',             d18: 'Oq, pushti va shokoladli zefir — choy yoniga.',
      q19: 'Vafel trubochkalari',      d19: 'Ukrainadan keltirilgan yumshoq, qaymoqli trubochkalar.',
      q20: 'Pomidor va bodring tuzlamasi', d20: "Dasturxonga o'zgacha ta'm qo'shadigan tuzlamalar.",
      q21: 'Tuzlangan karam',          d21: "O'ziga xos ta'mli, yangi tuzlangan karam.",
      q22: 'Zaytun moyi 1 L',          d22: 'Birinchi nav, sovuq siqim. 5 litrligi ham bor.',
      q23: 'MAKFA grechkasi',          d23: 'Oltoy donlaridan — yirik, butun donali, tez pishadi.',
      q24: 'Natakhtari 1 L',           d24: "Tarxun va nok ta'mlarida, Gruziyadan keltirilgan.",
      q25: 'Osh tovoqlari va choynak', d25: 'Oʻzbekistondan keltirilgan tovoq, choynak va piyolalar.',
      q26: 'Pishloq «Shchedrye Pruzhany»', d26: "Belarusiyadan — mayin va mazali. 200 g — 270 ₺.",
      q27: 'Suzma',                   d27: 'Uy sharoitida tayyorlangan yangi suzma.',
      q28: 'Qurt — mega qadoq',       d28: "O'zbek qurti, katta qadoqda.",
      q29: "Yog'li patir",            d29: 'Tosh pechdan issiq chiqadi, har kuni yangi.',
      q30: 'MAHEEV mayonezi',         d30: '800 g — 400 ₺, 380 g — 250 ₺, 190 g — 140 ₺.',
      q31: '«Alyonka» shokoladi',     d31: 'Sutli shokolad, 75 g plitka.',
      q32: "Yong'oq",                 d32: "O'zbekistondan keltirilgan saralangan yong'oq.",
      q33: 'Pista',                   d33: 'Mazali va sifatli, yangi kelgan pistalar.',
      q34: 'Kirieshki suxarilari',    d34: "Turli ta'mlarda qarsildoq suxarilar.",
      q35: 'Buldak lapshasi',         d35: "Koreys achchiq lapshasi — 7 xil ta'm.",


      noRes: 'Bu kategoriyada mahsulot topilmadi.',
      moreP: "Bu — katalogning kichik qismi. To'liq ro'yxat 43 kategoriyada, har biri rasm va narxi bilan.",
      moreBtn: "To'liq katalogni ochish",

      whyTag: 'Nega BerekET?',
      whyH: "Uyingizdagi ta'm —<br>İstanbulning o'rtasida",
      whySub: "BerekET — muhojirlar uchun ochilgan do'kon. Bu yerda O'zbekiston, MDH, Yevropa va Gruziya mahsulotlari bir javonda turadi, go'sht bo'limi esa halol va ishonchli.",
      w1H: "Halol go'sht bo'limi", w1P: "Qo'y va novvos go'shti do'konimizda so'yiladi, vitrinaga saralab teriladi.",
      w2H: 'Uyda tayyorlangan mahsulotlar', w2P: "Tvorog, qaymoq, sariyog', xolodets va issiq patir — har kuni yangisi.",
      w3H: 'Ochiq narxlar', w3P: "Butun katalog narxlari bilan Telegramda ochiq turadi — kelishdan oldin ko'ring.",
      w4H: 'Muhojir birodarlarni qo’llab-quvvatlash', w4P: 'Javonlarimizda birodarlarimiz tayyorlagan pechenye va uy mahsulotlari ham bor.',
      pYears: 'kategoriya katalogda',
      pl1: "Halol go'sht va qazi", pl2: 'Haftalik import yetkazuv', pl3: 'Telegram bot orqali buyurtma',
      pl4: 'Manzilga yetkazib berish', pl5: "İstanbulda 2 ta do'kon",
      pBtn: 'Buyurtma berish',

      stTag: 'Qanday ishlaydi?', stH: 'Uch qadamda tayyor',
      s1H: 'Katalogdan tanlang', s1P: 'Telegram katalogimizda 43 kategoriya — har biri rasm va narxi bilan. Kerakligini yozib oling.',
      s2H: 'Buyurtmani yuboring', s2P: "Telegram bot, quyidagi forma yoki to'g'ridan-to'g'ri yozing — ro'yxatingizni qabul qilamiz.",
      s3H: 'Oling yoki yetkazamiz', s3P: "Do'kondan o'zingiz olib keting yoki manzilingizga yetkazib beramiz.",

      dTag: "Do'konlarimiz", dH: 'İstanbulda ikki manzil',
      dSub: 'Ikkala do’kon ham haftaning yetti kuni, ertalab 09:00 dan kechki 22:00 gacha ochiq.',
      store1S: "Asosiy do'kon · go'sht bo'limi", store1A: 'Bayramtepe, İstanbul',
      store2S: 'Başakşehir filiali', store2A: 'Park Mavera 1, Başakşehir, İstanbul',
      storeMap: 'Xaritada ochish →', storeCh: 'Filial kanaliga o’tish →',

      rTag: 'Kanalimizdan', rH: "Do'konda bugun nima bor?",
      n1K: "Go'sht bo'limi", n2K: 'Yangilik', n3K: "Sut bo'limi",
      r1: "“Bugun BerekEt'da qo'zi-qo'chqorlar yangi so'yildi. Halol, ishonchli va sifatli go'shtimizning mazasiga gap yo'q!”",
      r2: "“Endi qo'zi qovurg'asidan tayyorlangan somsalarimiz bor — tandir pechida pishirilgan, qarsillagan xamir va shirali go'sht.”",
      r3: '“Mayizli tvorog tayyorladik — kalsiy va oqsilga boy, mayiz esa unga tabiiy shirinlik beradi.”',
      n1T: "Yangi so'yilgan go'sht", n2T: "Qo'zi go'shtli somsa", n3T: 'Mayizli tvorog',
      chTg: 'Telegram kanali', rBtn: "Kanalga obuna bo'lish",

      oTag: 'Buyurtma va aloqa', oH: "Ro'yxatni yozing,<br>qolganini biz hal qilamiz",
      oSub: 'Eng tez yo’l — Telegram bot. Yoki formani to’ldiring, biz Telegram orqali bog’lanamiz.',
      ctc1: 'Buyurtma va katalog boti', ctc2: "To'g'ridan-to'g'ri aloqa",
      ctc3: 'Manzil', ctc3v: 'Bayramtepe, İstanbul — xaritada',

      fH: 'Buyurtma formasi',
      lName: 'Ism va familiya', eName: 'Iltimos, ismingizni yozing',
      lPhone: 'Telegram yoki telefon', ePhone: "Bog'lanish uchun ma'lumot kiriting",
      lType: "Qaysi do'kon",
      lType1: 'BerekET — Bayramtepe', lType2: 'BerekET — Park Mavera 1, Başakşehir', lType3: 'Manzilga yetkazib berish',
      lList: "Mahsulotlar ro'yxati", fSend: 'Buyurtmani yuborish',
      fNote: "Forma yuborilgach, Telegram bot ochiladi — ro'yxatni o'sha yerga joylashtiring.",
      okH: "Ro'yxatingiz tayyor!", okP: "Nusxa olindi. Telegram botni ochib, ro'yxatni yuboring — tayyorlab qo'yamiz.",
      okBtn: 'Telegram botni ochish',

      ftrP: "O'zbekiston, MDH, Yevropa va Gruziyadan keltirilgan sevimli mahsulotlar. Halol go'sht mahsulotlari va yetkazib berish xizmati.",
      ftrC1: 'Market', ftrC2: 'Xizmatlar', ftrC3: 'Aloqa',
      ftrS1: "To'liq katalog", ftrS2: 'Buyurtma boti', ftrS4: 'Yetkazib berish',
      ftrAddr: 'Bayramtepe · Park Mavera 1, İstanbul',
      rights: 'Barcha huquqlar himoyalangan.', made: 'Sifatli mahsulot, ishonchli market',

      uDona: '₺/dona', uKg: '₺/kg', u500: '₺/500 g', u800: '₺/800 g', u1l: '₺/1 L',

      brandTop: 'BEREKET ET', brandBot: 'DÜNYASI',
      scrollDown: 'Pastga suring',
      gateH: "Qaysi do'konimizga kiramiz?",
      gateP: "Ikkalasi ham BerekET oilasi. Mahsulotlar, xizmatlar va ish vaqti biroz farq qiladi — o'zingizga yaqinini tanlang.",
      gateEt: "Bayramtepe · halol go'sht va 43 kategoriyali katalog",
      gateMav: 'Park Mavera · kafe, uy mahsulotlari va yetkazib berish',
      gateGo: 'Kirish', switchStore: "Do'konni almashtirish",
      gCafe: 'Kafe', gHomeFood: 'Uy taomlari',
      bCafe: 'KAFE', u5l: '₺/5 L', uBox: '₺/quti',

      mcat1H: "Go'sht va kolbasa", mcat1P: "Yangi mol va qo'y go'shti, til, kolbasa",
      mcat2H: 'Sut mahsulotlari',  mcat2P: "Qishloq suti, uy qaymog'i, tvorog, pishloq",
      mcat3H: 'Non va somsa',      mcat3P: 'Tandir noni, duhovka somsasi, Borodinskiy',
      mcat4H: 'Tort va shirinliklar', mcat4P: 'Malinali tort, Ptichye moloko, Medovik',
      mcat5H: 'BerekET Café',      mcat5P: 'Qahva, hot-dog, lavash, shaurma, issiq choy',
      mcat6H: 'Uy taomlari va import', mcat6P: "Lag'mon, salatlar, xolodets, Sukkari xurmosi",

      mrail1: "Go'sht va kolbasa", mrail2: 'Sut mahsulotlari', mrail3: 'Non va somsa',
      mrail4: 'Tort va shirinliklar', mrail5: 'BerekET Café', mrail6: 'Uy taomlari va import',

      v1: "Yosh buqacha go'shti", e1: "Yangi, sifatli mol go'shti. Yosh qo'y go'shti ham bor.",
      v2: 'Marinadlangan til',    e2: 'Tayyor marinadlangan til, dudlangan va qaynatilgan kolbasalar.',
      v3: "O'zbekiston kolbasalari", e3: "Kapchon, Ko'kcha Mo'min va «Shirin» brendlari, sosiskalar.",
      v4: 'Krab tayoqchalari',    e4: 'Salatlar va turli taomlar uchun mazali tanlov.',
      v5: 'Qishloq suti 5 L',     e5: 'Har kuni yangi qaynatilgan tabiiy sut. 1 L — 20 ₺.',
      v6: "Uy qaymog'i",          e6: "Shu sutdan o'zimiz tayyorlaymiz. Issiq tandir noni bilan zo'r.",
      v7: 'Uy tvorogi',           e7: "Tabiiy ta'm, yumshoq va mayin — nonushta uchun.",
      v8: 'Pishloq va dudlangan baliq', e8: 'Suluguni kosichka, pishloq sharchalari, dudlangan baliq.',
      v9: 'Duhovka somsasi',      e9: "Qarsildoq va issiq. Qo'zi qovurg'asidan ham tayyorlanadi.",
      v10: 'Issiq tandir noni',   e10: "O'zbek tandir noni va uyg'ur nonlari — piyozli va yong'oqli.",
      v11: 'Zakvaskali uy noni',  e11: 'Tabiiy achitqida tayyorlangan domashniy non.',
      v12: 'Borodinskiy non',     e12: "Xamirturushli, o'ziga xos ta'm va xushbo'y hid.",
      v13: 'Malinali tort',       e13: "Qumoq xamir, krem-chiz, malina va oq shokolad ganashi. «Vostochnaya skazka» — 1800 ₺.",
      v14: 'Ptichye moloko',      e14: 'Tri shokolada — 1500 ₺, Rafaello — 1600 ₺, Damskiye palchiki — 1400 ₺.',
      v15: 'Maxroviy va Snickers', e15: 'Har kuni yangi tortlar — mehr bilan tayyorlanadi.',
      v16: 'Medovik va Napoleon', e16: "Pistali va shokoladli Napoleon, Moxrovik, pistali-malinali tort.",
      v17: 'Qahva',               e17: 'Espresso, Americano, Cappuccino, Latte, Flat White va Raf.',
      v18: 'Hot-dog, lavash, shaurma', e18: 'Kafe-barda tayyorlanadi — issiq va mazali.',
      v19: "Issiq choy va o'tirish joyi", e19: "Shinam o'tirish joylari, qaynoq choy va issiq somsa.",
      v20: "Uy lag'moni",         e20: "Qo'l mehnati bilan, tabiiy mahsulotlardan tayyorlangan.",
      v21: 'Koreyscha salatlar',  e21: 'Kimchi, chimchi va qarsildoq tuzlangan bodringlar.',
      v22: 'Sumalak va xolodets', e22: "Uyg'ur salatlari, domashniy salatlar, xolodets.",
      v23: 'Sukkari xurmosi',     e23: 'Saudiya Arabistonidan. Zamzam suvi 5 L — 550 ₺.',

      mstore1S: 'Kafe bilan birga · Başakşehir',
      mstore1A: 'Park Mavera 1, Başakşehir, İstanbul',
      mstore2T: 'Yetkazib berish', mstore2S: "Butun Turkiya bo'ylab",
      mdel1: 'Yaqin hududlarga — motokuryer orqali',
      mdel2: "Uzoq tuman va shaharlarga — PTT orqali",
      mstoreOrder: 'Buyurtma berish →',

      mctc1: 'Buyurtma va aloqa', mctc2: 'Telegram kanalimiz',
      mctc3v: 'Park Mavera 1, Başakşehir — xaritada',
      mType1: 'BerekET Mavera — Park Mavera 1',
      mType2: 'Manzilga yetkazish (motokuryer)',
      mType3: "Turkiya bo'ylab — PTT orqali",
      mftrS1: 'Telegram kanal', mftrS2: 'Buyurtma va aloqa',
      mftrAddr: 'Park Mavera 1, Başakşehir, İstanbul',

      _mavera: {
        _title: 'Bereket Mavera — halol go‘sht, uy mahsulotlari va kafe · Başakşehir',
        heroT1: 'Bereket',
        brandTop: 'BEREKET', brandBot: 'MAVERA',
        topHours: 'Har kuni 09:00 – 23:00',
        topAddr: 'Park Mavera 1, Başakşehir, İstanbul',
        heroEyebrow: 'Hammasi bir joyda — do‘kon va kafe',
        heroT2: 'Mavera',
        heroLead: "Rossiya, O'zbekiston, Ukraina va Gruziyadan mahsulotlar, yangi go'sht, uyda tayyorlangan taomlar va BerekET Café — barchasi bitta manzilda.",
        pill1: 'Yangi go‘sht', pill2: 'Kafe va o‘tirish joyi', pill3: 'Turkiya bo‘ylab yetkazish',
        heroBtn2: 'Telegram orqali buyurtma',
        fB2: '09:00 dan 23:00 gacha', fC1: 'kategoriya umumiy katalogda',
        catsSub: "Do'kon, kafe va uy mahsulotlari — Mavera do'konimizdagi barcha yo'nalishlar.",
        cgSub: 'Narxlar Telegram kanalimizdan olinadi va yangi kelgan mahsulotga qarab yangilanadi.',
        whyTag: 'Nega Mavera?',
        whyH: 'Do‘kon, oshxona va<br>kafe — bir tom ostida',
        whySub: "Mavera filialida nafaqat mahsulot sotiladi: sut qishloqdan keladi, qaymoq va tvorog shu yerda tayyorlanadi, somsa duhovkadan issiq chiqadi, qahva esa professional mashinada damlanadi.",
        w1H: 'Qishloq suti va uy mahsulotlari', w1P: "Sutdan o'zimiz qaymoq, tvorog va sariyog' tayyorlaymiz.",
        w2H: 'Issiq non va somsa', w2P: 'Tandir noni, uyg‘ur noni va duhovka somsasi — kun bo‘yi yangi.',
        w3H: 'BerekET Café', w3P: 'Qahva narxlari kafelardan ancha arzon — muhojirlar iltimosiga ko‘ra tushirilgan.',
        w4H: 'Turkiya bo‘ylab yetkazish', w4P: 'Yaqin hududga motokuryer, uzoq shaharlarga PTT orqali jo‘natamiz.',
        pYears: 'soat ochiq — har kuni',
        pl1: 'Qishloq suti va uy qaymog‘i', pl2: 'Issiq somsa va tandir noni', pl3: 'Qahva, lavash va shaurma',
        pl4: 'Uy lag‘moni va salatlar', pl5: 'Turkiya bo‘ylab yetkazib berish',
        s1P: "Kanalimizda har kuni yangi mahsulotlar e'lon qilinadi. Kerakligini yozib oling.",
        s2P: "@BerekET_Maver ga yozing yoki quyidagi formani to'ldiring — ro'yxatingizni qabul qilamiz.",
        s3P: 'Do‘kondan olib keting, motokuryer yetkazsin yoki PTT orqali jo‘natamiz.',
        dH: 'Mavera filiali va yetkazish',
        dSub: 'Do‘konimiz haftaning yetti kuni, ertalab 09:00 dan kechki 23:00 gacha ochiq.',
        rH: 'Mavera’da bugun nima bor?',
        n1K: 'Sut bo‘limi', n1T: 'Qishloq suti', r1: '«Har kuni yangi qaynatilgan sut. 5 litr — 280 ₺, aksiyada qaymog‘i olingani — 100 ₺.»',
        n2K: 'Oshxona', n2T: 'Duhovka somsasi', r2: '«Duhovkadan yangi uzilgan, qarsildoq va mazali somsalar — hali issiqligida tatib ko‘ring!»',
        n3K: 'Kafe', n3T: 'BerekET Café', r3: '«Issiq somsa, issiq choy va yoqimli suhbat — barchasi shinam o‘tirish joylarimizda.»',
        rBtn: 'Mavera kanaliga obuna bo‘lish',
        oSub: 'Eng tez yo‘l — Telegram orqali yozish. Yoki formani to‘ldiring, biz bog‘lanamiz.',
        fNote: 'Yuborilgandan so‘ng Telegram ochiladi — ro‘yxatni o‘sha yerga joylashtiring.',
        okP: 'Nusxa olindi. @BerekET_Maver ga yuboring — tayyorlab qo‘yamiz.',
        okBtn: 'Telegramda yozish',
        ftrP: "Rossiya, O'zbekiston, Ukraina va Gruziyadan mahsulotlar, yangi go'sht va BerekET Café — Park Mavera 1, Başakşehir.",
        moreP: 'Kanalimizda har kuni yangi mahsulot va narxlar e’lon qilinadi.',
        moreBtn: 'Mavera kanalini ochish',
        made: 'Hammasi bir joyda — Bereket Mavera'
      },
      _ph: { name: 'Alisher Karimov', phone: '@username yoki +90 5__ ___ __ __', list: "1 x Qazi, 2 kg qurt, 1 L zaytun moyi..." },
      _added: "savatga qo'shildi", _sent: "Ro'yxat nusxalandi!", _empty: "Avval mahsulot tanlang yoki ro'yxat yozing"
    },

    /* ══════ РУССКИЙ ══════ */
    ru: {
      _title: 'Bereket Et Dünyası — халяльное мясо, молочные продукты и импортные товары',
      skip: 'Перейти к содержанию',
      topHours: 'Каждый день 09:00 – 22:00',
      topAddr: 'Bayramtepe и Park Mavera, Стамбул',

      navHome: 'Главная', navCats: 'Категории', navCatalog: 'Товары',
      navWhy: 'Почему мы', navStores: 'Магазины', navContact: 'Контакты', navOrder: 'Сделать заказ',

      heroEyebrow: 'Качественный товар, надёжный магазин',
      heroT1: 'Bereket Et', heroT2: 'Dünyası',
      heroLead: 'Любимые продукты из Узбекистана, СНГ, Европы и Грузии. Халяльная мясная продукция, более 43 категорий — всё в одном месте.',
      pill1: 'Халяльная продукция', pill2: '43+ категории', pill3: 'Есть доставка',
      heroBtn1: 'Смотреть товары', heroBtn2: 'Через Telegram-бот',
      st1: 'категории товаров', st2: 'магазина — Стамбул', st3: 'дней в неделю',
      fA1: '100% Халяль', fA2: 'Надёжная мясная продукция',
      fB1: 'Каждый день свежее', fB2: 'с 09:00 до 22:00',
      fC1: 'категорий в каталоге',

      catsTag: 'Категории',
      catsH: 'Что есть в нашем магазине?',
      catsSub: '43 категории, тысячи товаров — каждый с фото и ценой в нашем Telegram-каталоге.',
      catsBtn: 'Полный каталог',
      cat1H: 'Мясо и рыба',         cat1P: 'Казы, мясо, курица и рыбные продукты',
      cat2H: 'Молочные продукты',   cat2P: 'Каймак, творог, сыр, топлёное масло',
      cat3H: 'Выпечка и сладости',  cat3P: 'Самса, торты, выпечка и зефир',
      cat4H: 'Узбекистан и СНГ',    cat4P: 'Крупы, мёд, курт, чай, соленья',
      cat5H: 'Европа и Грузия',     cat5P: 'Оливковое масло, кофе, сыры, сладости',
      cat6H: 'Снеки и орехи',       cat6P: 'Орехи, фисташки, сухарики, лапша',

      cgTag: 'Каталог товаров', cgH: 'С наших полок',
      cgSub: 'Цены взяты из нашего Telegram-каталога и обновляются с поставками. Соберите корзину — она попадёт в форму заказа.',
      fAll: 'Всё', fMeat: 'Мясо и рыба', fDairy: 'Молочное',
      fGrocery: 'Бакалея', fSweet: 'Сладости', fDrink: 'Напитки',

      bHelal: 'ХАЛЯЛЬ', bPop: 'ХИТ', bNew: 'НОВИНКА', bImp: 'ИМПОРТ',
      bFresh: 'ДОМАШНЕЕ', bUz: 'УЗБЕКИСТАН', bRu: 'РОССИЯ', bNat: 'НАТУРАЛЬНОЕ',
      bSharp: 'ОСТРОЕ', bUa: 'УКРАИНА', bGift: 'ПОДАРОК', bGe: 'ГРУЗИЯ',

      gMeat: 'Мясная продукция', gFish: 'Рыбная продукция', gDairy: 'Молочные продукты',
      gGrocery: 'Бакалея', gSweet: 'Сладости', gDrink: 'Напитки',
      gHome: 'Для дома', gSnack: 'Снеки',
      rail1: 'Мясо и рыба', rail2: 'Молочные продукты', rail3: 'Выпечка и сладости',
      rail4: 'Узбекистан и СНГ', rail5: 'Европа и Грузия', rail6: 'Снеки и орехи',
      railHint: 'Листайте вбок', askPrice: 'Цена в магазине', u300: '₺/300 г',

      q1: 'Казы',                      d1: 'Домашнего приготовления, в вакуумной упаковке.',
      q2: 'Молодая говядина',          d2: 'Свежий забой каждый день — мягкое и сочное мясо.',
      q3: 'Копчёная курица',           d3: 'Домашнего копчения, с приятным вкусом.',
      q4: 'Крабовые палочки',          d4: 'Отличный выбор для салатов и закусок.',
      q5: 'Шпроты De Luxe',            d5: 'Качественные копчёные шпроты в масле.',
      q6: 'Сельдь 500 г',              d6: 'Вкусная солёная сельдь. Упаковка 350 г — 300 ₺.',
      q7: 'Натуральный каймак',        d7: 'Домашнего приготовления, свежий каждый день.',
      q8: 'Творог',                    d8: 'Нежный, мягкий, богат белком. Есть с изюмом.',
      q9: 'Топлёное масло',            d9: 'Из натуральных сливок — к завтраку.',
      q10: 'Слоёная самса',            d10: 'Печётся в подовой печи, каждый день после полудня.',
      q11: 'Наполеон',                 d11: 'Нежные слои и сливочный крем — к чаю.',
      q12: 'Медовик',                  d12: 'Медовые коржи и нежный крем.',
      q13: 'Спартак',                  d13: 'Шоколадные коржи, особенный вкус.',
      q14: 'Торт Sneakers',            d14: 'Сочетание шоколада и орехов.',
      q15: 'Махровый торт',            d15: 'Качественный и вкусный торт к празднику.',
      q16: 'Муравейник',               d16: 'Сладкая традиционная выпечка.',
      q17: 'Французский торт',         d17: 'Нежный слой крема и изящное оформление.',
      q18: 'Зефир (Жако)',             d18: 'Белый, розовый и шоколадный зефир — к чаю.',
      q19: 'Вафельные трубочки',       d19: 'Мягкие сливочные трубочки из Украины.',
      q20: 'Солёные помидоры и огурцы', d20: 'Добавят особый вкус вашему столу.',
      q21: 'Квашеная капуста',         d21: 'Свежая, с особым вкусом.',
      q22: 'Оливковое масло 1 л',      d22: 'Первый сорт, холодный отжим. Есть и 5 л.',
      q23: 'Гречка MAKFA',             d23: 'Из алтайского зерна — крупная, цельная ядрица.',
      q24: 'Натахтари 1 л',            d24: 'Тархун и груша, из Грузии.',
      q25: 'Ляганы и чайники',         d25: 'Посуда из Узбекистана: ляганы, чайники, пиалы.',
      q26: 'Сыр «Щедрые Пружаны»',     d26: 'Из Беларуси — нежный и вкусный. 200 г — 270 ₺.',
      q27: 'Сузьма',                   d27: 'Домашнего приготовления, свежая.',
      q28: 'Курт — большая пачка',     d28: 'Узбекский курт в крупной упаковке.',
      q29: 'Слоёный патыр',            d29: 'Горячий из тандыра, каждый день свежий.',
      q30: 'Майонез «Махеевъ»',        d30: '800 г — 400 ₺, 380 г — 250 ₺, 190 г — 140 ₺.',
      q31: 'Шоколад «Алёнка»',         d31: 'Молочный шоколад, плитка 75 г.',
      q32: 'Грецкий орех',             d32: 'Отборный орех из Узбекистана.',
      q33: 'Фисташки',                 d33: 'Вкусные и качественные, свежее поступление.',
      q34: 'Сухарики «Кириешки»',      d34: 'Хрустящие сухарики разных вкусов.',
      q35: 'Лапша Buldak',             d35: 'Корейская острая лапша — 7 вкусов.',


      noRes: 'В этой категории товаров не найдено.',
      moreP: 'Это лишь часть каталога. Полный список — 43 категории, каждая с фото и ценами.',
      moreBtn: 'Открыть полный каталог',

      whyTag: 'Почему BerekET?',
      whyH: 'Вкус из дома —<br>в центре Стамбула',
      whySub: 'BerekET — магазин, открытый для земляков. Здесь продукты из Узбекистана, СНГ, Европы и Грузии стоят на одной полке, а мясной отдел — халяльный и надёжный.',
      w1H: 'Халяльный мясной отдел', w1P: 'Баранина и говядина забиваются у нас, мясо аккуратно раскладывается в витринах.',
      w2H: 'Домашние продукты', w2P: 'Творог, каймак, топлёное масло, холодец и горячие лепёшки — каждый день свежие.',
      w3H: 'Открытые цены', w3P: 'Весь каталог с ценами открыт в Telegram — посмотрите ещё до визита.',
      w4H: 'Поддержка земляков', w4P: 'На наших полках есть печенье и домашние продукты, приготовленные нашими братьями.',
      pYears: 'категорий в каталоге',
      pl1: 'Халяльное мясо и казы', pl2: 'Еженедельные импортные поставки', pl3: 'Заказ через Telegram-бот',
      pl4: 'Доставка по адресу', pl5: '2 магазина в Стамбуле',
      pBtn: 'Сделать заказ',

      stTag: 'Как это работает?', stH: 'Три шага — и готово',
      s1H: 'Выберите в каталоге', s1P: 'В Telegram-каталоге 43 категории — каждая с фото и ценой. Выпишите нужное.',
      s2H: 'Отправьте заказ', s2P: 'Telegram-бот, форма ниже или прямое сообщение — примем ваш список.',
      s3H: 'Заберите или доставим', s3P: 'Заберите сами из магазина или мы доставим по вашему адресу.',

      dTag: 'Наши магазины', dH: 'Два адреса в Стамбуле',
      dSub: 'Оба магазина работают семь дней в неделю, с 09:00 до 22:00.',
      store1S: 'Главный магазин · мясной отдел', store1A: 'Bayramtepe, Стамбул',
      store2S: 'Филиал Başakşehir', store2A: 'Park Mavera 1, Başakşehir, Стамбул',
      storeMap: 'Открыть на карте →', storeCh: 'Канал филиала →',

      rTag: 'Из нашего канала', rH: 'Что сегодня в магазине?',
      n1K: 'Мясной отдел', n2K: 'Новинка', n3K: 'Молочный отдел',
      r1: '«Сегодня в BerekEt произведён свежий забой баранов. Халяльное, качественное и надёжное мясо — вкус просто превосходный!»',
      r2: '«Самса из рёбрышек ягнёнка, приготовленная в подовой печи: хрустящее тесто, сочное и нежное мясо.»',
      r3: '«Приготовили творог с изюмом — богат кальцием и белком, а изюм придаёт натуральную сладость.»',
      n1T: 'Свежее мясо баранины', n2T: 'Самса с мясом ягнёнка', n3T: 'Творог с изюмом',
      chTg: 'Telegram-канал', rBtn: 'Подписаться на канал',

      oTag: 'Заказ и контакты', oH: 'Напишите список,<br>остальное сделаем мы',
      oSub: 'Самый быстрый путь — Telegram-бот. Или заполните форму, и мы свяжемся с вами в Telegram.',
      ctc1: 'Бот заказа и каталога', ctc2: 'Прямая связь',
      ctc3: 'Адрес', ctc3v: 'Bayramtepe, Стамбул — на карте',

      fH: 'Форма заказа',
      lName: 'Имя и фамилия', eName: 'Пожалуйста, укажите имя',
      lPhone: 'Telegram или телефон', ePhone: 'Укажите контакт для связи',
      lType: 'Какой магазин',
      lType1: 'BerekET — Bayramtepe', lType2: 'BerekET — Park Mavera 1, Başakşehir', lType3: 'Доставка по адресу',
      lList: 'Список товаров', fSend: 'Отправить заказ',
      fNote: 'После отправки откроется Telegram-бот — вставьте список туда.',
      okH: 'Ваш список готов!', okP: 'Список скопирован. Откройте Telegram-бот и отправьте его — мы всё соберём.',
      okBtn: 'Открыть Telegram-бот',

      ftrP: 'Любимые продукты из Узбекистана, СНГ, Европы и Грузии. Халяльная мясная продукция и доставка.',
      ftrC1: 'Магазин', ftrC2: 'Услуги', ftrC3: 'Контакты',
      ftrS1: 'Полный каталог', ftrS2: 'Бот заказа', ftrS4: 'Доставка',
      ftrAddr: 'Bayramtepe · Park Mavera 1, Стамбул',
      rights: 'Все права защищены.', made: 'Качественный товар, надёжный магазин',

      uDona: '₺/шт', uKg: '₺/кг', u500: '₺/500 г', u800: '₺/800 г', u1l: '₺/1 л',

      brandTop: 'BEREKET ET', brandBot: 'DÜNYASI',
      scrollDown: 'Листайте вниз',
      gateH: 'В какой магазин зайдём?',
      gateP: 'Оба — часть семьи BerekET. Ассортимент, услуги и часы работы немного различаются — выберите ближайший.',
      gateEt: 'Bayramtepe · халяльное мясо и каталог из 43 категорий',
      gateMav: 'Park Mavera · кафе, домашние продукты и доставка',
      gateGo: 'Войти', switchStore: 'Сменить магазин',
      gCafe: 'Кафе', gHomeFood: 'Домашняя кухня',
      bCafe: 'КАФЕ', u5l: '₺/5 л', uBox: '₺/кор.',

      mcat1H: 'Мясо и колбасы',    mcat1P: 'Свежая говядина и баранина, язык, колбасы',
      mcat2H: 'Молочные продукты', mcat2P: 'Деревенское молоко, каймак, творог, сыр',
      mcat3H: 'Хлеб и самса',      mcat3P: 'Тандырный хлеб, самса из духовки, Бородинский',
      mcat4H: 'Торты и сладости',  mcat4P: 'Малиновый торт, Птичье молоко, Медовик',
      mcat5H: 'BerekET Café',      mcat5P: 'Кофе, хот-дог, лаваш, шаурма, горячий чай',
      mcat6H: 'Домашняя кухня и импорт', mcat6P: 'Лагман, салаты, холодец, финики Суккари',

      mrail1: 'Мясо и колбасы', mrail2: 'Молочные продукты', mrail3: 'Хлеб и самса',
      mrail4: 'Торты и сладости', mrail5: 'BerekET Café', mrail6: 'Домашняя кухня и импорт',

      v1: 'Молодая говядина',     e1: 'Свежее качественное мясо. Есть и молодая баранина.',
      v2: 'Маринованный язык',    e2: 'Готовый маринованный язык, копчёная и варёная колбаса.',
      v3: 'Колбасы из Узбекистана', e3: 'Капчон, Кукча Мумин и бренд «Ширин», сосиски.',
      v4: 'Крабовые палочки',     e4: 'Отличный выбор для салатов и закусок.',
      v5: 'Деревенское молоко 5 л', e5: 'Каждый день свежее кипячёное молоко. 1 л — 20 ₺.',
      v6: 'Домашний каймак',      e6: 'Готовим сами из этого молока. Отлично с горячим тандырным хлебом.',
      v7: 'Домашний творог',      e7: 'Натуральный вкус, нежная текстура — для завтрака.',
      v8: 'Сыр и копчёная рыба',  e8: 'Сыр-косичка, сырные шарики, копчёная рыба.',
      v9: 'Самса из духовки',     e9: 'Хрустящая и горячая. Есть и с рёбрышками ягнёнка.',
      v10: 'Горячий тандырный хлеб', e10: 'Узбекский тандырный и уйгурские лепёшки — с луком и орехами.',
      v11: 'Домашний хлеб на закваске', e11: 'Приготовлен на натуральной закваске.',
      v12: 'Бородинский хлеб',    e12: 'На дрожжах, с насыщенным вкусом и ароматом.',
      v13: 'Малиновый торт',      e13: 'Песочное тесто, крем-чиз, малина и белый шоколад. «Восточная сказка» — 1800 ₺.',
      v14: 'Птичье молоко',       e14: 'Три шоколада — 1500 ₺, Рафаэлло — 1600 ₺, Дамские пальчики — 1400 ₺.',
      v15: 'Махровый и Сникерс',  e15: 'Новые торты каждый день — готовим с душой.',
      v16: 'Медовик и Наполеон',  e16: 'Фисташковый и шоколадный Наполеон, Махровик, фисташково-малиновый торт.',
      v17: 'Кофе',                e17: 'Эспрессо, Американо, Капучино, Латте, Флэт Уайт и Раф.',
      v18: 'Хот-дог, лаваш, шаурма', e18: 'Готовим в кафе-баре — горячо и вкусно.',
      v19: 'Горячий чай и места для отдыха', e19: 'Уютные места, ароматный чай и горячая самса.',
      v20: 'Домашний лагман',     e20: 'Ручная работа, только натуральные продукты.',
      v21: 'Корейские салаты',    e21: 'Кимчи, чимчи и хрустящие солёные огурцы.',
      v22: 'Сумаляк и холодец',   e22: 'Уйгурские салаты, домашние салаты, холодец.',
      v23: 'Финики Суккари',      e23: 'Из Саудовской Аравии. Вода Замзам 5 л — 550 ₺.',

      mstore1S: 'Магазин с кафе · Başakşehir',
      mstore1A: 'Park Mavera 1, Başakşehir, Стамбул',
      mstore2T: 'Доставка', mstore2S: 'По всей Турции',
      mdel1: 'В ближайшие районы — мотокурьером',
      mdel2: 'В отдалённые районы и города — через PTT',
      mstoreOrder: 'Оформить заказ →',

      mctc1: 'Заказ и связь', mctc2: 'Наш Telegram-канал',
      mctc3v: 'Park Mavera 1, Başakşehir — на карте',
      mType1: 'BerekET Mavera — Park Mavera 1',
      mType2: 'Доставка по адресу (мотокурьер)',
      mType3: 'По Турции — через PTT',
      mftrS1: 'Telegram-канал', mftrS2: 'Заказ и связь',
      mftrAddr: 'Park Mavera 1, Başakşehir, Стамбул',

      _mavera: {
        _title: 'Bereket Mavera — халяльное мясо, домашние продукты и кафе · Başakşehir',
        heroT1: 'Bereket',
        brandTop: 'BEREKET', brandBot: 'MAVERA',
        topHours: 'Каждый день 09:00 – 23:00',
        topAddr: 'Park Mavera 1, Başakşehir, Стамбул',
        heroEyebrow: 'Всё в одном месте — магазин и кафе',
        heroT2: 'Mavera',
        heroLead: 'Продукты из России, Узбекистана, Украины и Грузии, свежее мясо, домашняя кухня и BerekET Café — всё по одному адресу.',
        pill1: 'Свежее мясо', pill2: 'Кафе и места для отдыха', pill3: 'Доставка по Турции',
        heroBtn2: 'Заказать в Telegram',
        fB2: 'с 09:00 до 23:00', fC1: 'категорий в общем каталоге',
        catsSub: 'Магазин, кафе и домашняя кухня — все направления нашего филиала Mavera.',
        cgSub: 'Цены берутся из нашего Telegram-канала и обновляются с новыми поступлениями.',
        whyTag: 'Почему Mavera?',
        whyH: 'Магазин, кухня и<br>кафе — под одной крышей',
        whySub: 'В филиале Mavera не просто продают: молоко привозят из деревни, каймак и творог готовят здесь же, самса выходит горячей из духовки, а кофе варят на профессиональной машине.',
        w1H: 'Деревенское молоко и домашние продукты', w1P: 'Из молока сами готовим каймак, творог и топлёное масло.',
        w2H: 'Горячий хлеб и самса', w2P: 'Тандырный и уйгурский хлеб, самса из духовки — свежее весь день.',
        w3H: 'BerekET Café', w3P: 'Цены на кофе заметно ниже, чем в кофейнях — снижены по просьбам земляков.',
        w4H: 'Доставка по всей Турции', w4P: 'В ближайшие районы — мотокурьером, в дальние города — через PTT.',
        pYears: 'часов открыты — каждый день',
        pl1: 'Деревенское молоко и каймак', pl2: 'Горячая самса и тандырный хлеб', pl3: 'Кофе, лаваш и шаурма',
        pl4: 'Домашний лагман и салаты', pl5: 'Доставка по всей Турции',
        s1P: 'В канале каждый день появляются новинки. Выпишите нужное.',
        s2P: 'Напишите @BerekET_Maver или заполните форму ниже — примем ваш список.',
        s3P: 'Заберите сами, закажите мотокурьера или отправим через PTT.',
        dH: 'Филиал Mavera и доставка',
        dSub: 'Магазин работает семь дней в неделю, с 09:00 до 23:00.',
        rH: 'Что сегодня в Mavera?',
        n1K: 'Молочный отдел', n1T: 'Деревенское молоко', r1: '«Каждый день свежее кипячёное молоко. 5 литров — 280 ₺, обезжиренное по акции — 100 ₺.»',
        n2K: 'Кухня', n2T: 'Самса из духовки', r2: '«Только из духовки, свежая, хрустящая и очень вкусная — успейте попробовать горяченькой!»',
        n3K: 'Кафе', n3T: 'BerekET Café', r3: '«Горячая самса, ароматный чай и уютные места для отдыха — всё у нас.»',
        rBtn: 'Подписаться на канал Mavera',
        oSub: 'Самый быстрый путь — написать в Telegram. Или заполните форму, мы свяжемся.',
        fNote: 'После отправки откроется Telegram — вставьте список туда.',
        okP: 'Список скопирован. Отправьте его @BerekET_Maver — мы всё соберём.',
        okBtn: 'Написать в Telegram',
        ftrP: 'Продукты из России, Узбекистана, Украины и Грузии, свежее мясо и BerekET Café — Park Mavera 1, Başakşehir.',
        moreP: 'В нашем канале каждый день публикуются новинки и цены.',
        moreBtn: 'Открыть канал Mavera',
        made: 'Всё в одном месте — Bereket Mavera'
      },
      _ph: { name: 'Алишер Каримов', phone: '@username или +90 5__ ___ __ __', list: '1 x Казы, 2 кг курта, 1 л оливкового масла...' },
      _added: 'добавлено в корзину', _sent: 'Список скопирован!', _empty: 'Сначала выберите товары или напишите список'
    },

    /* ══════ TÜRKÇE ══════ */
    tr: {
      _title: 'Bereket Et Dünyası — Helal Et, Süt Ürünleri ve İthal Gıda Marketi',
      skip: 'İçeriğe geç',
      topHours: 'Her gün 09:00 – 22:00',
      topAddr: 'Bayramtepe ve Park Mavera, İstanbul',

      navHome: 'Ana Sayfa', navCats: 'Kategoriler', navCatalog: 'Ürünler',
      navWhy: 'Neden Biz', navStores: 'Mağazalar', navContact: 'İletişim', navOrder: 'Sipariş Ver',

      heroEyebrow: 'Kaliteli Ürün, Güvenilir Market',
      heroT1: 'Bereket Et', heroT2: 'Dünyası',
      heroLead: "Özbekistan, BDT, Avrupa ve Gürcistan'dan gelen sevilen ürünler. Helal et ürünleri, 43'ten fazla kategori — hepsi tek adreste.",
      pill1: 'Helal ürün', pill2: '43+ kategori', pill3: 'Teslimat var',
      heroBtn1: 'Ürünleri gör', heroBtn2: 'Telegram bot ile',
      st1: 'ürün kategorisi', st2: 'mağaza — İstanbul', st3: 'gün açık',
      fA1: '%100 Helal', fA2: 'Güvenilir et ürünleri',
      fB1: 'Her gün taze', fB2: '09:00 – 22:00 arası',
      fC1: 'kategori katalogda',

      catsTag: 'Kategoriler',
      catsH: 'Marketimizde ne var?',
      catsSub: 'Telegram kataloğumuzda 43 kategori, binlerce ürün — her biri fotoğraf ve fiyatıyla.',
      catsBtn: 'Tam katalog',
      cat1H: 'Et ve balık',        cat1P: 'Kazı, et, tavuk ve balık ürünleri',
      cat2H: 'Süt ürünleri',       cat2P: 'Kaymak, lor, peynir, sadeyağ',
      cat3H: 'Fırın ve tatlı',     cat3P: 'Samsa, pasta, hamur işi ve zefir',
      cat4H: 'Özbekistan ve BDT',  cat4P: 'Bakliyat, bal, kurut, çay, turşu',
      cat5H: 'Avrupa ve Gürcistan',cat5P: 'Zeytinyağı, kahve, peynir, tatlı',
      cat6H: 'Atıştırmalık ve kuruyemiş', cat6P: 'Ceviz, fıstık, kraker, erişte',

      cgTag: 'Ürün Kataloğu', cgH: 'Raflarımızdan',
      cgSub: 'Fiyatlar Telegram kataloğumuzdan alınmıştır ve sevkiyatla güncellenir. Sepet oluşturun — sipariş formuna kendiliğinden düşer.',
      fAll: 'Tümü', fMeat: 'Et ve balık', fDairy: 'Süt ürünleri',
      fGrocery: 'Bakkaliye', fSweet: 'Tatlılar', fDrink: 'İçecekler',

      bHelal: 'HELAL', bPop: 'POPÜLER', bNew: 'YENİ', bImp: 'İTHAL',
      bFresh: 'EV YAPIMI', bUz: 'ÖZBEKİSTAN', bRu: 'RUSYA', bNat: 'DOĞAL',
      bSharp: 'ACILI', bUa: 'UKRAYNA', bGift: 'HEDİYELİK', bGe: 'GÜRCİSTAN',

      gMeat: 'Et ürünleri', gFish: 'Balık ürünleri', gDairy: 'Süt ürünleri',
      gGrocery: 'Bakkaliye', gSweet: 'Tatlılar', gDrink: 'İçecekler',
      gHome: 'Ev eşyası', gSnack: 'Atıştırmalık',
      rail1: 'Et ve balık', rail2: 'Süt ürünleri', rail3: 'Fırın ve tatlı',
      rail4: 'Özbekistan ve BDT', rail5: 'Avrupa ve Gürcistan', rail6: 'Atıştırmalık ve kuruyemiş',
      railHint: 'Yana kaydırın', askPrice: 'Fiyat mağazada', u300: '₺/300 g',

      q1: 'Kazı',                      d1: 'Ev yapımı, vakumlu ambalajda.',
      q2: 'Taze dana eti',             d2: 'Her gün taze kesim — yumuşak ve sulu.',
      q3: 'Füme tavuk',                d3: 'Ev usulü füme, hoş aromalı.',
      q4: 'Surimi çubukları',          d4: 'Salatalar ve mezeler için ideal.',
      q5: 'De Luxe çaça',              d5: 'Kaliteli füme çaça balığı, yağda.',
      q6: 'Ringa 500 g',               d6: 'Lezzetli tuzlu ringa. 350 g paket — 300 ₺.',
      q7: 'Doğal kaymak',              d7: 'Ev yapımı, her gün taze.',
      q8: 'Lor',                       d8: 'Yumuşak, yoğun, protein açısından zengin.',
      q9: 'Sadeyağ',                   d9: 'Doğal kaymaktan — kahvaltı sofrası için.',
      q10: 'Katmer samsa',             d10: 'Taş fırında, her gün öğleden sonra.',
      q11: 'Napolyon',                 d11: 'İnce kat kat hamur ve kaymaklı krema.',
      q12: 'Medovik',                  d12: 'Ballı katlar ve yumuşak krema.',
      q13: 'Spartak',                  d13: 'Çikolatalı katlar, kendine has tat.',
      q14: 'Sneakers pastası',         d14: 'Çikolata ve fındık uyumu.',
      q15: 'Mahrovi pastası',          d15: 'Bayram sofrası için kaliteli pasta.',
      q16: 'Muraveynik',               d16: 'Tatlı, geleneksel bir hamur işi.',
      q17: 'Fransız pastası',          d17: 'İnce krema katmanı ve zarif süsleme.',
      q18: 'Zefir (Jako)',             d18: 'Beyaz, pembe ve çikolatalı marshmallow.',
      q19: 'Gofret rulosu',            d19: "Ukrayna'dan yumuşak, kremalı rulolar.",
      q20: 'Turşu — domates ve salatalık', d20: 'Sofranıza ayrı bir tat katar.',
      q21: 'Lahana turşusu',           d21: 'Taze, kendine has lezzette.',
      q22: 'Zeytinyağı 1 L',           d22: 'Birinci sınıf, soğuk sıkım. 5 L de var.',
      q23: 'MAKFA karabuğdayı',        d23: 'Altay tanesinden — iri ve bütün.',
      q24: 'Natakhtari 1 L',           d24: "Tarhun ve armut aromalı, Gürcistan'dan.",
      q25: 'Lagan ve çaydanlık',       d25: "Özbekistan'dan tabak, çaydanlık ve piyaleler.",
      q26: 'Peynir «Şçedrıye Prujanı»',d26: "Belarus'tan — yumuşak ve lezzetli. 200 g — 270 ₺.",
      q27: 'Süzme',                    d27: 'Ev yapımı, taze süzme.',
      q28: 'Kurut — büyük paket',      d28: 'Özbek kurudu, büyük ambalajda.',
      q29: 'Yağlı patır',              d29: 'Taş fırından sıcak çıkar, her gün taze.',
      q30: 'MAHEEV mayonezi',          d30: '800 g — 400 ₺, 380 g — 250 ₺, 190 g — 140 ₺.',
      q31: '«Alyonka» çikolatası',     d31: 'Sütlü çikolata, 75 g tablet.',
      q32: 'Ceviz',                    d32: "Özbekistan'dan seçme ceviz.",
      q33: 'Antep fıstığı',            d33: 'Lezzetli ve kaliteli, yeni geldi.',
      q34: 'Kirieşki krakerleri',      d34: 'Çeşitli aromalarda çıtır krakerler.',
      q35: 'Buldak eriştesi',          d35: 'Kore usulü acı erişte — 7 çeşit.',


      noRes: 'Bu kategoride ürün bulunamadı.',
      moreP: 'Bu, kataloğun küçük bir bölümü. Tam liste 43 kategoride, her biri fotoğraf ve fiyatıyla.',
      moreBtn: 'Tam kataloğu aç',

      whyTag: 'Neden BerekET?',
      whyH: 'Memleket lezzeti —<br>İstanbul’un ortasında',
      whySub: 'BerekET, gurbetteki kardeşlerimiz için açıldı. Burada Özbekistan, BDT, Avrupa ve Gürcistan ürünleri aynı rafta; et reyonu ise helal ve güvenilir.',
      w1H: 'Helal et reyonu', w1P: 'Kuzu ve dana mağazamızda kesilir, vitrinlere özenle dizilir.',
      w2H: 'Ev yapımı ürünler', w2P: 'Lor, kaymak, sadeyağ, jöleli et ve sıcak pide — her gün taze.',
      w3H: 'Açık fiyatlar', w3P: 'Tüm katalog fiyatlarıyla Telegram’da açık — gelmeden önce bakabilirsiniz.',
      w4H: 'Gurbetteki kardeşlere destek', w4P: 'Raflarımızda kardeşlerimizin yaptığı kurabiye ve ev ürünleri de var.',
      pYears: 'kategori katalogda',
      pl1: 'Helal et ve kazı', pl2: 'Haftalık ithal sevkiyat', pl3: 'Telegram bot ile sipariş',
      pl4: 'Adrese teslimat', pl5: 'İstanbul’da 2 mağaza',
      pBtn: 'Sipariş ver',

      stTag: 'Nasıl çalışır?', stH: 'Üç adımda hazır',
      s1H: 'Katalogdan seçin', s1P: 'Telegram kataloğumuzda 43 kategori — her biri fotoğraf ve fiyatıyla. İstediğinizi not edin.',
      s2H: 'Siparişi gönderin', s2P: 'Telegram bot, aşağıdaki form ya da doğrudan mesaj — listenizi alalım.',
      s3H: 'Alın ya da getirelim', s3P: 'Mağazadan kendiniz alın veya adresinize teslim edelim.',

      dTag: 'Mağazalarımız', dH: 'İstanbul’da iki adres',
      dSub: 'Her iki mağaza da haftanın yedi günü, 09:00 – 22:00 arası açıktır.',
      store1S: 'Ana mağaza · et reyonu', store1A: 'Bayramtepe, İstanbul',
      store2S: 'Başakşehir şubesi', store2A: 'Park Mavera 1, Başakşehir, İstanbul',
      storeMap: 'Haritada aç →', storeCh: 'Şube kanalına git →',

      rTag: 'Kanalımızdan', rH: 'Bugün markette ne var?',
      n1K: 'Et reyonu', n2K: 'Yenilik', n3K: 'Süt reyonu',
      r1: '“Bugün BerekEt’te taze kuzu kesimi yapıldı. Helal, güvenilir ve kaliteli etimizin lezzetine diyecek yok!”',
      r2: '“Kuzu kaburgasından, taş fırında pişen samsamız çıktı — çıtır hamur, sulu ve yumuşak et.”',
      r3: '“Üzümlü lor hazırladık — kalsiyum ve protein açısından zengin, üzüm ise doğal tatlılık katıyor.”',
      n1T: 'Taze kuzu eti', n2T: 'Kuzu etli samsa', n3T: 'Üzümlü lor',
      chTg: 'Telegram kanalı', rBtn: 'Kanala abone ol',

      oTag: 'Sipariş ve İletişim', oH: 'Listenizi yazın,<br>gerisini biz halledelim',
      oSub: 'En hızlı yol Telegram bot. Ya da formu doldurun, Telegram üzerinden size dönelim.',
      ctc1: 'Sipariş ve katalog botu', ctc2: 'Doğrudan iletişim',
      ctc3: 'Adres', ctc3v: 'Bayramtepe, İstanbul — haritada',

      fH: 'Sipariş formu',
      lName: 'Ad Soyad', eName: 'Lütfen adınızı yazın',
      lPhone: 'Telegram veya telefon', ePhone: 'İletişim bilgisi girin',
      lType: 'Hangi mağaza',
      lType1: 'BerekET — Bayramtepe', lType2: 'BerekET — Park Mavera 1, Başakşehir', lType3: 'Adrese teslimat',
      lList: 'Ürün listesi', fSend: 'Siparişi gönder',
      fNote: 'Gönderdiğinizde Telegram bot açılır — listeyi oraya yapıştırın.',
      okH: 'Listeniz hazır!', okP: 'Liste kopyalandı. Telegram botu açıp gönderin — hepsini hazırlayalım.',
      okBtn: 'Telegram botu aç',

      ftrP: 'Özbekistan, BDT, Avrupa ve Gürcistan’dan sevilen ürünler. Helal et ürünleri ve teslimat hizmeti.',
      ftrC1: 'Market', ftrC2: 'Hizmetler', ftrC3: 'İletişim',
      ftrS1: 'Tam katalog', ftrS2: 'Sipariş botu', ftrS4: 'Teslimat',
      ftrAddr: 'Bayramtepe · Park Mavera 1, İstanbul',
      rights: 'Tüm hakları saklıdır.', made: 'Kaliteli Ürün, Güvenilir Market',

      uDona: '₺/adet', uKg: '₺/kg', u500: '₺/500 g', u800: '₺/800 g', u1l: '₺/1 L',

      brandTop: 'BEREKET ET', brandBot: 'DÜNYASI',
      scrollDown: 'Aşağı kaydırın',
      gateH: 'Hangi mağazamıza girelim?',
      gateP: 'İkisi de BerekET ailesinden. Ürünler, hizmetler ve çalışma saatleri biraz farklı — size yakın olanı seçin.',
      gateEt: 'Bayramtepe · helal et ve 43 kategorilik katalog',
      gateMav: 'Park Mavera · kafe, ev ürünleri ve teslimat',
      gateGo: 'Gir', switchStore: 'Mağaza değiştir',
      gCafe: 'Kafe', gHomeFood: 'Ev yemekleri',
      bCafe: 'KAFE', u5l: '₺/5 L', uBox: '₺/kutu',

      mcat1H: 'Et ve şarküteri',  mcat1P: 'Taze dana ve kuzu eti, dil, sucuk',
      mcat2H: 'Süt ürünleri',     mcat2P: 'Köy sütü, ev kaymağı, lor, peynir',
      mcat3H: 'Ekmek ve samsa',   mcat3P: 'Tandır ekmeği, fırın samsası, Borodinski',
      mcat4H: 'Pasta ve tatlı',   mcat4P: 'Ahududulu pasta, Kuş Sütü, Medovik',
      mcat5H: 'BerekET Café',     mcat5P: 'Kahve, hot-dog, lavaş, dürüm, sıcak çay',
      mcat6H: 'Ev yemekleri ve ithal', mcat6P: 'Lağman, salatalar, jöleli et, Sukkari hurması',

      mrail1: 'Et ve şarküteri', mrail2: 'Süt ürünleri', mrail3: 'Ekmek ve samsa',
      mrail4: 'Pasta ve tatlı', mrail5: 'BerekET Café', mrail6: 'Ev yemekleri ve ithal',

      v1: 'Taze dana eti',        e1: 'Taze, kaliteli dana eti. Genç kuzu eti de var.',
      v2: 'Marine edilmiş dil',   e2: 'Hazır marine dil, füme ve haşlanmış sucuklar.',
      v3: 'Özbekistan sucukları', e3: 'Kapçon, Kukça Mümin ve «Şirin» markaları, sosisler.',
      v4: 'Surimi çubukları',     e4: 'Salatalar ve mezeler için lezzetli seçim.',
      v5: 'Köy sütü 5 L',         e5: 'Her gün taze kaynatılmış doğal süt. 1 L — 20 ₺.',
      v6: 'Ev kaymağı',           e6: 'Bu sütten kendimiz yapıyoruz. Sıcak tandır ekmeğiyle harika.',
      v7: 'Ev loru',              e7: 'Doğal tat, yumuşak dokusu — kahvaltı için birebir.',
      v8: 'Peynir ve füme balık', e8: 'Örgü peynir, peynir topları, füme balık.',
      v9: 'Fırın samsası',        e9: 'Çıtır ve sıcak. Kuzu kaburgalısı da var.',
      v10: 'Sıcak tandır ekmeği', e10: 'Özbek tandır ekmeği ve Uygur pidesi — soğanlı ve cevizli.',
      v11: 'Ekşi mayalı ev ekmeği', e11: 'Doğal ekşi mayayla hazırlanır.',
      v12: 'Borodinski ekmeği',   e12: 'Mayalı, kendine has tat ve hoş kokulu.',
      v13: 'Ahududulu pasta',     e13: 'Kurabiye tabanı, krem peynir, ahududu ve beyaz çikolata. «Doğu Masalı» — 1800 ₺.',
      v14: 'Kuş Sütü',            e14: 'Üç Çikolata — 1500 ₺, Rafaello — 1600 ₺, Kadın Parmağı — 1400 ₺.',
      v15: 'Mahrovıy ve Snickers', e15: 'Her gün yeni pastalar — özenle hazırlanır.',
      v16: 'Medovik ve Napolyon', e16: 'Fıstıklı ve çikolatalı Napolyon, Mahrovik, fıstıklı-ahududulu pasta.',
      v17: 'Kahve',               e17: 'Espresso, Americano, Cappuccino, Latte, Flat White ve Raf.',
      v18: 'Hot-dog, lavaş, dürüm', e18: 'Kafe-barda hazırlanır — sıcak ve lezzetli.',
      v19: 'Sıcak çay ve oturma alanı', e19: 'Rahat oturma yerleri, demli çay ve sıcak samsa.',
      v20: 'Ev yapımı lağman',    e20: 'El emeği, yalnızca doğal malzemelerle.',
      v21: 'Kore salataları',     e21: 'Kimchi, çimçi ve çıtır salatalık turşusu.',
      v22: 'Sümelek ve jöleli et', e22: 'Uygur salataları, ev salataları, jöleli et.',
      v23: 'Sukkari hurması',     e23: "Suudi Arabistan'dan. Zemzem suyu 5 L — 550 ₺.",

      mstore1S: 'Kafeli mağaza · Başakşehir',
      mstore1A: 'Park Mavera 1, Başakşehir, İstanbul',
      mstore2T: 'Teslimat', mstore2S: 'Türkiye geneli',
      mdel1: 'Yakın bölgelere — moto kurye ile',
      mdel2: 'Uzak ilçe ve şehirlere — PTT ile',
      mstoreOrder: 'Sipariş ver →',

      mctc1: 'Sipariş ve iletişim', mctc2: 'Telegram kanalımız',
      mctc3v: 'Park Mavera 1, Başakşehir — haritada',
      mType1: 'BerekET Mavera — Park Mavera 1',
      mType2: 'Adrese teslimat (moto kurye)',
      mType3: 'Türkiye geneli — PTT ile',
      mftrS1: 'Telegram kanalı', mftrS2: 'Sipariş ve iletişim',
      mftrAddr: 'Park Mavera 1, Başakşehir, İstanbul',

      _mavera: {
        _title: 'Bereket Mavera — helal et, ev ürünleri ve kafe · Başakşehir',
        heroT1: 'Bereket',
        brandTop: 'BEREKET', brandBot: 'MAVERA',
        topHours: 'Her gün 09:00 – 23:00',
        topAddr: 'Park Mavera 1, Başakşehir, İstanbul',
        heroEyebrow: 'Hepsi tek yerde — market ve kafe',
        heroT2: 'Mavera',
        heroLead: "Rusya, Özbekistan, Ukrayna ve Gürcistan'dan ürünler, taze et, ev yapımı yemekler ve BerekET Café — hepsi tek adreste.",
        pill1: 'Taze et', pill2: 'Kafe ve oturma alanı', pill3: 'Türkiye geneli teslimat',
        heroBtn2: "Telegram'dan sipariş",
        fB2: '09:00 – 23:00 arası', fC1: 'kategori ortak katalogda',
        catsSub: 'Market, kafe ve ev yemekleri — Mavera şubemizdeki tüm bölümler.',
        cgSub: 'Fiyatlar Telegram kanalımızdan alınır ve yeni gelen ürünlere göre güncellenir.',
        whyTag: 'Neden Mavera?',
        whyH: 'Market, mutfak ve<br>kafe — tek çatı altında',
        whySub: 'Mavera şubesinde sadece satış yok: süt köyden gelir, kaymak ve lor burada yapılır, samsa fırından sıcak çıkar, kahve ise profesyonel makinede demlenir.',
        w1H: 'Köy sütü ve ev ürünleri', w1P: 'Sütten kaymak, lor ve sadeyağı kendimiz yapıyoruz.',
        w2H: 'Sıcak ekmek ve samsa', w2P: 'Tandır ve Uygur ekmeği, fırın samsası — gün boyu taze.',
        w3H: 'BerekET Café', w3P: 'Kahve fiyatları kafelerden belirgin şekilde düşük — gurbetteki kardeşlerin isteğiyle indirildi.',
        w4H: 'Türkiye geneli teslimat', w4P: 'Yakın bölgelere moto kurye, uzak şehirlere PTT ile gönderiyoruz.',
        pYears: 'saat açık — her gün',
        pl1: 'Köy sütü ve ev kaymağı', pl2: 'Sıcak samsa ve tandır ekmeği', pl3: 'Kahve, lavaş ve dürüm',
        pl4: 'Ev lağmanı ve salatalar', pl5: 'Türkiye geneli teslimat',
        s1P: 'Kanalımızda her gün yeni ürünler paylaşılır. İstediğinizi not edin.',
        s2P: '@BerekET_Maver adresine yazın ya da aşağıdaki formu doldurun — listenizi alalım.',
        s3P: 'Kendiniz alın, moto kurye getirsin ya da PTT ile gönderelim.',
        dH: 'Mavera şubesi ve teslimat',
        dSub: 'Mağazamız haftanın yedi günü, 09:00 – 23:00 arası açıktır.',
        rH: "Bugün Mavera'da ne var?",
        n1K: 'Süt reyonu', n1T: 'Köy sütü', r1: '“Her gün taze kaynatılmış süt. 5 litre — 280 ₺, kaymağı alınmışı kampanyada — 100 ₺.”',
        n2K: 'Mutfak', n2T: 'Fırın samsası', r2: '“Fırından yeni çıkmış, çıtır ve lezzetli samsalar — sıcakken tadına bakın!”',
        n3K: 'Kafe', n3T: 'BerekET Café', r3: '“Sıcak samsa, demli çay ve rahat oturma alanları — hepsi bizde.”',
        rBtn: 'Mavera kanalına abone ol',
        oSub: 'En hızlı yol Telegram’dan yazmak. Ya da formu doldurun, size dönelim.',
        fNote: 'Gönderdiğinizde Telegram açılır — listeyi oraya yapıştırın.',
        okP: 'Liste kopyalandı. @BerekET_Maver adresine gönderin — hepsini hazırlayalım.',
        okBtn: "Telegram'dan yaz",
        ftrP: "Rusya, Özbekistan, Ukrayna ve Gürcistan'dan ürünler, taze et ve BerekET Café — Park Mavera 1, Başakşehir.",
        moreP: 'Kanalımızda her gün yeni ürünler ve fiyatlar paylaşılıyor.',
        moreBtn: 'Mavera kanalını aç',
        made: 'Hepsi tek yerde — Bereket Mavera'
      },
      _ph: { name: 'Ahmet Yılmaz', phone: '@username veya +90 5__ ___ __ __', list: '1 x Kazı, 2 kg kurut, 1 L zeytinyağı...' },
      _added: 'sepete eklendi', _sent: 'Liste kopyalandı!', _empty: 'Önce ürün seçin ya da liste yazın'
    }
  };

  let LANG = 'uz';
  /* '' while the brand gate is open; 'et' or 'mavera' once a store is picked */
  let BRAND = document.documentElement.getAttribute('data-brand') || '';

  /* base dictionary holds Bereket Et; _mavera overrides only what differs */
  function t(d, key) {
    const o = d._mavera;
    if (BRAND === 'mavera' && o && o[key] !== undefined) return o[key];
    return d[key];
  }

  function applyLang(code) {
    const d = I18N[code];
    if (!d) return;
    LANG = code;
    document.documentElement.lang = code;
    document.documentElement.setAttribute('data-lang', code);
    document.title = t(d, '_title');

    $$('[data-i18n]').forEach(function (el) {
      const v = t(d, el.getAttribute('data-i18n'));
      if (v == null) return;
      if (v.indexOf('<') > -1) el.innerHTML = v; else el.textContent = v;
    });

    const form = $('#orderForm');
    Object.keys(d._ph).forEach(function (n) {
      const f = $('[name="' + n + '"]', form);
      if (f) f.placeholder = d._ph[n];
    });

    $$('.lang').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-set-lang') === code);
    });

    try { localStorage.setItem('bed_lang', code); } catch (e) {}
  }

  $$('.lang').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-set-lang')); });
  });

  (function initLang() {
    let saved = null;
    try { saved = localStorage.getItem('bed_lang'); } catch (e) {}
    const nav = (navigator.language || '').slice(0, 2).toLowerCase();
    applyLang(saved || (I18N[nav] ? nav : 'uz'));
  })();

  /* ─────────── 1b. brand gate (two stores, one page) ─────────── */
  const railSyncs = [];

  function refreshAfterBrand() {
    railSyncs.forEach(function (f) { f(); });
    $$('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
    onScroll();
  }

  function setBrand(b) {
    BRAND = b;
    document.documentElement.setAttribute('data-brand', b);
    try { localStorage.setItem('bed_brand', b); } catch (e) {}
    applyLang(LANG);
    window.scrollTo(0, 0);
    requestAnimationFrame(refreshAfterBrand);
  }

  $$('[data-pick]').forEach(function (btn) {
    btn.addEventListener('click', function () { setBrand(btn.getAttribute('data-pick')); });
  });

  const brandSwitch = $('#brandSwitch');
  if (brandSwitch) {
    brandSwitch.addEventListener('click', function () {
      BRAND = '';
      document.documentElement.removeAttribute('data-brand');
      try { localStorage.removeItem('bed_brand'); } catch (e) {}
      window.scrollTo(0, 0);
      applyLang(LANG);
    });
  }

  /* ─────────── 2. header / mobile nav ─────────── */
  const hdr = $('#hdr'), nav = $('#nav'), burger = $('#burger'), veil = $('#navVeil');

  function setNav(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    veil.hidden = !open;
    document.body.classList.toggle('is-locked', open);
  }
  burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
  veil.addEventListener('click', function () { setNav(false); });
  $$('.nav__a, .nav__cta').forEach(function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });

  /* ─────────── 3. scroll state + scrollspy ─────────── */
  const toTop = $('#toTop');
  const links = $$('.nav__a');
  const secs  = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);

  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    hdr.classList.toggle('is-stuck', y > 60);
    hdr.classList.toggle('is-top', y <= 60);
    toTop.classList.toggle('is-on', y > 700);

    let cur = -1;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= 150) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === cur); });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ─────────── 4. reveal on scroll ─────────── */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ─────────── 5. counters ─────────── */
  const nums = $$('.num');
  function runCount(el) {
    const end = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suf = el.getAttribute('data-suffix') || '';
    const dur = 1300, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if ('IntersectionObserver' in window) {
    const io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); io2.unobserve(e.target); } });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io2.observe(n); });
  } else {
    nums.forEach(function (n) { n.textContent = n.getAttribute('data-count') + (n.getAttribute('data-suffix') || ''); });
  }

  /* ─────────── 6. product rails (horizontal scroll) ─────────── */
  $$('.railgrp').forEach(function (grp) {
    const rail = $('[data-rail]', grp);
    const prev = $('[data-rail-prev]', grp);
    const next = $('[data-rail-next]', grp);
    if (!rail || !prev || !next) return;

    function step() {
      const card = $('.card', rail);
      const w = card ? card.getBoundingClientRect().width + 16 : 260;
      return Math.max(w, Math.floor(rail.clientWidth / w) * w);
    }
    function sync() {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max;
    }
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
    rail.addEventListener('scroll', function () {
      if (rail._t) return;
      rail._t = requestAnimationFrame(function () { rail._t = null; sync(); });
    }, { passive: true });
    window.addEventListener('resize', sync);
    railSyncs.push(sync);
    sync();

    /* drag to scroll with a mouse */
    let down = false, x0 = 0, s0 = 0, moved = false;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.target.closest('.add')) return;
      down = true; moved = false; x0 = e.clientX; s0 = rail.scrollLeft;
      rail.style.scrollBehavior = 'auto';
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      const d = e.clientX - x0;
      if (Math.abs(d) > 4) { moved = true; rail.classList.add('is-drag'); }
      rail.scrollLeft = s0 - d;
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      rail.addEventListener(ev, function () {
        down = false; rail.classList.remove('is-drag'); rail.style.scrollBehavior = '';
      });
    });
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ─────────── 7. cart ─────────── */
  const cart = [];
  const cartPill = $('#cartPill'), cartCount = $('#cartCount'), listArea = $('#listArea');
  const toast = $('#toast');
  let toastT;

  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
  }

  $$('.add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const card = btn.closest('.card');
      const name = $('h4', card).textContent.trim();
      const price = $('.price', card).textContent.trim();
      const line = '1 x ' + name + ' — ' + price;
      if (cart.indexOf(line) === -1) cart.push(line);

      cartPill.hidden = false;
      cartCount.textContent = String(cart.length);
      listArea.value = cart.join('\n');

      btn.textContent = '✓';
      btn.classList.add('is-done');
      setTimeout(function () { btn.textContent = '+'; btn.classList.remove('is-done'); }, 1100);

      say(name + ' — ' + I18N[LANG]._added);
    });
  });

  /* ─────────── 8. order form ─────────── */
  const form = $('#orderForm'), ok = $('#formOk');

  function bad(field, state) { field.closest('.fld').classList.toggle('is-bad', state); }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.elements['name'], phone = form.elements['phone'];
    let valid = true;

    if (name.value.trim().length < 2) { bad(name, true); valid = false; } else bad(name, false);
    if (phone.value.trim().length < 4) { bad(phone, true); valid = false; } else bad(phone, false);
    if (!valid) {
      const first = $('.fld.is-bad input', form);
      if (first) first.focus();
      return;
    }

    const list = listArea.value.trim();
    if (!list) { say(I18N[LANG]._empty); listArea.focus(); return; }

    /* both stores keep a <select> in the DOM — use the visible one */
    const sel = $$('select[name="type"]', form).filter(function (s) { return s.offsetParent !== null; })[0];
    const D = I18N[LANG];
    const msg =
      (BRAND === 'mavera' ? 'Bereket Mavera' : 'Bereket Et Dünyası') + ' — ' + t(D, 'fH') + '\n' +
      '— — — — —\n' +
      t(D, 'lName') + ': ' + name.value.trim() + '\n' +
      t(D, 'lPhone') + ': ' + phone.value.trim() + '\n' +
      t(D, 'lType') + ': ' + (sel ? sel.value : '') + '\n' +
      t(D, 'lList') + ':\n' + list;

    copy(msg);
    ok.hidden = false;
    say(I18N[LANG]._sent);

    setTimeout(function () {
      ok.hidden = true;
      form.reset();
      applyLang(LANG);
      cart.length = 0;
      cartPill.hidden = true;
    }, 9000);
  });

  form.addEventListener('input', function (e) {
    const fld = e.target.closest('.fld');
    if (fld) fld.classList.remove('is-bad');
  });

  /* ─────────── 9. year ─────────── */
  $('#yr').textContent = String(new Date().getFullYear());

})();
