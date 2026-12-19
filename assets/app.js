/* Çakra Dengesi — arayüz: ekran geçişleri, soru akışı, kayıt. */
(function () {
  'use strict';
  var CD = window.CD;
  var ANAHTAR = 'cakra-dengesi:v1';
  var CAKRA_SIRA = CD.CAKRALAR.map(function (c) { return c.id; });
  function $(id) { return document.getElementById(id); }
  var e = CD.kacir;

  /* ── durum ve kayıt (yalnızca bu cihazda) ── */
  function bos() { return { yas: null, cevap: {}, metin: {}, konum: 'yas', bitti: false, tarih: null }; }
  function yukle() {
    try {
      var v = window.localStorage.getItem(ANAHTAR);
      if (!v) return null;
      var d = JSON.parse(v);
      if (!d || typeof d !== 'object' || !d.cevap || typeof d.cevap !== 'object') return null;
      d.metin = d.metin || {};
      return d;
    } catch (x) { return null; }
  }
  function kaydet() { try { window.localStorage.setItem(ANAHTAR, JSON.stringify(durum)); } catch (x) { /* kayıt yoksa bellekte devam */ } }
  function sil() { try { window.localStorage.removeItem(ANAHTAR); } catch (x) { /* yok say */ } }

  var durum = yukle() || bos();
  var eksikModu = false;
  var kilit = false;

  function adimlar() { return ['yas'].concat(CD.sira(durum.cevap)); }
  function basladi() { return !!durum.yas || Object.keys(durum.cevap).length > 0; }
  function anaCevapSayisi() {
    return CD.SORULAR.filter(function (q) { return !!durum.cevap[q.id]; }).length;
  }

  /* ── ekranlar ── */
  var EKRANLAR = ['giris', 'test', 'bitis', 'rapor'];
  var aktif = 'giris';
  function goster(ad, secenek) {
    secenek = secenek || {};
    EKRANLAR.forEach(function (x) { $(x).hidden = x !== ad; });
    aktif = ad;
    var acik = ad === 'rapor';
    document.body.setAttribute('data-tema', acik ? 'acik' : 'koyu');
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', acik ? '#f1f2ee' : '#1e1b18');
    window.scrollTo(0, 0);
    if (secenek.gecmis !== false) {
      var hash = ad === 'giris' ? ' ' : '#' + (ad === 'bitis' ? 'test' : ad);
      try {
        if (secenek.yerine) window.history.replaceState({ ekran: ad }, '', hash === ' ' ? window.location.pathname + window.location.search : hash);
        else window.history.pushState({ ekran: ad }, '', hash === ' ' ? window.location.pathname + window.location.search : hash);
      } catch (x) { /* dosyadan açıldıysa geçmiş kısıtlı olabilir */ }
    }
    if (ad === 'giris') girisGuncelle();
  }

  /* ── giriş ── */
  function girisGuncelle() {
    var b = $('basla'), alt = $('basla-alt'), ik = $('basla-ikincil'), bs = $('bastan');
    bs.removeAttribute('data-onay');
    if (durum.bitti) {
      b.textContent = 'Raporunu gör';
      alt.textContent = 'Testi bu cihazda daha önce tamamladın.';
      bs.textContent = 'Yeniden çöz';
      ik.hidden = false;
    } else if (basladi()) {
      b.textContent = 'Kaldığın yerden devam et';
      alt.textContent = 'Cevapladığın soru: ' + anaCevapSayisi() + ' / ' + CD.SORULAR.length;
      bs.textContent = 'Baştan başla';
      ik.hidden = false;
    } else {
      b.textContent = 'Teste başla';
      alt.textContent = CD.SORULAR.length + ' soru, yaklaşık 10 dakika';
      ik.hidden = true;
    }
  }

  $('basla').addEventListener('click', function () {
    if (durum.bitti) { raporGoster(); return; }
    eksikModu = false;
    if (adimlar().indexOf(durum.konum) === -1) durum.konum = 'yas';
    goster('test');
    cizSoru();
  });

  $('bastan').addEventListener('click', function () {
    var b = this;
    if (b.getAttribute('data-onay') !== '1') {
      b.setAttribute('data-onay', '1');
      b.textContent = 'Cevapların silinecek. Onaylamak için tekrar dokun';
      return;
    }
    sil(); durum = bos(); eksikModu = false;
    girisGuncelle();
  });

  /* ── soru ekranı ── */
  function secenekHtml(liste, secili, cakra) {
    return '<div class="secenekler" role="radiogroup" aria-labelledby="soru-baslik" data-c="' + cakra + '">' +
      liste.map(function (o) {
        return '<button type="button" class="secenek" role="radio" aria-checked="' + (secili === o.k ? 'true' : 'false') + '" data-k="' + e(o.k) + '">' +
          '<span class="im" aria-hidden="true"></span><span>' + e(o.t) + '</span></button>';
      }).join('') + '</div>';
  }

  function cizSoru(odakla) {
    var a = adimlar();
    var i = a.indexOf(durum.konum);
    if (i === -1) { i = 0; durum.konum = a[0]; }
    var id = a[i];
    var alan = $('soru-alan');
    var h = '', cevapli = false, ilerleme = 0, simdiCakra = null, sayac = '';

    if (id === 'yas') {
      h += '<p class="bolum-ad">Başlamadan önce</p>';
      h += '<h2 class="soru" id="soru-baslik" tabindex="-1">Yaş aralığın hangisi?</h2>';
      h += '<p class="yardim">Yalnızca raporun “kodlama dönemleri” bölümünde, henüz yaşamadığın dönemler hakkında yorum yapmamak için kullanılır.</p>';
      h += secenekHtml(CD.YAS, durum.yas, 'yas');
      cevapli = !!durum.yas;
    } else {
      var q = CD.soru(id);
      var ana = q.ebeveyn ? CD.soru(q.ebeveyn) : q;
      var anaNo = CD.SORULAR.indexOf(ana) + 1;
      sayac = anaNo + ' / ' + CD.SORULAR.length;
      h += '<p class="bolum-ad">Bölüm ' + q.b + ': ' + e(CD.BOLUMLER[q.b].ad) + '</p>';
      h += '<p class="cakra-etiket" data-c="' + q.c + '"><span class="nokta" aria-hidden="true"></span>' +
        e(q.c === 'genel' ? 'Genel denge' : CD.cakra(q.c).ad) + (q.ebeveyn ? ' <span class="takip">takip sorusu</span>' : '') + '</p>';
      h += '<h2 class="soru" id="soru-baslik" tabindex="-1">' + e(q.q) + '</h2>';
      if (q.tur === 'metin') {
        h += '<p class="yardim">' + e(q.yardim) + '</p>';
        h += '<div class="metin-alan"><textarea id="metin-girdi" maxlength="160" aria-labelledby="soru-baslik">' + e(durum.metin[id] || '') + '</textarea>' +
          '<button type="button" class="dugme" id="metin-devam">Devam et</button></div>';
        cevapli = !!durum.metin[id];
      } else {
        h += secenekHtml(q.o, durum.cevap[id], q.c);
        cevapli = !!durum.cevap[id];
      }
      if (q.c === 'genel') { ilerleme = 1; simdiCakra = 'genel'; }
      else {
        var ci = CAKRA_SIRA.indexOf(q.c);
        var kendi = CD.SORULAR.filter(function (x) { return x.c === q.c; });
        var f = (kendi.indexOf(ana) + (q.ebeveyn ? 0.5 : 0)) / kendi.length;
        ilerleme = Math.min(1, (ci + f) / (CAKRA_SIRA.length - 1));
        simdiCakra = q.c;
      }
    }

    alan.innerHTML = h;
    alan.setAttribute('data-soru', id);
    alan.classList.remove('degisiyor');
    void alan.offsetWidth;
    alan.classList.add('degisiyor');

    $('sayac').textContent = sayac;
    var ray = $('ray');
    ray.style.setProperty('--ilerleme', String(ilerleme));
    var simdiIndex = simdiCakra === 'genel' ? CAKRA_SIRA.length : CAKRA_SIRA.indexOf(simdiCakra);
    Array.prototype.forEach.call(ray.children, function (li, n) {
      li.setAttribute('data-hal', simdiCakra == null ? 'bekliyor' : n < simdiIndex ? 'gecti' : n === simdiIndex ? 'simdi' : 'bekliyor');
    });

    $('ileri').textContent = cevapli ? 'İleri' : 'Bu soruyu geç';
    $('geri').textContent = i === 0 ? 'Girişe dön' : 'Geri';
    $('cik').hidden = i === 0;
    kilit = false;

    window.scrollTo(0, 0);
    if (odakla !== false) {
      var bas = $('soru-baslik');
      if (bas) { try { bas.focus({ preventScroll: true }); } catch (x) { bas.focus(); } }
    }
  }

  function sorulabilir(id) {
    if (id === 'yas') return !durum.yas;
    var q = CD.soru(id);
    if (q.tur === 'metin') return false;
    return !durum.cevap[id];
  }

  function ilerle() {
    var a = adimlar();
    var i = a.indexOf(durum.konum);
    var sonraki = null;
    if (eksikModu) {
      for (var n = i + 1; n < a.length; n++) { if (sorulabilir(a[n])) { sonraki = a[n]; break; } }
    } else {
      sonraki = a[i + 1] || null;
    }
    if (!sonraki) { kaydet(); bitisGoster(); return; }
    durum.konum = sonraki;
    kaydet();
    cizSoru();
  }

  function gerile() {
    var a = adimlar();
    var i = a.indexOf(durum.konum);
    eksikModu = false;
    if (i <= 0) { goster('giris'); return; }
    durum.konum = a[i - 1];
    kaydet();
    cizSoru();
  }

  function sec(dugme) {
    if (kilit) return;
    kilit = true;
    var grup = dugme.parentNode;
    Array.prototype.forEach.call(grup.children, function (b) { b.setAttribute('aria-checked', b === dugme ? 'true' : 'false'); });
    var k = dugme.getAttribute('data-k');
    if (durum.konum === 'yas') durum.yas = k;
    else durum.cevap[durum.konum] = k;
    kaydet();
    window.setTimeout(ilerle, 240);
  }

  $('soru-alan').addEventListener('click', function (ev) {
    var hedef = ev.target;
    while (hedef && hedef !== this) {
      if (hedef.classList && hedef.classList.contains('secenek')) { sec(hedef); return; }
      if (hedef.id === 'metin-devam') { metniKaydet(); ilerle(); return; }
      hedef = hedef.parentNode;
    }
  });
  function metniKaydet() {
    var g = $('metin-girdi');
    if (!g) return;
    var v = g.value.replace(/\s+/g, ' ').trim().slice(0, 160);
    if (v) durum.metin[durum.konum] = v; else delete durum.metin[durum.konum];
    kaydet();
  }

  $('ileri').addEventListener('click', function () { if (kilit) return; metniKaydet(); ilerle(); });
  $('geri').addEventListener('click', function () { if (kilit) return; metniKaydet(); gerile(); });
  $('cik').addEventListener('click', function () { metniKaydet(); eksikModu = false; goster('giris'); });

  document.addEventListener('keydown', function (ev) {
    if (aktif !== 'test' || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT')) return;
    var dugmeler = $('soru-alan').querySelectorAll('.secenek');
    if (!dugmeler.length) return;
    var n = parseInt(ev.key, 10);
    if (n >= 1 && n <= dugmeler.length) { ev.preventDefault(); sec(dugmeler[n - 1]); return; }
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      var liste = Array.prototype.slice.call(dugmeler);
      var su = liste.indexOf(document.activeElement);
      var yeni = ev.key === 'ArrowDown' ? Math.min(liste.length - 1, su + 1) : Math.max(0, su - 1);
      ev.preventDefault();
      liste[yeni].focus();
    }
  });

  /* ── bitiş ── */
  function bitisGoster() {
    var s = CD.hesapla(durum);
    var t = 'Cevapladığın soru: ' + s.anaCevap + ' / ' + s.anaToplam + '.';
    if (s.gecilen.length) t += ' Geçtiğin ' + s.gecilen.length + ' soru var; onları da cevaplarsan rapor daha sağlam olur.';
    else t += ' Raporun cevaplarına göre şimdi oluşturulacak.';
    if (s.anaCevap < 12) t += ' Bu kadar az cevapla rapor çoğu başlıkta “yeterli veri yok” diyecek.';
    $('bitis-ozet').textContent = t;
    $('gecilenlere-don').hidden = !s.gecilen.length;
    goster('bitis', { yerine: true });
    try { $('bitis-baslik').focus({ preventScroll: true }); } catch (x) { /* yok say */ }
  }

  $('gecilenlere-don').addEventListener('click', function () {
    var a = adimlar(), hedef = null;
    for (var n = 0; n < a.length; n++) { if (a[n] !== 'yas' && sorulabilir(a[n])) { hedef = a[n]; break; } }
    if (!hedef) { raporGoster(); return; }
    eksikModu = true;
    durum.konum = hedef; kaydet();
    goster('test', { yerine: true });
    cizSoru();
  });
  $('son-soruya-don').addEventListener('click', function () {
    var a = adimlar();
    eksikModu = false;
    durum.konum = a[a.length - 1]; kaydet();
    goster('test', { yerine: true });
    cizSoru();
  });
  $('rapor-goster').addEventListener('click', function () { raporGoster(); });

  /* ── rapor ── */
  function raporGoster(secenek) {
    durum.bitti = true;
    if (!durum.tarih) durum.tarih = new Date().toISOString();
    kaydet();
    var s = CD.hesapla(durum);
    $('rapor-icerik').innerHTML = CD.rapor(s, durum.tarih);
    $('yeniden-onay').hidden = true;
    $('rapor-eylem').hidden = false;
    goster('rapor', secenek);

    $('bolumlere').hidden = true;
    sonY = 0;
  }

  /* "Bölümler" düğmesi yalnızca yukarı kaydırırken görünür; okurken metnin üstünü kapatmaz. */
  var sonY = 0;
  window.addEventListener('scroll', function () {
    if (aktif !== 'rapor') return;
    var y = window.scrollY || 0;
    if (Math.abs(y - sonY) < 14) return;
    var ic = document.querySelector('.icindekiler');
    var gecildi = !!ic && ic.getBoundingClientRect().bottom < 0;
    $('bolumlere').hidden = !(gecildi && y < sonY);
    sonY = y;
  }, { passive: true });

  $('rapor-icerik').addEventListener('click', function (ev) {
    var hedef = ev.target;
    while (hedef && hedef !== this) {
      if (hedef.getAttribute && hedef.getAttribute('data-git')) {
        ev.preventDefault();
        var el = $(hedef.getAttribute('data-git'));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var bas = el.querySelector('h2');
          if (bas) { bas.setAttribute('tabindex', '-1'); try { bas.focus({ preventScroll: true }); } catch (x) { /* yok say */ } }
        }
        return;
      }
      hedef = hedef.parentNode;
    }
  });
  $('bolumlere').addEventListener('click', function () {
    var ic = document.querySelector('.icindekiler');
    if (ic) ic.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('rapor-giris').addEventListener('click', function () { goster('giris'); });

  $('yeniden').addEventListener('click', function () {
    $('rapor-eylem').hidden = true;
    $('yeniden-onay').hidden = false;
    $('yeniden-evet').focus();
  });
  $('yeniden-hayir').addEventListener('click', function () {
    $('yeniden-onay').hidden = true;
    $('rapor-eylem').hidden = false;
  });
  $('yeniden-evet').addEventListener('click', function () {
    sil(); durum = bos(); eksikModu = false;
    $('rapor-icerik').innerHTML = '';
    goster('giris');
  });

  /* ── yazdırma, paylaşma, hakkında ── */
  function kopyala(metin) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(metin).then(function () { return true; }, function () { return false; });
    }
    return new Promise(function (coz) {
      try {
        var t = document.createElement('textarea');
        t.value = metin; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(t);
        coz(ok);
      } catch (x) { coz(false); }
    });
  }
  function paylas(dugme) {
    var url = window.location.href.split('#')[0];
    var veri = { title: 'Çakra Dengesi', text: 'Çakraların nasıl çalışıyor? Yedi enerji merkezi üzerine 35 soruluk farkındalık testi.', url: url };
    if (navigator.share) { navigator.share(veri).catch(function () { /* vazgeçildi */ }); return; }
    var eski = dugme.textContent;
    kopyala(url).then(function (ok) {
      dugme.textContent = ok ? 'Bağlantı kopyalandı' : 'Kopyalanamadı: adres çubuğundan kopyala';
      window.setTimeout(function () { dugme.textContent = eski; }, 2600);
    });
  }

  var pencere = $('hakkinda');
  $('hakkinda-kaynak').innerHTML = CD.kaynakNotu();
  document.addEventListener('click', function (ev) {
    var hedef = ev.target;
    while (hedef && hedef !== document) {
      if (hedef.hasAttribute) {
        if (hedef.hasAttribute('data-yazdir')) { window.print(); return; }
        if (hedef.hasAttribute('data-paylas')) { paylas(hedef); return; }
        if (hedef.hasAttribute('data-ac')) {
          if (pencere.showModal) pencere.showModal(); else pencere.setAttribute('open', '');
          return;
        }
        if (hedef.hasAttribute('data-kapat')) {
          if (pencere.close) pencere.close(); else pencere.removeAttribute('open');
          return;
        }
      }
      hedef = hedef.parentNode;
    }
  });
  pencere.addEventListener('click', function (ev) { if (ev.target === pencere && pencere.close) pencere.close(); });

  /* ── tarayıcının geri tuşu ── */
  window.addEventListener('popstate', function (ev) {
    var ekran = (ev.state && ev.state.ekran) || 'giris';
    if (ekran === 'rapor' && durum.bitti) { raporGoster({ gecmis: false }); return; }
    if ((ekran === 'test' || ekran === 'bitis') && basladi()) { goster('test', { gecmis: false }); cizSoru(); return; }
    goster('giris', { gecmis: false });
  });

  /* ── açılış ── */
  (function ac() {
    var hash = window.location.hash;
    if (hash === '#rapor' && durum.bitti) { raporGoster({ yerine: true }); return; }
    if (hash === '#test' && basladi() && !durum.bitti) { goster('test', { yerine: true }); cizSoru(false); return; }
    goster('giris', { yerine: true });
  })();
})();
