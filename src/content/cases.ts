// Case studies for /work/[slug]. Source: docs/COPY.md §6 (TR is the draft, EN translated from it).
import type { Line } from "@/components/typed-terminal";
import type { Locale } from "@/i18n/config";

type L = Record<Locale, string>;

export type CaseStudy = {
  slug: string;
  role: L;
  period: L;
  problem: L;
  decisions: { title: L; body: L }[];
  outcome?: L;
  next?: L;
  stack: string[];
  shots?: { src: string; alt: L; width: number; height: number }[];
  /** Shown in place of screenshots: a terminal with the same honest wip script as the home card. */
  terminal?: { bar: string; script: Line[] };
  /** Fills {commits} and {tests} in outcome/next: live from this repo, else these written numbers. */
  stats?: { repo: string; commits: number; goTestFiles: number };
  /** An interactive demo drawn on the case page, after the approach. */
  demo?: "anti-spoiler";
  /** A verbatim excerpt of the case's own code (code-excerpt.tsx); segments skip the lines between them. */
  code?: CodeExcerptData;
  /** Request path drawn on the case page (architecture.tsx). */
  architecture?: Architecture;
};

export type CodeExcerptData = { file: string; lang: string; url: string; segments: { start: number; lines: string[] }[] };

export type ArchNode = { name: string; icon?: string; role: L; notes: L[] };
export type Architecture = {
  client: ArchNode;
  /** browser → hosting environment */
  edgeIn: L;
  env: { label: L; icon?: string; front: ArchNode; link: L; back: ArchNode };
  /** API → outside services */
  edgeOut: L;
  external: ArchNode[];
};

export const cases: CaseStudy[] = [
  {
    slug: "covertgift",
    role: { en: "Solo, from design to deployment", tr: "Tek geliştirici, tasarımdan dağıtıma" },
    period: { en: "Oct → Dec 2026", tr: "Ekim → Aralık 2026" },
    problem: {
      en: "Group gifts get planned in WhatsApp groups. Links get lost, the budget stays vague, and worst of all, the surprise is easy to spoil.",
      tr: "Ortak hediye WhatsApp gruplarında planlanıyor. Linkler kayboluyor, bütçe belirsiz kalıyor ve en kötüsü sürpriz kolayca bozuluyor.",
    },
    decisions: [
      {
        title: { en: "Anti-Spoiler lives on the server", tr: "Anti-Spoiler sunucuda" },
        body: {
          en: "The recipient gets a 403 on every route that touches the group and its ideas, invite link included. Integration tests against the real router and PostgreSQL guard the rules.",
          tr: "Hedef kişi gruba ve fikirlere ait her uçta 403 alıyor; davet linki dahil. Kurallar gerçek router ve PostgreSQL ile çalışan entegrasyon testleriyle korunuyor.",
        },
      },
      {
        title: { en: "Link previews for stubborn links", tr: "İnatçı linkler için önizleme" },
        body: {
          en: "Trendyol's short link stopped on an Adjust tracking page instead of the product. I decode the redirect parameter and make a second request to the real page, with a JSON-LD fallback for the price. The server fetches URLs users hand it, so it has SSRF guards: a domain allowlist, private IP blocking, size and redirect limits.",
          tr: "Trendyol'un kısa linki ürün yerine bir Adjust takip sayfasında duruyordu. Yönlendirme parametresini çözüp gerçek sayfaya ikinci bir istek attım; fiyat için JSON-LD yedeği ekledim. Sunucu kullanıcının verdiği URL'ye gittiği için SSRF koruması kurdum: alan adı izin listesi, özel IP engeli, boyut ve yönlendirme sınırı.",
        },
      },
      {
        title: { en: "Live updates that don't leak", tr: "Sızdırmayan canlı güncellemeler" },
        body: {
          en: "An SSE event carries no data, it only says “changed”. The client refetches from the routes that are already protected, so being live never bends the access rules.",
          tr: "SSE olayı veri taşımaz, sadece “değişti” der. İstemci veriyi zaten korunan uçlardan yeniden çeker; böylece canlılık yetki kurallarını delmiyor.",
        },
      },
      {
        title: { en: "Cost-aware hosting", tr: "Maliyet bilinci" },
        body: {
          en: "The full app ran on Azure Container Apps. I shut the environment down when it was idle and added a “server is waking up” screen for cold starts.",
          tr: "Tam uygulama Azure Container Apps üzerinde çalıştı. Kullanılmadığında ortamı kapatıyordum; soğuk başlangıç için “sunucu uyanıyor” ekranı ekledim.",
        },
      },
    ],
    outcome: {
      en: "Development ended in December 2026. The full app ran on Azure until then; covertgift.msheker.dev is now a serverless demo on Vercel with made-up data, and the whole codebase, Go API included, is on GitHub. {commits} commits · {tests} Go test files · TR/EN · light and dark themes · mobile.",
      tr: "Geliştirme Aralık 2026'da bitti. Tam uygulama o zamana kadar Azure'da çalıştı; covertgift.msheker.dev artık Vercel'de, uydurma verilerle çalışan sunucusuz bir demo. Go API dahil kodun tamamı GitHub'da. {commits} commit · {tests} Go test dosyası · TR/EN · açık ve koyu tema · mobil.",
    },
    // {commits} and {tests} above: live from GitHub (src/lib/github.ts), these when it can't be reached
    stats: { repo: "CovertGift", commits: 127, goTestFiles: 40 },
    demo: "anti-spoiler",
    // Verbatim from the CovertGift repo at the commit in the url; refresh both together.
    code: {
      file: "backend/internal/middleware/group_access.go",
      lang: "go",
      url: "https://github.com/MSheker20/CovertGift/blob/7a8d4f18e241fc48cb7bd7c83a6d365c8589ce0a/backend/internal/middleware/group_access.go#L13-L52",
      segments: [
        { start: 13, lines: ["// GroupAccess gruba erişim yetkisini ve Anti-Spoiler kuralını denetleyen middleware'dir", "func GroupAccess(groupRepo repository.GroupRepository) gin.HandlerFunc {", "\treturn func(c *gin.Context) {"] },
        { start: 46, lines: ["\t\t// 4. KRİTİK: Anti-Spoiler Kuralı!", "\t\t// Giriş yapmış kullanıcı bu grubun hedef kişisi ise ANINDA 403 Forbidden ile engelle!", "\t\tif group.TargetUserID != nil && *group.TargetUserID == userID {", "\t\t\tcontrollers.RespondErr(c, http.StatusForbidden, \"Erişim engellendi: Bu hediye grubu senin için oluşturulmuş bir sürprizdir.\")", "\t\t\tc.Abort()", "\t\t\treturn", "\t\t}"] },
      ],
    },
    // Source: the CovertGift repo (frontend/nginx.conf.template, backend/, docs/AZURE.md), 2026-11-20.
    // The full app as it ran on Azure, shut down 2026-12-19; the Vercel demo has no server (D-022).
    architecture: {
      client: {
        name: "Browser",
        icon: "react",
        role: { en: "React 19 single-page app", tr: "React 19 tek sayfa uygulama" },
        notes: [{ en: "covertgift.msheker.dev", tr: "covertgift.msheker.dev" }],
      },
      edgeIn: { en: "HTTPS · SSE", tr: "HTTPS · SSE" },
      env: {
        label: { en: "Azure Container Apps · Poland Central · until Dec 2026", tr: "Azure Container Apps · Poland Central · Aralık 2026'ya kadar" },
        icon: "azure",
        front: {
          name: "covertgift-web",
          icon: "nginx",
          role: { en: "nginx · the only public door", tr: "nginx · dışa açık tek kapı" },
          notes: [
            { en: "Serves the built app, proxies /api", tr: "Derlenmiş uygulamayı sunar, /api'yi iletir" },
            { en: "Dev routes answer 403 here", tr: "Geliştirme uçları burada 403 döner" },
            { en: "Invite tokens kept out of the logs", tr: "Davet token'ları loga yazılmaz" },
          ],
        },
        link: { en: "/api · internal", tr: "/api · iç ağ" },
        back: {
          name: "covertgift-server",
          icon: "go",
          role: { en: "Go + Gin API · internal only", tr: "Go + Gin API · yalnızca iç ağ" },
          notes: [
            { en: "Anti-Spoiler: 403 for the recipient", tr: "Anti-Spoiler: hedef kişiye 403" },
            { en: "Live updates over SSE, one replica", tr: "SSE ile canlı güncelleme, tek kopya" },
            { en: "Hourly reminder job", tr: "Saatlik hatırlatma görevi" },
          ],
        },
      },
      edgeOut: { en: "SQL · HTTPS", tr: "SQL · HTTPS" },
      external: [
        {
          name: "PostgreSQL",
          icon: "postgresql",
          role: { en: "Azure managed server", tr: "Azure yönetilen sunucu" },
          notes: [{ en: "Schema migrated at start-up", tr: "Şema açılışta güncellenir" }],
        },
        {
          name: "Gemini API",
          icon: "gemini",
          role: { en: "Gift suggestions", tr: "Hediye önerileri" },
          notes: [{ en: "Falls back to a lighter model on 503", tr: "503'te daha hafif modele geçer" }],
        },
        {
          name: "Store pages",
          role: { en: "Link previews", tr: "Link önizlemeleri" },
          notes: [{ en: "Trendyol, Amazon TR, Hepsiburada", tr: "Trendyol, Amazon TR, Hepsiburada" }],
        },
      ],
    },
    stack: ["Go 1.27", "Gin", "GORM", "PostgreSQL 17", "React 19", "TypeScript", "TanStack Query", "Tailwind 4", "SSE", "Gemini", "Docker", "nginx", "Azure Container Apps"],
    shots: [
      { src: "/work/covertgift/home-dark.png", alt: { en: "CovertGift home screen with the user's gift groups", tr: "CovertGift ana ekranı, kullanıcının hediye grupları" }, width: 1600, height: 1000 },
      { src: "/work/covertgift/group-dark.png", alt: { en: "A gift group with budget, ideas and votes", tr: "Bütçe, fikirler ve oylarla bir hediye grubu" }, width: 1600, height: 1000 },
      { src: "/work/covertgift/mobile-dark.png", alt: { en: "CovertGift on a phone", tr: "CovertGift telefonda" }, width: 1600, height: 1000 },
    ],
  },
  {
    slug: "alterf1",
    role: { en: "Solo", tr: "Tek geliştirici" },
    period: { en: "2026 → ongoing", tr: "2026 → devam ediyor" },
    problem: {
      en: "Points systems changed many times since 1950. Would the same driver still be champion if a season were scored under another era's rules? In 1988, under 1991 rules, Prost beats Senna.",
      tr: "Puanlama sistemi 1950'den bu yana defalarca değişti. Bir sezon başka bir dönemin kurallarıyla puanlansa şampiyon yine aynı pilot mu olurdu? 1988'i 1991 kurallarıyla puanlayınca Senna değil Prost şampiyon.",
    },
    decisions: [
      {
        title: { en: "Each era's exact rules", tr: "Her dönemin kendi kuralları" },
        body: {
          en: "Five points systems: 1950, 1961, 1991, 2003 and 2010. Inside its own era a system applies that season's exact rules: best-N results, split seasons, shared drives, fastest lap, sprints. Outside it, best-N scales to the season length.",
          tr: "Beş puanlama sistemi: 1950, 1961, 1991, 2003 ve 2010. Bir sistem kendi döneminde o sezonun birebir kurallarını uyguluyor: en iyi N sonuç, bölünmüş sezonlar, paylaşılan arabalar, en hızlı tur, sprintler. Dönemi dışında en iyi N, sezon uzunluğuna göre ölçekleniyor.",
        },
      },
      {
        title: { en: "Tested against history", tr: "Tarihe karşı test" },
        body: {
          en: "Under its own era's system every season has to reproduce the real drivers' standings (1950 to today) and the real constructors' champion (1958 to today). Integration tests run on the real F1DB dump with Testcontainers.",
          tr: "Kendi döneminin sistemiyle her sezon gerçek pilot sıralamasını (1950'den bugüne) ve gerçek takım şampiyonunu (1958'den bugüne) birebir vermek zorunda. Entegrasyon testleri Testcontainers ile gerçek F1DB verisi üzerinde koşuyor.",
        },
      },
      {
        title: { en: "Constructors as chassis + engine", tr: "Takım = şasi + motor" },
        body: {
          en: "Like the real championship, Cooper-Climax and Cooper-Maserati are separate teams. Only the best-placed car scores from 1958 to 1978, all cars from 1979.",
          tr: "Gerçek şampiyonadaki gibi Cooper-Climax ile Cooper-Maserati ayrı takım. 1958–1978 arasında yalnız en iyi araç puan alıyor, 1979'dan itibaren tüm araçlar.",
        },
      },
      {
        title: { en: "Every scenario is a URL", tr: "Her senaryo bir URL" },
        body: {
          en: "Remove drivers or races, toggle sprint and fastest-lap points, or build your own points system. The whole scenario lives in the query string, and every shared season link gets its own preview image.",
          tr: "Pilot ya da yarış çıkar, sprint ve en hızlı tur puanlarını aç kapat ya da kendi puanlama sistemini kur. Senaryonun tamamı URL'de duruyor; paylaşılan her sezon linkinin kendi önizleme görseli var.",
        },
      },
    ],
    outcome: {
      en: "Live at alterf1.msheker.dev · English and Turkish · keyboard and screen reader friendly. After CI passes on main, a workflow pushes the images and restarts the server's Docker Compose stack behind Caddy. Every Monday another workflow pins the new F1DB release and opens a pull request that the history tests check first.",
      tr: "alterf1.msheker.dev adresinde canlıda · Türkçe ve İngilizce · klavye ve ekran okuyucuyla kullanılabilir. main'de CI geçince bir iş akışı imajları yayınlayıp sunucudaki Docker Compose yığınını Caddy arkasında yeniden başlatıyor. Her pazartesi başka bir iş akışı yeni F1DB sürümünü sabitleyip pull request açıyor; birleştirmeden önce tarih testleri koşuyor.",
    },
    stack: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker"],
    // From the AlterF1 repo's docs/ (README images), 2026-11-29.
    shots: [
      { src: "/work/alterf1/home.png", alt: { en: "AlterF1 home page: the 1986 season under the real 1961 rules, Prost first", tr: "AlterF1 ana sayfası: 1986 sezonu gerçek 1961 kurallarıyla, Prost birinci" }, width: 1440, height: 900 },
      { src: "/work/alterf1/season-2008.png", alt: { en: "The 2008 season under 1991 rules: Massa champion instead of Hamilton", tr: "2008 sezonu 1991 kurallarıyla: Hamilton yerine Massa şampiyon" }, width: 1440, height: 900 },
    ],
  },
  {
    // Source: the Sorla repo's CLAUDE.md, ROADMAP.md, docs/PROJECT_CONTEXT.md, EXPLORE.md, DEVLOG.md and release notes up to 2026.12.21 (2026-12-29).
    slug: "sorla",
    role: { en: "Solo, from spec to deployment", tr: "Tek geliştirici, şartnameden dağıtıma" },
    period: { en: "Nov 2026 → ongoing", tr: "Kasım 2026 → devam ediyor" },
    problem: {
      en: "Quiz nights at schools and clubs run on slides and raised hands. Several groups, one projector and a presenter need a live game where nobody can peek at the answer and nobody can argue about the clock.",
      tr: "Okul ve topluluk yarışmaları slaytla ve el kaldırarak yürüyor. Birkaç grup, bir projeksiyon ve bir sunucu için cevabı kimsenin göremediği, süreye kimsenin itiraz edemediği canlı bir oyun gerekiyor.",
    },
    decisions: [
      {
        title: { en: "Four screens, one game", tr: "Dört ekran, tek oyun" },
        body: {
          en: "Studio for content, display for the projector, host for the presenter on a PC or a phone, play for each group. A quiz is content that never ends; every Play opens a new game with a frozen copy of its questions.",
          tr: "İçerik için stüdyo, projeksiyon için display, PC'de ya da telefonda sunucu için host, her grup için play. Quiz hiç bitmeyen içerik; her Oyna, soruların dondurulmuş kopyasıyla yeni bir oyun açıyor.",
        },
      },
      {
        title: { en: "No answer leaks", tr: "Cevap sızmıyor" },
        body: {
          en: "Until the host reveals it, the correct answer is in no play or display response, SSE event or log line. Phones never get the question text at all, only lettered buttons. Separate response types and integration tests guard it.",
          tr: "Sunucu açana kadar doğru cevap hiçbir play ya da display yanıtında, SSE olayında veya log satırında yok. Telefonlar soru metnini hiç almıyor, yalnız harfli düğmeler. Ayrı yanıt tipleri ve entegrasyon testleri bunu koruyor.",
        },
      },
      {
        title: { en: "The server owns the clock", tr: "Saat sunucuda" },
        body: {
          en: "Countdowns and the answer window run on server timestamps; a phone's clock decides nothing. The game's state machine lives on the server, double taps are idempotent and two host devices settle conflicts by version.",
          tr: "Geri sayım ve cevap penceresi sunucu zaman damgalarıyla işliyor; telefonun saati hiçbir karara girmiyor. Oyunun durum makinesi sunucuda, çift tıklama idempotent, iki host cihazının çakışmasını sürüm numarası çözüyor.",
        },
      },
      {
        title: { en: "Scores as an append-only log", tr: "Puan değişmez bir kayıt" },
        body: {
          en: "Corrections and reversals add new score events; no row is ever edited or deleted. Results, answers and the score log download as one Excel file, where a team name starting with “=” stays text.",
          tr: "Düzeltme ve geri alma yeni puan olayı ekliyor; hiçbir satır güncellenmiyor ya da silinmiyor. Sonuçlar, cevaplar ve puan kaydı tek Excel dosyasında iniyor; “=” ile başlayan bir grup adı formüle dönüşmüyor.",
        },
      },
      {
        title: { en: "A finale worth waiting for", tr: "Beklemeye değer bir final" },
        body: {
          en: "Scores go dark for the last three questions. The server leaves them out of the response, so there is nothing to find in the browser. Then the host opens the score race, third, second and first place one by one. If first place is tied, the host can run a round that only the tied teams answer.",
          tr: "Son üç soruda puanlar kapanıyor. Sunucu puanı yanıta hiç koymadığı için tarayıcıda bulunacak bir şey yok. Sonra host puan yarışını, üçüncüyü, ikinciyi ve birinciyi sırayla açıyor. Birincilik eşitse yalnız eşit grupların cevapladığı bir tur oynatabiliyor.",
        },
      },
      {
        title: { en: "Shared quizzes, independent copies", tr: "Paylaşılan quiz, bağımsız kopya" },
        body: {
          en: "In Explore, accounts share quizzes for others to search, try and copy, whole or question by question. A copy never changes with its source. The preview leaves the correct answers out until they are asked for, and reports go to moderators.",
          tr: "Keşfet'te hesaplar quizlerini paylaşıyor; başkaları arıyor, deniyor, tamamını ya da seçtiği soruları kopyalıyor. Kopya, kaynağı değişse de aynı kalıyor. Önizleme doğru cevapları istenmeden göndermiyor, bildirimler moderatörlere gidiyor.",
        },
      },
      {
        title: { en: "The demo is the real game", tr: "Demo, oyunun kendisi" },
        body: {
          en: "The live demo puts the real host and display screens side by side while four pretend teams answer. There is no separate demo interface to fall out of date. It stays out of the history and is deleted on exit; the server sweeps up any that are left behind.",
          tr: "Canlı demo gerçek host ve salon ekranlarını yan yana açıyor, dört sahte grup cevap veriyor. Zamanla eskiyecek ayrı bir demo arayüzü yok. Geçmişe yazılmıyor, çıkınca siliniyor; geride kalanı sunucu temizliyor.",
        },
      },
      {
        title: { en: "Fewer wake-ups, faster phones", tr: "Az uyandırma, hızlı telefon" },
        body: {
          en: "With 100 virtual players, every answer made every phone refetch the game. Now an answer wakes only that team's phones, the host and the display, and simultaneous requests share one calculation. In my local load test, p95 answer time fell from 252 to 7 ms.",
          tr: "100 sanal oyuncuda her cevap bütün telefonlara oyunu yeniden çektiriyordu. Artık cevap yalnız o grubun telefonlarını, host'u ve salon ekranını uyandırıyor; aynı anda gelen istekler tek hesabı paylaşıyor. Yerel yük testimde cevap süresi (p95) 252 ms'den 7 ms'ye indi.",
        },
      },
    ],
    outcome: {
      en: "Live at sorla.msheker.dev · Turkish and English · up to 100 groups with a PIN, or 40 ready-made teams with knockout stages · seven themes with their own motion and sound · “This or That” votes between questions · a public help page with narrated videos · every school or club works in its own account. Docker Compose on a VPS behind Caddy, with versioned SQL migrations and backups.",
      tr: "sorla.msheker.dev adresinde canlıda · Türkçe ve İngilizce · PIN'le 100 gruba kadar açık giriş ya da elemeli etaplarla 40 hazır grup · kendi hareketi ve sesi olan yedi tema · soru aralarında “O mu bu mu” oylaması · seslendirmeli videolarla herkese açık yardım sayfası · her okul ya da kulüp kendi hesabında çalışıyor. Bir VPS'te Caddy arkasında Docker Compose; sürümlü SQL migration ve yedekle.",
    },
    stack: ["Go", "Gin", "PostgreSQL", "React", "TypeScript", "SSE", "Docker"],
    // From the Sorla repo's docs/screenshots (README images, e2e-generated; resized) and its help page images (grand-final, themes), 2026-12-29.
    shots: [
      { src: "/work/sorla/display-reveal.png", alt: { en: "Sorla's projector screen after the reveal: Jupiter marked correct, the groups that chose each option shown by name", tr: "Sorla salon ekranı, cevap açıldıktan sonra: Jüpiter doğru, her şıkta onu seçen grupların adı görünüyor" }, width: 1920, height: 1080 },
      { src: "/work/sorla/host-panel.png", alt: { en: "Host panel: question, countdown, lock and reveal controls, live answers per group", tr: "Host paneli: soru, geri sayım, kilitle ve cevabı aç düğmeleri, grupların canlı cevapları" }, width: 1440, height: 900 },
      { src: "/work/sorla/studio-editor.png", alt: { en: "Studio question editor: options, correct answer, time, points, media, theme and a live preview", tr: "Stüdyo soru düzenleyici: şıklar, doğru cevap, süre, puan, medya, tema ve canlı önizleme" }, width: 1440, height: 900 },
      { src: "/work/sorla/grand-final.png", alt: { en: "Grand final: first place revealed, the winning team's color fills the screen", tr: "Büyük final: birinci açıldı, kazanan grubun rengi ekranı kaplıyor" }, width: 1280, height: 720 },
      { src: "/work/sorla/themes.png", alt: { en: "Theme gallery in the studio with Cyberpunk, Retro arcade, TV studio and Space", tr: "Stüdyoda tema galerisi: Cyberpunk, Retro arcade, TV stüdyosu ve Uzay" }, width: 1280, height: 720 },
    ],
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
