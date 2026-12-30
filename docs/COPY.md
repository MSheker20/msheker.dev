# Site Metni (Taslak)

Sitede görünecek metnin tek kaynağı. Ham veri [CONTENT.md](CONTENT.md)'de; burası onun cilalanmış hali. Varsayılan dil EN, karşılığı TR (D-004).

İşaretler: ✅ onaylandı · 🟡 taslak, onay bekliyor · 🅰 🅱 🅲 seçenekler

---

## 1. Ses tonu
- **Sakin, net, kısa.** Abartı, "passionate", "rockstar", "ninja" yok.
- **Göster, anlatma:** sıfat yerine komut, çıktı ve rakam.
- **Birinci tekil şahıs**, aktif cümle. "Geliştirildi" değil, "geliştirdim".
- **Terminal dili** yalnızca biçimde (komut ve çıktı satırları); cümleler insan gibi.
- "Just coding." imza cümlesi; sitede tek bir yerde, hero'da kullanılır, tekrarlanmaz.
- Öğrenci olmak saklanmaz ama başlık da yapılmaz: önce iş, sonra unvan.

## 2. Hero ✅ 🅲 Hibrit seçildi (2026-11-20) · "backend ağırlıklı" ve Go vurgusu ana metinden çıkarıldı (2026-11-20)

🅰 **Terminal**
```
$ whoami
mustafa şeker — full-stack developer
computer engineering @ pamukkale university · denizli, tr · remote

$ echo $MOTTO
just coding.
```

🅱 **Editoryal**
> **Just coding.**
> I build web apps end to end, from the API to the interface, and ship them. Computer engineering student in Denizli, Türkiye.

> **Sadece kod.**
> Web uygulamalarını API'den arayüze uçtan uca yazıyor ve canlıya alıyorum. Denizli'de Bilgisayar Mühendisliği öğrencisiyim.

🅲 **Hibrit ✅ SEÇİLDİ:** dev isim şeridi + kısa cümle (Dennis), altında 🅰'daki terminal bloğu (opencode). Kaydırınca terminal "yazılır".
> Mustafa Şeker — Mustafa Şeker — …  *(kayan şerit)*
> Full-stack developer. **Just coding.**

## 3. Kısa biyografi ✅
**EN:** I'm a third-year Computer Engineering student at Pamukkale University. I started with C and Java; today I build web apps end to end, from the API to the interface, and deploy what I build. I care about the details on both sides: clear data models, access rules that hold, and an interface that stays out of the way. Outside of code: Formula 1, cars, and whatever shipped this week.

**TR:** Pamukkale Üniversitesi'nde Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. C ve Java ile başladım; bugün web uygulamalarını API'den arayüze uçtan uca yazıyor ve yaptığımı canlıya alıyorum. İki tarafta da ayrıntıya önem veriyorum: net veri modelleri, delinmeyen yetki kuralları ve yolunuza çıkmayan bir arayüz. Kod dışında: Formula 1, arabalar ve o hafta çıkan yeni teknolojiler.

## 4. Beni farklı kılan ✅
1. **Uçtan uca bitiririm.** Şartnameden veritabanına, API'den arayüze, Docker'dan Azure'a.
2. **Kuralı sunucuda kurarım.** Gizlilik ve yetki arayüzde saklanmaz, her uçta kontrol edilir ve testle korunur.
3. **Kararlarımı yazarım.** Her projede şartname, yol haritası ve geliştirme günlüğü tutarım (CovertGift'te 900 satırı aşan bir DEVLOG).

## 5. Deneyim
**PauSiber** · Board Member · 2024 → present ✅ (2026-11-20)
> EN: Take part in organizing and running the community's events.
> TR: Topluluğun etkinliklerinin yürütülmesinde ve düzenlenmesinde görev alıyorum.

## 6. Vaka çalışmaları (ham metin)

### 01 · CovertGift ✅ (EN ve TR, 2026-11-20) · kapanış metinleri 🟡 onay bekliyor (2026-12-29)
**Tek satır:** Group gift planner that keeps the surprise safe: the recipient can't see a thing, enforced by the server.

**Rol:** Solo, tasarımdan dağıtıma. **Süre:** 2026-10-03 → 2026-12-19. **Demo:** covertgift.msheker.dev

**Problem.** Ortak hediye WhatsApp gruplarında planlanıyor. Linkler kayboluyor, bütçe belirsiz kalıyor, ve en kötüsü sürpriz kolayca bozuluyor.

**Yaklaşım: dört karar**
1. **Anti-Spoiler sunucuda.** Hedef kişi gruba ve fikirlere ait her uçta `403` alıyor; davet linki dahil. Kurallar gerçek router ve PostgreSQL ile çalışan entegrasyon testleriyle korunuyor. → *İmza anı: canlı terminal logu.*
2. **Link önizleme, inatçı linklere karşı.** Trendyol'un kısa linki ürün yerine bir Adjust takip sayfasında duruyordu. Yönlendirme parametresini çözüp gerçek sayfaya ikinci bir istek attım; fiyat için JSON-LD yedeği ekledim. Sunucu kullanıcının verdiği URL'ye gittiği için SSRF koruması kurdum: alan adı izin listesi, özel IP engeli, boyut ve yönlendirme sınırı.
3. **Canlı ama sızdırmayan güncellemeler.** SSE olayı veri taşımaz, sadece "değişti" der; istemci veriyi zaten korunan uçlardan yeniden çeker. Böylece canlılık, yetki kurallarını delmiyor.
4. **Maliyet bilinci.** Tam uygulama Azure Container Apps üzerinde çalıştı; kullanılmadığında ortamı kapatıp açtım, soğuk başlangıç için "sunucu uyanıyor" ekranı ekledim.

**Sonuç (gerçek rakamlar):** Geliştirme Aralık 2026'da bitti; tam uygulama o zamana kadar Azure'da çalıştı, bugün Vercel'de sunucusuz demo · 127 commit · 40 Go test dosyası · TR/EN · açık ve koyu tema · mobil.
**Yığın:** Go 1.27 · Gin · GORM · PostgreSQL 17 · React 19 · TypeScript · TanStack Query · Tailwind 4 · SSE · Gemini · Docker · nginx · Azure Container Apps
**Görseller:** CovertGift reposundaki `docs/screenshots/` (5 adet)

### 02 · AlterF1 (canlıda) ✅ (EN ve TR, 2026-11-20; yayın 2026-11-29)
**Tek satır:** What if 1988 had been scored under 1991 rules? Every F1 season since 1950, replayed under five historical points systems.

**Durum (2026-11-29):** Canlıda, https://alterf1.msheker.dev. Rozet kalktı; vaka sayfasında "Live" butonu, iki ekran görüntüsü ve dağıtım/F1DB güncellemesini anlatan sonuç metni var. Repo herkese açık.
**Ne yapıyor:** Her sezonu 5 sistemle (1950, 1961, 1991, 2003, 2010) yeniden puanlıyor; her sistem kendi döneminde o sezonun birebir kurallarını uyguluyor. Pilotlar ve takımlar (şasi + motor) şampiyonası, URL'de paylaşılabilen senaryolar, karşılaştırma matrisi ve puan grafiği. Kendi döneminin sistemiyle her sezon gerçek sıralamayı veriyor (testli). Metnin tamamı `src/content/cases.ts`.
**Yığın:** Java · Spring Boot · PostgreSQL · React · TypeScript
**Siteye fikir:** Küçük bir etkileşimli tablo. Ziyaretçi puanlama yılını seçer, sıralama yeniden dizilir. F1 ilgini ve veri tarafını aynı anda gösterir.


## 7. İletişim CTA ✅ (2026-11-20)
> EN: `$ mail hello@msheker.dev` — Get in touch.
> TR: Bana ulaşmak için: (önceki "Birlikte bir şey mi yapalım? Yaz bana." fazla iddialı bulundu, 2026-11-20)

## 8. Faz 9 arayüz metinleri ✅ onaylandı (2026-11-20)
Kaynak: `src/i18n/dictionaries/{en,tr}.json` ve `src/content/cases.ts`. Değişiklik istenirse oradan düzeltilir.

| Yer | EN | TR |
|---|---|---|
| Yüzen navbar, ekran okuyucu adı | Quick navigation | Hızlı gezinti |
| Yüzen navbar, mobil buton | Menu / Close menu | Menü / Menüyü kapat |
| Ana sayfa, ısı haritası | {n} commits in the last year, public repositories | Son bir yılda {n} commit, açık repolar |
| Vaka sayfası, bölüm adları | Anti-Spoiler · Architecture | Anti-Spoiler · Mimari |
| Demo, anahtar | Request as: Group member / The recipient | İsteği atan: Grup üyesi / Hediye alınan kişi |
| Demo, 403 çevirisi (yalnız EN) | Access blocked: this gift group is a surprise made for you. | (gösterilmez; asıl mesaj zaten Türkçe) |
| Kod parçası bağlantısı | View on GitHub | GitHub'da gör |

Mimari diyagramındaki kutu metinleri (CovertGift reposundan çıkarıldı, `cases.ts` → `architecture`):

| Kutu | EN | TR |
|---|---|---|
| Browser | React 19 single-page app | React 19 tek sayfa uygulama |
| covertgift-web | nginx · the only public door; Serves the built app, proxies /api; Dev routes answer 403 here; Invite tokens kept out of the logs | nginx · dışa açık tek kapı; Derlenmiş uygulamayı sunar, /api'yi iletir; Geliştirme uçları burada 403 döner; Davet token'ları loga yazılmaz |
| covertgift-server | Go + Gin API · internal only; Anti-Spoiler: 403 for the recipient; Live updates over SSE, one replica; Hourly reminder job | Go + Gin API · yalnızca iç ağ; Anti-Spoiler: hedef kişiye 403; SSE ile canlı güncelleme, tek kopya; Saatlik hatırlatma görevi |
| PostgreSQL | Azure managed server; Schema migrated at start-up | Azure yönetilen sunucu; Şema açılışta güncellenir |
| Gemini API | Gift suggestions; Falls back to a lighter model on 503 | Hediye önerileri; 503'te daha hafif modele geçer |
| Store pages | Link previews; Trendyol, Amazon TR, Hepsiburada | Link önizlemeleri; Trendyol, Amazon TR, Hepsiburada |

## 9. Komut paleti metinleri 🟡 onay bekliyor (2026-11-20)
Kaynak: `src/i18n/dictionaries/{en,tr}.json` → `palette`. Komutların kendisi (`cd work`, `theme dark`…) terminal gibi İngilizce kalır.

| Yer | EN | TR |
|---|---|---|
| Başlık / buton | Command menu · Commands | Komut menüsü · Komutlar |
| Giriş alanı | type a command… | bir komut yaz… |
| Bulunamadı | command not found | komut bulunamadı |
| İpucu (yalnız masaüstü) | ↑↓ move · enter run · esc close | ↑↓ gez · enter çalıştır · esc kapat |
| Footer saati | local time | yerel saat |
| Açıklamalar | Back to the start · Projects · About me · Education, experience, skills · Email and profiles · CovertGift case study · AlterF1 case study · Download the PDF CV · Light theme · Dark theme · Follow the system theme · Switch to Türkçe · Pause or play motion · Write an email · GitHub profile · LinkedIn profile | Başa dön · Projeler · Hakkımda · Eğitim, deneyim, yetkinlikler · E-posta ve profiller · CovertGift vaka çalışması · AlterF1 vaka çalışması · PDF CV'yi indir · Açık tema · Koyu tema · Sistem temasını kullan · Switch to English · Hareketi durdur ya da başlat · E-posta yaz · GitHub profili · LinkedIn profili |

## 10. Sorla sayfası ve projeler bölümü 🟡 onay bekliyor (2026-12-30)
Kaynak: `src/content/sorla.ts` (sorular, özellikler, ekran adları) ve `src/i18n/dictionaries/{en,tr}.json` → `pages.work`, `pages.sorla`. Olgular Sorla reposundan (PROJECT_CONTEXT.md, changelog.ts, yardım sayfası). Yarışmayı yöneten kişiye Türkçede "sunucu" denmez; bilgisayar sunucusuyla karışıyor.

| Soru (TR) | Cevap |
|---|---|
| Gruplar soruları nereden cevaplar? | Kendi telefonlarından |
| Bir oyuna PIN ile en çok kaç grup katılabilir? | 100 |
| Büyük finalde, son üç soruda ne gizlenir? | Puanlar |
| Sorla kaç hazır temayla gelir? | 7 |
| Yarışma nereden yönetilir? | Bilgisayardan, telefondan ya da ikisinden |
