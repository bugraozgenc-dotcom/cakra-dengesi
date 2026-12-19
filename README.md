# Çakra Dengesi

Yedi çakra üzerine 35 soruluk, mobil uyumlu bir farkındalık testi. Sunucu gerektirmez: düz HTML, CSS ve JavaScript ile çalışan statik bir sitedir.

Sonuç sembolik bir okumadır; bilimsel bir ölçüm, tıbbi ya da psikolojik bir değerlendirme değildir.

## Nasıl çalışır

- Sorular tek tek gelir: dört bölümde 35 ana soru ve bazı cevaplardan sonra açılan 7 takip sorusu.
- Her cevap, bir ya da birkaç çakra için "az çalışıyor", "çok çalışıyor" ya da "dengeli" yönünde bir işaret sayılır.
- Rapor bu işaretlerden kurallarla üretilir (15 başlık). Yapay zekâ ya da sunucu yoktur.
- Cevaplar yalnızca ziyaretçinin tarayıcısında (`localStorage`) tutulur; hiçbir yere gönderilmez. Site çerez ya da izleme kodu kullanmaz.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Sayfa iskeleti: giriş, test, bitiş ve rapor ekranları |
| `assets/data.js` | Çakra tarifleri, sorular, seçenekler ve her seçeneğin verdiği işaretler |
| `assets/engine.js` | Puanlama: çakra durumları, çelişkiler, enerji akışı, zincirler |
| `assets/report.js` | Rapor metinleri ve 15 bölümün üretimi |
| `assets/app.js` | Arayüz: soru akışı, kayıt, yazdırma, paylaşma |
| `assets/styles.css` | Görünüm (koyu test teması, açık rapor teması, yazdırma) |
| `assets/fonts/` | Literata ve Schibsted Grotesk (SIL Open Font License) |

Bir sorunun metnini ya da seçeneğini değiştirmek için `assets/data.js` yeterlidir. Seçeneklerdeki `s` alanı o cevabın hangi işarete kaç puan verdiğini belirler (örneğin `'kalp.cok': 2`).

## Yerelde açmak

```
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini aç. (`index.html` dosyasına çift tıklamak da çalışır, ancak bazı tarayıcılar bu durumda yazı tiplerini yüklemez.)

## GitHub Pages ile yayınlamak

Depoda **Settings → Pages → Build and deployment** altında kaynak olarak **Deploy from a branch**, dal olarak **main** ve klasör olarak **/ (root)** seç. Birkaç dakika içinde site `https://<kullanıcı-adı>.github.io/<depo-adı>/` adresinde yayına girer.

## İçerik

Testin kavramsal içeriği, raporun 14. bölümünde ve "Çalışma hakkında" penceresinde yer alan hazırlayan notunda belirtilen kaynağa dayanır. Sağlık çağrışımı taşıyan belirtiler (uyku, yorgunluk gibi) bilerek soru olarak kullanılmamıştır.
