# İçerik Formu

Sitenin tüm metni ve verisi buradan üretilecek.

**İşaretler:** ✅ senin yazdığın · 🔎 bulduğum, doğrulaman gerek · ❓ eksik, cevabını bekliyorum
**Kaynaklar:** GitHub profili ve repoları (MSheker20), `Mustafa_Seker_CV_Modern.pdf` (OneDrive › Yazilim Ders › WEB › Workshop), masaüstü klasörleri.

## 1. Kimlik
- Ad soyad: ✅ Mustafa Şeker
- Unvan / rol: ✅ Bilgisayar Mühendisliği Öğrencisi · Full-stack Developer
- Konum: ✅ Denizli · uzaktan çalışmaya açık
- Tek cümle / slogan: ✅ "Just Coding" (hero'da kısa slogan olarak kullanılabilir; altına bir açıklama cümlesi önereceğim)
- İş / freelance arayışı: ✅ sitede belirtilmeyecek

## 2. Hakkımda
- Kısa biyografi: ✅ onaylandı, son hali [COPY.md](COPY.md)'de. İlk taslak:
  > Pamukkale Üniversitesi'nde Bilgisayar Mühendisliği okuyorum. C ve Java ile başladım; bugün Go ile backend, React ve TypeScript ile arayüz yazıyor, yaptıklarımı canlıya alıyorum. Son projem CovertGift, Azure'da çalışan, testli ve iki dilli bir full-stack uygulama. Formula 1'e, arabalara ve yeni teknolojilere meraklıyım.
- Seni farklı kılan 2–3 şey: ✅ [COPY.md](COPY.md) §4'te onaylandı. İlk taslak:
  - Projeyi uçtan uca bitirip canlıya almak (CovertGift: API, arayüz, veritabanı, Docker, Azure)
  - Güvenliği arayüzde değil sunucuda kurmak (Anti-Spoiler kuralları entegrasyon testleriyle korunuyor)
  - Topluluk: PauSiber yönetim kurulu üyesi (2024'ten beri)
- İş dışı: 🔎 Formula 1, arabalar, bilgisayar oyunları, yeni teknolojiler (CV'den)

## 3. Deneyim (yeniden eskiye)
✅ Staj veya iş deneyimi henüz yok; bölüm projeler ve topluluk ağırlıklı kurulacak.
- ✅ **PauSiber**, Yönetim Kurulu Üyesi · 2024 → devam ediyor
  - ✅ Sitede kısa ad "PauSiber" kalacak, açılımı yazılmayacak (2026-11-20)
  - ✅ Not: etkinliklerin yürütülmesi ve düzenlenmesi. JavaScript atölyesi ve "eğitmen" unvanı **kullanılmayacak** (2026-11-20)

## 4. Projeler

### ⭐ CovertGift (öne çıkan, birinci sırada) 🔎
- Durum: ✅ **geliştirme durdu, Azure 2026-12-19'da silindi.** covertgift.msheker.dev artık Vercel'de sunucusuz demo (uydurma veriler, sayfa yenilenince sıfırlanır). Bir dönem Azure'da çalıştığı bilgisi sitede ve CV'de kalır (kullanıcı, 2026-12-29).
- Yıl: 2026 (Ekim → Aralık)
- Rol: ✅ tek geliştirici (tasarım, backend, frontend, dağıtım)
- Problem: Ortak hediye planlarken sürpriz kolayca bozuluyor. Fikirler, bütçe ve oylar WhatsApp gruplarında kayboluyor.
- Yaklaşım: Grup bütçesi ve kişi başı tutar; Trendyol, Amazon TR ve Hepsiburada linklerinden otomatik ürün önizlemesi; Gemini ile öneri; canlı oylama (SSE); bildirimler. Anti-Spoiler: hedef kişi sunucu tarafında her uçta 403 alıyor.
- Sonuç ve rakamlar: demo (covertgift.msheker.dev) · 127 commit (2026-11-20, GitHub) · 40 Go test dosyası (gerçek PostgreSQL ile entegrasyon testleri) · TR/EN · açık/koyu tema · mobil uyumlu
- Teknolojiler: Go 1.27, Gin, PostgreSQL 17, React 19, TypeScript, SSE, Gemini API, Docker, nginx, Azure Container Apps
- Bağlantılar: https://covertgift.msheker.dev · https://github.com/MSheker20/CovertGift
- Görseller: repoda hazır (home-dark, home-light, group-dark, mobile-dark, login-dark)

### AlterF1 (canlıda) ✅
- Durum: ✅ öne çıkan 2. proje; **canlıda: https://alterf1.msheker.dev** (2026-11-29). İlkbyte VPS, Docker Compose + Caddy, GHCR'a imaj + Deploy iş akışı; her pazartesi F1DB güncelleme PR'ı. "Devam ediyor" rozeti kaldırıldı.
- Yıl: 2026 → · Java 26 + Spring Boot 4.2 · React 19 + Vite · PostgreSQL 18 (F1DB) · repo **herkese açık**, MIT: https://github.com/MSheker20/AlterF1
- Kaynak: AlterF1 README (2026-11-27). 5 sistem (1950, 1961, 1991, 2003, 2010), pilotlar + takımlar şampiyonası, senaryolar URL'de, karşılaştırma matrisi + puan grafiği, EN/TR, her dönem kendi sistemiyle gerçek sıralamayı birebir veriyor (testli). Örnek: 1988 gerçek Senna (90), 1991 kurallarıyla Prost (112).
- Fikir: "2024 sezonu 1991 puanlama sistemiyle oynansaydı kim şampiyon olurdu?" Gerçek F1 sonuçlarına 5 tarihi puanlama sistemini uygulayıp alternatif şampiyonaları hesaplıyor; REST API ile JSON çıktı veriyor.
- ✅ Ana sayfa kartında terminal (gerçek 1988 sonucu) kalıyor; vaka sayfasında README'deki ekran görüntüleri (`docs/home.png`, `docs/season-2008.png` → `public/work/alterf1/`, 2026-11-29)

### Sorla (canlıda) ✅
- Durum: ✅ öne çıkan 3. proje (2026-12-06); **canlıda: https://sorla.msheker.dev** · repo https://github.com/MSheker20/Sorla (herkese açık, 2026-12-29'da doğrulandı)
- Yıl: Kasım 2026 → · Go + Gin · PostgreSQL · React 19 + TypeScript · SSE · Docker Compose + Caddy (ilkbyte VPS)
- Kaynak: Sorla repo'sunun CLAUDE.md, ROADMAP.md, PROJECT_CONTEXT.md ve DEVLOG.md dosyaları (2026-12-06). Okullar ve topluluklar için çok gruplu canlı bilgi yarışması; 4 ekran (stüdyo, display, host, play); cevap sızıntısı yasağı, sunucu saati, değişmez puan kaydı. 2026-12-29 güncellemesi (EXPLORE.md, DEVLOG ve 2026.12.21'e kadar sürüm notları): büyük final, Keşfet, canlı demo ve yardım, yedi tema, "O mu bu mu", 100 gruba kadar açık giriş; yük testi rakamları yerel ölçümdür. Metnin tamamı `src/content/cases.ts`.
- ✅ Görseller: Sorla README'sindeki `docs/screenshots/` (10-display-reveal, 09-host-panel, 03-studio-editor → `public/work/sorla/`, küçültülmüş) ve yardım sayfasındaki final resmi (`frontend/public/yardim/tr/`), 2026-12-29'da yenilendi; 2026-12-30'da telefon ekranları eklendi (06-play-options, 07-play-locked), temalar resmi ve ana sayfadaki terminal kaldırıldı (D-023). README'ye göre çok hesaplı yapı eklendi (her okul/kulüp kendi hesabı).

### Diğer (arşiv listesi, öne çıkmayacak) 🔎
- ✅ Zikirmatik, Sınav Sistemi V2 ve Okul Otomasyonu sitede gösterilmeyecek (2026-11-20)
- Programlama Dilleri Lab (C++, 2026) · özel
- Küçük Java alıştırmaları (BMI, maaş, palindrom, Number-Crypto): ❓ bunları sitede göstermemeyi öneriyorum

## 5. Eğitim, başarılar, diller 🔎 (CV'den)
- ✅ **Pamukkale Üniversitesi**, Bilgisayar Mühendisliği (Lisans), 2024 → devam ediyor · 3. sınıf · beklenen mezuniyet 2028 (kullanıcı onayı, 2026-11-20)
- **Mustafa Kaynak Anadolu Lisesi** (Proje Okulu), Denizli, 2019–2023 · ✅ sitede gösterilecek
- ✅ Başarılar bölümü sitede yer almayacak (2026-11-20)
- Diller: ✅ Türkçe (ana dil) · İngilizce B2 (Almanca gösterilmeyecek)

## 6. Yetkinlikler 🔎 (GitHub'dan güncellendi; CV'de sadece C ve Python vardı)
- Güçlü: Go (Gin), TypeScript, React, Java, PostgreSQL
- Rahat: C, C++, Python, Docker, Linux, Azure, Git
- Tanıdık / öğreniyor: ✅ gösterilmeyecek (React Native ve Kotlin kaldırıldı)
- ✅ Odak: backend ağırlıklı full-stack (~%60 backend / %40 frontend). Konumlandırma buna göre yazılacak.
  - ✅ Güncelleme (2026-11-20): ana metinde (hero, meta, hakkımda) "backend ağırlıklı" ve Go'ya özel vurgu **kullanılmayacak**; konumlandırma "full-stack". Go proje yığınlarında ve CV becerilerinde kalıyor.

## 7. Bağlantılar
- E-posta: ✅ sitede `hello@msheker.dev` (yönlendirme kuruldu, 2026-11-20) · CV ve PDF'te **yalnızca** mustafa652seker@gmail.com (bkz. DECISIONS D-008)
- GitHub: 🔎 github.com/MSheker20
- LinkedIn: 🔎 linkedin.com/in/mustafasheker
- Telefon: sitede **gösterilmeyecek** (gizlilik; PDF CV'de istersen eklenir)
- Diğer: ❓

## 8. Görsel tercihler
- Beğendiğin siteler: ⏳ [INSPIRATION.md](INSPIRATION.md) listesinde işaretlenecek
- İstemediğin şeyler: ⏳ araştırmayla birlikte gelecek
- Tema: ✅ Sistem tercihine göre (açık + koyu, elle değiştirilebilir)

## 9. Varlıklar
- [x] Proje görselleri (CovertGift ekran görüntüleri repoda)
- [x] Profil fotoğrafı: `assets-inbox/1000010335.jpeg` (3000×4000, 2026-11-20). ASCII portre bundan üretildi; düz fotoğraf olarak da (About/OG) kullanılabilir
- [x] Mevcut CV bulundu: eski ve e-postası yanlış; kullanılmayacak, yeni CV bu formdan üretilecek
