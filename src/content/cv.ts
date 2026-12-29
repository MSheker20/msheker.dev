// Single source for /cv, /about and the PDF. Source: docs/CONTENT.md + docs/COPY.md.
// Dates are "YYYY-MM" (or "YYYY"); end: null means ongoing.
import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;

export type Entry = {
  org: string | Text; // a plain string reads the same in every language
  role: Text;
  start?: string;
  end: string | null;
  place?: string;
  note?: Text;
  /** One-colour logo mask in public/logos (web CV only, never the PDF: D-013). */
  logo?: string;
};

export const orgName = (org: Entry["org"], locale: Locale) => (typeof org === "string" ? org : org[locale]);

export const experience: Entry[] = [
  {
    org: "PauSiber", // short name by choice (CONTENT.md §3)
    logo: "/logos/pausiber.png", // the club's owl, from the user's own file
    role: { en: "Board Member", tr: "Yönetim Kurulu Üyesi" },
    start: "2024",
    end: null,
    note: {
      en: "Take part in organizing and running the community's events.",
      tr: "Topluluğun etkinliklerinin yürütülmesinde ve düzenlenmesinde görev alıyorum.",
    },
  },
];

export const education: Entry[] = [
  {
    org: { en: "Pamukkale University", tr: "Pamukkale Üniversitesi" },
    logo: "/logos/pau.png", // official black-and-white seal, pau.edu.tr corporate identity kit
    role: { en: "B.Sc. Computer Engineering · 3rd year", tr: "Bilgisayar Mühendisliği (Lisans) · 3. sınıf" },
    start: "2024",
    end: null,
    place: "Denizli",
    note: { en: "Expected graduation 2028", tr: "Beklenen mezuniyet 2028" },
  },
  {
    org: "Mustafa Kaynak Anadolu Lisesi",
    logo: "/logos/mkal.png", // school seal from the user's own file; the sun kept at half strength
    role: { en: "High school (Project School)", tr: "Lise (Proje Okulu)" },
    start: "2019",
    end: "2023", // graduation year only (CONTENT.md)
    place: "Denizli",
  },
];

export const skills = {
  strong: ["Go (Gin)", "TypeScript", "React", "Java", "PostgreSQL"],
  comfortable: ["C", "C++", "Python", "Docker", "Linux", "Azure", "Git"],
};

export const languages = [
  { name: { en: "Turkish", tr: "Türkçe" }, level: { en: "Native", tr: "Ana dil" } },
  { name: { en: "English", tr: "İngilizce" }, level: { en: "B2", tr: "B2" } },
];

// ---- PDF CV only (ATS one-page standard, D-013). Source: docs/CONTENT.md §1, §4 and docs/COPY.md §6.

export const cvSummary = {
  en: "Third-year Computer Engineering student at Pamukkale University. Builds web apps end to end, from the API to the interface, and deploys them, using AI coding tools throughout development. Projects: CovertGift, a tested, bilingual full-stack app that ran on Azure, now a demo; AlterF1 (live), a Spring Boot and React app that replays every F1 season under historical points systems; and Sorla (live), a real-time multi-screen quiz platform.",
  tr: "Pamukkale Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisi. Web uygulamalarını API'den arayüze uçtan uca, geliştirme boyunca AI kodlama araçlarıyla yazıyor ve canlıya alıyor. Projeleri: bir dönem Azure'da çalışan, şimdi demosu yayında olan full-stack uygulama CovertGift; canlıda olan, her F1 sezonunu tarihi puanlama sistemleriyle yeniden hesaplayan Spring Boot + React uygulaması AlterF1 ve çok ekranlı bilgi yarışması platformu Sorla.",
};

type L = { en: string; tr: string };
export type CvProject = { name: string; role: L; period: L; link?: string; stack: string[]; bullets: L[] };

export const cvProjects: CvProject[] = [
  {
    name: "CovertGift",
    role: { en: "Solo developer, AI-assisted", tr: "Tek geliştirici, AI destekli" },
    period: { en: "Oct 2026 – Dec 2026", tr: "Ekim 2026 – Aralık 2026" },
    link: "covertgift.msheker.dev",
    stack: ["Go", "Gin", "PostgreSQL", "React", "TypeScript", "SSE", "Docker", "Azure Container Apps"],
    bullets: [
      {
        en: "Group gift planner, live on Azure until December 2026, now a demo: 127 commits, 40 Go test files, TR/EN.",
        tr: "Ortak hediye planlayıcı; Aralık 2026'ya dek Azure'daydı, şimdi demo: 127 commit, 40 Go test dosyası, TR/EN.",
      },
      {
        en: "Anti-Spoiler enforced on the server: the recipient gets 403 on every route, guarded by integration tests against a real PostgreSQL.",
        tr: "Anti-Spoiler sunucuda: hedef kişi her uçta 403 alıyor; kurallar gerçek PostgreSQL ile çalışan entegrasyon testleriyle korunuyor.",
      },
      {
        en: "Product link previews with SSRF protection: domain allowlist, private IP blocking, size and redirect limits.",
        tr: "SSRF korumalı ürün linki önizlemesi: alan adı izin listesi, özel IP engeli, boyut ve yönlendirme sınırı.",
      },
      {
        en: "Live updates over SSE that carry no data, so real-time never bypasses the access rules.",
        tr: "Veri taşımayan SSE olaylarıyla canlı güncelleme; canlılık yetki kurallarını delmiyor.",
      },
    ],
  },
  {
    name: "AlterF1",
    role: { en: "Solo developer, AI-assisted", tr: "Tek geliştirici, AI destekli" },
    period: { en: "2026 – present", tr: "2026 – devam ediyor" },
    link: "alterf1.msheker.dev",
    stack: ["Java", "Spring Boot", "PostgreSQL", "React", "Docker"],
    bullets: [
      {
        en: "Live: replays every Formula 1 season since 1950 under five historical points systems, drivers' and constructors' championships, served by a Spring Boot REST API.",
        tr: "Canlıda: 1950'den bu yana her Formula 1 sezonunu beş tarihi puanlama sistemiyle yeniden puanlıyor; pilotlar ve takımlar şampiyonası, Spring Boot REST API ile.",
      },
      {
        en: "Tested against history: under its own era's system, every season reproduces the real standings (integration tests on real F1 data with Testcontainers).",
        tr: "Tarihe karşı test: kendi döneminin sistemiyle her sezon gerçek sıralamayı birebir veriyor (Testcontainers ile gerçek F1 verisi üzerinde entegrasyon testleri).",
      },
    ],
  },
  {
    name: "Sorla",
    role: { en: "Solo developer, AI-assisted", tr: "Tek geliştirici, AI destekli" },
    period: { en: "Nov 2026 – present", tr: "Kasım 2026 – devam ediyor" },
    link: "sorla.msheker.dev",
    stack: ["Go", "Gin", "PostgreSQL", "React", "TypeScript", "SSE", "Docker"],
    bullets: [
      {
        en: "Live multi-group quiz platform: studio, projector display, host and phone screens kept in sync over SSE; Turkish and English.",
        tr: "Canlı çok gruplu bilgi yarışması platformu: stüdyo, projeksiyon, sunucu ve telefon ekranları SSE ile senkron; Türkçe ve İngilizce.",
      },
      {
        en: "Server-side game state machine on server time: idempotent host actions, optimistic locking, answers outside the window rejected.",
        tr: "Sunucu saatine bağlı, sunucu tarafında oyun durum makinesi: idempotent host eylemleri, iyimser kilit, pencere dışı cevap reddi.",
      },
      {
        en: "No answer leaks: the correct answer reaches no player or display response, SSE event or log before the reveal, guarded by integration tests.",
        tr: "Cevap sızmıyor: doğru cevap açılmadan önce hiçbir oyuncu ya da display yanıtına, SSE olayına veya loga ulaşmıyor; entegrasyon testleriyle korunuyor.",
      },
    ],
  },
];
