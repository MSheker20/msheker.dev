// Sorla's own page (/work/sorla) and its part of the project section. Copy: docs/COPY.md §10.
// Facts: Sorla repo (docs/PROJECT_CONTEXT.md, frontend/src/lib/changelog.ts, help page), checked 2026-12-30.
import type { Locale } from "@/i18n/config";

type L = Record<Locale, string>;

export type SorlaScreen = {
  name: L;
  note: L;
  /** the mat behind the picture, one per screen */
  mat: string;
  shots: { src: string; alt: L; width: number; height: number }[];
};

export type SorlaQuestion = { text: L; options: Record<Locale, [string, string, string, string]>; correct: number; why: L };

export const sorla = {
  role: { en: "Solo, from spec to deployment", tr: "Tek geliştirici, şartnameden dağıtıma" } satisfies L,
  period: { en: "Nov 2026 → ongoing", tr: "Kasım 2026 → devam ediyor" } satisfies L,
  stack: ["Go", "Gin", "PostgreSQL", "React", "TypeScript", "SSE", "Docker"],
};

export const sorlaScreens: SorlaScreen[] = [
  {
    name: { en: "Big screen", tr: "Salon ekranı" },
    note: { en: "Question, clock and result; everyone looks here.", tr: "Soru, süre ve sonuç; herkes buraya bakar." },
    mat: "oklch(0.72 0.13 48)",
    shots: [
      {
        src: "/work/sorla/display-reveal.png",
        alt: {
          en: "Sorla's big screen after the reveal: Jupiter marked correct, the groups that chose each option shown by name",
          tr: "Sorla salon ekranı, cevap açıldıktan sonra: Jüpiter doğru, her şıkta onu seçen grupların adı görünüyor",
        },
        width: 1920,
        height: 1080,
      },
    ],
  },
  {
    name: { en: "Phone", tr: "Telefon" },
    note: { en: "Lettered buttons, nothing else.", tr: "Yalnız harfli düğmeler." },
    mat: "oklch(0.5 0.15 240)",
    shots: [
      {
        src: "/work/sorla/phone-options.png",
        alt: { en: "A group's phone: four coloured answer buttons, A to D", tr: "Grubun telefonu: A'dan D'ye dört renkli şık düğmesi" },
        width: 560,
        height: 1212,
      },
      {
        src: "/work/sorla/phone-locked.png",
        alt: { en: "The same phone after answering: B sent and locked", tr: "Aynı telefon cevaptan sonra: B gönderildi, kilitlendi" },
        width: 560,
        height: 1212,
      },
    ],
  },
  {
    name: { en: "Host panel", tr: "Yönetim paneli" },
    note: { en: "Answers arrive live; the game is run from here.", tr: "Cevaplar canlı gelir, akış buradan yürür." },
    mat: "oklch(0.5 0.12 167)",
    shots: [
      {
        src: "/work/sorla/host-panel.png",
        alt: {
          en: "Host panel: question, countdown, lock and reveal controls, live answers per group",
          tr: "Yönetim paneli: soru, geri sayım, kilitle ve cevabı aç düğmeleri, grupların canlı cevapları",
        },
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    name: { en: "Studio", tr: "Stüdyo" },
    note: { en: "Questions, media and themes.", tr: "Sorular, medya ve temalar." },
    mat: "#e2d9c6",
    shots: [
      {
        src: "/work/sorla/studio-editor.png",
        alt: {
          en: "Studio question editor: options, correct answer, time, points, media, theme and a live preview",
          tr: "Stüdyo soru düzenleyici: şıklar, doğru cevap, süre, puan, medya, tema ve canlı önizleme",
        },
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    name: { en: "Grand final", tr: "Büyük final" },
    note: { en: "First place opens last.", tr: "Birinci en son açılır." },
    mat: "#1a1510",
    shots: [
      {
        src: "/work/sorla/grand-final.png",
        alt: {
          en: "Grand final: first place revealed, the winning group's color fills the screen",
          tr: "Büyük final: birinci açıldı, kazanan grubun rengi ekranı kaplıyor",
        },
        width: 1280,
        height: 720,
      },
    ],
  },
];

export const sorlaQuiz: SorlaQuestion[] = [
  {
    text: { en: "Where do groups answer the questions?", tr: "Gruplar soruları nereden cevaplar?" },
    options: {
      en: ["On paper", "On their own phones", "On the big screen", "By raising a hand"],
      tr: ["Kâğıttan", "Kendi telefonlarından", "Salon ekranından", "El kaldırarak"],
    },
    correct: 1,
    why: {
      en: "A group scans the QR code or types the PIN and joins; there is no app to install. The question is on the big screen, the answer buttons are on the phone.",
      tr: "Grup, QR kodunu okutup ya da PIN'i girip katılır; uygulama kurmaz. Soru salon ekranında, şık düğmeleri telefonda durur.",
    },
  },
  {
    text: { en: "How many groups can join one game with a PIN?", tr: "Bir oyuna PIN ile en çok kaç grup katılabilir?" },
    options: { en: ["10", "25", "50", "100"], tr: ["10", "25", "50", "100"] },
    correct: 3,
    why: {
      en: "Enough for a classroom and for a full hall. For knockout tournaments, up to 40 groups can be set up in advance.",
      tr: "Bir sınıf için de dolu bir salon için de yeterli. Elemeli turnuvalarda 40 grup önceden tanımlanabilir.",
    },
  },
  {
    text: { en: "In the grand final, what is hidden for the last three questions?", tr: "Büyük finalde, son üç soruda ne gizlenir?" },
    options: {
      en: ["The questions", "The clock", "The scores", "The group names"],
      tr: ["Sorular", "Süre", "Puanlar", "Grup adları"],
    },
    correct: 2,
    why: {
      en: "Nobody can see who is ahead. When the game ends, third, second and first place open in that order.",
      tr: "Kimin önde olduğunu kimse göremez. Oyun bitince üçüncü, ikinci ve birinci sırayla açılır.",
    },
  },
  {
    text: { en: "How many ready-made themes does Sorla come with?", tr: "Sorla kaç hazır temayla gelir?" },
    options: { en: ["7", "3", "12", "20"], tr: ["7", "3", "12", "20"] },
    correct: 0,
    why: {
      en: "Chalkboard, Retro arcade, TV studio, Space and more. Each theme has its own motion and sound.",
      tr: "Kara tahta, Retro arcade, TV stüdyosu, Uzay ve diğerleri. Her temanın kendi hareketi ve sesi var.",
    },
  },
  {
    text: { en: "What can the host run the game from?", tr: "Yarışma nereden yönetilir?" },
    options: {
      en: ["A computer only", "A computer, a phone, or both", "The big screen", "The groups' phones"],
      tr: ["Yalnız bilgisayardan", "Bilgisayardan, telefondan ya da ikisinden", "Salon ekranından", "Grupların telefonundan"],
    },
    correct: 1,
    why: {
      en: "The host can use a phone as the remote and walk around the hall, while the computer stays connected.",
      tr: "Telefonunuzu kumanda yapıp salonda dolaşabilirsiniz; bilgisayar da aynı anda bağlı kalır.",
    },
  },
];

export const sorlaFeatures: { title: L; body: L }[] = [
  {
    title: { en: "Four screens, one game", tr: "Dört ekran, tek oyun" },
    body: {
      en: "Questions are written in the studio, shown on the big screen and answered on phones. The host runs it all from one desk.",
      tr: "Sorular stüdyoda hazırlanır, salon ekranında görünür, telefonlardan cevaplanır. Yarışmayı yöneten kişi her şeyi tek masadan yürütür.",
    },
  },
  {
    title: { en: "Nothing to install", tr: "Kurulum yok" },
    body: {
      en: "A group scans the QR code on the screen or types the PIN, picks a name and is in the game.",
      tr: "Grup, ekrandaki QR kodunu okutur ya da PIN'i girer, adını yazar ve oyundadır. Uygulama indirmek gerekmez.",
    },
  },
  {
    title: { en: "Up to 100 groups", tr: "100 gruba kadar" },
    body: {
      en: "Open entry with a PIN for up to 100 groups, or knockout stages with 40 groups set up in advance. It fits a classroom and a hall.",
      tr: "PIN ile 100 gruba kadar açık giriş ya da 40 hazır grupla elemeli etaplar. Sınıfa da salona da uyar.",
    },
  },
  {
    title: { en: "Answers don't leak", tr: "Cevap sızmaz" },
    body: {
      en: "Until the host reveals it, the correct answer is not sent to any phone or to the big screen. Phones don't even get the question text.",
      tr: "Yarışmayı yöneten açana kadar doğru cevap hiçbir telefona ya da salon ekranına gitmez. Telefonda soru metni bile yoktur.",
    },
  },
  {
    title: { en: "Same time for everyone", tr: "Herkese aynı süre" },
    body: {
      en: "The server keeps the time, not the phones. A clock that runs fast or slow gives nobody an edge.",
      tr: "Süreyi telefonlar değil, sunucu tutar. Kimsenin saati ileri ya da geri diye avantajı olmaz.",
    },
  },
  {
    title: { en: "Grand final", tr: "Büyük final" },
    body: {
      en: "Scores are hidden for the last three questions. Then the score race starts, and third, second and first place open in turn.",
      tr: "Son üç soruda puanlar gizlenir. Sonra puan yarışı başlar; üçüncü, ikinci ve birinci sırayla açılır.",
    },
  },
  {
    title: { en: "Seven ready-made themes", tr: "Yedi hazır tema" },
    body: {
      en: "Seven themes, from Chalkboard to Cyberpunk, each with its own motion and sound. You can add your own logo.",
      tr: "Kara tahtadan Cyberpunk'a yedi tema; her birinin kendi hareketi ve sesi var. Logonuzu da ekleyebilirsiniz.",
    },
  },
  {
    title: { en: "Explore", tr: "Keşfet" },
    body: {
      en: "Search and try quizzes that others have shared, then copy a whole quiz or just the questions you want into your account.",
      tr: "Başkalarının paylaştığı quizleri arayın, deneyin; tamamını ya da seçtiğiniz soruları kendi hesabınıza kopyalayın.",
    },
  },
  {
    title: { en: "Results in one file", tr: "Sonuçlar tek dosyada" },
    body: {
      en: "Results, answers and the score history download as one Excel file. Corrected scores stay on record too.",
      tr: "Sonuçlar, cevaplar ve puan geçmişi tek bir Excel dosyası olarak iner. Düzeltilen puanın izi de kayıtta kalır.",
    },
  },
  {
    title: { en: "Fast in a crowd", tr: "Kalabalıkta da hızlı" },
    body: {
      en: "In my local load test with 100 virtual players, p95 answer time fell from 252 to 7 ms.",
      tr: "100 sanal oyuncuyla yaptığım yerel yük testinde cevap süresi (p95) 252 ms'den 7 ms'ye indi.",
    },
  },
];

/** The screens in one language, as plain props for the client gallery. */
export const localScreens = (locale: Locale) =>
  sorlaScreens.map((s) => ({
    name: s.name[locale],
    note: s.note[locale],
    mat: s.mat,
    shots: s.shots.map((shot) => ({ ...shot, alt: shot.alt[locale] })),
  }));
