/* Çakra Dengesi — rapor. CD.hesapla() sonucunu 15 başlıklı HTML rapora çevirir.
   Buradaki bütün metinler cevaplardan kurallarla seçilir; yorum üretmez. */
(function (root) {
  'use strict';
  var CD = (root.CD = root.CD || {});
  var e = function (s) { return CD.kacir(s); };

  var DURUM = { az: 'Az çalışıyor', cok: 'Çok çalışıyor', den: 'Dengeli', veri: 'Yeterli veri yok' };
  var GUVEN = { dusuk: 'Düşük', orta: 'Orta', yuksek: 'Yüksek' };
  var YON_AD = { az: 'az çalışma', cok: 'çok çalışma' };
  var HALKA = { arzu: 'Arzu', niyet: 'Niyet', dusunce: 'Düşünce', eylem: 'Eylem' };

  var BASLIKLAR = [
    'Genel değerlendirme', 'Yedi çakranın ayrı ayrı analizi', 'Fazlalıklarının haritası',
    'Çakralar arası ilişkiler', 'Kodlama dönemlerin', 'İçeriden dışarıya yaşam',
    'Enerji akışı: arzu, niyet, düşünce, eylem', 'İçsel çelişkilerin', 'Spiritüel kaçış ve dünya hali',
    'En güçlü üç yönün', 'Dengelemek için pratikler', 'Sana özel 30 günlük çalışma',
    'Kendine sorman gereken beş soru', 'Çalışmanın kaynağı ve daha fazla bilgi', 'Sonuç'
  ];
  CD.RAPOR_BASLIKLARI = BASLIKLAR;

  /* Bir bulgunun birlikte okunacağı iki çakra (çalışmanın "çakraları tek tek değerlendirme" kuralı). */
  var ILISKI = {
    kok: {
      az: [['kalp', 'Ait kalmak için çok vermek, güveni kendi zeminine değil başkalarının varlığına bağlar.'], ['tac', 'Düşünceye ve ruhsal arayışa çok yönelmek, köklenmeyi ihmal ettirebilir.']],
      cok: [['solar', 'Kendini kanıtlama ve güç isteği, parayı ve sahip olunanı güvenin tek taşıyıcısı yapabilir.'], ['kalp', 'Kendini kanıtlamaya harcanan hayat, kabule ve yakınlığa yer bırakmayabilir.']],
      den: [['sakral', 'Sağlam zemin, üretmeyi ve fikri dünyaya yansıtmayı taşır.'], ['solar', 'Güven duygusu, düşmeyi göze alıp adım atmayı kolaylaştırır.']]
    },
    sakral: {
      az: [['kalp', 'Sevilmek için başkalarının beklentisine göre biçimlenmek, kendi tanımını ve isteğini bastırabilir.'], ['bogaz', 'İçeride net olan şey ifadeye dönüşmediğinde fikir karşıya geçmez.']],
      cok: [['kalp', 'Yoğun duygu, çok verip çok beklemeye dönüşebilir.'], ['solar', 'Duygunun yönünü irade belirler; irade zayıfladığında duygu taşar.']],
      den: [['bogaz', 'Kendi tanımını kurmak, onu söyleyebilmenin ön koşuludur.'], ['kok', 'Keyif ve üretim, güvenli bir zeminde kolaylaşır.']]
    },
    solar: {
      az: [['kalp', 'İyi olmak için kendinden vazgeçmek kalbe yüklenmektir; irade ve öz değer geride kalır.'], ['tac', 'Arzusu olup eyleme geçemeyen, düşünceler denizinde boğulur.']],
      cok: [['kok', 'Kendini kanıtlama hırsı, paraya ve başarıya aşırı yüklenmeye dönüşebilir.'], ['kalp', 'Kontrol ve rekabet arttıkça kabul ve şefkat azalabilir.']],
      den: [['kok', 'Öz değer, güvenli bir zeminle birlikte adıma dönüşür.'], ['kalp', 'Kendi ihtiyacını gözetmek, kalbin fazla yüklenmesini önler.']]
    },
    kalp: {
      az: [['solar', 'Kontrol, öfke ve haklı çıkma ihtiyacı, yakınlığın yerini alabilir.'], ['bogaz', 'Söylenmeyen kırgınlık, geri çekilmeye ve mesafeye dönüşebilir.']],
      cok: [['kok', 'Ait olmak için aşırı fedakârlık, kökün zayıflamasıyla birlikte görülebilir.'], ['solar', 'İyi olmak için kendinden vazgeçmek, iradeyi ve öz değeri geri plana iter.']],
      den: [['bogaz', 'Sınır çizebilmek, “hayır” diyebilmeyle birlikte çalışır.'], ['solar', 'Kendini kabul etmek, kendini kanıtlama ihtiyacını azaltır.']]
    },
    bogaz: {
      az: [['kalp', 'Sınır çizilemediğinde “hayır” ve söylenmesi gereken içeride kalır.'], ['solar', 'Kendi değerinden emin olmamak sesi kısar.']],
      cok: [['solar', 'Kendini ispat etme ihtiyacı cevabı uzatır, sesi baskınlaştırır.'], ['alin', 'Kendi doğrusunu anlatmaya takılmak dinlemeyi zorlaştırır.']],
      den: [['kalp', 'Net ifade, çizilmiş bir sınırın sesidir.'], ['sakral', 'Kendi tanımını bilmek, kendini kendi cümlelerinle anlatmayı sağlar.']]
    },
    alin: {
      az: [['kok', 'Elle tutulana aşırı bağlılık, sorgulamayı ve sezgiyi kapatabilir.'], ['bogaz', 'Kendini başkalarına göre tanımlamak, kendi gerçeğini görmeyi zorlaştırır.']],
      cok: [['kok', 'Üst çakraları çok kullanmak, köklenmeyi ve gündelik zemini ihmal ettirebilir.'], ['tac', 'Çok düşünme ve karışıklık, zihinde kurulan senaryoları besler.']],
      den: [['kok', 'Sezgi, gündelik hayatla sınandığında güvenilir olur.'], ['kalp', 'Hoşgörüyü önce kendine yöneltmek önyargıyı yumuşatır.']]
    },
    tac: {
      az: [['kok', 'Elle tutulana aşırı bağlılık, anlam ve potansiyel sorusunu erteletebilir.'], ['kalp', 'Başkalarının beklentisini karşılamaya harcanan enerji, kendi arzunu hatırlamaya yer bırakmayabilir.']],
      cok: [['kok', 'Düşünce çoğaldıkça gündelik zemin, yani dünya hali ihmal edilebilir.'], ['solar', 'Düşünülen şey adıma dönüşmediğinde arzu zihinde döner durur.']],
      den: [['kok', 'Potansiyel, gündelik hayatla birlikte taşındığında gerçekleşir.'], ['solar', 'Kendi arzundan gelen iş iradeyi besler.']]
    }
  };

  /* Az çalışan bir çakranın arkasında olabilecek fazlalıklar. */
  var ARKA = {
    kok: [['kalp', 'Ait olmak için aşırı fedakârlık yapmak, aidiyeti kendi zeminine değil başkalarına bağlar.'], ['tac', 'Düşünceye ve ruhsal konulara çok yönelmek köklenmeyi ihmal ettirebilir.'], ['alin', 'Zihinde kurulan senaryolar gündelik zemini geri planda bırakabilir.']],
    sakral: [['kalp', 'Sevilmek için başkalarının beklentisine göre biçimlenmek, kendi tanımını ve isteğini bastırabilir.'], ['solar', 'Kontrol ve güç ihtiyacı arttıkça duygu ve keyif geri çekilebilir.']],
    solar: [['kalp', 'İyi olmak için kendinden vazgeçmek kalbe yüklenmektir; irade ve öz değer geride kalır.'], ['tac', 'Arzusu olup eyleme geçemeyen, düşünceler denizinde boğulur.'], ['alin', 'Zihinde kurulan senaryolar adım atmayı geciktirebilir.']],
    kalp: [['solar', 'Kontrol, rekabet ve öfke arttıkça kabul ve şefkat azalabilir.'], ['kok', 'Kendini kanıtlamak için paraya ve başarıya yüklenmek, hayatı ve yakınlığı kaçırtabilir.']],
    bogaz: [['kalp', 'Sınır çizemeyip hep veren taraf olmak, “hayır”ı ve söylenmesi gerekeni içeride tutar.'], ['alin', 'Zihinde çok konuşmak, dışarıya söylenenin yerini alabilir.'], ['sakral', 'Duygu çok yoğun olduğunda söz ya taşar ya tutulur.']],
    alin: [['kok', 'Fiziksel olana aşırı bağlılık ve katılık, sorgulamayı ve sezgiyi kapatabilir.'], ['solar', 'Haklı çıkma ihtiyacı tek yönlü gerçekleri besleyebilir.']],
    tac: [['kok', 'Elle tutulana aşırı bağlılık, anlam ve potansiyel sorusunu erteletebilir.'], ['kalp', 'Başkalarının beklentisini karşılamaya harcanan enerji, kendi arzunu hatırlamaya yer bırakmayabilir.']]
  };

  var ZINCIR_METIN = {
    veren: ['Sevilmek ya da ait kalmak için çok veriyorsun.', 'Güven ve aidiyet kendi zemininde değil, verdiklerinin karşılığında duruyor.', 'Kendi isteğin için adım atmak ve kendini öne koymak geri kalıyor.'],
    ust: ['Düşünce ve arayış çok yoğun.', 'Para, iş, beden gibi gündelik zemin geri planda kalıyor.', 'Düşünülen şey adıma dönüşmüyor.'],
    ust2: ['Zihinde kurulan senaryolar ve içeriden gelen sesler çok yoğun.', 'Gündelik zemin geri planda kalıyor.', 'Adım atmak gecikiyor.'],
    kanit: ['Para, başarı ve sahip olunanlar güvenin ve kanıtın taşıyıcısı olmuş.', 'Kontrol, rekabet ve haklı çıkma öne geçiyor.', 'Kendine ve başkalarına kabul ve şefkat geride kalıyor.'],
    sessiz: ['Kendi değerinden ve sesinden emin olmak zorlaşıyor.', 'Söylenmesi gereken içeride kalıyor.', 'Söylenmeyen sınır, katlanmaya ve vermeye dönüşüyor.'],
    tasan: ['Duygu yoğun, doyması zor.', 'Çok veriyor, karşılığında çok da bekliyorsun.', 'Kendini açıklama ve ikna etme ihtiyacı büyüyor.'],
    kapali: ['İstek, keyif ve kendi tanımların geri planda.', 'İçeride olan dışarıya çıkmıyor.', 'Mesafe ve geri çekilme bir korunma yolu olmuş.'],
    onay: ['Tanımların ve isteklerin başkalarının onayına göre biçimleniyor.', 'Sevilmek için veriyor, katlanıyorsun.', 'Söylemen gereken içeride kalıyor.'],
    ikna: ['Kontrol ve haklı çıkma ihtiyacı yüksek.', 'Söz uzuyor, ses baskınlaşıyor.', 'Kendi doğrunu başkalarına kabul ettirmeye takılıyorsun.'],
    dusunce: ['Düşünceler çoğalıyor; durduğunda zihin susmuyor.', 'Zihinde senaryolar kuruluyor.', 'Adım atmak geri kalıyor.']
  };

  /* ── küçük yardımcılar ── */
  function ad(id) { return CD.cakra(id).ad; }
  function nokta(id) { return '<span class="nokta" data-c="' + id + '" aria-hidden="true"></span>'; }
  function adNokta(id) { return '<span class="cakra-ad">' + nokta(id) + e(ad(id)) + '</span>'; }
  function birlestir(arr) {
    if (!arr.length) return '';
    if (arr.length === 1) return arr[0];
    return arr.slice(0, -1).join(', ') + ' ve ' + arr[arr.length - 1];
  }
  function kanitLi(k) {
    return '<li><span class="k-soru">' + e(k.q.kisa) + '</span><q>' + e(CD.icTirnak(k.o.t)) + '</q></li>';
  }
  function kanitListe(arr, sinir) {
    if (!arr || !arr.length) return '';
    return '<ul class="kanit">' + arr.slice(0, sinir || 4).map(kanitLi).join('') + '</ul>';
  }
  function tekil(arr) {
    var g = {}, out = [];
    arr.forEach(function (k) { if (!g[k.q.id]) { g[k.q.id] = 1; out.push(k); } });
    return out;
  }
  function bolum(no, icerik) {
    return '<section class="bolum" id="b' + no + '" aria-labelledby="bh' + no + '">' +
      '<h2 id="bh' + no + '"><span class="no">' + no + '</span>' + e(BASLIKLAR[no - 1]) + '</h2>' + icerik + '</section>';
  }
  function paragraf(t) { return '<p>' + t + '</p>'; }
  function maddeAd(id, ek, on) {
    return '<p class="madde-ad">' + (on ? '<strong>' + e(on) + '</strong>' : '') + adNokta(id) + (ek ? '<span>' + e(ek) + '</span>' : '') + '</p>';
  }
  function cakraMadde(id, metin, ek) {
    return '<li>' + adNokta(id) + '<span>' + e(metin) + '</span>' + (ek ? '<span class="sayim">' + ek + '</span>' : '') + '</li>';
  }
  function not(t) { return '<p class="not">' + t + '</p>'; }
  function altBaslik(t) { return '<h4>' + e(t) + '</h4>'; }

  /* Pratik gerektiren çakralar: durumu az/çok olanlar ve belirgin işaret taşıyanlar. */
  function ilgiliYon(s, id) {
    var x = s.cakra[id];
    if (x.durum === 'az' || x.durum === 'cok') return x.durum;
    if (x.durum !== 'veri' || x.neden === 'karisik') return (x.hi >= 0.3 && x.yon) ? x.yon : null;
    return null;
  }

  /* ───────── Özet sütunu ───────── */
  function ozetSutun(s) {
    var satirlar = CD.CAKRALAR.slice().reverse().map(function (ck) {
      var x = s.cakra[ck.id];
      var g = x.durum === 'veri' ? '' : '<span class="oz-guven">Güven: ' + GUVEN[x.guven].toLowerCase() + '</span>';
      return '<li data-c="' + ck.id + '" data-durum="' + x.durum + '">' +
        '<span class="oz-isaret" aria-hidden="true"><i></i></span>' +
        '<span class="oz-ad">' + e(ck.ad) + '</span>' +
        '<span class="oz-durum">' + DURUM[x.durum] + '</span>' + g + '</li>';
    }).join('');
    return '<figure class="ozet" aria-label="Yedi çakranın durumu">' +
      '<ol class="ozet-sutun">' + satirlar + '</ol>' +
      '<figcaption><span class="lej" data-durum="az"><i></i>az çalışıyor</span>' +
      '<span class="lej" data-durum="den"><i></i>dengeli</span>' +
      '<span class="lej" data-durum="cok"><i></i>çok çalışıyor</span>' +
      '<span class="lej" data-durum="veri"><i></i>yeterli veri yok</span></figcaption></figure>';
  }

  /* ───────── 1. Genel değerlendirme ───────── */
  function b1(s) {
    var grup = { cok: [], az: [], den: [], veri: [] };
    CD.CAKRALAR.forEach(function (ck) { grup[s.cakra[ck.id].durum].push(ck.id); });
    function sirala(yon) {
      return grup[yon].slice().sort(function (x, y) { return s.cakra[y][yon] - s.cakra[x][yon]; });
    }
    var cokS = sirala('cok'), azS = sirala('az');
    var h = '';

    h += '<dl class="dagilim">';
    [['cok', 'Çok çalışıyor görünen'], ['az', 'Az çalışıyor görünen'], ['den', 'Dengeli görünen'], ['veri', 'Yeterli veri olmayan']].forEach(function (r) {
      if (!grup[r[0]].length) return;
      h += '<div><dt>' + r[1] + '</dt><dd>' + grup[r[0]].map(adNokta).join('') + '</dd></div>';
    });
    h += '</dl>';

    if (s.anaCevap < 12) {
      h += paragraf('Çok az soruya cevap verdin. Bu kadar veriyle çakralar hakkında bir şey söylemek dürüst olmaz; aşağıdaki bölümlerin çoğu bu yüzden “yeterli veri yok” diyecek. Geçtiğin sorulara dönüp cevaplarsan rapor anlam kazanır.');
    } else if (cokS.length && azS.length) {
      h += paragraf('Çalışmanın temel fikri eksiğe değil fazlalığa bakmaktır. Cevaplarında enerjinin en çok gittiği yer <strong>' + e(ad(cokS[0])) + '</strong>, en çok eksildiği yer <strong>' + e(ad(azS[0])) + '</strong> görünüyor. Bu ikisi birbirinden bağımsız olmayabilir; 3. ve 4. bölüm aralarındaki olası bağı gösteriyor.');
    } else if (cokS.length) {
      h += paragraf('Cevaplarında eksikten çok fazlalık öne çıkıyor: enerjinin büyük kısmı <strong>' + birlestir(cokS.map(function (i) { return e(ad(i)); })) + '</strong> tarafına gidiyor görünüyor. Az çalışıyor görünen bir çakra yok; bu, fazlalığın bedelinin henüz başka bir yerde görünmediği ya da soruların onu yakalamadığı anlamına gelebilir.');
    } else if (azS.length) {
      h += paragraf('Cevaplarında <strong>' + birlestir(azS.map(function (i) { return e(ad(i)); })) + '</strong> az çalışıyor görünüyor, ama belirgin bir fazlalık görünmüyor. Çalışma bu durumda bile “ne eksik” diye değil “enerji nereye gidiyor” diye sormayı önerir; 3. bölümde en yakın adaylar var.');
    } else {
      h += paragraf('Cevapların hiçbir çakra için belirgin bir dengesizliğe işaret etmiyor. Bu, her şeyin yolunda olduğunun kanıtı değil; yalnızca bu sorulara verdiğin cevapların bir dengesizlik göstermediği anlamına gelir. 8. bölümdeki çelişkilere ayrıca bak: kolay verilmiş cevaplar en çok orada görünür.');
    }

    var soylenen = [];
    var k2 = { a: 'para, ev ve iş konusunda sakin olduğunu', b: 'para, ev ve iş konusunda sürekli bir kaygı taşıdığını', c: 'biriktirip garantiye almadan rahat edemediğini', d: 'para ve iş konularını kendi haline bıraktığını' }[s.c('k2')];
    if (k2) soylenen.push(k2);
    var k5 = { a: 'ait olduğun yerler ve insanlar olduğunu', b: 'ait kalmak için çok verdiğini', c: 'hiçbir yere tam ait hissetmediğini', d: 'ait olduklarına sıkı sıkı tutunduğunu' }[s.c('k5')];
    if (k5) soylenen.push(k5);
    var akisT = null;
    if (s.akis.takilan && s.akis.takilan !== 'ters') akisT = 'Bir şeyi istediğinde süreç en çok ' + HALKA[s.akis.takilan].toLowerCase() + ' halkasında takılıyor.';
    else if (s.akis.takilan === 'ters') akisT = 'Çoğu zaman önce harekete geçip nedenini sonra soruyorsun.';
    else if (s.akis.veri) akisT = 'İsteği adıma çevirmekte belirgin bir takılma görünmüyor.';
    if (soylenen.length || akisT) {
      h += paragraf('<strong>Gündelik hayat.</strong> ' + (soylenen.length ? buyut(birlestir(soylenen)) + ' söylüyorsun. ' : '') + (akisT || ''));
    }

    var h1 = { a: 'Kendini olduğun gibi kabul ettiğini söylüyorsun.', b: 'Kendini sevdiğini ama bunu hissetmek için başkalarının ilgisine ihtiyaç duyduğunu söylüyorsun.', c: 'Kendine karşı sert olduğunu söylüyorsun.', d: 'Kendinle ilişkini hiç düşünmediğini söylüyorsun.' }[s.c('h1')];
    var yonT = { dis: 'Tanımlarının, isteklerinin ve kararlarının önemli bir kısmı başkalarının onayına ve beklentisine göre şekilleniyor görünüyor.', ic: 'Tanımlarını ve kararlarını ağırlıklı olarak kendinden kuruyor görünüyorsun.', karisik: 'Bazı alanlarda kendi tanımından, bazılarında başkalarının onayından hareket ediyorsun.' }[s.yon.durum];
    if (h1 || yonT) h += paragraf('<strong>Kendinle ilişkin.</strong> ' + [h1, yonT].filter(Boolean).join(' '));

    if (s.celiski.length) h += paragraf('Cevaplarının bazıları birbiriyle çelişiyor (8. bölüm). Bunlar kusur değil; araştırmaya en değer yerler.');
    return bolum(1, h);
  }
  function buyut(t) { return t.charAt(0).toLocaleUpperCase('tr-TR') + t.slice(1); }

  /* ───────── 2. Yedi çakra ───────── */
  function b2(s) {
    var h = not('Bu değerlendirmeler bilimsel bir ölçüm, tıbbi bir sonuç ya da insanın değerini gösteren bir sıralama değildir. Her durum kesin hüküm değil, cevaplarından çıkan bir olasılıktır.');
    CD.CAKRALAR.forEach(function (ck) {
      var x = s.cakra[ck.id];
      var k = x.kanit;
      var gecerliYon = x.durum === 'az' || x.durum === 'cok' ? x.durum : null;
      var t = '<article class="cakra-kart" data-c="' + ck.id + '">';
      t += '<header><h3>' + nokta(ck.id) + e(ck.tam) + '</h3>' +
        '<p class="tema">' + e(ck.tema) + '</p>' +
        '<p class="hukum"><span class="durum-etiket" data-durum="' + x.durum + '">' + DURUM[x.durum] + '</span>' +
        (x.durum === 'veri' ? '' : '<span class="guven-etiket">Güven düzeyi: ' + GUVEN[x.guven] + '</span>') + '</p></header>';

      if (x.durum === 'veri') {
        var neden = x.neden === 'gecilen'
          ? 'Bu çakranın sorularından ' + x.kendiToplam + ' tanesinin yalnızca ' + x.kendiCevap + ' tanesini cevapladın; bir yön söylemek için yeterli değil.'
          : x.neden === 'karisik'
            ? 'Cevapların iki yöne de çekiyor: hem az hem çok çalışma işaretleri var ve biri diğerinden belirgin biçimde ağır basmıyor. Tek bir yöne karar vermek dürüst olmaz.'
            : 'Cevapların bu çakra için ne bir dengesizliği ne de dengeyi açıkça destekliyor.';
        t += paragraf(neden);
        if (k.az.length) t += altBaslik('Az çalışma yönündeki cevapların') + kanitListe(k.az, 3);
        if (k.cok.length) t += altBaslik('Çok çalışma yönündeki cevapların') + kanitListe(k.cok, 3);
        if (k.den.length) t += altBaslik('Dengeli yöndeki cevapların') + kanitListe(k.den, 3);
      } else {
        var ortusen = gecerliYon ? k[gecerliYon] : k.den;
        var ortusmeyen = gecerliYon ? tekil(k.den.concat(k[gecerliYon === 'az' ? 'cok' : 'az'])) : tekil(k.az.concat(k.cok));
        var giris;
        if (gecerliYon) {
          giris = 'Cevapların ' + e(ck.tam) + ' için “' + DURUM[gecerliYon].toLowerCase() + '” yönünü gösteriyor. Çalışmada bu durum şöyle tarif edilir: ' + e(ck[gecerliYon]) + '.';
          if (x.hi < 0.5) giris += ' İşaretler zayıf; bu yüzden güven düzeyi düşük.';
        } else {
          giris = 'Cevapların ' + e(ck.tam) + ' için dengeli yönü destekliyor. Çalışmada dengeli hal şöyle tarif edilir: ' + e(ck.den) + '.';
          if (x.hafif) giris += ' Yine de ' + YON_AD[x.yon] + ' yönünde hafif işaretler var; güven düzeyi bu yüzden düşük.';
        }
        t += paragraf(giris);
        t += paragraf('<span class="sayim">Bu yönde ' + ortusen.length + ' cevap var; ' + (ortusmeyen.length ? 'bununla örtüşmeyen ' + ortusmeyen.length + ' cevap var.' : 'bununla örtüşmeyen cevap yok.') + '</span>');
        if (ortusen.length) t += altBaslik('Örtüşen cevapların') + kanitListe(ortusen, 4);
        t += altBaslik('Örtüşmeyen cevapların') + (ortusmeyen.length ? kanitListe(ortusmeyen, 3) : paragraf('Bu tabloyla çelişen bir cevabın yok.'));
        if (gecerliYon === 'cok') t += paragraf('Bu fazlalık bir kusur olarak okunmamalı: büyük ihtimalle seni buraya kadar getiren şeylerden biri. Soru, enerjinin ne kadarının oraya gittiği ve başka nereden eksildiği.');
      }

      var gucler = k.den.filter(function (i) { return i.o.guc; });
      t += altBaslik('Güçlü yönün');
      t += gucler.length
        ? '<ul class="duz">' + gucler.slice(0, 2).map(function (i) { return '<li>' + e(i.o.guc) + '</li>'; }).join('') + '</ul>'
        : paragraf('Cevapların bu alanda ayrı bir güçlü yönü açıkça göstermiyor.');

      var anahtar = x.durum === 'veri' ? (x.yon && x.hi >= 0.3 ? x.yon : null) : (gecerliYon || 'den');
      if (anahtar) {
        t += altBaslik('Birlikte okunacak çakralar');
        t += '<ul class="cakra-liste">' + ILISKI[ck.id][anahtar].map(function (r) {
          var o = s.cakra[r[0]];
          return cakraMadde(r[0], r[1], 'Senin cevaplarında ' + e(ad(r[0])) + ': ' + DURUM[o.durum].toLowerCase() + '.');
        }).join('') + '</ul>';
      }
      t += '</article>';
      h += t;
    });
    return bolum(2, h);
  }

  /* ───────── 3. Fazlalıkların haritası ───────── */
  function siddet(o) { return o >= 0.7 ? 'güçlü' : o >= 0.5 ? 'belirgin' : o >= 0.3 ? 'hafif' : o > 0 ? 'çok zayıf' : 'yok'; }
  function b3(s) {
    var satir = CD.CAKRALAR.slice().reverse().map(function (ck) {
      var x = s.cakra[ck.id];
      var acik = e(ck.ad) + ': az çalışma işareti ' + siddet(x.az) + ', çok çalışma işareti ' + siddet(x.cok);
      return '<div class="h-satir" role="listitem" tabindex="0" aria-label="' + acik + '">' +
        '<span class="h-ad">' + nokta(ck.id) + e(ck.ad) + '</span>' +
        '<span class="h-iz"><span class="h-sol"><i style="width:' + Math.round(x.az * 100) + '%"></i></span>' +
        '<span class="h-sag"><i style="width:' + Math.round(x.cok * 100) + '%"></i></span></span>' +
        '<span class="h-ipucu" aria-hidden="true">az işareti ' + siddet(x.az) + ', çok işareti ' + siddet(x.cok) + '</span></div>';
    }).join('');
    var bosHarita = CD.CAKRALAR.every(function (ck) { return s.cakra[ck.id].az === 0 && s.cakra[ck.id].cok === 0; });
    var h = '<figure class="harita"><div class="h-baslik" aria-hidden="true"><span></span><span class="h-eksen"><em>az çalışma işareti</em><em>çok çalışma işareti</em></span></div>' +
      '<div role="list">' + satir + '</div>' +
      '<figcaption>' + (bosHarita
        ? 'Cevaplarında hiçbir çakra için az ya da çok çalışma işareti yok; harita bu yüzden boş.'
        : 'Çubuklar ölçüm değildir; cevaplarındaki işaretlerin yoğunluğunu gösterir. Sağa uzayan çubuk fazlalık, sola uzayan çubuk az çalışma işaretidir. Bir satıra dokunursan işaretin gücünü görürsün.') + '</figcaption></figure>';

    var cok = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'cok'; })
      .sort(function (a, b) { return s.cakra[b.id].cok - s.cakra[a.id].cok; });
    var hafif = CD.CAKRALAR.filter(function (ck) { var x = s.cakra[ck.id]; return x.durum !== 'cok' && x.cok >= 0.3; });
    var az = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'az'; });

    h += altBaslik('Enerjinin fazla çalıştığı alanlar');
    if (cok.length) {
      h += cok.map(function (ck) {
        return '<div class="madde">' + maddeAd(ck.id, 'çok çalışıyor görünüyor') + paragraf('Çalışmadaki tarifi: ' + e(ck.cok) + '.') + kanitListe(s.cakra[ck.id].kanit.cok, 3) + '</div>';
      }).join('');
    } else {
      h += paragraf('Cevaplarında “çok çalışıyor” denecek kadar belirgin bir fazlalık görünmüyor.');
    }
    if (hafif.length) {
      h += altBaslik('Daha hafif fazlalık işaretleri');
      hafif.forEach(function (ck) { h += '<div class="madde">' + maddeAd(ck.id) + kanitListe(s.cakra[ck.id].kanit.cok, 2) + '</div>'; });
    }

    h += altBaslik('Az çalışanların arkasında ne olabilir');
    if (!az.length) {
      h += paragraf('Az çalışıyor görünen bir çakra yok.');
    } else {
      az.forEach(function (ck) {
        var adaylar = ARKA[ck.id].filter(function (r) { return s.cakra[r[0]].cok >= 0.3; });
        var t = '<div class="madde">' + maddeAd(ck.id, 'az çalışıyor görünüyor');
        if (adaylar.length) {
          t += paragraf('Arkasında şu fazlalık olabilir:');
          t += '<ul class="cakra-liste">' + adaylar.map(function (r) {
            /* Önce az çalışan çakranın kendi sorusundan gelen kanıt, yoksa en güçlü kanıt. */
            var liste = s.cakra[r[0]].kanit.cok.filter(function (x) { return !x.q.ebeveyn; });
            if (!liste.length) liste = s.cakra[r[0]].kanit.cok;
            var kn = liste.filter(function (x) { return x.q.c === ck.id; })[0] || liste[0];
            return cakraMadde(r[0], r[1], kn ? e(kn.q.kisa) + ': <q>' + e(CD.icTirnak(kn.o.t)) + '</q>' : '');
          }).join('') + '</ul>';
        } else {
          t += paragraf('Cevaplarında arkasında duran belirgin bir fazlalık yok. Çalışmaya göre ilk bakılacak yerler: ' +
            birlestir(ARKA[ck.id].slice(0, 2).map(function (r) { return e(ad(r[0])); })) + '.');
        }
        h += t + '</div>';
      });
    }
    h += not('Bu bağlantılar kesin bilgi değil, olasılıktır.');
    return bolum(3, h);
  }

  /* ───────── 4. Çakralar arası ilişkiler ───────── */
  function b4(s) {
    var z = s.zincir, h = '';
    if (z.tur === 'yok') {
      h += paragraf('Cevaplarında en az üç çakrayı birbirine bağlayacak kadar belirgin işaret yok. Bu yüzden bir zincir kurmak, cevaplarının desteklemediği bir hikâye uydurmak olurdu.');
      if (z.adim.length) h += altBaslik('Tek tek görünen işaretler') + z.adim.map(function (a) { return maddeAd(a[0], YON_AD[a[1]] + ' yönünde'); }).join('');
      return bolum(4, h);
    }
    h += paragraf(z.tur === 'sablon'
      ? 'Cevapların yan yana konduğunda şu üç çakra birbirine bağlı bir zincir gibi okunabiliyor:'
      : 'Cevaplarında en belirgin üç işaret aşağıdan yukarıya şöyle sıralanıyor:');
    h += '<ol class="zincir">' + z.adim.map(function (a, i) {
      var x = s.cakra[a[0]];
      var acik = z.tur === 'sablon' ? ZINCIR_METIN[z.id][i] : 'Çalışmadaki tarifi: ' + CD.cakra(a[0])[a[1]] + '.';
      var kn = x.kanit[a[1]][0];
      return '<li>' + '<p class="z-ad">' + nokta(a[0]) + e(ad(a[0])) + ' <span>' + (a[1] === 'az' ? 'az çalışıyor' : 'çok çalışıyor') + '</span></p>' +
        '<p>' + e(acik) + '</p>' + (kn ? '<ul class="kanit">' + kanitLi(kn) + '</ul>' : '') + '</li>';
    }).join('') + '</ol>';
    h += paragraf(z.tur === 'sablon'
      ? 'Zincirin ilk halkası çoğu zaman fazlalığın olduğu yerdir: oraya giden enerji, sonraki halkalarda eksilir. Çalışmanın önerisi, son halkayı “düzeltmeye” çalışmadan önce ilk halkaya bakmaktır.'
      : 'Bu üç işaret hazır bir kalıba oturmuyor; aralarındaki bağı en iyi sen kurarsın. Çalışmanın önerdiği soru şu: bunlardan hangisi fazlalık, hangileri onun sonucu?');
    h += not('Bu zincir bir hüküm değil; cevaplarının yan yana okunmasıyla çıkan bir olasılıktır.');
    return bolum(4, h);
  }

  /* ───────── 5. Kodlama dönemleri ───────── */
  function b5(s) {
    var h = paragraf('Çalışmaya göre her çakranın tutumları belirli bir yaş döneminde kodlanır. Aşağıda yalnızca yaşadığın ya da şu an içinde olduğun dönemlere bakıldı.');
    var yazilan = 0;
    s.donemler.forEach(function (d) {
      var ck = CD.cakra(d.id), x = s.cakra[d.id];
      var yon = ilgiliYon(s, d.id);
      if (!yon) return;
      yazilan++;
      h += '<div class="madde">' + maddeAd(d.id, d.simdi ? 'şu an içinde olduğun dönem' : '', ck.donem) +
        paragraf('Çalışmaya göre bu dönemde kodlanan: ' + e(ck.donemTema) + '. Cevaplarında ' + e(ck.ad) + ' için ' + YON_AD[yon] + ' işaretleri var; bu, ' +
          (d.simdi ? 'şu an yaşadıklarınla' : 'o dönemde yaşadıklarınla') + ' bağlantılı olabilir.') +
        kanitListe(x.kanit[yon], 2) + '</div>';
    });
    if (!yazilan) h += paragraf('Cevapların, yaşadığın dönemlerin herhangi birine özel bir işaret göstermiyor.');

    var ek = [];
    if (s.c('k4') === 'a' || s.c('h5') === 'a' || s.c('h5') === 'd') ek.push('Kendini kanıtlama isteğinden söz ediyorsun. Çalışmaya göre onaylanma 3–7 yaşta, saygı kazanma 8–24 yaşta kodlanır; bu istek o dönemlerde öğrenilmiş bir onay arayışıyla bağlantılı olabilir.');
    if (s.c('h4') === 'a' || s.c('h4') === 'b') ek.push('Sevgiyi gösterme biçimini ailenden, aynısını ya da tam tersini yaparak aldığını söylüyorsun. Çalışmaya göre ilişki kurma biçimi 3–7 yaşta kodlanır.');
    if (s.c('a3') === 'a') ek.push('Korkularının çoğunu ailenden ya da çevrenden devraldığını söylüyorsun. Çalışmaya göre korku öğrenilmiştir; öğrenilen şey sorgulanabilir.');
    if (ek.length) h += altBaslik('Cevaplarından çıkan ek bağlantılar') + '<ul class="duz">' + ek.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';

    h += not((s.yasBelirtildi ? 'Henüz yaşamadığın dönemler için yorum yapılmadı.' : 'Yaş aralığını belirtmediğin için yalnızca 0–24 yaş dönemlerine bakıldı.') +
      ' Bu bağlantılar kesin hüküm değil, olasılıktır: o yıllarda ne yaşadığını bu rapor bilmiyor.');
    return bolum(5, h);
  }

  /* ───────── 6. İçeriden dışarıya ───────── */
  function b6(s) {
    var y = s.yon, h = '';
    var giris = {
      dis: 'Cevaplarında tanımların, isteklerin ve kararların önemli bir kısmı başkalarının onayına, ailenin ya da çevrenin beklentisine göre şekilleniyor görünüyor. Çalışmanın diliyle bu, “dışarıdan içeriye” yaşamaktır.',
      ic: 'Cevapların, tanımlarını ve kararlarını ağırlıklı olarak kendinden kurduğunu destekliyor. Çalışmanın diliyle bu, “içeriden dışarıya” yaşamaktır.',
      karisik: 'Cevapların iki yönü de gösteriyor: bazı alanlarda kendi tanımından, bazılarında başkalarının onayından ve beklentisinden hareket ediyorsun.',
      veri: 'Bu konuda yeterli veri yok: ya ilgili soruları geçtin ya da cevapların iki yönü de açıkça göstermiyor.'
    }[y.durum];
    h += paragraf(giris);

    var ALAN = [['arzu', 'Arzuların'], ['dusunce', 'Düşüncelerin ve tanımların'], ['eylem', 'Eylemlerin']];
    function alanListe(kaynak, alan) {
      return kaynak.filter(function (k) { return (k.q.alan || 'eylem') === alan; });
    }
    ALAN.forEach(function (a) {
      var d = alanListe(y.kanitDis, a[0]), i = alanListe(y.kanitIc, a[0]);
      if (!d.length && !i.length) return;
      h += altBaslik(a[1]);
      if (i.length) h += '<p class="kucuk-baslik">İçeriden gelen</p>' + kanitListe(i, 3);
      if (d.length) h += '<p class="kucuk-baslik">Dışarıdan gelen</p>' + kanitListe(d, 3);
    });
    if (y.durum === 'dis' || y.durum === 'karisik') {
      h += paragraf('Dışarıdan gelen bir tanım ya da istek yanlış olmak zorunda değil. Çalışmanın sorusu şu: onu seçtin mi, yoksa sana verildiği için mi taşıyorsun?');
    }
    return bolum(6, h);
  }

  /* ───────── 7. Enerji akışı ───────── */
  function b7(s) {
    var a = s.akis, h = '';
    var sira = ['arzu', 'niyet', 'dusunce', 'eylem'];
    h += '<ol class="akis' + (a.takilan === 'ters' ? ' ters' : '') + '" aria-label="Arzu, niyet, düşünce, eylem zinciri">' + sira.map(function (k) {
      return '<li' + (a.takilan === k ? ' class="takili" aria-current="true"' : '') + '><span>' + HALKA[k] + '</span>' + (a.takilan === k ? '<em>takıldığın yer</em>' : '') + '</li>';
    }).join('') + '</ol>';

    var metin;
    if (!a.veri) metin = 'Bu konuda yeterli veri yok: zincirle ilgili soruları geçmişsin.';
    else if (!a.takilan) metin = a.puan.ok >= 3
      ? 'Cevapların zincirde belirgin bir takılma göstermiyor: istediğini çoğunlukla adıma çevirebildiğini söylüyorsun.'
      : 'Cevapların zincirin belirli bir halkasında takıldığını açıkça göstermiyor.';
    else metin = {
      arzu: 'Zincir en başta, arzuda takılıyor görünüyor: ne istediğini bilmek zor. Çalışmaya göre arzusuz yapılan iş mutsuzluk verir; bu yüzden ilk soru “nasıl yaparım” değil, “bu benim isteğim mi” sorusudur.',
      niyet: 'Arzu var ama niyete dönüşmüyor görünüyor: istiyorsun, karar netleşmiyor. İstek ile karar arasında kalan şey çoğu zaman bir korku ya da birinin onayını bekleme halidir.',
      dusunce: 'Karar var ama düşünce toparlanmıyor görünüyor: nasıl yapılacağı zihinde dağılıyor ya da düşünce çoğalıp kendi içinde dönüyor.',
      eylem: 'Zincir son halkada, eylemde takılıyor görünüyor: düşünüyor, planlıyor ama başlamıyorsun. Çalışmanın ifadesiyle, arzusu olup eyleme geçemeyen düşünceler denizinde boğulur.',
      ters: 'Zincir tersinden işliyor görünüyor: önce eylem geliyor, arzu ve düşünce sonradan soruluyor. Çalışmaya göre eylem yapıp düşünmeyen, arzusunu bilemez.'
    }[a.takilan];
    h += paragraf(metin);
    if (a.takilan) {
      h += altBaslik('Bu sonuca götüren cevapların') + kanitListe(a.kanit[a.takilan], 4);
      if (a.ikinci && a.ikinci !== 'ters') h += paragraf('İkinci bir takılma işareti de var: ' + HALKA[a.ikinci].toLowerCase() + '.') + kanitListe(a.kanit[a.ikinci], 2);
      if (a.ikinci === 'ters') h += paragraf('Bazı cevapların tersini de gösteriyor: düşünmeden harekete geçtiğin durumlar var.') + kanitListe(a.kanit.ters, 2);
    }
    h += paragraf('Çalışmadaki örnek: “Sağlıklı olmalıyım” (arzu), “doktora görünmeliyim” (niyet), “randevu almak” (düşünce), “randevu alıp gitmek” (eylem). Sıra bozulduğunda dengesizlik oluşur.');

    var blokaj = [];
    if (s.c('a2') === 'a') blokaj.push('ilk izlenimle hüküm vermek (önyargı)');
    if (s.c('a4') === 'd') blokaj.push('başka bir doğrunun olabileceğini düşünmemek');
    if (s.c('h6') === 'a') blokaj.push('affetmek zorunda hissetmek (kendine verilmiş bir söz gibi)');
    if (s.c('k3') === 'd' || s.c('k5') === 'd') blokaj.push('değişmesin diye bildiğin düzene tutunmak');
    h += altBaslik('Blokajlar');
    h += paragraf('Çalışmaya göre blokaj, kişinin kendini yaşanacak olaylardan sınırlamasıdır. Önyargı ya da verilmiş bir söz gibi fiziksel blokajlar düşünceyle ya da verilen sözden dönerek çözülebilir; ruhsal blokajlar ise deneyimle aşılır.' +
      (blokaj.length ? ' Cevaplarında fiziksel blokaj adayı olarak şunlar görünüyor: ' + e(birlestir(blokaj)) + '.' : ' Cevaplarında belirgin bir blokaj adayı görünmüyor.'));
    return bolum(7, h);
  }

  /* ───────── 8. Çelişkiler ───────── */
  function b8(s) {
    var liste = s.celiski.slice(0, 5), h = '';
    if (!liste.length) {
      h += paragraf('Cevapların arasında bu çalışmanın aradığı türden bir çelişki çıkmadı. Bu, çelişkin olmadığı anlamına gelmez; yalnızca çoktan seçmeli cevapların bunu yakalamadığı anlamına gelir.');
    } else {
      h += paragraf(liste.length < 5
        ? 'Cevapların ' + liste.length + ' çelişkiyi destekliyor. Beşe tamamlamak için olmayan bir çelişki uydurulmadı.'
        : s.celiski.length > 5
          ? 'Cevaplarında ' + s.celiski.length + ' çelişki işareti var. En belirgin beşi şunlar:'
          : 'Cevaplarında en belirgin beş çelişki şunlar:');
      h += '<ol class="celiski">' + liste.map(function (c) {
        return '<li><p>' + c.metin + '</p><p class="sayim">İlgili çakralar: ' + c.cakralar.map(adNokta).join(' ') + '</p></li>';
      }).join('') + '</ol>';
      h += not('Çelişki olumsuz bir özellik değildir. Söylediğin ile yaptığın arasındaki boşluk, araştırılması gereken alandır.');
    }
    return bolum(8, h);
  }

  /* ───────── 9. Spiritüel kaçış ve dünya hali ───────── */
  function b9(s) {
    var k = s.kacis, h = '';
    if (k.seviye === 'veri') {
      h += paragraf('Bu konuda yeterli veri yok: ilgili soruyu geçmişsin.');
    } else if (k.ilgisiz) {
      h += paragraf('Ruhsal konularla pek ilgilenmediğini, bu testin ilk temaslarından biri olduğunu söylüyorsun. Dolayısıyla bu kavramları bir şeyden kaçmak için kullandığına dair bir işaret yok.');
    } else if (k.mesafe) {
      h += paragraf('Elle tutulmayan şeylere mesafeli olduğunu söylüyorsun. Bu bir kaçış değil; çalışma bunu, fazlasında, “maneviyata karşı katılık” olarak tarif eder. Soru şu olabilir: mesafe bir seçim mi, yoksa bir kapı kapatma mı?');
    } else if (k.seviye === 'yok') {
      h += paragraf('Ruhsal konularla ilgilenirken işini, paranı ve bedenini ihmal etmediğini söylüyorsun. Cevaplarında bu kavramların arkasına saklandığına dair bir işaret görünmüyor. Çalışmanın ifadesiyle, dünya hali manevi çalışmanın en büyüğüdür.');
    } else {
      h += paragraf(k.seviye === 'hafif'
        ? 'Cevaplarında hafif bir işaret var: gündelik hayatın bazı konularından uzak durmayı tercih ediyor olabilirsin.'
        : 'Cevapların, çakra, enerji, tıkanıklık gibi kavramların bazen gerçek duygularla ya da gündelik sorumluluklarla yüzleşmenin yerine geçtiğine işaret ediyor.');
      h += kanitListe(k.kanit, 4);
      var somut = { a: 'para ya da işle ilgili bir konu', b: 'bedeninle ilgili bir konu', c: 'bir ilişkide konuşulması gereken bir şey' }[k.fg1];
      if (somut) h += paragraf('Bu yüzden ertelediğin somut şeyi de söyledin: ' + somut + '. “Enerjim düşük” cümlesinin gündelik dildeki karşılığı büyük ihtimalle orada.');
      if (k.fg1 === 'b') h += paragraf('Bedeninle ilgili ertelediğin şey bir şikâyet ya da bir doktor randevusuysa, onu bu çalışmanın bir parçası gibi değil, ondan bağımsız ve öncelikli bir iş olarak ele al.');
      h += paragraf('Çalışmaya göre ruhsal konulara çok yönelen kişi üst çakralarını çok kullanıp köklenmeyi ihmal edebilir; dünya hali ise manevi çalışmanın en büyüğüdür. Bir kavram kullandığında kendine şunu sor: bunun hayatımdaki somut karşılığı ne?');
    }
    if (k.rehber) {
      h += altBaslik('Rehbere danışmadan karar verememe');
      h += paragraf('Önemli bir kararı bir rehbere, hocaya ya da danıştığın birine sormadan veremediğini söylüyorsun. Danışmak bir zayıflık değil; ama karar başkasının onayı olmadan verilemiyorsa, çalışmanın temel fikriyle çelişir: en doğru rehber kişinin kendisidir. Bu rapor için de aynısı geçerli.');
    }
    return bolum(9, h);
  }

  /* ───────── 10. Güçlü yönler ───────── */
  function b10(s) {
    var g = s.gucler, h = '';
    if (!g.length) {
      h += paragraf('Cevapların, bu çalışmanın “dengeli” saydığı bir davranışı açıkça göstermiyor. Bu, güçlü bir yönünün olmadığı anlamına gelmez: buraya kadar seni taşıyan savunmaların, yani verme, susma, kontrol etme, uzak durma biçimlerin, o sırada işe yaradığı için var. Rapor yalnızca onları “güçlü yön” olarak adlandıracak kanıtı cevaplarında bulamadı.');
    } else {
      h += '<ol class="gucler">' + g.map(function (i) {
        return '<li><p><strong>' + e(i.metin) + '</strong></p><ul class="kanit">' + kanitLi({ q: i.q, o: i.o }) + '</ul></li>';
      }).join('') + '</ol>';
      if (g.length < 3) h += paragraf('Cevapların yalnızca ' + g.length + ' güçlü yönü açıkça destekliyor; sayıyı üçe tamamlamak için kanıtsız bir övgü eklenmedi.');
    }
    var sav = [];
    if (s.cakra.kalp.cok >= 0.5) sav.push('çok vermek');
    if (s.cakra.bogaz.az >= 0.5) sav.push('içine atmak');
    if (s.cakra.solar.cok >= 0.5) sav.push('kontrolü elde tutmak');
    if (s.cakra.kalp.az >= 0.5) sav.push('mesafe koymak');
    if (s.cakra.kok.cok >= 0.5) sav.push('garantiye almak');
    if (s.cakra.tac.cok >= 0.5 || s.cakra.alin.cok >= 0.5) sav.push('çok düşünmek');
    if (sav.length) h += paragraf('Raporun “fazlalık” dediği şeyler, yani ' + e(birlestir(sav)) + ', aynı zamanda seni buraya kadar getiren savunmaların. Onları reddetmek gerekmiyor; ne zaman işe yaradıklarını, ne zaman seni tükettiklerini ayırt etmek yeterli.');
    return bolum(10, h);
  }

  /* ───────── 11. Pratikler ───────── */
  var PRATIK = {
    kok: {
      az: {
        ne: 'Her gün doğada yürü: bir park, sahil ya da ağaçlı bir sokak yeter. Yürürken telefona değil kendine bak: bugün neye güvendin, neye güvenemedin? Dönünce bununla ilgili birkaç dize, kendine ait bir şiir yaz. Haftada bir kez de para ya da işle ilgili ertelediğin tek bir somut işi bitir: bir fatura, bir bütçe satırı, bir başvuru.',
        sik: 'Yürüyüş her gün 20–30 dakika. Şiir haftada en az 3 kez. Somut iş haftada 1.',
        gozlem: 'Yürürken aklına en çok ne geliyor: para mı, insanlar mı, yapılmamış işler mi? Tetikte olma halin günün hangi saatinde artıyor?',
        olc: 'İki hafta sonra dizelerini baştan oku: “güvende değilim” cümlesi hâlâ aynı konuya mı bağlanıyor? Bitirdiğin somut işleri say; ölçü his değil, yapılan iş olsun.'
      },
      cok: {
        ne: 'Her gün doğada yürü ve yürürken şunu düşün: sahip olduklarımdan hangisi azalsa kim olurdum? Dönünce birkaç dize yaz. Haftada bir kez de küçük bir alışkanlığını bilerek değiştir: başka bir yol, başka bir sıra, ertelenmiş küçük bir yenilik.',
        sik: 'Yürüyüş her gün 20–30 dakika. Şiir haftada en az 3 kez. Küçük değişiklik haftada 1.',
        gozlem: 'Değişiklik yaptığında içinde ne kalkıyor: huzursuzluk mu, merak mı? Biriktirme ya da kanıtlama isteği hangi anlarda yükseliyor?',
        olc: '30 günün sonunda küçük değişikliklerden kaçını gerçekten yaptığına ve hangisinin korktuğun sonucu doğurduğuna bak.'
      }
    },
    sakral: {
      az: {
        ne: 'Yürüyüşlerinin birinde aşk, iyilik ya da masumiyet kelimelerinden birini seç ve kendi tanımını yaz: sözlükteki ya da ailendeki değil, seninki. Haftada bir kez bir ilişkide beklemek yerine ilk adımı sen at: bir mesaj, bir davet, bir “şunu istiyorum” cümlesi. Sırf hoşuna gittiği için bir şey üret: şiir, yemek, çizim, bir ezgi.',
        sik: 'Tanım yazma haftada 2 kez. İlk adım haftada 1. Keyif için üretim haftada 2 kez, 20 dakika.',
        gozlem: 'Tanımını yazarken kimin sesi araya giriyor? İlk adımı atmadan hemen önce kendine ne söylüyorsun?',
        olc: 'Dört haftanın tanımlarını yan yana koy: kaç tanesi gerçekten senin cümlen? İlk adımı attığın durumların kaçında korktuğun şey oldu?'
      },
      cok: {
        ne: 'Duygu yükseldiğinde konuşmadan ya da mesaj atmadan önce yürüyüşe çık ve duyguyu kâğıda dök: bir şiir, bir karalama, tek paragraf. İlgi istediğinde bunu dolaylı yoldan değil tek cümleyle söyle: “Şu an ilgine ihtiyacım var.”',
        sik: 'Duygunun yükseldiği her seferde; en az haftada 3 kez yazı.',
        gozlem: 'Duygu yazıya döküldükten sonra aynı büyüklükte mi kalıyor? Açıkça istediğinde ne oluyor, dolaylı istediğinde ne oluyor?',
        olc: 'Bir ay içinde kaç gerginliğin, sen ne istediğini açıkça söylemeden önce başladığını say. Sayı azalıyor mu?'
      }
    },
    solar: {
      az: {
        ne: 'Yürürken bu zamana kadar neleri başardığını düşün ve dönünce üç tanesini yaz; ayakta kaldığın geceler de sayılır. Sonra ertelediğin şey için, düşmeyi göze alarak 15 dakikalık tek bir adım at: bir telefon, bir kayıt, ilk paragraf.',
        sik: 'Başarı listesi haftada 3 kez. Küçük adım haftada 2 kez.',
        gozlem: 'Listeye yazarken “bu sayılmaz” dediğin şeyler hangileri? Adımı atmadan önce hangi cümleyle vazgeçiyorsun?',
        olc: '30 günün sonunda listede kaç madde olduğuna ve ertelediğin şey için kaç adım atıldığına bak. Ölçü sonuç değil, atılan adım sayısı.'
      },
      cok: {
        ne: 'Yürürken başardıklarını düşün; dönünce her birinin yanına şunu yaz: bunu kime kanıtlamak için yaptım, hangisini sırf kendim için? Haftada bir kez de bir kararı bilerek başkasına bırak ve sonucu düzeltmeden izle.',
        sik: 'Yazı haftada 2 kez. Kararı bırakma haftada 1.',
        gozlem: 'Kontrolü bıraktığında aklında ne oluyor? Öfke en çok hangi durumda geliyor?',
        olc: 'Bıraktığın kararların kaçı korktuğun gibi sonuçlandı? “Kendim için” sütunu uzuyor mu?'
      }
    },
    kalp: {
      cok: {
        ne: 'Sessiz bir anda, yazarak, önce kendinden özür dile; sonra kendine yaptıklarından, geçmişte yaşanmış ve bitmiş olanlardan, her şeyi düzeltmek için harcadığın çabadan. Buna ek olarak haftada bir kez küçük bir sınır cümlesi kur: “Bunu yapmak istemiyorum” ya da “Buna şimdi vaktim yok.” Açıklama ekleme.',
        sik: 'Özür yazısı haftada 2 kez. Sınır cümlesi haftada en az 1.',
        gozlem: 'Sınır cümlesinden sonra içinde ne kalkıyor: suçluluk mu, rahatlama mı? Vermek istediğin an ile vermek zorunda hissettiğin anı ayırt edebiliyor musun?',
        olc: 'Bir ayda kaç sınır cümlesi kurduğunu ve kaçında ilişkinin gerçekten bozulduğunu say.'
      },
      az: {
        ne: 'Yazarak önce kendinden özür dile: kendine karşı sertliğin ve taşıdığın kırgınlıkların sana yaptıkları için. Kimseyi affetmek zorunda değilsin; konu sensin. Haftada bir kez de birine küçük, somut bir yakınlık göster: bir teşekkür, bir soru, yarım saat vakit.',
        sik: 'Özür yazısı haftada 2 kez. Yakınlık adımı haftada 1.',
        gozlem: 'Kendini eleştirdiğin cümleler kimin sesine benziyor? Yakınlık gösterdikten sonra geri çekilme isteği geliyor mu?',
        olc: 'Bir ayın sonunda kendine söylediğin cümlelerin tonuna ve yakınlık adımlarının kaçının sana da iyi geldiğine bak.'
      }
    },
    bogaz: {
      az: {
        ne: 'Söyleyemediklerini önce yazıya dök: gönderilmeyecek bir mektup ya da bir not. Konuşmak tek yol değil; yazı, hareket ve müzik de ifadedir. Sonra günde bir kez tek ve net bir cümle kur: bir istek ya da bir “hayır”. Gerekçe ekleme.',
        sik: 'Yazı haftada 3 kez. Net cümle her gün 1.',
        gozlem: 'Hangi kişilerin yanında cümle boğazında kalıyor? “Hayır” dedikten sonra kendini açıklama isteği geliyor mu?',
        olc: 'Bir ayın sonunda içine attıklarından kaçının söylendiğini ya da yazıldığını say.'
      },
      cok: {
        ne: 'Günde bir kez bir soruya tek cümleyle cevap ver ve sus; açıklama ekleme. Haftada bir sohbette konuşmadan önce karşındakine bir soru sor ve cevabı bölmeden dinle. Anlatmadan duramadığın şeyi önce yaz.',
        sik: 'Tek cümle her gün. Dinleme haftada 1–2 sohbet.',
        gozlem: 'Sustuğunda içinde ne kalkıyor: yanlış anlaşılma korkusu mu, haklı çıkma isteği mi?',
        olc: 'Bir ayın sonunda şuna bak: çok konuştuğun konuşmalarda asıl söylemek istediğin tek cümle neydi ve kaçında onu söyledin?'
      }
    },
    alin: {
      az: {
        ne: 'Birine ya da bir duruma dair hızlı bir kanıya vardığında not al: bu sezgi mi, önyargı mı, öğrenilmiş bir korku mu? Bir hafta sonra nota dön ve ne olduğuna bak. Hoşgörüyü ve affetmeyi önce kendine yönelt.',
        sik: 'Kanı oluştuğu her seferde not; haftada bir gözden geçirme.',
        gozlem: '“Kesin öyledir” dediğin kanıların kaçı doğru çıktı? Korkularından hangisi senin deneyimin, hangisi sana anlatılan?',
        olc: 'Bir ayın notlarında sezgi dediğin şeylerin kaçının önyargı çıktığını say.'
      },
      cok: {
        ne: 'Kafanda bir senaryo dönmeye başladığında onu yaz ve altına iki sütun aç: “bildiğim” ve “kurduğum”. Sonra sezgini önce kendinden yana kullan: bu durumda şu an yapabileceğim tek somut şey ne? Onu yap.',
        sik: 'Senaryo başladığı her seferde; en az haftada 3 kez.',
        gozlem: '“Kurduğum” sütunu “bildiğim” sütunundan ne kadar uzun? Başkalarını ikna etme isteği hangi konularda geliyor?',
        olc: 'Bir ayda yazdığın senaryoların kaçının gerçekleştiğini say.'
      }
    },
    tac: {
      az: {
        ne: 'Çocukken ne olmak istediğini hatırlamaya çalış: eski bir fotoğrafa bak, seni o yaşta tanıyan birine sor. Hatırladığını yaz. Sonra bugünkü hayatında ona benzeyen tek bir küçük şey bul ya da ekle.',
        sik: 'Hatırlama ve yazı haftada 1. Küçük ekleme haftada 1.',
        gozlem: 'Hatırladığın istek sana mı aitti, yoksa senden beklenene mi benziyordu?',
        olc: '30 günün sonunda bugünkü haftana o istekten kaç saat girdiğine bak.'
      },
      cok: {
        ne: 'Düşünceler çoğaldığında onları tek bir cümleye indir: şu an gerçekten istediğim şey ne? Cümleyi yaz ve altına bugün atılabilecek en küçük adımı ekle. Adımı gündelik bir işten seç: çalışmaya göre dünya hali manevi çalışmanın en büyüğüdür.',
        sik: 'Her gün 1 cümle, 1 adım.',
        gozlem: 'Düşünmek hangi anlarda yapmaktan kaçmanın yolu oluyor?',
        olc: 'Bir ayda yazdığın adımların kaçını attığını say.'
      }
    }
  };

  function pratikKart(baslikHtml, p) {
    return '<article class="pratik"><h3>' + baslikHtml + '</h3><dl>' +
      '<div><dt>Ne yapacaksın</dt><dd>' + e(p.ne) + '</dd></div>' +
      '<div><dt>Ne sıklıkta</dt><dd>' + e(p.sik) + '</dd></div>' +
      '<div><dt>Neyi gözlemleyeceksin</dt><dd>' + e(p.gozlem) + '</dd></div>' +
      '<div><dt>Değişimi nasıl değerlendireceksin</dt><dd>' + e(p.olc) + '</dd></div></dl></article>';
  }

  function b11(s) {
    var h = paragraf('Çalışmaya göre dengeleme aşağıdan yukarıya başlar: önce kök, sakral, solar; sonra solar, kalp, boğaz. Aşağıda yalnızca cevaplarının işaret ettiği çakralar var. Hiçbiri yalnızca oturup düşünmekle tamamlanmaz; her birinde küçük bir eylem var.');
    var n = 0;
    CD.CAKRALAR.forEach(function (ck) {
      var yon = ilgiliYon(s, ck.id);
      if (!yon) return;
      n++;
      h += pratikKart(nokta(ck.id) + e(ck.ad) + ' <span>' + (yon === 'az' ? 'az çalışma işareti için' : 'çok çalışma işareti için') + '</span>', PRATIK[ck.id][yon]);
    });
    var a = s.akis.takilan;
    if (a) {
      n++;
      var halkaAd = a === 'ters' ? 'arzu ve niyet (eylemden önce gelenler)' : HALKA[a].toLowerCase();
      h += pratikKart('Arzudan eyleme küçük bir adım', {
        ne: 'Tek bir isteğini seç ve dört satır yaz: arzu (ne istiyorum), niyet (buna karar veriyorum), düşünce (ilk adım ne), eylem (hangi gün yapacağım). Senin takıldığın halka: ' + halkaAd + '. O satırı yazmadan diğerine geçme.',
        sik: 'Haftada 1 istek. Eylem satırı için takvime gün yaz.',
        gozlem: 'Kalem hangi satırda duruyor? Durduğu yerde aklına kimin sesi geliyor?',
        olc: '30 günün sonunda dört satırı da tamamlanmış kaç istek olduğunu say.'
      });
    }
    if (!n) h += paragraf('Cevapların belirli bir çakra için pratik gerektirecek bir işaret göstermiyor. Bu yüzden buraya genel bir tavsiye listesi konmadı. İstersen 13. bölümdeki sorulardan biriyle başlayabilirsin.');
    h += not('Buradaki pratikler gündelik hayata dönük, güvenli alışkanlıklardır; bir tedavi ya da terapi değildir. Zorlayıcı nefes teknikleri, uzun oruç gibi riskli uygulamalar bu çalışmanın parçası değildir.');
    return bolum(11, h);
  }

  /* ───────── 12. 30 günlük çalışma ───────── */
  function b12(s) {
    function yon(id) { return ilgiliYon(s, id); }
    function hafta(baslik, gunler, oncelik, isler) {
      return '<li class="hafta' + (oncelik ? ' oncelik' : '') + '"><p class="hafta-bas"><strong>' + e(baslik) + '</strong><span>' + e(gunler) + '</span>' +
        (oncelik ? '<em>senin için öncelikli</em>' : '') + '</p><ul class="duz">' + isler.map(function (i) { return '<li>' + e(i) + '</li>'; }).join('') + '</ul></li>';
    }
    var kok = yon('kok'), sak = yon('sakral'), sol = yon('solar'), kal = yon('kalp'), bog = yon('bogaz'), ali = yon('alin'), tac = yon('tac');

    var w1 = ['Her gün 20–30 dakika doğada yürü; yürürken kendin hakkında düşün.', 'En az üç gün, yürüyüşten sonra kendine ait birkaç dize yaz.'];
    if (kok === 'az') w1.push('Para ya da işle ilgili ertelediğin tek bir somut işi bu hafta bitir.');
    if (kok === 'cok') w1.push('Küçük bir alışkanlığını bilerek değiştir ve içinde ne kalktığını not et.');
    if (sak === 'az') w1.push('Aşk, iyilik ya da masumiyet kelimelerinden birinin kendi tanımını yaz; bir ilişkide ilk adımı sen at.');
    if (sak === 'cok') w1.push('Duygu yükseldiğinde önce yaz, sonra konuş.');

    var w2 = ['Üç gün, bu zamana kadar başardığın üç şeyi yaz; ayakta kaldığın geceler de sayılır.'];
    if (sol === 'az') w2.push('Ertelediğin şey için 15 dakikalık iki küçük adım at; düşmeyi göze al.');
    else if (sol === 'cok') w2.push('Bir kararı bilerek başkasına bırak ve sonucu düzeltmeden izle.');
    else w2.push('Bu hafta yaptığın bir şeyi “sayılmaz” demeden listeye ekle.');
    w2.push('Yürüyüşlere devam et.');

    var w3 = ['İki kez, yazarak kendinden özür dile: kendine yaptıkların ve her şeyi düzeltmek için harcadığın çaba için.'];
    if (kal === 'cok') w3.push('Gerekçe eklemeden bir sınır cümlesi kur: “Bunu yapmak istemiyorum.”');
    else if (kal === 'az') w3.push('Birine küçük, somut bir yakınlık göster: bir teşekkür, bir soru, yarım saat vakit.');
    else w3.push('Bu hafta vermek istediğin an ile vermek zorunda hissettiğin anı ayırt etmeye çalış.');
    w3.push('İkinci haftanın başarı listesine bir madde daha ekle.');

    var w4 = [];
    if (bog === 'az') { w4.push('Her gün tek ve net bir cümle kur: bir istek ya da bir “hayır”.'); w4.push('İçine attıklarından birini yaz; göndermen gerekmiyor.'); }
    else if (bog === 'cok') { w4.push('Her gün bir soruya tek cümleyle cevap ver ve sus.'); w4.push('Bir sohbette önce soru sor, cevabı bölmeden dinle.'); }
    else { w4.push('Konuşmanın dışında bir ifade yolu dene: yazı, hareket ya da müzik.'); w4.push('Bir kez, kısa ve net bir “hayır” de.'); }
    w4.push('Üçüncü haftanın sınır ya da yakınlık adımını bir kez daha tekrarla.');

    var son = ['İlk haftanın dizelerini ve listelerini baştan oku; neyin değiştiğini, neyin aynı kaldığını yaz.', '13. bölümdeki beş sorudan birini seç ve yazarak cevapla.'];
    if (ali) son.push(ali === 'az' ? 'Bir ay içinde “kesin öyledir” dediğin kanılardan kaçının doğru çıktığını say.' : 'Bir ay içinde kafanda kurduğun senaryolardan kaçının gerçekleştiğini say.');
    if (tac) son.push(tac === 'az' ? 'Çocukken olmak istediğin şeyi hatırla ve bugüne ondan giren küçük bir şeyi yaz.' : 'Bu ay yazdığın “gerçekten istediğim şey” cümlelerini alt alta koy; hangisi tekrar ediyor?');
    if (s.akis.takilan) son.push('Arzu, niyet, düşünce, eylem satırlarını tek bir istek için baştan sona yaz.');

    var h = paragraf('Sıra aşağıdan yukarıya gider ve her hafta bir öncekinin üstüne kurulur. Cevaplarının işaret ettiği haftalar “öncelikli” olarak belirtildi; diğer haftaları hafif tutabilirsin ama sırayı atlama.');
    h += '<ol class="plan">' +
      hafta('1. hafta: Kök ve Sakral', 'Gün 1–7', !!(kok || sak), w1) +
      hafta('2. hafta: Solar', 'Gün 8–14', !!sol, w2) +
      hafta('3. hafta: Kalp', 'Gün 15–21', !!kal, w3) +
      hafta('4. hafta: Boğaz', 'Gün 22–28', !!bog, w4) +
      hafta('Gözden geçirme', 'Gün 29–30', false, son) + '</ol>';
    h += not('Bir günü kaçırırsan baştan başlamana gerek yok; kaldığın yerden devam et. İstersen 30 günün sonunda bu raporu kaydedip testi yeniden çözebilirsin.');
    return bolum(12, h);
  }

  /* ───────── 13. Beş soru ───────── */
  function b13(s) {
    var c = s.c, sorular = [];
    function ekle(kosul, soru) { if (kosul && sorular.indexOf(soru) === -1) sorular.push(soru); }
    ekle(s.cakra.kalp.cok >= 0.5, 'Vermeyi bıraktığında geriye kalan sen kimsin?');
    ekle(c('k4') === 'a' || c('h5') === 'a' || c('h5') === 'd', 'Kanıtlaman gereken kimse kalmasaydı, bugün yaptığın işi yine yapar mıydın?');
    ekle(c('o2') === 'a' || c('o2') === 'b', 'Yıllardır ertelediğin şey gerçekten senin isteğin mi, yoksa istemen gerektiğini düşündüğün bir şey mi?');
    ekle(s.yon.durum === 'dis', 'Kimsenin haberi olmayacak olsaydı, hayatında ilk neyi değiştirirdin?');
    ekle(c('h6') === 'a', 'Affetmek zorunda olmasaydın, o kişiye ne söylerdin?');
    ekle(c('h6') === 'b' || c('h1') === 'c', 'Bir arkadaşın senin yaptığını yapsaydı ona söyleyeceğin cümleyi kendine neden söyleyemiyorsun?');
    ekle(s.cakra.bogaz.az >= 0.5, 'Söylemediğin şeyi söylersen en kötü ne olur; söylemezsen on yıl sonra ne olur?');
    ekle(s.cakra.bogaz.cok >= 0.5, 'Kendini açıklamayı bıraksan, seni olduğun gibi kim kabul ederdi?');
    ekle(c('a1') === 'a' || c('a2') === 'a', 'En son hangi “sezgin” yanlış çıktı ve bunu kendine itiraf ettin mi?');
    ekle(s.kacis.seviye === 'isaret' || s.kacis.seviye === 'belirgin', 'Bugün “enerjim düşük” dediğin şeyin gündelik dildeki adı ne?');
    ekle(s.kacis.rehber, 'Danıştığın kişi yarın ulaşılamaz olsa, ertelediğin kararı nasıl verirdin?');
    ekle(s.cakra.kok.az >= 0.5, 'Güvende hissetmek için neyin değişmesini bekliyorsun; o hiç değişmezse ne yapacaksın?');
    ekle(s.cakra.kok.cok >= 0.5, 'Sahip olduklarının yarısı gitse, senden geriye ne kalırdı?');
    ekle(s.cakra.solar.cok >= 0.5, 'Haklı çıkmak ile yakın kalmak arasında seçmek zorunda kalsan hangisini seçerdin; en son hangisini seçtin?');
    ekle(s.cakra.kalp.az >= 0.5, 'Mesafe seni neyden koruyor; neyden mahrum bırakıyor?');
    ekle(s.akis.takilan === 'arzu' || c('t3') === 'b' || c('t3') === 'c', 'Bugünkü hayatını sen seçmiş olsaydın, neresi farklı olurdu?');
    ekle(s.cakra.tac.cok >= 0.4 || s.akis.takilan === 'dusunce', 'Düşünmeyi bıraktığın bir saatte ne yapardın?');
    ekle(c('s2') === 'a', 'Değişirsen seni sevmeyecek olan kim; bunu sana o mu söyledi, sen mi varsaydın?');
    ekle(!!s.celiski.length, 'Bu testte hangi cevabını, başkası okuyacakmış gibi verdin?');
    var genel = [
      'Çocukken olmak istediğin kişi bugünkü sana ne sorardı?',
      'Mutlu olmaya çabalamayı bıraksan, yarın neyi yapmazdın?',
      'Bugün olduğun kişiyi sana kim tarif etti?',
      'Bu testte hangi soruda en çok duraksadın ve neden?',
      'Kendinle ilgili hangi cümleyi yıllardır doğru sanıyorsun ama hiç sınamadın?'
    ];
    genel.forEach(function (g) { if (sorular.length < 5) ekle(true, g); });
    var h = paragraf('Bu sorular cevaplarına göre seçildi. Hızlı cevaplanmak için değil, üzerinde kalmak için.');
    h += '<ol class="sorular">' + sorular.slice(0, 5).map(function (q) { return '<li>' + e(q) + '</li>'; }).join('') + '</ol>';
    return bolum(13, h);
  }

  /* ───────── 14. Kaynak ───────── */
  CD.kaynakNotu = function () {
    var k = CD.KAYNAK;
    return '<p class="kaynak-not">“' + e(k.once) + '<a href="' + e(k.baglanti) + '" target="_blank" rel="noopener">' + e(k.baglantiMetni) + '</a>' + e(k.sonra) + '”</p>';
  };
  function b14() {
    return bolum(14, CD.kaynakNotu() + not('Bu not, çalışmayı hazırlayana aittir; bu raporun bir değerlendirmesi ya da tavsiyesi değildir. Kitabı almak ya da iletişime geçmek tamamen isteğe bağlıdır ve raporundaki hiçbir sonuç buna göre değişmez.'));
  }

  /* ───────── 15. Sonuç ───────── */
  function b15(s) {
    var destek = [], yok = [];
    var cok = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'cok'; }).sort(function (a, b) { return s.cakra[b.id].cok - s.cakra[a.id].cok; });
    var az = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'az'; }).sort(function (a, b) { return s.cakra[b.id].az - s.cakra[a.id].az; });
    var veri = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'veri'; });
    var den = CD.CAKRALAR.filter(function (ck) { return s.cakra[ck.id].durum === 'den'; });

    if (cok.length) destek.push('Çok çalışıyor görünen yer: ' + birlestir(cok.map(function (c) { return c.ad; })) + '.');
    if (az.length) destek.push('Az çalışıyor görünen yer: ' + birlestir(az.map(function (c) { return c.ad; })) + '.');
    if (den.length) destek.push('Dengeli görünen yer: ' + birlestir(den.map(function (c) { return c.ad; })) + '.');
    if (s.akis.takilan) destek.push(s.akis.takilan === 'ters' ? 'Çoğu zaman önce harekete geçip nedenini sonra soruyorsun.' : 'İstekten adıma giden yolda en çok ' + HALKA[s.akis.takilan].toLowerCase() + ' halkasında takılıyorsun.');
    if (s.yon.durum === 'dis') destek.push('Tanımlarının ve isteklerinin önemli bir kısmı başkalarının onayına göre şekilleniyor.');
    if (s.yon.durum === 'ic') destek.push('Tanımlarını ve kararlarını ağırlıklı olarak kendinden kuruyorsun.');
    if (s.celiski.length) destek.push('Söylediklerin ile anlattığın davranışlar arasında ' + s.celiski.length + ' noktada boşluk var.');

    if (veri.length) yok.push(birlestir(veri.map(function (c) { return c.ad; })) + ' için bir yön söylemeye yetecek veri.');
    if (!cok.length && !az.length && s.anaCevap >= 12) yok.push('Herhangi bir çakrada belirgin bir dengesizlik.');
    if (s.kacis.seviye === 'yok') yok.push('Ruhsal kavramları gündelik hayattan kaçmak için kullandığına dair bir işaret.');
    yok.push('Bedenin, sağlığın ya da geçmişin hakkında herhangi bir bilgi: bu rapor onları bilmiyor ve onlar hakkında bir şey söylemiyor.');

    var h = '';
    if (destek.length) h += altBaslik('Cevaplarının desteklediği') + '<ul class="duz">' + destek.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';
    h += altBaslik('Cevaplarının desteklemediği ya da göstermediği') + '<ul class="duz">' + yok.map(function (t) { return '<li>' + e(t) + '</li>'; }).join('') + '</ul>';
    h += paragraf('Bu rapor seni yüceltmek ya da küçümsemek için yazılmadı; ' + s.anaCevap + ' soruya verdiğin cevapların yan yana konmuş hali. Çoktan seçmeli bir test, karşılıklı bir görüşmenin yakalayacağı ayrıntıyı yakalayamaz. Yanlış bulduğun bir yer varsa belki soru seni tam yakalamadı, belki de cevap verdiğin andaki halin başkaydı.');
    h += paragraf('Çalışmanın en temel fikri burada da geçerli: en doğru rehber kişinin kendisidir. Bu sayfadaki hangi cümlenin sana ait olduğuna sen karar verirsin.');
    return bolum(15, h);
  }

  /* ───────── Raporun tamamı ───────── */
  CD.rapor = function (s, tarih) {
    var t = tarih ? new Date(tarih) : new Date();
    var tarihMetni = '';
    try { tarihMetni = t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (x) { tarihMetni = ''; }

    var h = '<header class="rapor-bas">' +
      '<p class="rapor-ust">Çakra Dengesi</p>' +
      '<h1>Çakra dengesi raporun</h1>' +
      '<p class="rapor-meta">' + e(tarihMetni) + '<span>Cevaplanan ana soru: ' + s.anaCevap + ' / ' + s.anaToplam + '</span>' +
      (s.takipCevap ? '<span>Takip sorusu: ' + s.takipCevap + '</span>' : '') + '</p></header>';

    h += '<aside class="cerceve">' +
      '<p>Bu rapor bilimsel bir ölçüm, tıbbi ya da psikolojik bir değerlendirme veya teşhis değildir; insanın değerini gösteren bir sıralama da değildir. Çakra sistemi geleneksel bir spiritüel modeldir. Buradaki her cümle, verdiğin cevaplardan kurallarla çıkarılmış sembolik bir okumadır: cevaplarını bir kişi ya da yapay zekâ okumadı.</p>' +
      '<p>Bedensel bir rahatsızlık, uzun süren yorgunluk, uyku veya iştah sorunu, yoğun üzüntü veya kaygı için doktora ya da ruh sağlığı uzmanına başvur. Bu çalışma onların yerine geçmez.</p>' +
      (s.hassas ? '<p class="yumusak">Cevaplarının bir kısmı zorlandığın bir döneme işaret ediyor olabilir. Bu his yoğunsa ya da uzun süredir devam ediyorsa, bir doktordan ya da ruh sağlığı uzmanından destek almak iyi bir adım olur. Raporun geri kalanını acele etmeden, istediğin kadarını okuyarak geçebilirsin.</p>' : '') +
      '</aside>';

    h += ozetSutun(s);

    if (s.metin && s.metin.ft1) {
      h += '<p class="cocukluk">Çocukken olmak istediğin: <q>' + e(CD.icTirnak(s.metin.ft1)) + '</q></p>';
    }

    h += '<nav class="icindekiler" aria-label="Raporun bölümleri"><h2>Bölümler</h2><ol>' +
      BASLIKLAR.map(function (b, i) { return '<li><a href="#b' + (i + 1) + '" data-git="b' + (i + 1) + '">' + e(b) + '</a></li>'; }).join('') + '</ol></nav>';

    h += b1(s) + b2(s) + b3(s) + b4(s) + b5(s) + b6(s) + b7(s) + b8(s) + b9(s) + b10(s) + b11(s) + b12(s) + b13(s) + b14(s) + b15(s);
    return h;
  };
})(typeof window !== 'undefined' ? window : globalThis);
