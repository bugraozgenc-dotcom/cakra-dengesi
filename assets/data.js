/* Çakra Dengesi — içerik: çakralar, sorular, takip soruları.
   Seçeneklerdeki "s" alanı o cevabın hangi işarete kaç puan verdiğini söyler:
   "kok.az" = Kök az çalışıyor işareti, "kalp.cok" = Kalp çok çalışıyor işareti,
   "x.den" = dengeli işareti. Diğer anahtarlar: ic / dis (içeriden–dışarıdan yaşam),
   f_* (arzu–niyet–düşünce–eylem zinciri), kacis / dunya / rehber. */
(function (root) {
  'use strict';
  var CD = (root.CD = root.CD || {});

  CD.CAKRALAR = [
    {
      id: 'kok', ad: 'Kök', tam: 'Kök çakra', nitelik: 'Eril',
      tema: 'Hayatta kalma, güvende olma, aidiyet, hayata bağlanma',
      donem: '0–2 yaş', donemBas: 0,
      donemTema: 'sağlıklı kalmak, yaşamsal ihtiyaçların karşılanması, istenmiş ve kabul edilmiş hissetmek',
      az: 'bağlılık eksikliği, çok fikir ama gerçekleştirememe, sık taşınma, finansal zayıflık, aidiyet duygusunun oluşmaması',
      cok: 'her şeyi kendine isteme, fizikselliğe aşırı bağlılık, maneviyata karşı katılık, değişim korkusu',
      den: 'güvende hissetme, kararlarının arkasında durma, fikirleri gerçekleştirme, coşku'
    },
    {
      id: 'sakral', ad: 'Sakral', tam: 'Sakral çakra', nitelik: 'Dişil',
      tema: 'Duygular, yaratıcılık, fikirleri dünyaya yansıtma ve anlaşılabilir olma',
      donem: '3–7 yaş', donemBas: 3,
      donemTema: 'onaylanma, ilişki kurma, ailesine yakın olup güvende ve kabul edilmiş hissetme',
      az: 'arzu, tutku ve yakınlık eksikliği, zevk reddi, ilişki korkuları, fikirlerini karşıya geçirmekte zorlanma',
      cok: 'aşırı duygusallık, doyumsuzluk, manipülatif şekilde ilgi çekme, kriz bağımlılığı',
      den: 'adil olabilme, etkili iletişim, olumsuz duygunun azalması, aynı fikir çatısı altında buluşabilme'
    },
    {
      id: 'solar', ad: 'Solar', tam: 'Solar çakra', nitelik: 'Eril',
      tema: 'Öz değer, irade, kişisel güç, duyarlılık, öfke',
      donem: '8–24 yaş', donemBas: 8,
      donemTema: 'farklılaşma, benlik saygısı, yetenek ve becerilerin farkına varma, saygı kazanma',
      az: 'özgüven eksikliği, zayıf irade, kurban rolü, kolay manipüle edilme, pasiflik',
      cok: 'hâkimiyet, kontrolcülük, agresiflik, güç açlığı, rekabetçilik, kibir',
      den: 'gayretli, kendinden emin, neşeli, özsaygısı yüksek olma'
    },
    {
      id: 'kalp', ad: 'Kalp', tam: 'Kalp çakrası', nitelik: 'Dişil',
      tema: 'Kendini sevme, sınırlar, kabul, kendine şefkat',
      donem: '25–39 yaş', donemBas: 25,
      donemTema: 'bireyselleşme, kimlik, özgürlük ve değerleri genişletme',
      az: 'geri çekilme, hoşgörüsüzlük, yargılayıcılık, sürekli eleştirme, empati eksikliği',
      cok: 'muhtaçlık hissi, aşırı fedakârlık, çok verme ve çok talep etme, kıskançlık, zayıf sınırlar, güçlü hissetme ihtiyacı',
      den: 'kendini olduğu gibi kabul etme, sınırlarını çizebilme, kendine ve başkalarına saygı duyabilme'
    },
    {
      id: 'bogaz', ad: 'Boğaz', tam: 'Boğaz çakrası', nitelik: 'Eril',
      tema: 'İfade: konuşma, yazı, hareket, müzik; kendini tanıma',
      donem: '40–49 yaş', donemBas: 40,
      donemTema: 'kendini gerçekleştirme, hayatın amacını ve anlamını bulma, bunu ifade etme',
      az: 'konuşma korkusu, iletişim eksikliği, içe kapanıklık, utangaçlık, etkisiz konuşma',
      cok: 'çok konuşma, baskın ses, manipülatör tavır, dinleyicinin anlamakta zorlanması',
      den: 'güçlü, kendinden emin, cesur, sorumluluk sahibi olma, sınırlarını bilme'
    },
    {
      id: 'alin', ad: 'Alın', tam: 'Alın çakrası', nitelik: 'Dişil',
      tema: 'Sezgi, ruhsal bağ, düşünceler',
      donem: '50–59 yaş', donemBas: 50,
      donemTema: 'içselleştirme, fark yaratma, yüksek duygusal enerji',
      az: 'kendi gerçeğini reddetme, sorgulama eksikliği, tek yönlü gerçekler',
      cok: 'yanılgı, gerçeklikten kopma hissi, takıntılı olma',
      den: 'kendini keşfetme, sorgulama, sezgisini önce kendi için kullanma'
    },
    {
      id: 'tac', ad: 'Taç', tam: 'Taç çakra', nitelik: 'Tarafsız',
      tema: 'Ruhsal bağlantı, potansiyel, arzu',
      donem: null, donemBas: null, donemTema: null,
      az: 'katı inanç sistemlerine bağlılık, maneviyattan kopma, ilgisizlik',
      cok: 'karışıklık, doğruyu bulamama, çok fazla düşünme, kaçış arayışları',
      den: 'potansiyelinin farkında olma, ruhsal bağı ve gündelik hayatı bir arada taşıma'
    }
  ];

  CD.BOLUMLER = {
    1: { ad: 'Fiziksel temel', alt: 'Kök, Sakral, Solar' },
    2: { ad: 'Kendini sevme', alt: 'Kalp' },
    3: { ad: 'İfade ve sezgi', alt: 'Boğaz, Alın' },
    4: { ad: 'Potansiyel ve akış', alt: 'Taç ve genel denge' }
  };

  CD.YAS = [
    { k: '18-24', t: '18–24', ust: 24 },
    { k: '25-39', t: '25–39', ust: 39 },
    { k: '40-49', t: '40–49', ust: 49 },
    { k: '50-59', t: '50–59', ust: 59 },
    { k: '60+', t: '60 ve üzeri', ust: 120 },
    { k: 'yok', t: 'Belirtmek istemiyorum', ust: null }
  ];

  /* alan: "içeriden dışarıya" bölümünde cevabın hangi başlık altında gösterileceği */
  CD.SORULAR = [
    /* ───────── BÖLÜM 1 — KÖK ───────── */
    {
      id: 'k1', c: 'kok', b: 1, kisa: 'Gündelik güven',
      q: 'Gündelik hayatında kendini ne kadar güvende hissediyorsun?',
      o: [
        { k: 'a', t: 'Genelde güvendeyim; ayağım yere basıyor', s: { 'kok.den': 2 }, guc: 'Gündelik hayatta ayağının yere bastığını hissediyorsun.' },
        { k: 'b', t: 'Dışarıdan her şey yolunda, ama içimde hep bir tetikte olma hali var', s: { 'kok.az': 2 } },
        { k: 'c', t: 'Güvenim sahip olduklarıma bağlı; azalırlarsa huzurum kaçar', s: { 'kok.cok': 2 } },
        { k: 'd', t: 'Çoğu zaman güvende hissetmiyorum', s: { 'kok.az': 3 } }
      ]
    },
    {
      id: 'k2', c: 'kok', b: 1, kisa: 'Para, ev ve iş',
      q: 'Para, ev ve iş konusunda gelecek aklına geldiğinde içinde ne oluyor?',
      o: [
        { k: 'a', t: 'Sakinim; bir şekilde yolunu bulacağımı biliyorum', s: { 'kok.den': 2 }, guc: 'Para, ev ve iş konusunda geleceği düşünürken sakin kalabiliyorsun.' },
        { k: 'b', t: 'Sürekli bir kaygı taşıyorum; ne kadar olsa yetmeyecek gibi', s: { 'kok.az': 2 } },
        { k: 'c', t: 'Biriktirip garantiye almadan rahat edemiyorum', s: { 'kok.cok': 2 } },
        { k: 'd', t: 'Bu konuları pek düşünmüyorum; kendi haline bırakıyorum', s: { 'kok.az': 1 } }
      ]
    },
    {
      id: 'k3', c: 'kok', b: 1, kisa: 'Fikirler',
      q: 'Aklına bir fikir geldiğinde genelde ne oluyor?',
      o: [
        { k: 'a', t: 'Çok fikrim oluyor ama çoğu fikir olarak kalıyor', s: { 'kok.az': 2, f_eylem: 2 } },
        { k: 'b', t: 'Başlıyorum, bir süre sonra bırakıp yenisine geçiyorum', s: { 'kok.az': 1, f_eylem: 1 } },
        { k: 'c', t: 'Aklıma koyduğumu genelde hayata geçiriyorum', s: { 'kok.den': 2, f_ok: 1 }, guc: 'Aklına koyduğunu hayata geçirebiliyorsun.' },
        { k: 'd', t: 'Yeni fikirlerden çok, bildiğim düzeni korumayı seçiyorum', s: { 'kok.cok': 1 } }
      ]
    },
    {
      id: 'k4', c: 'kok', b: 1, kisa: 'Para ve başarı isteği', alan: 'arzu',
      q: 'Para, başarı ya da güç istediğinde bunun arkasında en çok ne var?',
      o: [
        { k: 'a', t: 'Aileme ya da çevreme kendimi kanıtlama isteği', s: { 'kok.cok': 2, dis: 2 } },
        { k: 'b', t: 'Rahat ve güvende yaşama isteği', s: { 'kok.den': 1, ic: 1 } },
        { k: 'c', t: 'Kendi seçtiğim bir hayatı kurma isteği', s: { 'kok.den': 1, ic: 2 }, guc: 'Parayı ve başarıyı kendi seçtiğin bir hayat için istiyorsun.' },
        { k: 'd', t: 'Bunları istemek bana pek doğru gelmiyor; uzak duruyorum', s: { 'kok.az': 1, kacis: 1 } }
      ]
    },
    {
      id: 'k5', c: 'kok', b: 1, kisa: 'Aidiyet', alan: 'eylem',
      q: 'Bir yere, bir aileye ya da bir topluluğa ait olduğunu hissediyor musun?',
      o: [
        { k: 'a', t: 'Evet; ait olduğum yerler ve insanlar var', s: { 'kok.den': 2 }, guc: 'Ait olduğun yerler ve insanlar var.' },
        { k: 'b', t: 'Ait kalmak için çok veriyorum; vermeyi bırakırsam yerim kalmaz gibi', s: { 'kok.az': 1, 'kalp.cok': 2, dis: 1 } },
        { k: 'c', t: 'Hiçbir yere tam ait hissetmiyorum; sık sık yer, iş ya da çevre değiştiriyorum', s: { 'kok.az': 2 } },
        { k: 'd', t: 'Ait olduklarıma sıkı sıkı tutunuyorum; değişmelerinden korkuyorum', s: { 'kok.cok': 2 } }
      ]
    },

    /* ───────── BÖLÜM 1 — SAKRAL ───────── */
    {
      id: 's1', c: 'sakral', b: 1, kisa: 'Kendi tanımların', alan: 'dusunce',
      q: 'Aşk, iyilik, masumiyet gibi kavramları düşündüğünde tanımların nereden geliyor?',
      o: [
        { k: 'a', t: 'Yaşadıklarımdan çıkardığım, bana ait tanımlarım var', s: { 'sakral.den': 2, ic: 2 }, guc: 'Aşk, iyilik gibi kavramlar için kendi tanımlarını kurmuşsun.' },
        { k: 'b', t: 'Çoğu ailemden, çevremden ya da okuduklarımdan; pek sorgulamadım', s: { 'sakral.az': 1, dis: 2 } },
        { k: 'c', t: 'Kendi tanımım var ama onay görmeyince değiştiriyorum', s: { 'sakral.az': 1, dis: 2 } },
        { k: 'd', t: 'Bu kavramlar bana uzak; üzerine pek düşünmem', s: { 'sakral.az': 2 } }
      ]
    },
    {
      id: 's2', c: 'sakral', b: 1, kisa: 'Değişim', alan: 'arzu',
      q: 'Değişmek istediğin bir yanın olduğunda seni en çok ne durduruyor?',
      o: [
        { k: 'a', t: 'Değişirsem sevilmeyeceğim korkusu', s: { 'sakral.az': 1, 'kalp.cok': 1, dis: 2 } },
        { k: 'b', t: 'Nereden başlayacağımı bilmemek', s: { f_niyet: 1 } },
        { k: 'c', t: 'Pek bir şey durdurmuyor; gerektiğinde değişiyorum', s: { 'sakral.den': 2, ic: 1 }, guc: 'Gerektiğinde değişebiliyorsun.' },
        { k: 'd', t: 'Hiçbir şey; sürekli değişmek istiyorum ama hiçbiri yetmiyor', s: { 'sakral.cok': 2 } }
      ]
    },
    {
      id: 's3', c: 'sakral', b: 1, kisa: 'Anlatabilmek',
      q: 'Bir fikrini ya da duygunu karşındakine anlatmaya çalıştığında genelde ne oluyor?',
      o: [
        { k: 'a', t: 'Çoğunlukla anlaşılıyorum', s: { 'sakral.den': 2, 'bogaz.den': 1 }, guc: 'Fikrini ve duygunu karşındakine geçirebiliyorsun.' },
        { k: 'b', t: 'İçimde net ama karşıya geçiremiyorum; yanlış anlaşılıyorum', s: { 'sakral.az': 2, 'bogaz.az': 1 } },
        { k: 'c', t: 'Duygum öne geçiyor; anlatırken büyüyor, konu dağılıyor', s: { 'sakral.cok': 2 } },
        { k: 'd', t: 'Anlatmaya pek kalkışmıyorum; kendime saklıyorum', s: { 'sakral.az': 1, 'bogaz.az': 2 } }
      ]
    },
    {
      id: 's4', c: 'sakral', b: 1, kisa: 'İlgi görmediğinde', alan: 'eylem',
      q: 'Yakın bir ilişkinde ilgi görmediğini hissettiğinde ne yapıyorsun?',
      o: [
        { k: 'a', t: 'Ne istediğimi açıkça söylüyorum', s: { 'sakral.den': 2, 'bogaz.den': 1 }, guc: 'İhtiyacını açıkça söyleyebiliyorsun.' },
        { k: 'b', t: 'Karşımdakinin fark etmesini bekliyorum; ilk adımı atmıyorum', s: { 'sakral.az': 1, 'bogaz.az': 1, dis: 1 } },
        { k: 'c', t: 'Küserek ya da bir sorun çıkararak ilgiyi üzerime çekiyorum', s: { 'sakral.cok': 2, 'kalp.cok': 1 } },
        { k: 'd', t: 'Geri çekiliyorum; zaten kimseye fazla yaklaşmam', s: { 'sakral.az': 2, 'kalp.az': 1 } }
      ]
    },
    {
      id: 's5', c: 'sakral', b: 1, kisa: 'Keyif',
      q: 'Sırf hoşuna gittiği için yaptığın şeylerle ilişkin nasıl?',
      o: [
        { k: 'a', t: 'Kendime keyif için zaman ayırabiliyorum', s: { 'sakral.den': 2 }, guc: 'Kendine keyif için yer açabiliyorsun.' },
        { k: 'b', t: 'Keyif almak bana suçluluk veriyor; önce işler bitmeli', s: { 'sakral.az': 2 } },
        { k: 'c', t: 'Bir şey hoşuma gidince ölçüyü kaçırıyorum; durmak zor oluyor', s: { 'sakral.cok': 2 } },
        { k: 'd', t: 'Neyin bana keyif verdiğini pek bilmiyorum', s: { 'sakral.az': 1, f_arzu: 2 } }
      ]
    },

    /* ───────── BÖLÜM 1 — SOLAR ───────── */
    {
      id: 'o1', c: 'solar', b: 1, kisa: '“Anlamadım” diyebilmek', alan: 'eylem',
      q: 'Bir sohbette ya da toplantıda konuşulanı anlamadığında ne yapıyorsun?',
      o: [
        { k: 'a', t: '“Anlamadım” deyip soruyorum', s: { 'solar.den': 2, 'bogaz.den': 1 }, guc: '“Anlamadım” diyebiliyorsun.' },
        { k: 'b', t: 'Anlamış gibi yapıyorum; sormak beni küçük düşürecek gibi geliyor', s: { 'solar.az': 2, dis: 1 } },
        { k: 'c', t: 'Susuyorum; sesimi çıkarmamaya alışkınım', s: { 'solar.az': 2, 'bogaz.az': 1 } },
        { k: 'd', t: 'Anlamadığım pek olmaz; konuyu genelde ben yönlendiririm', s: { 'solar.cok': 2 } }
      ]
    },
    {
      id: 'o2', c: 'solar', b: 1, kisa: 'Ertelediklerin',
      q: 'Yapmak isteyip ertelediğin şeylere baktığında hangisi sana en yakın?',
      o: [
        { k: 'a', t: 'Yıllardır “seneye yaparım” dediğim en az bir şey var', s: { 'solar.az': 2, f_eylem: 2 } },
        { k: 'b', t: 'Hata yapmaktan korktuğum için başlamadığım şeyler var', s: { 'solar.az': 2, f_eylem: 1 } },
        { k: 'c', t: 'Ertelediklerim oluyor ama çoğuna bir noktada başlıyorum', s: { 'solar.den': 2, f_ok: 1 }, guc: 'Ertelesen de çoğu şeye bir noktada başlıyorsun.' },
        { k: 'd', t: 'Beklemem; düşünmeden atlarım, sonucuna sonra bakarım', s: { 'solar.cok': 1, f_ters: 2 } }
      ]
    },
    {
      id: 'o3', c: 'solar', b: 1, kisa: 'Başarı tanımın', alan: 'dusunce',
      q: 'Senin için başarı ne demek?',
      o: [
        { k: 'a', t: 'Başkalarının görüp takdir ettiği sonuçlar: unvan, para, konum', s: { 'kok.cok': 1, dis: 2 } },
        { k: 'b', t: 'Zor bir geceyi tek başıma atlatıp ertesi gün ayağa kalkmak da başarıdır', s: { 'solar.den': 2, ic: 1 }, guc: 'Ayakta kalmayı da başarı sayabiliyorsun.' },
        { k: 'c', t: 'Başkalarından daha iyi olmak, öne geçmek', s: { 'solar.cok': 2, dis: 1 } },
        { k: 'd', t: 'Kendimi pek başarılı görmüyorum; başardıklarım aklıma gelmiyor', s: { 'solar.az': 2 } }
      ]
    },
    {
      id: 'o4', c: 'solar', b: 1, kisa: 'Duyarlılık', alan: 'eylem',
      q: 'Başkalarının duygularına ve ihtiyaçlarına duyarlılığın seni nasıl etkiliyor?',
      o: [
        { k: 'a', t: 'Duyarlıyım ama kendi ihtiyacımı da gözetebiliyorum', s: { 'solar.den': 2, 'kalp.den': 1 }, guc: 'Başkalarına duyarlı kalırken kendi ihtiyacını da gözetiyorsun.' },
        { k: 'b', t: 'Herkesi anlamaya çalışırken tükeniyorum', s: { 'kalp.cok': 2, 'solar.az': 1 } },
        { k: 'c', t: '“İyi biri” olmak için sık sık kendi isteğimden vazgeçiyorum', s: { 'kalp.cok': 2, 'solar.az': 2, dis: 1 } },
        { k: 'd', t: 'Başkalarının ne hissettiğiyle pek ilgilenmem', s: { 'kalp.az': 2 } }
      ]
    },
    {
      id: 'o5', c: 'solar', b: 1, kisa: 'Fikir ayrılığı', alan: 'eylem',
      q: 'Biri seninle aynı fikirde olmadığında ya da işler istediğin gibi gitmediğinde ne oluyor?',
      o: [
        { k: 'a', t: 'Fikrimi söylerim, sonra ortak bir yol ararız', s: { 'solar.den': 2 }, guc: 'Fikir ayrılığında hem fikrini söylüyor hem ortak yol arıyorsun.' },
        { k: 'b', t: 'Benim dediğim olana kadar bastırırım; kontrol bende olmalı', s: { 'solar.cok': 2 } },
        { k: 'c', t: 'Öfkelenirim; sesim yükselir', s: { 'solar.cok': 2 } },
        { k: 'd', t: 'Çabuk ikna olurum; karşımdaki ne derse ona uyarım', s: { 'solar.az': 2, dis: 1 } }
      ]
    },

    /* ───────── BÖLÜM 2 — KALP ───────── */
    {
      id: 'h1', c: 'kalp', b: 2, kisa: 'Kendinle ilişkin', alan: 'dusunce',
      q: 'Kendinle ilişkini nasıl tarif edersin?',
      o: [
        { k: 'a', t: 'Kendimi olduğum gibi kabul ediyorum', s: { 'kalp.den': 2 }, guc: 'Kendini olduğun gibi kabul ettiğini söylüyorsun.' },
        { k: 'b', t: 'Kendimi seviyorum ama bunu hissetmek için başkalarının ilgisine ihtiyacım var', s: { 'kalp.cok': 2, dis: 2 } },
        { k: 'c', t: 'Kendime karşı sertim; kendimi sık sık eleştiririm', s: { 'kalp.az': 2 } },
        { k: 'd', t: 'Bunu hiç düşünmedim', s: {} }
      ]
    },
    {
      id: 'h2', c: 'kalp', b: 2, kisa: 'İncitildiğinde',
      q: 'En son biri seni incittiğinde ne yaptın?',
      o: [
        { k: 'a', t: 'Sınırımı söyledim', s: { 'kalp.den': 2, 'bogaz.den': 1 }, guc: 'İncitildiğinde sınırını söyleyebilmişsin.' },
        { k: 'b', t: 'Sustum, katlandım; ilişki bozulmasın istedim', s: { 'kalp.cok': 2, 'bogaz.az': 1 } },
        { k: 'c', t: 'Uzaklaştım; bir daha da konuşmadım', s: { 'kalp.az': 2 } },
        { k: 'd', t: 'Sert çıktım; ben de onu incittim', s: { 'kalp.az': 1, 'solar.cok': 1 } }
      ]
    },
    {
      id: 'h3', c: 'kalp', b: 2, kisa: 'Verme ve alma',
      q: 'İlişkilerinde verme ve alma dengesi nasıl?',
      o: [
        { k: 'a', t: 'Genelde veren taraf benim; karşılığını da pek istemem', s: { 'kalp.cok': 2 } },
        { k: 'b', t: 'Çok veririm, karşılığında çok da beklerim; alamayınca kırılırım', s: { 'kalp.cok': 2, 'sakral.cok': 1 } },
        { k: 'c', t: 'Aşağı yukarı dengede', s: { 'kalp.den': 2 }, guc: 'İlişkilerinde verme ve alma aşağı yukarı dengede.' },
        { k: 'd', t: 'Vermekte zorlanırım; mesafeli dururum', s: { 'kalp.az': 2 } }
      ]
    },
    {
      id: 'h4', c: 'kalp', b: 2, kisa: 'Sevgiyi gösterme biçimin', alan: 'eylem',
      q: 'Sevdiğini nasıl gösteriyorsun, ve bu biçim sana nereden geliyor?',
      o: [
        { k: 'a', t: 'Ailemde gördüğüm gibi: hediyeyle, kızarak ya da fedakârlık yaparak', s: { 'kalp.cok': 1, dis: 1 } },
        { k: 'b', t: 'Ailemde gördüğümün tam tersini yapmaya çalışarak', s: { dis: 1 } },
        { k: 'c', t: 'Zamanla kendi yolumu buldum; karşımdakine nasıl iyi geliyorsa öyle', s: { 'kalp.den': 1, ic: 2 }, guc: 'Sevgiyi göstermek için kendi yolunu bulmuşsun.' },
        { k: 'd', t: 'Sevgimi göstermekte zorlanırım', s: { 'kalp.az': 2 } }
      ]
    },
    {
      id: 'h5', c: 'kalp', b: 2, kisa: 'Kendini kanıtlama', alan: 'arzu',
      q: 'Ailenin gözüne girmek için kendini kanıtlamaya çalıştığın oldu mu?',
      o: [
        { k: 'a', t: 'Evet, hâlâ da sürüyor', s: { 'kalp.cok': 1, dis: 2 } },
        { k: 'b', t: 'Bir dönem oldu, artık bıraktım', s: { 'kalp.den': 1, ic: 1 }, guc: 'Kendini kanıtlama çabasını bırakabilmişsin.' },
        { k: 'c', t: 'Hayır, buna ihtiyaç duymadım', s: { ic: 1 } },
        { k: 'd', t: 'Aileme değil ama başka insanlara kendimi kanıtlamaya çalışıyorum', s: { 'solar.cok': 1, dis: 2 } }
      ]
    },
    {
      id: 'h6', c: 'kalp', b: 2, kisa: 'Affetmek', alan: 'eylem',
      q: 'Affetmek konusunda hangisi sana en yakın?',
      o: [
        { k: 'a', t: 'Birini affetmek zorunda hissediyorum; “affettim” diyorum ama içim rahat değil', s: { 'kalp.cok': 2, dis: 1 } },
        { k: 'b', t: 'Başkalarını affedebiliyorum ama kendimi affedemiyorum', s: { 'kalp.cok': 1 } },
        { k: 'c', t: 'Kendimi affedebildim; kimseyi affetmek zorunda da hissetmiyorum', s: { 'kalp.den': 2, ic: 1 }, guc: 'Kendini affedebilmişsin.' },
        { k: 'd', t: 'Ne kendimi ne başkasını affedebiliyorum; kırgınlıklarımı taşıyorum', s: { 'kalp.az': 2 } }
      ]
    },

    /* ───────── BÖLÜM 3 — BOĞAZ ───────── */
    {
      id: 'b1', c: 'bogaz', b: 3, kisa: 'İfade yolların',
      q: 'Kendini en çok hangi yolla ifade ediyorsun?',
      o: [
        { k: 'a', t: 'Yalnızca konuşarak', s: {} },
        { k: 'b', t: 'Konuşmanın yanında yazı, müzik, hareket ya da başka bir üretimle', s: { 'bogaz.den': 2, 'sakral.den': 1 }, guc: 'Kendini konuşmanın yanında başka yollarla da ifade ediyorsun.' },
        { k: 'c', t: 'Konuşmak zor geliyor; yazarak ya da başka yollarla anlatıyorum', s: { 'bogaz.den': 1 }, guc: 'Konuşmak zor geldiğinde kendine başka bir ifade yolu bulmuşsun.' },
        { k: 'd', t: 'Kendimi pek ifade etmiyorum', s: { 'bogaz.az': 2 } }
      ]
    },
    {
      id: 'b2', c: 'bogaz', b: 3, kisa: 'Basit bir soruya cevap', alan: 'eylem',
      q: 'Sana basit bir soru sorulduğunda nasıl cevap veriyorsun?',
      o: [
        { k: 'a', t: 'Kısa ve net', s: { 'bogaz.den': 2 }, guc: 'Basit bir soruya kısa ve net cevap verebiliyorsun.' },
        { k: 'b', t: 'Uzatıyorum; kendimi açıklama, haklı çıkarma ihtiyacı duyuyorum', s: { 'bogaz.cok': 2, dis: 1 } },
        { k: 'c', t: 'Geçiştiriyorum; ne düşündüğümü pek belli etmem', s: { 'bogaz.az': 2 } },
        { k: 'd', t: 'Sözü ben alırım; karşımdaki araya girmekte zorlanır', s: { 'bogaz.cok': 2 } }
      ]
    },
    {
      id: 'b3', c: 'bogaz', b: 3, kisa: '“Hayır” demek', alan: 'eylem',
      q: '“Hayır” demen gerektiğinde ne oluyor?',
      o: [
        { k: 'a', t: 'Net bir şekilde “hayır” diyorum', s: { 'bogaz.den': 2, 'kalp.den': 1 }, guc: '“Hayır” diyebiliyorsun.' },
        { k: 'b', t: 'Diyemiyorum; “evet” deyip sonra içime atıyorum', s: { 'bogaz.az': 2, 'kalp.cok': 1 } },
        { k: 'c', t: '“Hayır” demek yerine kapanıyorum, ortadan kayboluyorum', s: { 'bogaz.az': 2 } },
        { k: 'd', t: '“Hayır” diyorum ama uzun uzun gerekçe sayıp kendimi savunuyorum', s: { 'bogaz.cok': 1, dis: 1 } }
      ]
    },
    {
      id: 'b4', c: 'bogaz', b: 3, kisa: 'İçine attıkların',
      q: 'Söyleyemediğin, içine attığın şeyler var mı?',
      o: [
        { k: 'a', t: 'Pek yok; söylemem gerekeni söylerim', s: { 'bogaz.den': 2 }, guc: 'Söylemen gerekeni içinde tutmuyorsun.' },
        { k: 'b', t: 'Var; yıllardır taşıdıklarım bile var', s: { 'bogaz.az': 2 } },
        { k: 'c', t: 'Söylerim ama biriktikten sonra, öfkeyle çıkar', s: { 'bogaz.cok': 1, 'solar.cok': 1 } },
        { k: 'd', t: 'Çok konuşurum ama asıl meseleyi hiç açmam', s: { 'bogaz.cok': 1, 'bogaz.az': 1 } }
      ]
    },
    {
      id: 'b5', c: 'bogaz', b: 3, kisa: 'Kendini tanımlama', alan: 'dusunce',
      q: 'Kendini birine anlatırken en çok hangisini yaparsın?',
      o: [
        { k: 'a', t: '“İyi ki onun gibi değilim” der, kendimi başkalarıyla kıyaslayarak anlatırım', s: { 'bogaz.az': 1, dis: 2 } },
        { k: 'b', t: 'Neyi sevip neyi istemediğimi kendi cümlelerimle anlatırım', s: { 'bogaz.den': 2, ic: 2 }, guc: 'Kendini kendi cümlelerinle anlatabiliyorsun.' },
        { k: 'c', t: 'Başkalarının hakkımda söylediklerini tekrar ederim', s: { 'bogaz.az': 1, dis: 2 } },
        { k: 'd', t: 'Kendimi anlatmakta zorlanırım; kim olduğumu tam bilmiyorum', s: { 'bogaz.az': 2, f_arzu: 1 } }
      ]
    },

    /* ───────── BÖLÜM 3 — ALIN ───────── */
    {
      id: 'a1', c: 'alin', b: 3, kisa: 'Karar verirken', alan: 'eylem',
      q: 'Önemli bir karar verirken en çok neye dayanırsın?',
      o: [
        { k: 'a', t: 'Sezgilerime; çoğu kararı onlarla veririm', s: { 'alin.den': 1 } },
        { k: 'b', t: 'Sezgimi dinlerim ama bilgiyle de sınarım', s: { 'alin.den': 2 }, guc: 'Sezgini dinliyor, bilgiyle de sınıyorsun.' },
        { k: 'c', t: 'Somut kanıta; sezgilerime pek güvenmem', s: { 'alin.az': 1 } },
        { k: 'd', t: 'İçimden çok ses geliyor; hangisine güveneceğimi bilemiyorum', s: { 'alin.cok': 1, 'tac.cok': 1, f_niyet: 1 } },
        { k: 'e', t: 'Bir rehbere, hocaya ya da danıştığım birine; sormadan karar veremem', s: { 'alin.az': 1, dis: 2, rehber: 2 } }
      ]
    },
    {
      id: 'a2', c: 'alin', b: 3, kisa: 'İlk izlenim',
      q: 'Birini ilk gördüğünde “bu kişi iyi biri değil” gibi bir his geldiğinde ne yaparsın?',
      o: [
        { k: 'a', t: 'Hisse güvenir, uzak dururum; genelde haklı çıkarım', s: { 'alin.az': 2 } },
        { k: 'b', t: 'Hissi not ederim ama kişiyi tanıyana kadar hüküm vermem', s: { 'alin.den': 2 }, guc: 'İlk izlenimini hükme çevirmeden bekleyebiliyorsun.' },
        { k: 'c', t: 'Bu his kafama takılır; senaryolar kurar, günlerce düşünürüm', s: { 'alin.cok': 2 } },
        { k: 'd', t: 'Bana böyle hisler pek gelmez', s: {} }
      ]
    },
    {
      id: 'a3', c: 'alin', b: 3, kisa: 'Korkuların kaynağı',
      q: 'En büyük korkularını düşündüğünde, bunlar sana nereden geliyor?',
      o: [
        { k: 'a', t: 'Çoğunu ailemden ya da çevremden devraldığımı fark ediyorum', s: { 'alin.den': 1 }, guc: 'Korkularının bir kısmını nereden devraldığını fark etmişsin.' },
        { k: 'b', t: 'Kendi yaşadığım bir olaydan kaldı', s: { 'alin.den': 1 } },
        { k: 'c', t: 'Nereden geldiğini hiç sorgulamadım', s: { 'alin.az': 2 } },
        { k: 'd', t: 'Korkularımı zihnimde büyütürüm; olmamış şeyleri olmuş gibi kurarım', s: { 'alin.cok': 2 } }
      ]
    },
    {
      id: 'a4', c: 'alin', b: 3, kisa: 'Kendi doğrun', alan: 'dusunce',
      q: 'Doğru olduğuna inandığın bir şeyi başkaları kabul etmediğinde ne olur?',
      o: [
        { k: 'a', t: 'Kendi doğrumu yaşarım; herkesin ikna olması gerekmez', s: { 'alin.den': 2, ic: 1 }, guc: 'Kendi doğrunu, herkesi ikna etmeye çalışmadan yaşayabiliyorsun.' },
        { k: 'b', t: 'İkna etmeye takılırım; anlatmadan duramam', s: { 'alin.cok': 2, 'bogaz.cok': 1, dis: 1 } },
        { k: 'c', t: 'Kendi doğrumdan şüphe eder, onlarınkini kabul ederim', s: { 'alin.az': 2, dis: 2 } },
        { k: 'd', t: 'Başka bir doğrunun olabileceğini pek düşünmem', s: { 'alin.az': 2 } }
      ]
    },

    /* ───────── BÖLÜM 4 — TAÇ ───────── */
    {
      id: 't1', c: 'tac', b: 4, kisa: 'Çocukluk isteğin', alan: 'arzu',
      q: 'Çocukken ne olmak istediğini hatırlıyor musun? Bugünkü hayatın ona ne kadar yakın?',
      o: [
        { k: 'a', t: 'Hatırlıyorum; bugün yaptığım şey bir şekilde ona yakın', s: { 'tac.den': 2, ic: 1 }, guc: 'Bugünkü hayatın, çocukken olmak istediğine yakın.' },
        { k: 'b', t: 'Hatırlıyorum; uzak ama hâlâ o yöne adım atıyorum', s: { 'tac.den': 2, f_ok: 1 }, guc: 'Çocukken istediğin şeye doğru hâlâ adım atıyorsun.' },
        { k: 'c', t: 'Hatırlıyorum ama bugünkü hayatım ondan çok uzak', s: { 'tac.az': 1, f_arzu: 1 } },
        { k: 'd', t: 'Hatırlamıyorum', s: { 'tac.az': 1 } }
      ]
    },
    {
      id: 't2', c: 'tac', b: 4, kisa: 'Çabalamayı bıraktığında',
      q: 'Mutlu olmaya çabalamayı bıraktığın anlarda ne oluyor?',
      o: [
        { k: 'a', t: 'Genelde zaten iyiyim; mutlu olmak için özel bir çaba harcamam', s: { 'tac.den': 2 }, guc: 'Mutlu olmak için çabalamadan da iyi olabiliyorsun.' },
        { k: 'b', t: 'Bırakamıyorum; hep bir sonraki şeyi kovalıyorum', s: { 'tac.cok': 1, 'sakral.cok': 1 } },
        { k: 'c', t: 'Durduğumda kafam susmuyor; düşünceler içinde kayboluyorum', s: { 'tac.cok': 2, f_dusunce: 2 } },
        { k: 'd', t: 'Pek bir şey ilgimi çekmiyor; isteksiz kalıyorum', s: { 'tac.az': 2, f_arzu: 1 } }
      ]
    },
    {
      id: 't3', c: 'tac', b: 4, kisa: 'Hayatının kaynağı', alan: 'arzu',
      q: 'Bugünkü işin ve hayatın en çok nereden geliyor?',
      o: [
        { k: 'a', t: 'Bana ait bir istekten', s: { 'tac.den': 2, ic: 2, f_ok: 1 }, guc: 'Bugünkü işin ve hayatın sana ait bir istekten geliyor.' },
        { k: 'b', t: 'Ailemin ya da çevremin beklentisinden', s: { 'tac.az': 1, dis: 2, f_arzu: 2 } },
        { k: 'c', t: 'Koşullar böyle getirdi; ben pek seçmedim', s: { 'tac.az': 1, f_arzu: 2 } },
        { k: 'd', t: 'Bir kısmı benim isteğim, bir kısmı mecburiyet', s: { 'tac.den': 1, ic: 1 } }
      ]
    },

    /* ───────── BÖLÜM 4 — GENEL DENGE ───────── */
    {
      id: 'g1', c: 'genel', b: 4, kisa: 'Ruhsal ilgi ve gündelik hayat',
      q: 'Çakra, enerji, meditasyon gibi ruhsal konularla ilgilenmek gündelik hayatını nasıl etkiliyor?',
      o: [
        { k: 'a', t: 'Pek ilgilenmiyorum; bu test ilk temaslarımdan biri', s: {} },
        { k: 'b', t: 'İlgileniyorum; işimi, paramı ve bedenimi de ihmal etmiyorum', s: { dunya: 2, 'tac.den': 1 }, guc: 'Ruhsal ilgini, gündelik hayatını ihmal etmeden sürdürüyorsun.' },
        { k: 'c', t: 'Bu konulara daldıkça iş, para, beden gibi gündelik şeyler geri planda kalıyor', s: { kacis: 2, 'alin.cok': 1, 'tac.cok': 1, 'kok.az': 1 } },
        { k: 'd', t: 'Zor bir duyguyla karşılaşınca “enerjim düşük, tıkanıklık var” deyip konuyu orada bırakıyorum', s: { kacis: 2 } },
        { k: 'e', t: 'Mesafeliyim; elle tutulmayan şeylere pek inanmam', s: { 'kok.cok': 1, 'tac.az': 1 } }
      ]
    },
    {
      id: 'g2', c: 'genel', b: 4, kisa: 'Takıldığın yer',
      q: 'Bir şeyi istediğinde süreç en çok nerede takılıyor?',
      o: [
        { k: 'a', t: 'Ne istediğimi bilmekte zorlanıyorum', s: { f_arzu: 3 } },
        { k: 'b', t: 'İstiyorum ama karar veremiyorum; niyetim netleşmiyor', s: { f_niyet: 3 } },
        { k: 'c', t: 'Karar veriyorum ama nasıl yapacağımı kafamda toparlayamıyorum', s: { f_dusunce: 3 } },
        { k: 'd', t: 'Düşünüyorum, planlıyorum; bir türlü başlamıyorum', s: { f_eylem: 3 } },
        { k: 'e', t: 'Hemen harekete geçiyorum; neden yaptığımı sonradan soruyorum', s: { f_ters: 3 } },
        { k: 'f', t: 'Çoğunlukla istediğimi adıma çevirebiliyorum', s: { f_ok: 3 }, guc: 'İstediğini çoğunlukla adıma çevirebiliyorsun.' }
      ]
    }
  ];

  /* Takip soruları: ebeveyn soruya verilen belirli cevaplardan sonra gelir. */
  CD.TAKIP = [
    {
      id: 'fs1', ebeveyn: 's1', kosul: ['a'], c: 'sakral', b: 1, kisa: 'Tanımlar çatıştığında', alan: 'eylem',
      q: 'Bu tanımlardan biri ailenin ya da çevrenin tanımıyla çatıştığında hangisine göre davranıyorsun?',
      o: [
        { k: 'a', t: 'Kendi tanımıma göre', s: { ic: 2, 'sakral.den': 1 }, guc: 'Çevrenle çatıştığında da kendi tanımına göre davranıyorsun.' },
        { k: 'b', t: 'Çoğu zaman onlarınkine göre; tartışma çıkmasın', s: { dis: 2, 'sakral.az': 1 } },
        { k: 'c', t: 'Duruma göre değişiyor', s: { ic: 1, dis: 1 } }
      ]
    },
    {
      id: 'fo2', ebeveyn: 'o2', kosul: ['a', 'b'], c: 'solar', b: 1, kisa: 'Ertelemenin nedeni', alan: 'arzu',
      q: 'O ertelediğin şeyde seni en çok ne tutuyor?',
      o: [
        { k: 'a', t: 'Hata yapma, rezil olma korkusu', s: { 'solar.az': 1, dis: 1 } },
        { k: 'b', t: 'Onu gerçekten isteyip istemediğimden emin değilim', s: { f_arzu: 2 } },
        { k: 'c', t: 'Vakit ve para; koşullar uygun değil', s: { 'kok.az': 1 } },
        { k: 'd', t: 'Başkalarına ayırdığım zamandan bana kalmıyor', s: { 'kalp.cok': 2 } }
      ]
    },
    {
      id: 'fh3', ebeveyn: 'h3', kosul: ['a', 'b'], c: 'kalp', b: 2, kisa: 'Vermeyi azaltırsan korkun', alan: 'arzu',
      q: 'Vermeyi azaltsan en çok neyden korkarsın?',
      o: [
        { k: 'a', t: 'Sevilmemekten, yalnız kalmaktan', s: { 'kalp.cok': 1, 'kok.az': 1, dis: 2 } },
        { k: 'b', t: 'Bencil ya da kötü biri gibi görünmekten', s: { 'solar.az': 1, dis: 2 } },
        { k: 'c', t: 'Korkmam; vermek hoşuma gidiyor, zorlanmıyorum', s: { 'kalp.den': 1 } },
        { k: 'd', t: 'Hiç düşünmedim', s: {} }
      ]
    },
    {
      id: 'fb3', ebeveyn: 'b3', kosul: ['a'], c: 'bogaz', b: 3, kisa: 'İstemeden “evet” dediğin son an',
      q: 'İstemediğin bir şeye en son ne zaman “evet” dedin?',
      o: [
        { k: 'a', t: 'Bu hafta içinde', s: { 'bogaz.az': 1, 'kalp.cok': 1 } },
        { k: 'b', t: 'Son birkaç ay içinde', s: {} },
        { k: 'c', t: 'Hatırlamıyorum; uzun zaman oldu', s: { 'bogaz.den': 1 } }
      ]
    },
    {
      id: 'fa1', ebeveyn: 'a1', kosul: ['a'], c: 'alin', b: 3, kisa: 'Sezgiyle verilen son karar', alan: 'eylem',
      q: 'Sezgine güvenerek verdiğin son önemli karar nasıl sonuçlandı?',
      o: [
        { k: 'a', t: 'İyi sonuçlandı', s: { 'alin.den': 1 } },
        { k: 'b', t: 'Yanıldım; sonradan bunun korku ya da önyargı olduğunu gördüm', s: { 'alin.az': 1 } },
        { k: 'c', t: 'Aslında karar anında sezgimi değil, başkalarının dediğini dinledim', s: { 'alin.az': 1, dis: 2 } },
        { k: 'd', t: 'Aklıma böyle bir karar gelmiyor', s: {} }
      ]
    },
    {
      id: 'ft1', ebeveyn: 't1', kosul: ['a', 'b', 'c'], c: 'tac', b: 4, kisa: 'Çocukken olmak istediğin', tur: 'metin',
      q: 'Çocukken ne olmak istiyordun?',
      yardim: 'İstersen yaz. Yalnızca raporunda sana geri gösterilir; hiçbir yere gönderilmez.'
    },
    {
      id: 'fg1', ebeveyn: 'g1', kosul: ['c', 'd'], c: 'genel', b: 4, kisa: 'Ertelenen somut konu',
      q: 'Bu yüzden ertelediğin somut bir şey var mı?',
      o: [
        { k: 'a', t: 'Evet; para ya da işle ilgili bir konu', s: { 'kok.az': 1, kacis: 1 } },
        { k: 'b', t: 'Evet; bedenimle ilgili bir konu (hareket, beslenme ya da bir doktor randevusu gibi)', s: { kacis: 1 } },
        { k: 'c', t: 'Evet; bir ilişkide konuşulması gereken bir şey', s: { 'bogaz.az': 1, kacis: 1 } },
        { k: 'd', t: 'Hayır, somut bir şey yok', s: {} }
      ]
    }
  ];

  /* Çalışmayı hazırlayanın notu: yalnızca raporun sonuna doğru ya da kullanıcı sorduğunda gösterilir. */
  CD.KAYNAK = {
    once: 'Çalışmayı hazırlayanın notu: Bu çalışma Sinan Dizman\'ın Benim Spiritüel Rehberim: Çakralar kitabından ortaya çıkartılmıştır. Çakralar hakkında daha çok bilgi sahibi olmak için ',
    baglantiMetni: 'kitabı satın alabilir',
    baglanti: 'https://www.dr.com.tr/kitap/benim-spirituel-rehberim-cakralar/basvuru/kisisel-gelisim/urunno=0002174132001',
    sonra: ' veya Sinan Dizman ile bizzat X veya Instagram üzerinden iletişime geçip sorularını iletebilirsin.'
  };

  CD.ANA_SORU_SAYISI = CD.SORULAR.length;
})(typeof window !== 'undefined' ? window : globalThis);
