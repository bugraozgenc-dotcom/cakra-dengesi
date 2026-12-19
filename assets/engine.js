/* Çakra Dengesi — puanlama. Cevaplardan rapor için gereken bütün bulguları üretir.
   Arayüzden bağımsızdır; Node'da da çalışır (bkz. tools/test-engine.js). */
(function (root) {
  'use strict';
  var CD = (root.CD = root.CD || {});

  var soruMap = {};
  CD.SORULAR.concat(CD.TAKIP).forEach(function (q) { soruMap[q.id] = q; });
  CD.soru = function (id) { return soruMap[id]; };

  var cakraMap = {};
  CD.CAKRALAR.forEach(function (c) { cakraMap[c.id] = c; });
  CD.cakra = function (id) { return cakraMap[id]; };

  function secenek(q, k) {
    if (!q || !q.o) return null;
    for (var i = 0; i < q.o.length; i++) if (q.o[i].k === k) return q.o[i];
    return null;
  }
  CD.secenek = secenek;

  /* Sorulacak adımların sırası: ana sorular ve cevaba göre açılan takip soruları. */
  CD.sira = function (cevap) {
    cevap = cevap || {};
    var out = [];
    CD.SORULAR.forEach(function (q) {
      out.push(q.id);
      CD.TAKIP.forEach(function (f) {
        if (f.ebeveyn === q.id && cevap[q.id] && f.kosul.indexOf(cevap[q.id]) !== -1) out.push(f.id);
      });
    });
    return out;
  };

  var EN_AZ_TAVAN = 6;
  var CAPRAZ_AGIRLIK = 0.5;
  function sinirla(x) { return Math.max(0, Math.min(1, x)); }

  CD.hesapla = function (durum) {
    var cevap = (durum && durum.cevap) || {};
    var metin = (durum && durum.metin) || {};
    var yas = (durum && durum.yas) || 'yok';
    var sira = CD.sira(cevap);

    var puan = {}, caprazPuan = {}, kendiTavan = {}, toplamTavan = {}, kanit = {};
    var kendi = {};
    var anaCevap = 0, takipCevap = 0, gecilen = [];

    sira.forEach(function (id) {
      var q = soruMap[id];
      var takip = !!q.ebeveyn;
      if (q.tur === 'metin') return;
      if (!takip) {
        kendi[q.c] = kendi[q.c] || { toplam: 0, cevap: 0 };
        kendi[q.c].toplam++;
      }
      var o = cevap[id] ? secenek(q, cevap[id]) : null;
      if (!o) { if (!takip) gecilen.push(id); return; }
      if (takip) takipCevap++; else { anaCevap++; kendi[q.c].cevap++; }

      var enCok = {};
      q.o.forEach(function (op) {
        Object.keys(op.s).forEach(function (key) { enCok[key] = Math.max(enCok[key] || 0, op.s[key]); });
      });
      Object.keys(enCok).forEach(function (key) {
        toplamTavan[key] = (toplamTavan[key] || 0) + enCok[key];
        /* Bir çakranın kendi sorusundaki tavan, oran hesabının paydasıdır. */
        if (key.indexOf(q.c + '.') === 0) kendiTavan[key] = (kendiTavan[key] || 0) + enCok[key];
      });
      Object.keys(o.s).forEach(function (key) {
        puan[key] = (puan[key] || 0) + o.s[key];
        /* Başka bir çakranın sorusundan gelen işaret (çapraz işaret) ayrıca tutulur. */
        if (/\.(az|cok|den)$/.test(key) && key.indexOf(q.c + '.') !== 0) caprazPuan[key] = (caprazPuan[key] || 0) + o.s[key];
        (kanit[key] = kanit[key] || []).push({ q: q, o: o, w: o.s[key] });
      });
    });

    Object.keys(kanit).forEach(function (key) {
      kanit[key].sort(function (x, y) { return y.w - x.w; });
    });

    function p(key) { return puan[key] || 0; }
    function k(key) { return kanit[key] || []; }
    function c(id) { return cevap[id] || null; }
    function cevapMetni(id) { var o = secenek(soruMap[id], cevap[id]); return o ? o.t : ''; }

    /* ── Çakra durumları ── */
    /* Oran = (çakranın kendi sorularından gelen puan + çapraz işaretlerin yarısı) / kendi sorularının tavanı.
       Çapraz işaretler kanıtı güçlendirir ama tek başına bir durumu belirlemez. */
    function cakraOrani(id, yon) {
      var key = id + '.' + yon;
      var payda = Math.max(kendiTavan[key] || 0, EN_AZ_TAVAN);
      var capraz = caprazPuan[key] || 0;
      return sinirla((p(key) - capraz + capraz * CAPRAZ_AGIRLIK) / payda);
    }

    var cakra = {};
    CD.CAKRALAR.forEach(function (ck) {
      var id = ck.id;
      var az = cakraOrani(id, 'az'), cok = cakraOrani(id, 'cok'), den = cakraOrani(id, 'den');
      var kn = kendi[id] || { toplam: 0, cevap: 0 };
      var gerekli = Math.ceil(kn.toplam * 0.6);
      var hi = Math.max(az, cok), yon = az > cok ? 'az' : 'cok', fark = Math.abs(az - cok);
      var s = {
        id: id, az: az, cok: cok, den: den, hi: hi, yon: hi > 0 ? yon : null,
        kendiCevap: kn.cevap, kendiToplam: kn.toplam,
        kanit: { az: k(id + '.az'), cok: k(id + '.cok'), den: k(id + '.den') },
        durum: 'veri', guven: 'dusuk', neden: null, hafif: false
      };

      if (kn.cevap < gerekli) {
        s.neden = 'gecilen';
      } else if (hi >= 0.5) {
        if (az >= 0.5 && cok >= 0.5 && fark < 0.12) { s.neden = 'karisik'; }
        else {
          s.durum = yon;
          if (hi >= 0.7 && fark >= 0.4 && den <= 0.35) s.guven = 'yuksek';
          else if (hi >= 0.55 && fark >= 0.25 && den <= 0.6) s.guven = 'orta';
        }
      } else if (hi >= 0.3) {
        if (az >= 0.3 && cok >= 0.3 && fark < 0.1) { s.neden = 'karisik'; }
        else if (den >= hi + 0.15) { s.durum = 'den'; s.hafif = true; }
        else { s.durum = yon; }
      } else if (den >= 0.4) {
        s.durum = 'den';
        if (den >= 0.75 && hi <= 0.1) s.guven = 'yuksek';
        else if (den >= 0.55) s.guven = 'orta';
      } else {
        s.neden = 'zayif';
      }

      var gecilenKendi = kn.toplam - kn.cevap;
      if (gecilenKendi >= 2) s.guven = 'dusuk';
      else if (gecilenKendi === 1 && s.guven === 'yuksek') s.guven = 'orta';
      cakra[id] = s;
    });

    /* ── Arzu, niyet, düşünce, eylem ── */
    var akisPuan = {
      arzu: p('f_arzu'), niyet: p('f_niyet'), dusunce: p('f_dusunce'),
      eylem: p('f_eylem'), ters: p('f_ters'), ok: p('f_ok')
    };
    var halkalar = ['arzu', 'niyet', 'dusunce', 'eylem', 'ters'];
    var siraliHalka = halkalar.slice().sort(function (x, y) { return akisPuan[y] - akisPuan[x]; });
    var tepe = siraliHalka[0];
    /* Eşitlikte, doğrudan sorulan sorunun (g2) gösterdiği halka öne geçer. */
    var g2Halka = { a: 'arzu', b: 'niyet', c: 'dusunce', d: 'eylem', e: 'ters' }[c('g2')] || null;
    if (g2Halka && akisPuan[g2Halka] === akisPuan[tepe]) tepe = g2Halka;
    var akisVeri = halkalar.some(function (h) { return akisPuan[h] > 0; }) || akisPuan.ok > 0;
    var akis = {
      puan: akisPuan,
      takilan: (akisPuan[tepe] >= 3 && akisPuan[tepe] >= akisPuan.ok) ? tepe : null,
      ikinci: null,
      veri: akisVeri,
      kanit: {
        arzu: k('f_arzu'), niyet: k('f_niyet'), dusunce: k('f_dusunce'),
        eylem: k('f_eylem'), ters: k('f_ters'), ok: k('f_ok')
      }
    };
    if (akis.takilan) {
      var diger = siraliHalka.filter(function (h) { return h !== akis.takilan && akisPuan[h] >= 3; });
      akis.ikinci = diger[0] || null;
    }

    /* ── İçeriden dışarıya ── */
    var disO = toplamTavan.dis ? p('dis') / toplamTavan.dis : 0;
    var icO = toplamTavan.ic ? p('ic') / toplamTavan.ic : 0;
    var yonDurum, yonFark = disO - icO;
    if ((toplamTavan.dis || 0) < 10) yonDurum = 'veri';
    else if (disO >= 0.3 && yonFark >= 0.2) yonDurum = 'dis';
    else if (icO >= 0.4 && yonFark <= -0.25) yonDurum = 'ic';
    else if (disO < 0.15 && icO < 0.25) yonDurum = 'veri';
    else yonDurum = 'karisik';
    var yon = { durum: yonDurum, dis: disO, ic: icO, kanitDis: k('dis'), kanitIc: k('ic') };

    /* ── Spiritüel kaçış ve dünya hali ── */
    var kacisPuan = p('kacis');
    var kacis = {
      puan: kacisPuan,
      seviye: kacisPuan >= 3 ? 'belirgin' : kacisPuan >= 2 ? 'isaret' : kacisPuan === 1 ? 'hafif' : (c('g1') ? 'yok' : 'veri'),
      g1: c('g1'), fg1: c('fg1'),
      rehber: p('rehber') > 0,
      mesafe: c('g1') === 'e',
      ilgisiz: c('g1') === 'a',
      kanit: k('kacis')
    };

    /* ── Çelişkiler ── */
    function al(id) { return '<q>' + CD.kacir(CD.icTirnak(cevapMetni(id))) + '</q>'; }
    var celiski = [];
    function ekle(kosul, guc, cakralar, zayiflatir, metinFn) {
      if (kosul) celiski.push({ guc: guc, cakralar: cakralar, zayiflatir: zayiflatir || [], metin: metinFn() });
    }
    function icinde(id, liste) { return liste.indexOf(c(id)) !== -1; }

    ekle(c('k1') === 'a' && icinde('k2', ['b', 'c']), 9, ['kok'], ['k1'], function () {
      return 'Gündelik hayatta güvende olduğunu söylüyorsun (' + al('k1') + '); ama para, ev ve iş konusunda ' + al('k2') + ' diyorsun. Köklü olmak ile geleceğe dair sürekli tetikte olmak aynı anda nasıl duruyor?';
    });
    ekle(c('h1') === 'a' && (icinde('s4', ['b', 'c']) || c('h3') === 'b' || c('fh3') === 'a' || c('s2') === 'a'), 9, ['kalp', 'sakral'], ['h1'], function () {
      var kan = c('fh3') === 'a' ? 'vermeyi azaltırsan en çok neyden korkacağın sorulduğunda ' + al('fh3') + ' diyorsun'
        : c('s2') === 'a' ? 'değişmek istediğinde seni neyin durdurduğu sorulduğunda ' + al('s2') + ' diyorsun'
        : c('h3') === 'b' ? 'verme ve alma dengesi için ' + al('h3') + ' diyorsun'
        : 'ilgi görmediğinde ne yaptığın sorulduğunda ' + al('s4') + ' diyorsun';
      return 'Kendini olduğun gibi kabul ettiğini söylüyorsun; ama ' + kan + '. Kendini sevmek mi, yoksa sevgiyi hâlâ başkalarından beklemek mi daha yakın?';
    });
    ekle(icinde('h3', ['a', 'b']) && c('h2') === 'b', 10, ['kalp', 'bogaz'], [], function () {
      return 'İlişkilerde ' + al('h3') + ' diyorsun; en son incitildiğinde ise ' + al('h2') + '. Vermek bir tercih mi, yoksa sınır koyamamanın sonucu mu?';
    });
    ekle(c('h2') === 'a' && icinde('b3', ['b', 'c']), 8, ['kalp', 'bogaz'], ['h2'], function () {
      return 'En son incitildiğinde sınırını söylediğini belirtiyorsun; ama “hayır” demen gerektiğinde ' + al('b3') + ' diyorsun. Sınırın hangi durumlarda sesini buluyor, hangilerinde bulamıyor?';
    });
    ekle(c('h6') === 'a', 7, ['kalp', 'bogaz'], [], function () {
      return '“Affettim” dediğini ama içinin rahat olmadığını söylüyorsun. Çalışmaya göre insan yalnızca kendini affedebilir; kimseyi affetmek zorunda değildir. Bu “affettim” kimin için söylenmiş olabilir?';
    });
    ekle(icinde('o4', ['b', 'c']) && (c('h3') === 'c' || c('h1') === 'a'), 8, ['kalp', 'solar'], ['h3', 'h1'], function () {
      var iddia = c('h3') === 'c' ? 'İlişkilerinde verme ve almanın dengede olduğunu' : 'Kendini olduğun gibi kabul ettiğini';
      return iddia + ' söylüyorsun; ama duyarlılığın için ' + al('o4') + ' diyorsun. Empati seni besliyor mu, tüketiyor mu?';
    });
    ekle((c('k3') === 'c' || c('g2') === 'f') && icinde('o2', ['a', 'b']), 9, ['solar', 'kok'], ['k3', 'g2'], function () {
      var iddia = c('g2') === 'f' ? al('g2') : al('k3');
      return iddia + ' diyorsun; ama ertelediklerin sorulduğunda ' + al('o2') + ' cevabını verdin. Hayata geçirdiklerin ile yıllardır ertelediğin şey arasındaki fark ne?';
    });
    ekle(c('t3') === 'a' && c('g2') === 'a', 8, ['tac', 'solar'], ['t3'], function () {
      return 'İşinin ve hayatının sana ait bir istekten geldiğini söylüyorsun; ama bir şey istediğinde en çok ' + al('g2') + ' diyorsun. Bu hayat hangi istekten geldi?';
    });
    ekle(c('t3') === 'a' && (c('k4') === 'a' || icinde('h5', ['a', 'd']) || c('o3') === 'a'), 8, ['tac', 'kok', 'kalp'], ['t3'], function () {
      var kan = c('k4') === 'a' ? 'para ve başarı isteğinin arkasında ' + al('k4') + ' olduğunu' : icinde('h5', ['a', 'd']) ? 'kendini kanıtlama sorusuna ' + al('h5') + ' dediğini' : 'başarıyı ' + al('o3') + ' diye tanımladığını';
      return 'Hayatının sana ait bir istekten geldiğini söylüyorsun. Öte yandan ' + kan + ' söylüyorsun. Başarılı olursan sevileceğini mi düşünüyorsun?';
    });
    ekle(c('b2') === 'a' && (icinde('b4', ['b', 'd']) || c('b3') === 'c'), 8, ['bogaz', 'kalp'], ['b2'], function () {
      var kan = icinde('b4', ['b', 'd']) ? 'içine attıkların sorulduğunda ' + al('b4') : '“hayır” demen gerektiğinde ne olduğu sorulduğunda ' + al('b3');
      return 'Basit bir soruya kısa ve net cevap verdiğini söylüyorsun; ama ' + kan + ' diyorsun. Bu netlik mi, yoksa kapalılık mı?';
    });
    ekle(c('b3') === 'a' && c('fb3') === 'a', 9, ['bogaz', 'kalp'], ['b3'], function () {
      return 'Net bir şekilde “hayır” dediğini söylüyorsun; ama istemediğin bir şeye en son bu hafta içinde “evet” demişsin. “Hayır”ın kimlere karşı net, kimlere karşı değil?';
    });
    ekle(c('b4') === 'd', 6, ['bogaz', 'sakral'], [], function () {
      return 'Çok konuştuğunu ama asıl meseleyi hiç açmadığını söylüyorsun. Konuşmak, anlatmamanın bir yolu olmuş olabilir mi?';
    });
    ekle(c('a1') === 'a' && (c('a2') === 'a' || icinde('fa1', ['b', 'c', 'd'])), 9, ['alin', 'solar'], ['a1'], function () {
      var kan = c('fa1') === 'b' ? 'sezgine güvenerek verdiğin son kararda yanıldığını, bunun korku ya da önyargı olduğunu gördüğünü'
        : c('fa1') === 'c' ? 'son önemli kararda sezgini değil, başkalarının dediğini dinlediğini'
        : c('fa1') === 'd' ? 'sezgiyle verdiğin bir karar sorulduğunda aklına örnek gelmediğini'
        : 'birini ilk gördüğünde gelen hisle uzak durduğunu ve “genelde haklı çıktığını”';
      return 'Kararlarını çoğunlukla sezgilerinle verdiğini söylüyorsun. Öte yandan ' + kan + ' söylüyorsun. Sezgi dediğin şey bazen korku ya da önyargı olabilir mi?';
    });
    ekle(icinde('g1', ['c', 'd']) && (c('k1') === 'a' || c('k2') === 'a'), 8, ['kok', 'tac', 'alin'], ['k1', 'k2'], function () {
      return 'Kendini güvende ve sakin tarif ediyorsun; ama ruhsal konular sorulduğunda ' + al('g1') + ' diyorsun. Bu sakinlik gündelik işlerle yüzleşmekten mi, onlardan uzak durmaktan mı geliyor?';
    });
    ekle(c('g1') === 'b' && (c('k2') === 'd' || c('k4') === 'd'), 7, ['kok', 'tac'], ['g1'], function () {
      var kan = c('k2') === 'd' ? al('k2') : al('k4');
      return 'Ruhsal konularla ilgilenirken gündelik hayatını ihmal etmediğini söylüyorsun; ama para ve iş konusunda ' + kan + ' diyorsun.';
    });
    ekle(c('a1') === 'e' && (c('t3') === 'a' || c('s1') === 'a' || c('b5') === 'b'), 8, ['alin', 'sakral', 'tac'], ['s1', 't3'], function () {
      var iddia = c('s1') === 'a' ? 'Tanımlarının sana ait olduğunu' : c('t3') === 'a' ? 'Hayatının sana ait bir istekten geldiğini' : 'Kendini kendi cümlelerinle anlattığını';
      return iddia + ' söylüyorsun; ama önemli bir kararı birine sormadan veremediğini de söylüyorsun. Çalışmanın temel fikri, en doğru rehberin kişinin kendisi olduğudur.';
    });
    ekle(c('s1') === 'a' && c('fs1') === 'b', 9, ['sakral', 'kalp', 'bogaz'], ['s1'], function () {
      return 'Aşk, iyilik gibi kavramlarda tanımlarının sana ait olduğunu söylüyorsun; ama çevrenle çatıştığında ' + al('fs1') + ' diyorsun. Tanım senin, davranış kimin?';
    });
    ekle(c('k5') === 'a' && c('s2') === 'a', 7, ['kok', 'sakral', 'kalp'], ['k5'], function () {
      return 'Ait olduğun yerler ve insanlar olduğunu söylüyorsun; ama değişmek istediğinde seni “sevilmeyeceğim” korkusu durduruyor. Bu aidiyet olduğun halinle mi, beklenen halinle mi?';
    });
    ekle(c('h5') === 'b' && (c('k4') === 'a' || icinde('o3', ['a', 'c'])), 7, ['kalp', 'kok', 'solar'], ['h5'], function () {
      var kan = c('k4') === 'a' ? 'para ve başarı isteğinin arkasında ' + al('k4') + ' olduğunu' : 'başarıyı ' + al('o3') + ' diye tanımladığını';
      return 'Kendini kanıtlama çabasını bıraktığını söylüyorsun. Öte yandan ' + kan + ' söylüyorsun. Bırakılan çaba mı, yoksa yalnızca hedefi mi değişti?';
    });
    celiski.sort(function (x, y) { return y.guc - x.guc; });

    var zayif = {};
    celiski.forEach(function (ce) {
      ce.zayiflatir.forEach(function (id) { zayif[id] = true; });
      ce.cakralar.forEach(function (id) {
        if (cakra[id] && cakra[id].guven === 'yuksek') cakra[id].guven = 'orta';
      });
    });

    /* ── Güçlü yönler ── */
    var gucler = [];
    sira.forEach(function (id) {
      var q = soruMap[id];
      var o = cevap[id] ? secenek(q, cevap[id]) : null;
      if (!o || !o.guc || zayif[id]) return;
      var w = 0;
      Object.keys(o.s).forEach(function (key) {
        if (/\.den$/.test(key) || key === 'ic' || key === 'f_ok' || key === 'dunya') w = Math.max(w, o.s[key]);
      });
      /* Davranış anlatan cevaplar, kendini tarif eden cevaplardan önce gelir. */
      if (id === 'k1' || id === 'h1' || id === 't3' || id === 'g2') w -= 1.5;
      gucler.push({ q: q, o: o, w: w, metin: o.guc });
    });
    gucler.sort(function (x, y) { return y.w - x.w; });
    var secilenGuc = [], gorulen = {};
    gucler.forEach(function (g) { if (secilenGuc.length < 3 && !gorulen[g.q.c]) { secilenGuc.push(g); gorulen[g.q.c] = true; } });
    gucler.forEach(function (g) { if (secilenGuc.length < 3 && secilenGuc.indexOf(g) === -1) secilenGuc.push(g); });

    /* ── Çakralar arası zincir ── */
    var ZINCIRLER = [
      { id: 'veren', adim: [['kalp', 'cok'], ['kok', 'az'], ['solar', 'az']] },
      { id: 'ust', adim: [['tac', 'cok'], ['kok', 'az'], ['solar', 'az']] },
      { id: 'ust2', adim: [['alin', 'cok'], ['kok', 'az'], ['solar', 'az']] },
      { id: 'kanit', adim: [['kok', 'cok'], ['solar', 'cok'], ['kalp', 'az']] },
      { id: 'sessiz', adim: [['solar', 'az'], ['bogaz', 'az'], ['kalp', 'cok']] },
      { id: 'tasan', adim: [['sakral', 'cok'], ['kalp', 'cok'], ['bogaz', 'cok']] },
      { id: 'kapali', adim: [['sakral', 'az'], ['bogaz', 'az'], ['kalp', 'az']] },
      { id: 'onay', adim: [['sakral', 'az'], ['kalp', 'cok'], ['bogaz', 'az']] },
      { id: 'ikna', adim: [['solar', 'cok'], ['bogaz', 'cok'], ['alin', 'cok']] },
      { id: 'dusunce', adim: [['tac', 'cok'], ['alin', 'cok'], ['solar', 'az']] }
    ];
    var enIyi = null;
    ZINCIRLER.forEach(function (z) {
      var oranlar = z.adim.map(function (a) { return cakra[a[0]][a[1]]; });
      var enAz = Math.min.apply(null, oranlar);
      var ort = oranlar.reduce(function (x, y) { return x + y; }, 0) / oranlar.length;
      if (enAz >= 0.3 && (!enIyi || ort > enIyi.ort)) enIyi = { id: z.id, adim: z.adim, ort: ort };
    });
    var zincir;
    if (enIyi) {
      zincir = { tur: 'sablon', id: enIyi.id, adim: enIyi.adim };
    } else {
      /* Hazır kalıplardan hiçbiri tutmuyorsa: en belirgin üç işaret, aşağıdan yukarıya. */
      var isaretler = CD.CAKRALAR.map(function (ck, i) {
        var s = cakra[ck.id];
        return { id: ck.id, yon: s.yon, oran: s.hi, sira: i };
      }).filter(function (x) { return x.yon && x.oran >= 0.2; })
        .sort(function (x, y) { return y.oran - x.oran; }).slice(0, 3)
        .sort(function (x, y) { return x.sira - y.sira; });
      zincir = isaretler.length >= 3
        ? { tur: 'genel', adim: isaretler.map(function (x) { return [x.id, x.yon]; }) }
        : { tur: 'yok', adim: isaretler.map(function (x) { return [x.id, x.yon]; }) };
    }

    /* ── Yaşa göre kodlama dönemleri ── */
    var yasKaydi = null;
    CD.YAS.forEach(function (y) { if (y.k === yas) yasKaydi = y; });
    var ustYas = yasKaydi && yasKaydi.ust != null ? yasKaydi.ust : 24;
    var donemler = CD.CAKRALAR.filter(function (ck) {
      return ck.donemBas != null && ck.donemBas <= ustYas;
    }).map(function (ck) {
      var sonraki = null;
      CD.CAKRALAR.forEach(function (d) { if (d.donemBas != null && d.donemBas > ck.donemBas && (sonraki == null || d.donemBas < sonraki)) sonraki = d.donemBas; });
      var icinde2 = yasKaydi && yasKaydi.ust != null && yasKaydi.ust !== 120 && (sonraki == null || ustYas < sonraki);
      return { id: ck.id, simdi: !!icinde2 };
    });

    /* ── Hassasiyet: zorlanma işareti taşıyan cevaplar ── */
    var hassas = c('k1') === 'd' || c('t2') === 'd' || c('a3') === 'd' || c('h6') === 'd';

    return {
      cevap: cevap, metin: metin, yas: yas, yasBelirtildi: !!(yasKaydi && yasKaydi.ust != null),
      sira: sira, anaCevap: anaCevap, anaToplam: CD.SORULAR.length, takipCevap: takipCevap, gecilen: gecilen,
      puan: puan, kanit: kanit,
      cakra: cakra, akis: akis, yon: yon, kacis: kacis,
      celiski: celiski, gucler: secilenGuc, zincir: zincir, donemler: donemler,
      hassas: hassas,
      c: c, cevapMetni: cevapMetni
    };
  };

  /* Tırnak içinde gösterilecek metindeki çift tırnakları tek tırnağa çevirir. */
  CD.icTirnak = function (s) { return String(s == null ? '' : s).replace(/“/g, '‘').replace(/”/g, '’'); };

  CD.kacir = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
})(typeof window !== 'undefined' ? window : globalThis);
