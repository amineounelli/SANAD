import { useEffect, useMemo, useState } from "react";

type Lang = "fr" | "ar";
type Screen =
  | "welcome"
  | "home"
  | "learn"
  | "lesson"
  | "quiz"
  | "quiz-result"
  | "stories"
  | "story"
  | "story-write"
  | "story-review"
  | "story-preview"
  | "story-success"
  | "community"
  | "help"
  | "associations"
  | "association"
  | "request"
  | "request-success"
  | "rights"
  | "right"
  | "space"
  | "privacy"
  | "neutral"
  | "pro-login"
  | "pro"
  | "pro-request"
  | "pro-publish"
  | "pro-stats"
  | "pro-team";

const icons: Record<string, React.ReactNode> = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10.5V20h13v-9.5M9 20v-6h6v6" />
    </>
  ),
  learn: (
    <>
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H11v17H7.5A3.5 3.5 0 0 0 4 22V5.5Z" />
      <path d="M20 5.5A3.5 3.5 0 0 0 16.5 2H13v17h3.5A3.5 3.5 0 0 1 20 22V5.5Z" />
    </>
  ),
  stories: (
    <>
      <path d="M21 14a4 4 0 0 1-4 4H9l-5 3v-7a4 4 0 0 1-1-2.6V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7Z" />
      <path d="M8 8h8M8 12h5" />
    </>
  ),
  community: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  arrow: <path d="m9 18 6-6-6-6" />,
  back: <path d="m15 18-6-6 6-6" />,
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
  play: <path d="m5 3 14 9-14 9V3Z" />,
  pause: (
    <>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  message: (
    <>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
    </>
  ),
  rights: (
    <>
      <path d="M12 3v18M5 6h14" />
      <path d="m5 6-3 7h6L5 6Zm14 0-3 7h6l-3-7ZM8 21h8" />
    </>
  ),
  offline: (
    <>
      <path d="m1 1 22 22M16.7 11.3A7 7 0 0 0 7 9.7M5 13a10 10 0 0 0-2 2M19 15a10 10 0 0 0-1.2-1.3M8.5 17.5A5 5 0 0 1 12 16c.7 0 1.3.1 1.9.4M12 21h.01" />
    </>
  ),
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

const copy = {
  fr: {
    nav: ["Accueil", "Apprendre", "Témoignages", "Communauté", "Mon espace"],
    help: "Besoin d'aide",
    exit: "Sortie rapide",
    hello: "Bonsoir, Amel",
    welcome: "Un espace pour comprendre, parler et trouver du soutien.",
  },
  ar: {
    nav: ["الرئيسية", "التعلّم", "الشهادات", "مجتمعنا", "فضائي"],
    help: "نحتاج مساعدة",
    exit: "خروج سريع",
    hello: "مساء الخير، أمل",
    welcome: "فضاء باش تفهمي، تحكي وتلقاي السند.",
  },
};

const stories = [
  {
    id: 1,
    tagFr: "Poser ses limites",
    tagAr: "الحدود الشخصية",
    authorFr: "Une voix de Bizerte",
    authorAr: "صوت من بنزرت",
    textFr:
      "J'ai longtemps cru que dire non était égoïste. J'ai appris, petit à petit, que mes limites comptent aussi.",
    textAr: "وقت طويل كنت نظنّ اللي كلمة لا أنانية. تعلمت بشوية بشوية اللي حدودي مهمة زادة.",
    timeFr: "6 min",
    timeAr: "6 دق",
  },
  {
    id: 2,
    tagFr: "Reprendre confiance",
    tagAr: "نسترجع ثقتي",
    authorFr: "Jasmin",
    authorAr: "ياسمين",
    textFr:
      "Le premier pas a été d'en parler à une personne qui m'écoutait sans décider à ma place.",
    textAr: "أول خطوة كانت إني حكيت مع إنسانة سمعتني من غير ما تقرر في بلاصتي.",
    timeFr: "4 min",
    timeAr: "4 دق",
  },
];

const associations = [
  {
    id: 1,
    name: "Espace Écoute Kairouan",
    city: "Kairouan",
    services: "Écoute, orientation juridique",
    hours: "Lun - Ven · 9h - 17h",
  },
  {
    id: 2,
    name: "Centre Horizon Sousse",
    city: "Sousse",
    services: "Soutien psychologique, orientation",
    hours: "Lun - Sam · 8h30 - 16h",
  },
  {
    id: 3,
    name: "Maison Solidarité Tunis",
    city: "Tunis",
    services: "Écoute, information juridique",
    hours: "Lun - Ven · 9h - 18h",
  },
];

function App() {
  const [lang, setLang] = useState<Lang>("fr");
  const [screen, setScreen] = useState<Screen>("welcome");
  const [previous, setPrevious] = useState<Screen>("home");
  const [savedLesson, setSavedLesson] = useState(false);
  const [savedStory, setSavedStory] = useState(false);
  const [joined, setJoined] = useState(false);
  const [offline, setOffline] = useState(false);
  const [storyText, setStoryText] = useState(
    () =>
      localStorage.getItem("sanad-draft") ||
      "Pendant longtemps, je pensais que je devais tout accepter pour préserver ma relation. Un jour, j'ai parlé à une amie qui m'a écoutée sans me juger. Cette conversation m'a aidée à reconnaître mes limites et à demander du soutien.",
  );
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [filters, setFilters] = useState("Tous");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [toast, setToast] = useState("");
  const [assigned, setAssigned] = useState("Non assignée");
  const [requestStatus, setRequestStatus] = useState("Nouvelle");

  const isAr = lang === "ar";
  const t = copy[lang];
  const isPro = screen.startsWith("pro");

  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang, isAr]);

  useEffect(() => {
    if (!storyText) return;
    const timer = window.setTimeout(() => localStorage.setItem("sanad-draft", storyText), 400);
    return () => window.clearTimeout(timer);
  }, [storyText]);

  const go = (next: Screen) => {
    setPrevious(screen);
    setScreen(next);
    window.scrollTo(0, 0);
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  if (screen === "neutral") {
    return <NeutralPage onReturn={() => setScreen(previous)} />;
  }

  if (screen === "welcome") {
    return (
      <Welcome
        lang={lang}
        setLang={setLang}
        onGuest={() => setScreen("home")}
        onPro={() => setScreen("pro-login")}
      />
    );
  }

  if (isPro) {
    return (
      <ProDashboard
        screen={screen}
        setScreen={setScreen}
        lang={lang}
        setLang={setLang}
        assigned={assigned}
        setAssigned={setAssigned}
        status={requestStatus}
        setStatus={setRequestStatus}
        notify={notify}
        toast={toast}
      />
    );
  }

  const body = (() => {
    switch (screen) {
      case "home":
        return <Home isAr={isAr} go={go} />;
      case "learn":
        return <Learn isAr={isAr} go={go} search={search} setSearch={setSearch} />;
      case "lesson":
        return (
          <Lesson
            isAr={isAr}
            go={go}
            saved={savedLesson}
            onSave={() => {
              setSavedLesson(!savedLesson);
              notify(isAr ? "تمّ الحفظ" : "Leçon enregistrée");
            }}
          />
        );
      case "quiz":
        return <Quiz isAr={isAr} answer={quizAnswer} setAnswer={setQuizAnswer} go={go} />;
      case "quiz-result":
        return <QuizResult isAr={isAr} go={go} />;
      case "stories":
        return (
          <Stories
            isAr={isAr}
            go={go}
            filter={filters}
            setFilter={setFilters}
            saved={savedStory}
            setSaved={setSavedStory}
            notify={notify}
          />
        );
      case "story":
        return (
          <StoryDetail isAr={isAr} liked={liked} setLiked={setLiked} go={go} notify={notify} />
        );
      case "story-write":
        return (
          <StoryWrite isAr={isAr} text={storyText} setText={setStoryText} go={go} notify={notify} />
        );
      case "story-review":
        return <StoryReview isAr={isAr} text={storyText} go={go} />;
      case "story-preview":
        return <StoryPreview isAr={isAr} text={storyText} go={go} />;
      case "story-success":
        return <StorySuccess isAr={isAr} go={go} />;
      case "community":
        return <Community isAr={isAr} joined={joined} setJoined={setJoined} notify={notify} />;
      case "help":
        return <Help isAr={isAr} go={go} />;
      case "associations":
        return <Associations isAr={isAr} go={go} search={search} setSearch={setSearch} />;
      case "association":
        return <Association isAr={isAr} go={go} />;
      case "request":
        return <RequestForm isAr={isAr} go={go} offline={offline} setSent={setRequestSent} />;
      case "request-success":
        return <RequestSuccess isAr={isAr} go={go} />;
      case "rights":
        return <Rights isAr={isAr} go={go} search={search} setSearch={setSearch} />;
      case "right":
        return <RightArticle isAr={isAr} go={go} notify={notify} />;
      case "space":
        return (
          <MySpace
            isAr={isAr}
            go={go}
            savedLesson={savedLesson}
            requestSent={requestSent}
            offline={offline}
            setOffline={setOffline}
          />
        );
      case "privacy":
        return <Privacy isAr={isAr} notify={notify} />;
      default:
        return <Home isAr={isAr} go={go} />;
    }
  })();

  return (
    <div className="app-shell">
      <div className="mobile-app">
        <header className="app-header">
          <button className="brand" onClick={() => go("home")} aria-label="SANAD">
            <span className="brand-mark">س</span>
            <span>
              SANAD<small>سند</small>
            </span>
          </button>
          <div className="header-actions">
            <button className="lang-switch" onClick={() => setLang(isAr ? "fr" : "ar")}>
              {isAr ? "FR" : "ع"}
            </button>
            <button
              className="exit-button"
              onClick={() => {
                setPrevious(screen);
                setScreen("neutral");
              }}
            >
              <Icon name="arrow" size={14} /> {t.exit}
            </button>
          </div>
        </header>
        {offline && (
          <div className="offline-bar">
            <Icon name="offline" size={15} />{" "}
            {isAr
              ? "أنتِ حاليا دون اتصال - المحتوى المحفوظ متاح"
              : "Vous êtes hors ligne - le contenu enregistré reste accessible"}
          </div>
        )}
        <main className="screen" key={screen}>
          {body}
        </main>
        <button className="help-fab" onClick={() => go("help")}>
          <span>
            <Icon name="heart" size={19} />
          </span>
          {t.help}
        </button>
        <BottomNav current={screen} labels={t.nav} isAr={isAr} go={go} />
        {toast && (
          <div className="toast">
            <Icon name="check" size={17} />
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}

function Welcome({
  lang,
  setLang,
  onGuest,
  onPro,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
  onGuest: () => void;
  onPro: () => void;
}) {
  const isAr = lang === "ar";
  return (
    <div className="welcome-page" dir={isAr ? "rtl" : "ltr"}>
      <div className="welcome-top">
        <div className="logo-large">
          <span>س</span>
          <div>
            SANAD<small>سند</small>
          </div>
        </div>
        <button className="lang-switch light" onClick={() => setLang(isAr ? "fr" : "ar")}>
          {isAr ? "Français" : "العربية"}
        </button>
      </div>
      <div className="welcome-visual" aria-hidden="true">
        <div className="halo h1"></div>
        <div className="halo h2"></div>
        <div className="hands">
          <span></span>
          <i></i>
          <b>س</b>
        </div>
      </div>
      <div className="welcome-content">
        <p className="eyebrow">
          {isAr ? "مساحة آمنة وبكل احترام" : "UN ESPACE SÛR ET RESPECTUEUX"}
        </p>
        <h1>
          {isAr
            ? "ديما فما شكون يسمعك ويوقف معاك"
            : "Toujours quelqu'un pour vous écouter et vous soutenir."}
        </h1>
        <p>
          {isAr
            ? "تعلّمي، افهمي، احكي وتلقاي المساعدة المناسبة، بالنسق اللي يريحك."
            : "Apprendre, comprendre, parler et trouver une aide adaptée, à votre rythme."}
        </p>
        <button className="btn primary full" onClick={onGuest}>
          {isAr ? "نكتشف من غير حساب" : "Explorer sans compte"} <Icon name="arrow" size={18} />
        </button>
        <button className="btn text full" onClick={onGuest}>
          {isAr ? "عندي حساب" : "J'ai déjà un espace"}
        </button>
        <p className="privacy-note">
          <Icon name="shield" size={16} />{" "}
          {isAr
            ? "ما نطلبوش اسمك الحقيقي. اسم مستعار يكفي."
            : "Votre vrai nom n'est pas demandé. Un pseudonyme suffit."}
        </p>
        <button className="pro-link" onClick={onPro}>
          {isAr ? "فضاء الجمعيات" : "Accès espace association"} <Icon name="arrow" size={14} />
        </button>
      </div>
    </div>
  );
}

function PageTitle({
  eyebrow,
  title,
  text,
  back,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  back?: () => void;
}) {
  return (
    <div className="page-title">
      {back && (
        <button className="back" onClick={back} aria-label="Retour">
          <Icon name="back" />
        </button>
      )}
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

function Home({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">{isAr ? "مساء الخير، أمل" : "BONSOIR, AMEL"}</p>
        <h1>{isAr ? "شنوّة تحبّي تعرفي اليوم؟" : "Qu'aimeriez-vous comprendre aujourd'hui ?"}</h1>
        <p>
          {isAr
            ? "خذي وقتك. تنجّمي تقراي وتكتشفي من غير حساب."
            : "Prenez votre temps. Vous pouvez tout consulter sans compte."}
        </p>
      </section>
      <button className="urgent-card" onClick={() => go("help")}>
        <span className="urgent-icon">
          <Icon name="heart" />
        </span>
        <span>
          <b>{isAr ? "تحتاجي مساعدة؟" : "Besoin d'aide ?"}</b>
          <small>
            {isAr
              ? "خيارات واضحة وسرّية، من غير ضغط"
              : "Des options claires et discrètes, sans pression"}
          </small>
        </span>
        <Icon name="arrow" />
      </button>
      <SectionHeader title={isAr ? "ابدئي من هنا" : "Commencer ici"} />
      <div className="action-grid">
        <button className="action-card lavender" onClick={() => go("learn")}>
          <Icon name="learn" />
          <span>
            <b>{isAr ? "نفهم أكثر" : "Comprendre"}</b>
            <small>{isAr ? "دروس قصيرة وأمثلة" : "Leçons courtes et exemples"}</small>
          </span>
        </button>
        <button className="action-card cream" onClick={() => go("rights")}>
          <Icon name="rights" />
          <span>
            <b>{isAr ? "نعرف حقوقي" : "Mes droits"}</b>
            <small>{isAr ? "معلومات مبسّطة" : "Informations simplifiées"}</small>
          </span>
        </button>
      </div>
      <SectionHeader
        title={isAr ? "مقترح ليك" : "Pour vous"}
        action={isAr ? "الكل" : "Tout voir"}
        onAction={() => go("learn")}
      />
      <button className="featured-lesson" onClick={() => go("lesson")}>
        <div className="lesson-art">
          <span></span>
          <i></i>
          <b>
            12<small>min</small>
          </b>
        </div>
        <div>
          <span className="chip">RELATIONS SAINES</span>
          <h3>{isAr ? "الغيرة: حبّ وإلا تحكّم؟" : "La jalousie: preuve d'amour ou contrôle ?"}</h3>
          <p>
            {isAr
              ? "أمثلة بسيطة باش تفرّقي بين الاهتمام والتحكّم."
              : "Des exemples simples pour distinguer l'attention du contrôle."}
          </p>
          <span className="meta">
            <Icon name="play" size={14} /> {isAr ? "صوت متوفّر" : "Audio disponible"}
          </span>
        </div>
      </button>
      <SectionHeader
        title={isAr ? "كلمات من المجتمع" : "Paroles de la communauté"}
        action={isAr ? "اكتشفي" : "Découvrir"}
        onAction={() => go("stories")}
      />
      <button className="quote-card" onClick={() => go("story")}>
        <Icon name="stories" size={26} />
        <blockquote>
          {isAr
            ? "تعلمت اللي طلب المساعدة موش ضعف. هو أول خطوة باش نرجع نسمع صوتي."
            : "J'ai appris que demander de l'aide n'était pas une faiblesse. C'était le premier pas pour retrouver ma voix."}
        </blockquote>
        <span>
          {isAr ? "صوت من بنزرت · شهادة مراجعة" : "Une voix de Bizerte · Témoignage modéré"}
        </span>
      </button>
      <div className="campaign" onClick={() => go("community")} role="button" tabIndex={0}>
        <div>
          <span className="chip rose">{isAr ? "لقاء مفتوح" : "RENCONTRE OUVERTE"}</span>
          <h3>{isAr ? "نساند من غير ما نضغط" : "Soutenir sans imposer"}</h3>
          <p>{isAr ? "ورشة مجانية · تونس · 25 نوفمبر" : "Atelier gratuit · Tunis · 25 novembre"}</p>
        </div>
        <div className="calendar">
          <b>25</b>
          <small>NOV</small>
        </div>
      </div>
    </>
  );
}

function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {action && (
        <button onClick={onAction}>
          {action} <Icon name="arrow" size={14} />
        </button>
      )}
    </div>
  );
}

function Learn({
  isAr,
  go,
  search,
  setSearch,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  search: string;
  setSearch: (v: string) => void;
}) {
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "التعلّم" : "APPRENDRE"}
        title={isAr ? "نفهم، خطوة بخطوة" : "Comprendre, pas à pas"}
        text={
          isAr ? "محتوى قصير، واضح ومن غير أحكام." : "Des contenus courts, clairs et sans jugement."
        }
      />
      <Search
        value={search}
        setValue={setSearch}
        placeholder={isAr ? "ابحثي على موضوع" : "Rechercher un sujet"}
      />
      <div className="progress-card">
        <div className="progress-ring">
          <b>35%</b>
        </div>
        <div>
          <small>{isAr ? "تقدّمك" : "VOTRE PROGRESSION"}</small>
          <h3>{isAr ? "3 دروس مكتملة" : "3 leçons terminées"}</h3>
          <p>{isAr ? "واصلي بالنسق اللي يريحك" : "Continuez à votre rythme"}</p>
        </div>
      </div>
      <SectionHeader title={isAr ? "المواضيع" : "Explorer par thème"} />
      <div className="category-row">
        {[
          ["heart", isAr ? "علاقات صحيّة" : "Relations saines", "4"],
          ["shield", isAr ? "نفهم العنف" : "Comprendre la violence", "6"],
          ["user", isAr ? "حدودي الشخصية" : "Limites personnelles", "3"],
          ["rights", isAr ? "حقوق النساء" : "Droits des femmes", "5"],
        ].map(([icon, label, count]) => (
          <button className="category-card" onClick={() => go("lesson")} key={label}>
            <span>
              <Icon name={icon} />
            </span>
            <b>{label}</b>
            <small>
              {count} {isAr ? "دروس" : "leçons"}
            </small>
          </button>
        ))}
      </div>
      <SectionHeader title={isAr ? "دروس ننصحك بيهم" : "Leçons recommandées"} />
      <LessonRow
        title={isAr ? "الغيرة: حب وإلا تحكّم؟" : "La jalousie: amour ou contrôle ?"}
        tag={isAr ? "علاقات صحيّة" : "RELATIONS SAINES"}
        time="12 min"
        onClick={() => go("lesson")}
      />
      <LessonRow
        title={isAr ? "كيفاش نساند صديقة؟" : "Comment soutenir une amie ?"}
        tag={isAr ? "مساندة" : "SOUTENIR"}
        time="8 min"
        onClick={() => go("lesson")}
      />
      <LessonRow
        title={isAr ? "نفهم التلاعب العاطفي" : "Reconnaître la manipulation émotionnelle"}
        tag={isAr ? "وعي" : "COMPRENDRE"}
        time="10 min"
        onClick={() => go("lesson")}
      />
    </>
  );
}

function Search({
  value,
  setValue,
  placeholder,
}: {
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="search">
      <Icon name="search" />
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

function LessonRow({
  title,
  tag,
  time,
  onClick,
}: {
  title: string;
  tag: string;
  time: string;
  onClick: () => void;
}) {
  return (
    <button className="lesson-row" onClick={onClick}>
      <span className="mini-art">
        <Icon name="learn" />
      </span>
      <span>
        <small>{tag}</small>
        <b>{title}</b>
        <em>{time} · Audio</em>
      </span>
      <Icon name="arrow" />
    </button>
  );
}

function Lesson({
  isAr,
  go,
  saved,
  onSave,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  saved: boolean;
  onSave: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <PageTitle
        back={() => go("learn")}
        eyebrow={isAr ? "علاقات صحيّة · 12 دقيقة" : "RELATIONS SAINES · 12 MIN"}
        title={isAr ? "الغيرة: حبّ وإلا تحكّم؟" : "La jalousie: preuve d'amour ou contrôle ?"}
      />
      <div className="lesson-cover">
        <div className="balance-art">
          <span></span>
          <i></i>
        </div>
      </div>
      <div className="lesson-toolbar">
        <button
          className={playing ? "audio playing" : "audio"}
          onClick={() => setPlaying(!playing)}
        >
          <span>
            <Icon name={playing ? "pause" : "play"} />
          </span>
          <div>
            <b>
              {playing
                ? isAr
                  ? "جاري التشغيل"
                  : "Lecture en cours"
                : isAr
                  ? "اسمعي الدرس"
                  : "Écouter la leçon"}
            </b>
            <small>06:40</small>
          </div>
          <i style={{ width: playing ? "48%" : "0%" }}></i>
        </button>
        <button className={saved ? "save active" : "save"} onClick={onSave}>
          <Icon name="bookmark" />
          <small>{saved ? (isAr ? "محفوظ" : "Enregistrée") : isAr ? "احفظي" : "Enregistrer"}</small>
        </button>
      </div>
      <article className="lesson-content">
        <p className="lead">
          {isAr
            ? "الغيرة إحساس عادي ينجم يصير لأي إنسان. أما كي تولّي مراقبة، ضغط أو منع، ما عادش اهتمام."
            : "La jalousie est une émotion que tout le monde peut ressentir. Mais lorsqu'elle devient surveillance, pression ou interdiction, ce n'est plus de l'attention."}
        </p>
        <h2>{isAr ? "الفرق في السلوك" : "La différence est dans le comportement"}</h2>
        <p>
          {isAr
            ? "في علاقة صحيّة، نعبّروا على مخاوفنا ونحترموا حرية بعضنا. التحكّم يبدأ وقت اللي شخص يفرض عليك شكون تشوفي، كيفاش تلبسي أو يطلب كلمة سرّ هاتفك."
            : "Dans une relation saine, on exprime ses inquiétudes tout en respectant la liberté de l'autre. Le contrôle commence lorsqu'une personne impose qui vous voyez, comment vous vous habillez ou exige le code de votre téléphone."}
        </p>
        <div className="example">
          <span>{isAr ? "مثال واقعي" : "EXEMPLE CONCRET"}</span>
          <p>
            « {isAr ? "إذا تحبّيني، ورّيني رسائلك." : "Si tu m'aimes, montre-moi tes messages."} »
          </p>
          <small>
            {isAr
              ? "الحبّ ما يستحقّش إثبات بالتخلّي على خصوصيتك."
              : "L'amour ne demande pas de renoncer à votre intimité pour être prouvé."}
          </small>
        </div>
        <h2>{isAr ? "شنوّة تنجّمي تعملي؟" : "Que pouvez-vous faire ?"}</h2>
        <ul>
          <li>
            {isAr ? "ثقي في الإحساس اللي يقلّقك." : "Prenez au sérieux ce qui vous met mal à l’aise."}
          </li>
          <li>{isAr ? "احكي مع شخص تثقي فيه." : "Parlez-en à une personne de confiance."}</li>
          <li>
            {isAr
              ? "اكتبي المواقف باش تفهميها خير."
              : "Notez les situations pour mieux les comprendre."}
          </li>
        </ul>
      </article>
      <div className="lesson-end">
        <p>{isAr ? "وصلتِ لنهاية الدرس" : "Vous avez terminé la leçon"}</p>
        <button className="btn primary full" onClick={() => go("quiz")}>
          {isAr ? "نجرّب معلوماتي" : "Tester mes connaissances"} <Icon name="arrow" />
        </button>
        <button className="btn secondary full" onClick={() => go("help")}>
          {isAr ? "نلقى مساعدة" : "Trouver de l'aide"}
        </button>
      </div>
    </>
  );
}

function Quiz({
  isAr,
  answer,
  setAnswer,
  go,
}: {
  isAr: boolean;
  answer: number | null;
  setAnswer: (n: number) => void;
  go: (s: Screen) => void;
}) {
  return (
    <>
      <PageTitle
        back={() => go("lesson")}
        eyebrow={isAr ? "سؤال 1 من 3" : "QUESTION 1 SUR 3"}
        title={isAr ? "نختبروا الفكرة" : "Vérifions ensemble"}
      />
      <div className="quiz-progress">
        <i></i>
      </div>
      <div className="quiz-card">
        <span className="quiz-number">01</span>
        <h2>
          {isAr
            ? "شريك يطلب كلمة سرّ هاتفك ويقول إن هذا دليل حب. هذا السلوك:"
            : "Un partenaire demande le code de votre téléphone et dit que c'est une preuve d'amour. Ce comportement est:"}
        </h2>
        {[
          isAr ? "عادي في كل العلاقات" : "Normal dans toutes les relations",
          isAr ? "ينجم يكون علامة تحكّم" : "Peut être un signe de contrôle",
          isAr ? "دليل على الثقة" : "Une preuve de confiance",
        ].map((x, i) => (
          <button
            key={x}
            className={answer === i ? "answer selected" : "answer"}
            onClick={() => setAnswer(i)}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {x}
            {answer === i && <Icon name="check" />}
          </button>
        ))}
      </div>
      <button
        disabled={answer === null}
        className="btn primary full"
        onClick={() => go("quiz-result")}
      >
        {isAr ? "نتأكّد" : "Valider ma réponse"}
      </button>
    </>
  );
}

function QuizResult({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <div className="center-state">
      <div className="success-icon">
        <Icon name="check" size={34} />
      </div>
      <p className="eyebrow">{isAr ? "أحسنت" : "BIEN VU"}</p>
      <h1>{isAr ? "التحكّم موش دليل حبّ" : "Le contrôle n'est pas une preuve d'amour"}</h1>
      <p>
        {isAr
          ? "طلب النفاذ لهاتفك، مراقبة رسائلك أو فرض شكون تقابلي، ينجم يكون سلوك تحكّم."
          : "Exiger l'accès à votre téléphone, surveiller vos messages ou imposer qui vous voyez peut être un comportement de contrôle."}
      </p>
      <div className="score">
        <b>3/3</b>
        <span>{isAr ? "إجابات صحيحة" : "bonnes réponses"}</span>
      </div>
      <button className="btn primary full" onClick={() => go("learn")}>
        {isAr ? "نكمل نتعلّم" : "Continuer à apprendre"}
      </button>
      <button className="btn secondary full" onClick={() => go("rights")}>
        {isAr ? "نعرف حقوقي" : "Consulter mes droits"}
      </button>
    </div>
  );
}

function Stories({
  isAr,
  go,
  filter,
  setFilter,
  saved,
  setSaved,
  notify,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  filter: string;
  setFilter: (v: string) => void;
  saved: boolean;
  setSaved: (v: boolean) => void;
  notify: (s: string) => void;
}) {
  const filters = isAr
    ? ["الكل", "الثقة", "الحدود", "طلب المساعدة"]
    : ["Tous", "Confiance", "Limites", "Demander de l'aide"];
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "الشهادات" : "TÉMOIGNAGES"}
        title={isAr ? "قصص حقيقية، بكلمات تحترم" : "Des vécus partagés avec respect"}
        text={
          isAr ? "مساحة مراجعة ومعتدلة، من غير أحكام." : "Un espace relu et modéré, sans jugement."
        }
      />
      <button className="share-story" onClick={() => go("story-write")}>
        <span>
          <Icon name="plus" />
        </span>
        <div>
          <b>{isAr ? "احكي تجربتك" : "Partager mon expérience"}</b>
          <small>{isAr ? "مجهولة الهوية أو باسم مستعار" : "Anonymement ou sous pseudonyme"}</small>
        </div>
        <Icon name="arrow" />
      </button>
      <div className="content-warning">
        <Icon name="shield" />
        <div>
          <b>{isAr ? "اقرئي بالنسق اللي يريحك" : "Lisez à votre rythme"}</b>
          <p>
            {isAr
              ? "بعض الشهادات تحكي على العنف من غير تفاصيل صادمة."
              : "Certains récits évoquent des violences, sans détails graphiques."}
          </p>
        </div>
      </div>
      <div className="chips">
        {filters.map((f) => (
          <button
            className={filter === f ? "chip-filter active" : "chip-filter"}
            key={f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {stories.map((story, i) => (
        <article className="story-card" key={story.id}>
          <div className="story-top">
            <span className="story-avatar">{i ? "ي" : "ب"}</span>
            <div>
              <b>{isAr ? story.authorAr : story.authorFr}</b>
              <small>
                {isAr ? "شهادة مراجعة · منذ يومين" : "Témoignage modéré · il y a 2 jours"}
              </small>
            </div>
            <button
              onClick={() => {
                setSaved(!saved);
                notify(
                  saved
                    ? isAr
                      ? "تمّ الحذف"
                      : "Retiré des favoris"
                    : isAr
                      ? "تمّ الحفظ"
                      : "Témoignage enregistré",
                );
              }}
            >
              <Icon name="bookmark" />
            </button>
          </div>
          <span className="chip">{isAr ? story.tagAr : story.tagFr}</span>
          <p onClick={() => go("story")}>{isAr ? story.textAr : story.textFr}</p>
          <div className="story-bottom">
            <span>
              <Icon name="heart" size={16} /> {isAr ? "سند" : "Soutien"}
            </span>
            <span>
              <Icon name="message" size={16} /> {isAr ? "4 كلمات دعم" : "4 mots de soutien"}
            </span>
            <span>{isAr ? story.timeAr : story.timeFr}</span>
          </div>
        </article>
      ))}
    </>
  );
}

function StoryDetail({
  isAr,
  liked,
  setLiked,
  go,
  notify,
}: {
  isAr: boolean;
  liked: boolean;
  setLiked: (v: boolean) => void;
  go: (s: Screen) => void;
  notify: (s: string) => void;
}) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  return (
    <>
      <PageTitle
        back={() => go("stories")}
        eyebrow={isAr ? "شهادة مراجعة" : "TÉMOIGNAGE MODÉRÉ"}
        title={isAr ? "تعلّمت نسمع روحي" : "J'ai appris à m'écouter"}
      />
      <div className="story-author">
        <span className="story-avatar">ب</span>
        <div>
          <b>{isAr ? "صوت من بنزرت" : "Une voix de Bizerte"}</b>
          <small>{isAr ? "نُشرت باسم مستعار" : "Publié sous pseudonyme"}</small>
        </div>
      </div>
      <article className="long-story">
        <p>
          {isAr
            ? "وقت طويل، كنت نلقالُه مبرّرات. كنت نقول يمكن هو يقلق عليّا برك. أما كل مرّة نبدّل لبستي، نلغي خرجة مع صحاباتي وإلا نخاف من صوت إشعار في هاتفي، كنت نبعد أكثر على روحي."
            : "Pendant longtemps, je lui trouvais des excuses. Je me disais qu'il s'inquiétait simplement pour moi. Mais chaque fois que je changeais de tenue, annulais une sortie avec mes amies ou craignais le son d'une notification, je m'éloignais un peu plus de moi-même."}
        </p>
        <p>
          {isAr
            ? "النهار اللي حكيت فيه مع زميلتي، ما قالتليش شنوة نعمل. سمعتني وصدّقتني. هذا هو السند اللي كنت نحتاجه."
            : "Le jour où j'en ai parlé à une collègue, elle ne m'a pas dit quoi faire. Elle m'a écoutée et crue. C'était le soutien dont j'avais besoin."}
        </p>
        <blockquote>
          {isAr
            ? "موش لازم تكون عندك الإجابات الكل باش تبدأي تحكي."
            : "Vous n'avez pas besoin d'avoir toutes les réponses pour commencer à parler."}
        </blockquote>
      </article>
      <div className="support-actions">
        <button className={liked ? "active" : ""} onClick={() => setLiked(!liked)}>
          <Icon name="heart" />
          {isAr ? "نبعث سند" : "Envoyer du soutien"}
        </button>
        <button
          onClick={() =>
            notify(isAr ? "شكرا، باش نراجعوا البلاغ" : "Merci, le signalement sera examiné")
          }
        >
          <Icon name="shield" />
          {isAr ? "نبلّغ" : "Signaler"}
        </button>
      </div>
      <SectionHeader title={isAr ? "كلمات دعم" : "Mots de soutien"} />
      <div className="comment">
        <b>Nour</b>
        <p>
          {isAr ? "شكرا على شجاعتك. كلامك مهم." : "Merci pour votre courage. Vos mots comptent."}
        </p>
      </div>
      {comments.map((x, i) => (
        <div className="comment" key={i}>
          <b>{isAr ? "أمل" : "Amel"}</b>
          <p>{x}</p>
        </div>
      ))}
      <form
        className="comment-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (comment.trim()) {
            setComments([...comments, comment]);
            setComment("");
          }
        }}
      >
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={isAr ? "كلمة دعم..." : "Écrire un mot de soutien..."}
        />
        <button>
          <Icon name="arrow" />
        </button>
      </form>
    </>
  );
}

function StoryWrite({
  isAr,
  text,
  setText,
  go,
  notify,
}: {
  isAr: boolean;
  text: string;
  setText: (v: string) => void;
  go: (s: Screen) => void;
  notify: (s: string) => void;
}) {
  const [identity, setIdentity] = useState("anonymous");
  return (
    <>
      <PageTitle
        back={() => go("stories")}
        eyebrow={isAr ? "الخطوة 1 من 3" : "ÉTAPE 1 SUR 3"}
        title={isAr ? "تجربتك، بالنسق اللي يريحك" : "Votre histoire, à votre rythme"}
        text={
          isAr
            ? "نحفظوا مسودّتك آليا على هذا الجهاز."
            : "Votre brouillon est enregistré automatiquement sur cet appareil."
        }
      />
      <div className="stepper">
        <i className="active"></i>
        <i></i>
        <i></i>
      </div>
      <label className="field-label">
        {isAr ? "كيفاش تحبّي تنشري؟" : "Comment souhaitez-vous publier ?"}
      </label>
      <div className="identity-select">
        <button
          className={identity === "anonymous" ? "active" : ""}
          onClick={() => setIdentity("anonymous")}
        >
          <Icon name="lock" />
          <span>
            <b>{isAr ? "من غير اسم" : "Anonyme"}</b>
            <small>{isAr ? "ما يظهر حتى اسم" : "Aucun nom affiché"}</small>
          </span>
          <i></i>
        </button>
        <button
          className={identity === "pseudo" ? "active" : ""}
          onClick={() => setIdentity("pseudo")}
        >
          <Icon name="user" />
          <span>
            <b>{isAr ? "باسم مستعار" : "Pseudonyme"}</b>
            <small>{isAr ? "مثال: ياسمينة" : "Exemple: Jasmin"}</small>
          </span>
          <i></i>
        </button>
      </div>
      <label className="field-label">
        {isAr ? "اكتبي تجربتك" : "Écrivez votre témoignage"} <span>{text.length}/2000</span>
      </label>
      <textarea
        className="story-editor"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={2000}
        placeholder={isAr ? "ابدئي من وين تحبّي..." : "Commencez où vous le souhaitez..."}
      />
      <div className="autosave">
        <Icon name="check" />
        {isAr ? "تمّ حفظ المسودّة على الجهاز" : "Brouillon enregistré sur cet appareil"}
      </div>
      <div className="writing-help">
        <b>{isAr ? "إذا ما عرفتيش من وين تبدأي" : "Si vous ne savez pas par où commencer"}</b>
        <p>
          {isAr
            ? "شنوّة كنتِ تتمنّي تعرفي وقتها؟ شنوة ساعدك؟"
            : "Qu'auriez-vous aimé savoir à ce moment-là ? Qu'est-ce qui vous a aidée ?"}
        </p>
      </div>
      <button
        className="btn primary full"
        disabled={text.length < 40}
        onClick={() => go("story-review")}
      >
        {isAr ? "نراجع خصوصيتي" : "Vérifier ma confidentialité"} <Icon name="arrow" />
      </button>
      <button
        className="btn text full"
        onClick={() => {
          notify(isAr ? "المسودّة محفوظة" : "Brouillon sauvegardé");
          go("stories");
        }}
      >
        {isAr ? "نكمل من بعد" : "Continuer plus tard"}
      </button>
    </>
  );
}

function StoryReview({ isAr, text, go }: { isAr: boolean; text: string; go: (s: Screen) => void }) {
  return (
    <>
      <PageTitle
        back={() => go("story-write")}
        eyebrow={isAr ? "الخطوة 2 من 3" : "ÉTAPE 2 SUR 3"}
        title={isAr ? "نحمي تفاصيلك" : "Protégeons vos informations"}
        text={
          isAr
            ? "راجعنا النص ولقينا تفاصيل تنجم تعرّف بيك. القرار ديما عندك."
            : "Nous avons repéré des détails qui pourraient vous identifier. Vous gardez toujours le choix."
        }
      />
      <div className="stepper">
        <i className="active"></i>
        <i className="active"></i>
        <i></i>
      </div>
      <div className="privacy-score">
        <Icon name="shield" size={28} />
        <div>
          <b>{isAr ? "مراجعة الخصوصية" : "Relecture de confidentialité"}</b>
          <p>{isAr ? "اقتراح واحد للتحقّق" : "1 suggestion à vérifier"}</p>
        </div>
      </div>
      <div className="review-text">
        <p>
          {text
            .split(/(زميلتي|collègue)/gi)
            .map((part, i) => (/زميلتي|collègue/i.test(part) ? <mark key={i}>{part}</mark> : part))}
        </p>
      </div>
      <div className="suggestion">
        <span>!</span>
        <div>
          <b>{isAr ? "تفصيل عن مكان العمل" : "Détail lié au travail"}</b>
          <p>
            {isAr
              ? 'كلمة "زميلتي" تنجم تكشف على محيطك. تنجّمي تبدّليها بـ "شخص نثق فيه".'
              : "Le mot « collègue » peut renseigner sur votre entourage. Vous pouvez écrire « une personne de confiance »."}
          </p>
          <button onClick={() => go("story-write")}>
            {isAr ? "نعدّل النص" : "Modifier le texte"}
          </button>
        </div>
      </div>
      <p className="honesty">
        <Icon name="shield" size={16} />
        {isAr
          ? "المراجعة آلية ومش كاملة. تأكّدي من الأسماء، الأرقام، العناوين ومكان العمل."
          : "Cette vérification automatique n'est pas infaillible. Relisez les noms, numéros, adresses et lieux de travail."}
      </p>
      <button className="btn primary full" onClick={() => go("story-preview")}>
        {isAr ? "نعاين قبل النشر" : "Voir l’aperçu"} <Icon name="arrow" />
      </button>
    </>
  );
}

function StoryPreview({
  isAr,
  text,
  go,
}: {
  isAr: boolean;
  text: string;
  go: (s: Screen) => void;
}) {
  return (
    <>
      <PageTitle
        back={() => go("story-review")}
        eyebrow={isAr ? "الخطوة 3 من 3" : "ÉTAPE 3 SUR 3"}
        title={isAr ? "آخر مراجعة" : "Dernière relecture"}
        text={isAr ? "هذا هو الشكل اللي باش يظهر للمجتمع." : "Voici ce que la communauté verra."}
      />
      <div className="stepper">
        <i className="active"></i>
        <i className="active"></i>
        <i className="active"></i>
      </div>
      <article className="story-card preview">
        <div className="story-top">
          <span className="story-avatar">؟</span>
          <div>
            <b>{isAr ? "مجهولة الهوية" : "Anonyme"}</b>
            <small>{isAr ? "بانتظار المراجعة" : "Soumis à modération"}</small>
          </div>
        </div>
        <span className="chip">{isAr ? "تجربة شخصية" : "EXPÉRIENCE PERSONNELLE"}</span>
        <p>{text}</p>
      </article>
      <div className="content-warning">
        <Icon name="shield" />
        <div>
          <b>{isAr ? "قبل ما تنشري" : "Avant de publier"}</b>
          <p>
            {isAr
              ? "فريق الإشراف يراجع الشهادة خلال 24 إلى 48 ساعة. ما ننشروش تفاصيل تعرّف بيك."
              : "L'équipe de modération relira le témoignage sous 24 à 48 h. Les détails identifiants ne seront pas publiés."}
          </p>
        </div>
      </div>
      <button className="btn primary full" onClick={() => go("story-success")}>
        {isAr ? "نبعث للمراجعة" : "Envoyer pour modération"}
      </button>
      <button className="btn secondary full" onClick={() => go("story-write")}>
        {isAr ? "نرجع نعدّل" : "Modifier"}
      </button>
    </>
  );
}

function StorySuccess({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <div className="center-state">
      <div className="success-icon">
        <Icon name="heart" size={34} />
      </div>
      <p className="eyebrow">{isAr ? "تمّ الاستلام" : "BIEN REÇU"}</p>
      <h1>{isAr ? "شكرا على ثقتك" : "Merci pour votre confiance"}</h1>
      <p>
        {isAr
          ? "شهادتك محفوظة وباش يراجعها فريق الإشراف خلال 24 إلى 48 ساعة. مازالت موش منشورة."
          : "Votre témoignage est enregistré et sera relu sous 24 à 48 h. Il n'est pas encore public."}
      </p>
      <div className="reference">
        <small>{isAr ? "رقم المتابعة" : "RÉFÉRENCE"}</small>
        <b>REC-2048</b>
      </div>
      <button className="btn primary full" onClick={() => go("stories")}>
        {isAr ? "نرجع للشهادات" : "Retour aux témoignages"}
      </button>
      <button className="btn text full" onClick={() => go("space")}>
        {isAr ? "نتابع في فضائي" : "Suivre dans Mon espace"}
      </button>
    </div>
  );
}

function Community({
  isAr,
  joined,
  setJoined,
  notify,
}: {
  isAr: boolean;
  joined: boolean;
  setJoined: (v: boolean) => void;
  notify: (s: string) => void;
}) {
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "مجتمعنا" : "COMMUNAUTÉ"}
        title={isAr ? "نتعلّموا ونساندوا بعضنا" : "Apprendre et se soutenir"}
        text={
          isAr ? "فضاءات معتدلة، بقواعد واضحة." : "Des espaces modérés, avec des règles claires."
        }
      />
      <div className="guidelines">
        <Icon name="shield" />
        <div>
          <b>
            {isAr
              ? "اللطف، الخصوصية، ومن غير ضغط"
              : "Bienveillance, confidentialité, sans pression"}
          </b>
          <p>
            {isAr
              ? "ما نعطيوش لوم ولا تشخيص ولا أوامر."
              : "Pas de blâme, de diagnostic ou d’injonction."}
          </p>
        </div>
        <button>{isAr ? "القواعد" : "Règles"}</button>
      </div>
      <SectionHeader title={isAr ? "مجموعات النقاش" : "Groupes de discussion"} />
      <div className="group-card">
        <div className="group-art g1">
          <Icon name="heart" size={28} />
        </div>
        <div>
          <span className="chip">RELATIONS SAINES</span>
          <h3>{isAr ? "نفهم علاقاتنا" : "Comprendre nos relations"}</h3>
          <p>{isAr ? "أسئلة وتجارب من غير أحكام" : "Questions et vécus sans jugement"}</p>
          <small>
            248 {isAr ? "عضوة" : "membres"} · 12 {isAr ? "نقاش" : "discussions"}
          </small>
        </div>
        <button
          className={joined ? "joined" : ""}
          onClick={() => {
            setJoined(!joined);
            notify(
              joined
                ? isAr
                  ? "غادرتِ المجموعة"
                  : "Groupe quitté"
                : isAr
                  ? "مرحبا بيك في المجموعة"
                  : "Vous avez rejoint le groupe",
            );
          }}
        >
          {joined ? (isAr ? "انضمّيت" : "Rejoint") : isAr ? "انضمّي" : "Rejoindre"}
        </button>
      </div>
      <div className="group-card">
        <div className="group-art g2">
          <Icon name="rights" size={28} />
        </div>
        <div>
          <span className="chip">DROITS</span>
          <h3>{isAr ? "حقوقي ببساطة" : "Mes droits simplement"}</h3>
          <p>{isAr ? "نفهم الإجراءات والكلمات الصعبة" : "Comprendre les démarches"}</p>
          <small>
            192 {isAr ? "عضوة" : "membres"} · 8 {isAr ? "نقاشات" : "discussions"}
          </small>
        </div>
        <button>{isAr ? "انضمّي" : "Rejoindre"}</button>
      </div>
      <SectionHeader title={isAr ? "نقاشات جديدة" : "Discussions récentes"} />
      <article className="thread">
        <div className="story-top">
          <span className="story-avatar">ن</span>
          <div>
            <b>Nour</b>
            <small>{isAr ? "منذ ساعة · علاقات صحية" : "Il y a 1 h · Relations saines"}</small>
          </div>
        </div>
        <h3>
          {isAr
            ? "كيفاش نساند صديقتي من غير ما نضغط عليها؟"
            : "Comment soutenir mon amie sans la brusquer ?"}
        </h3>
        <p>
          {isAr
            ? "قالتلي إنها موش مرتاحة، نحب نكون موجودة من غير ما نقرّر في بلاصتها."
            : "Elle m'a dit ne pas se sentir bien. Je veux être là sans décider à sa place."}
        </p>
        <div className="story-bottom">
          <span>
            <Icon name="message" size={16} /> 7 {isAr ? "إجابات" : "réponses"}
          </span>
          <button onClick={() => notify(isAr ? "تمّ إرسال سند" : "Soutien envoyé")}>
            <Icon name="heart" size={16} /> {isAr ? "سند" : "Soutenir"}
          </button>
        </div>
      </article>
      <SectionHeader title={isAr ? "حملات ولقاءات" : "Campagnes et événements"} />
      <div className="event-card">
        <div className="date">
          <b>25</b>
          <small>NOV</small>
        </div>
        <div>
          <span className="chip rose">{isAr ? "ورشة حضورية" : "ATELIER EN PRÉSENTIEL"}</span>
          <h3>{isAr ? "نساند من غير ما نضغط" : "Soutenir sans imposer"}</h3>
          <p>Tunis · 10:00 · {isAr ? "مجاني" : "Gratuit"}</p>
        </div>
        <Icon name="arrow" />
      </div>
    </>
  );
}

function Help({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "نلقاو حل" : "TROUVER DE L’AIDE"}
        title={isAr ? "إنتِ تختاري الخطوة" : "Vous choisissez la prochaine étape"}
        text={
          isAr
            ? "تنجمّي تتصفّحي من غير حساب ومن غير ما تتصلي بحدّ."
            : "Vous pouvez consulter les options sans compte et sans contacter personne."
        }
      />
      <div className="not-emergency">
        <Icon name="shield" />
        <p>
          {isAr
            ? "سند موش خدمة طوارئ. إذا كنتِ في خطر مباشر، اتصلي بخدمات الطوارئ المحلية."
            : "SANAD n'est pas un service d'urgence. En cas de danger immédiat, contactez les services d'urgence locaux."}
        </p>
      </div>
      <a className="hotline" href="tel:1899">
        <span className="phone-circle">
          <Icon name="phone" size={25} />
        </span>
        <div>
          <small>{isAr ? "الخط الأخضر للنساء" : "LIGNE VERTE POUR LES FEMMES"}</small>
          <b>1899</b>
          <p>
            {isAr ? "مجاني · مجهول الهوية · 24/24 و7/7" : "Gratuit · anonyme · 24 h/24 et 7 j/7"}
          </p>
        </div>
        <span className="call">{isAr ? "اتصلي" : "Appeler"}</span>
      </a>
      <p className="hotline-info">
        {isAr
          ? "للاستماع والإرشاد والتوجيه للنساء ضحايا العنف. 1899 موش رقم طوارئ عام."
          : "Service d'écoute, d'information et d'orientation des femmes victimes de violence. Le 1899 n'est pas un numéro général d'urgence."}
      </p>
      <SectionHeader
        title={isAr ? "شنوّة تحتاجي اليوم؟" : "De quoi avez-vous besoin aujourd'hui ?"}
      />
      <div className="help-options">
        <button onClick={() => go("associations")}>
          <span>
            <Icon name="heart" />
          </span>
          <div>
            <b>{isAr ? "نحكي مع حدّ يسمعني" : "Parler à quelqu'un"}</b>
            <small>{isAr ? "استماع ومساندة من غير حكم" : "Écoute et soutien sans jugement"}</small>
          </div>
          <Icon name="arrow" />
        </button>
        <button onClick={() => go("rights")}>
          <span>
            <Icon name="rights" />
          </span>
          <div>
            <b>{isAr ? "نفهم حقوقي" : "Comprendre mes droits"}</b>
            <small>{isAr ? "معلومة قانونية مبسّطة" : "Informations juridiques simplifiées"}</small>
          </div>
          <Icon name="arrow" />
        </button>
        <button onClick={() => go("associations")}>
          <span>
            <Icon name="search" />
          </span>
          <div>
            <b>{isAr ? "نلقى جمعية قريبة" : "Trouver une association"}</b>
            <small>{isAr ? "حسب الولاية ونوع المساندة" : "Par région et type d'aide"}</small>
          </div>
          <Icon name="arrow" />
        </button>
        <button onClick={() => go("associations")}>
          <span>?</span>
          <div>
            <b>{isAr ? "مازلت ما نعرفش" : "Je ne sais pas encore"}</b>
            <small>
              {isAr ? "نستكشف الخيارات بالراحة" : "Explorer les options à votre rythme"}
            </small>
          </div>
          <Icon name="arrow" />
        </button>
      </div>
      <div className="offline-card">
        <Icon name="offline" />
        <div>
          <b>
            {isAr ? "المعلومات الأساسية متوفرة بلا إنترنت" : "Informations essentielles hors ligne"}
          </b>
          <p>
            {isAr
              ? "الأرقام والفِيش المحفوظة تبقى متاحة."
              : "Les numéros et fiches enregistrées restent accessibles."}
          </p>
        </div>
      </div>
    </>
  );
}

function Associations({
  isAr,
  go,
  search,
  setSearch,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  search: string;
  setSearch: (v: string) => void;
}) {
  const filtered = useMemo(
    () =>
      associations.filter((a) =>
        `${a.name} ${a.city}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );
  return (
    <>
      <PageTitle
        back={() => go("help")}
        eyebrow={isAr ? "دليل المساندة" : "ANNUAIRE D’AIDE"}
        title={isAr ? "نلقاو هيكل مناسب" : "Trouver une structure adaptée"}
        text={
          isAr
            ? "البيانات التالية تجريبية لهذا النموذج."
            : "Les structures ci-dessous sont des données fictives de démonstration."
        }
      />
      <Search
        value={search}
        setValue={setSearch}
        placeholder={isAr ? "الولاية أو اسم الهيكل" : "Gouvernorat ou nom"}
      />
      <div className="chips">
        <button className="chip-filter active">{isAr ? "الكل" : "Tous les services"}</button>
        <button className="chip-filter">{isAr ? "قانوني" : "Juridique"}</button>
        <button className="chip-filter">{isAr ? "استماع" : "Écoute"}</button>
      </div>
      <p className="results">
        {filtered.length} {isAr ? "هياكل تجريبية" : "structures de démonstration"}
      </p>
      {filtered.map((a, i) => (
        <button className="association-card" key={a.id} onClick={() => go("association")}>
          <div className="association-logo">{["إ", "H", "S"][i]}</div>
          <div>
            <span className="demo-tag">{isAr ? "بيانات تجريبية" : "DÉMONSTRATION"}</span>
            <h3>{a.name}</h3>
            <p>
              <Icon name="home" size={14} /> {a.city}
            </p>
            <p>{a.services}</p>
            <small>{a.hours}</small>
          </div>
          <Icon name="arrow" />
        </button>
      ))}
      {filtered.length === 0 && (
        <div className="empty">
          <Icon name="search" size={30} />
          <h3>{isAr ? "ما لقينا حتى نتيجة" : "Aucun résultat"}</h3>
          <p>
            {isAr
              ? "جرّبي ولاية أو نوع مساندة آخر."
              : "Essayez une autre région ou un autre type d'aide."}
          </p>
        </div>
      )}
    </>
  );
}

function Association({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <>
      <PageTitle
        back={() => go("associations")}
        eyebrow={isAr ? "هيكل تجريبي" : "STRUCTURE DE DÉMONSTRATION"}
        title="Espace Écoute Kairouan"
        text={
          isAr
            ? "جمعية نسائية محلية - معلومات غير حقيقية للنموذج"
            : "Association locale pour les femmes - informations fictives pour le prototype"
        }
      />
      <div className="verified">
        <Icon name="shield" />
        {isAr ? "ملف تجريبي واضح" : "Profil de démonstration clairement identifié"}
      </div>
      <div className="service-list">
        <h2>{isAr ? "الخدمات" : "Services proposés"}</h2>
        <div>
          <Icon name="heart" />
          <span>
            <b>{isAr ? "استماع ومساندة" : "Écoute et soutien"}</b>
            <small>{isAr ? "بكل سرية ومن غير حكم" : "Confidentiel et sans jugement"}</small>
          </span>
        </div>
        <div>
          <Icon name="rights" />
          <span>
            <b>{isAr ? "إرشاد قانوني" : "Orientation juridique"}</b>
            <small>{isAr ? "فهم الخيارات والإجراءات" : "Comprendre les options et démarches"}</small>
          </span>
        </div>
      </div>
      <div className="info-grid">
        <div>
          <small>{isAr ? "منطقة الخدمة" : "ZONE D’INTERVENTION"}</small>
          <b>Kairouan</b>
        </div>
        <div>
          <small>{isAr ? "التوقيت" : "HORAIRES"}</small>
          <b>Lun - Ven, 9h - 17h</b>
        </div>
      </div>
      <div className="before-contact">
        <h3>{isAr ? "قبل ما تتصلي" : "Avant de contacter"}</h3>
        <p>
          {isAr
            ? "تنجمّي تستعملي اسم مستعار. حضّري فقط اللي تحبّي تشاركيه. من حقّك توقفي في أي وقت."
            : "Vous pouvez utiliser un pseudonyme. Préparez seulement ce que vous souhaitez partager. Vous pouvez arrêter à tout moment."}
        </p>
      </div>
      <button className="btn primary full" onClick={() => go("request")}>
        <Icon name="message" />
        {isAr ? "نبعث طلب مساندة" : "Envoyer une demande d'aide"}
      </button>
      <a className="btn secondary full" href="tel:+21600000000">
        <Icon name="phone" />
        {isAr ? "نتصل بالهاتف" : "Appeler la structure"}
      </a>
    </>
  );
}

function RequestForm({
  isAr,
  go,
  offline,
  setSent,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  offline: boolean;
  setSent: (v: boolean) => void;
}) {
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");
  const [danger, setDanger] = useState("");
  return (
    <>
      <PageTitle
        back={() => go("association")}
        eyebrow={isAr ? "طلب مساندة" : "DEMANDE D’AIDE"}
        title={isAr ? "قوليلنا كان الأساسيات" : "Dites-nous seulement l'essentiel"}
        text={
          isAr
            ? "الأسئلة الاختيارية مبيّنة. ما يلزمكش تحكي تفاصيل ما ترتاحيش لها."
            : "Les questions facultatives sont indiquées. Vous n'avez pas à raconter ce qui vous met mal à l'aise."
        }
      />
      {offline && (
        <div className="error-state">
          <Icon name="offline" />
          <div>
            <b>{isAr ? "الإرسال غير متاح بلا إنترنت" : "Envoi indisponible hors ligne"}</b>
            <p>
              {isAr
                ? "نحفظوا المسودّة فقط. ارجعي وقت يتوفّر الاتصال."
                : "Nous conservons seulement le brouillon. Réessayez une fois connectée."}
            </p>
          </div>
        </div>
      )}
      <label className="field-label">{isAr ? "اسمك المستعار" : "Votre pseudonyme"}</label>
      <input className="input" defaultValue={isAr ? "أمل" : "Amel"} />
      <label className="field-label">
        {isAr ? "شنوّة نوع المساندة؟" : "Quel type d'aide recherchez-vous ?"}
      </label>
      <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">{isAr ? "اختاري إجابة" : "Choisir une réponse"}</option>
        <option>{isAr ? "استماع ومساندة" : "Écoute et soutien"}</option>
        <option>{isAr ? "معلومة قانونية" : "Information juridique"}</option>
        <option>{isAr ? "مازلت ما نعرفش" : "Je ne sais pas encore"}</option>
      </select>
      <label className="field-label">
        {isAr ? "هل صرّحتِ بخطر مباشر؟" : "Déclarez-vous un danger immédiat ?"}
      </label>
      <div className="choice-row">
        <button className={danger === "no" ? "active" : ""} onClick={() => setDanger("no")}>
          {isAr ? "لا" : "Non"}
        </button>
        <button
          className={danger === "yes" ? "active danger" : ""}
          onClick={() => setDanger("yes")}
        >
          {isAr ? "نعم" : "Oui"}
        </button>
        <button className={danger === "unsure" ? "active" : ""} onClick={() => setDanger("unsure")}>
          {isAr ? "مانيش متأكدة" : "Je ne sais pas"}
        </button>
      </div>
      {danger === "yes" && (
        <div className="danger-note">
          <b>{isAr ? "إذا الخطر مباشر" : "Si le danger est immédiat"}</b>
          <p>
            {isAr
              ? "هذا الطلب ما يتعالجش في الحين. تنجمّي تتصلي بـ1899 للإرشاد أو بخدمات الطوارئ المحلية."
              : "Cette demande n'est pas traitée en temps réel. Vous pouvez appeler le 1899 pour être orientée ou les services d'urgence locaux."}
          </p>
        </div>
      )}
      <label className="field-label">
        {isAr ? "رسالة قصيرة (اختيارية)" : "Un court message (facultatif)"}{" "}
        <span>{message.length}/500</span>
      </label>
      <textarea
        className="input message-box"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={
          isAr ? "اكتبي فقط اللي تحبّي تشاركيه..." : "Partagez seulement ce que vous souhaitez..."
        }
      />
      <label className="check-line">
        <input type="checkbox" defaultChecked />
        <span>
          {isAr
            ? "نوافق إن الهيكل التجريبي يجاوبني عبر المراسلة الآمنة."
            : "J’accepte que la structure de démonstration me réponde dans la messagerie sécurisée."}
        </span>
      </label>
      <button
        className="btn primary full"
        disabled={!type || !danger || offline}
        onClick={() => {
          setSent(true);
          go("request-success");
        }}
      >
        {isAr ? "نبعث الطلب التجريبي" : "Envoyer la demande de démonstration"}
      </button>
    </>
  );
}

function RequestSuccess({ isAr, go }: { isAr: boolean; go: (s: Screen) => void }) {
  return (
    <div className="center-state">
      <div className="success-icon">
        <Icon name="check" size={34} />
      </div>
      <p className="eyebrow">
        {isAr ? "تمّ تسجيل الطلب التجريبي" : "DEMANDE DE DÉMONSTRATION ENREGISTRÉE"}
      </p>
      <h1>{isAr ? "وصلنا طلبك في النموذج" : "Votre demande est dans le prototype"}</h1>
      <p>
        {isAr
          ? "هذا نموذج جامعي. لم يُرسل أي طلب إلى جمعية حقيقية. تنجمّي تتابعي الحالة التجريبية في فضائك."
          : "Ceci est un prototype universitaire. Aucune demande n'a été transmise à une association réelle. Vous pouvez suivre son état fictif dans Mon espace."}
      </p>
      <div className="reference">
        <small>{isAr ? "رقم تجريبي" : "RÉFÉRENCE FICTIVE"}</small>
        <b>DEM-1899-24</b>
      </div>
      <button className="btn primary full" onClick={() => go("space")}>
        {isAr ? "نتابع طلبي" : "Suivre ma demande"}
      </button>
      <button className="btn text full" onClick={() => go("home")}>
        {isAr ? "نرجع للرئيسية" : "Retour à l'accueil"}
      </button>
    </div>
  );
}

function Rights({
  isAr,
  go,
  search,
  setSearch,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  search: string;
  setSearch: (v: string) => void;
}) {
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "اعرفي حقوقك" : "CONNAÎTRE SES DROITS"}
        title={isAr ? "معلومة واضحة تساعدك تختاري" : "Des repères clairs pour décider"}
        text={
          isAr
            ? "معلومات توعوية عامة، موش استشارة قانونية شخصية."
            : "Informations éducatives générales, pas un conseil juridique personnalisé."
        }
      />
      <Search
        value={search}
        setValue={setSearch}
        placeholder={isAr ? "ابحثي بكلمة أو سؤال" : "Rechercher un mot ou une question"}
      />
      <div className="tabs">
        <button className="active">{isAr ? "حسب السؤال" : "Par question"}</button>
        <button>{isAr ? "حسب الموضوع" : "Par thème"}</button>
      </div>
      <SectionHeader title={isAr ? "أسئلة شائعة" : "Questions fréquentes"} />
      {[
        isAr
          ? "هل عندي الحق نرفض تفتيش هاتفي؟"
          : "Ai-je le droit de refuser l'accès à mon téléphone ?",
        isAr ? "شنوّة نعمل إذا نتعرّض للتهديد؟" : "Que faire si je reçois des menaces ?",
        isAr ? "كيفاش نوثّق الوقائع بأمان؟" : "Comment conserver des preuves prudemment ?",
        isAr ? "شكون ينجم يرافقني في إجراء؟" : "Qui peut m'accompagner dans une démarche ?",
      ].map((q, i) => (
        <button className="question-row" key={q} onClick={() => go("right")}>
          <span>0{i + 1}</span>
          <b>{q}</b>
          <Icon name="arrow" />
        </button>
      ))}
      <SectionHeader title={isAr ? "مواضيع" : "Parcourir les thèmes"} />
      <div className="rights-grid">
        <button>
          <Icon name="lock" />
          <b>{isAr ? "الخصوصية الرقمية" : "Vie privée numérique"}</b>
          <small>4 {isAr ? "مواضيع" : "fiches"}</small>
        </button>
        <button>
          <Icon name="home" />
          <b>{isAr ? "العنف الأسري" : "Violences au foyer"}</b>
          <small>6 {isAr ? "مواضيع" : "fiches"}</small>
        </button>
        <button>
          <Icon name="rights" />
          <b>{isAr ? "الإجراءات" : "Démarches"}</b>
          <small>5 {isAr ? "مواضيع" : "fiches"}</small>
        </button>
        <button>
          <Icon name="user" />
          <b>{isAr ? "في العمل" : "Au travail"}</b>
          <small>3 {isAr ? "مواضيع" : "fiches"}</small>
        </button>
      </div>
    </>
  );
}

function RightArticle({
  isAr,
  go,
  notify,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  notify: (s: string) => void;
}) {
  return (
    <>
      <PageTitle
        back={() => go("rights")}
        eyebrow={isAr ? "الخصوصية الرقمية · 5 دقائق" : "VIE PRIVÉE NUMÉRIQUE · 5 MIN"}
        title={
          isAr ? "هل عندي الحق نرفض تفتيش هاتفي؟" : "Puis-je refuser l'accès à mon téléphone ?"
        }
      />
      <div className="legal-note">
        <Icon name="rights" />
        <p>
          {isAr
            ? "هذه معلومة عامة ومبسّطة. للحصول على رأي يناسب وضعيتك، اتصلي بمختصّة أو جمعية."
            : "Cette fiche fournit une information générale simplifiée. Pour un avis adapté à votre situation, contactez une professionnelle ou une association."}
        </p>
      </div>
      <article className="lesson-content legal">
        <div className="summary">
          <span>{isAr ? "باختصار" : "EN BREF"}</span>
          <h2>
            {isAr
              ? "هاتفك ومساحتك الخاصة يستحقّوا الاحترام."
              : "Votre téléphone et votre espace privé méritent d’être respectés."}
          </h2>
          <p>
            {isAr
              ? "في علاقة سليمة، ما يلزمكش تعطي كلمات السرّ أو تبرّر كل رسالة باش تثبت حبّك."
              : "Dans une relation saine, vous n'avez pas à donner vos mots de passe ou justifier chaque message pour prouver votre affection."}
          </p>
        </div>
        <h2>{isAr ? "إذا شخص يراقب هاتفك" : "Si une personne surveille votre téléphone"}</h2>
        <p>
          {isAr
            ? "المراقبة المتكرّرة، تغيير كلمات السرّ من غير إذنك أو استعمال حساباتك ينجم يكون شكل من أشكال التحكّم الرقمي."
            : "La surveillance répétée, le changement de vos mots de passe sans accord ou l'utilisation de vos comptes peuvent constituer une forme de contrôle numérique."}
        </p>
        <h2>{isAr ? "خطوات ممكنة" : "Démarches possibles"}</h2>
        <ol>
          <li>
            {isAr ? "استعملي جهاز آمن إذا كان ممكن." : "Utilisez si possible un appareil sûr."}
          </li>
          <li>
            {isAr
              ? "بدّلي كلمات السرّ من جهاز غير مراقب."
              : "Changez vos mots de passe depuis un appareil non surveillé."}
          </li>
          <li>{isAr ? "اطلبي توجيه من هيكل مختص." : "Demandez conseil à une structure d'aide."}</li>
        </ol>
      </article>
      <button
        className="btn secondary full"
        onClick={() => notify(isAr ? "تمّ حفظ البطاقة" : "Fiche enregistrée")}
      >
        <Icon name="bookmark" />
        {isAr ? "نحفظ بلا إنترنت" : "Enregistrer hors ligne"}
      </button>
      <button className="btn primary full" onClick={() => go("help")}>
        {isAr ? "نلقى مساعدة مناسبة" : "Trouver une aide adaptée"}
      </button>
    </>
  );
}

function MySpace({
  isAr,
  go,
  savedLesson,
  requestSent,
  offline,
  setOffline,
}: {
  isAr: boolean;
  go: (s: Screen) => void;
  savedLesson: boolean;
  requestSent: boolean;
  offline: boolean;
  setOffline: (v: boolean) => void;
}) {
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "فضائي الخاص" : "MON ESPACE"}
        title={isAr ? "مساء الخير، أمل" : "Bonsoir, Amel"}
        text={
          isAr
            ? "هذا اسمك المستعار. معلوماتك تحت سيطرتك."
            : "Ceci est votre pseudonyme. Vos informations restent sous votre contrôle."
        }
      />
      <div className="profile-card">
        <div className="profile-avatar">أ</div>
        <div>
          <b>Amel</b>
          <p>{isAr ? "حساب باسم مستعار" : "Espace pseudonyme"}</p>
          <span>
            <Icon name="shield" size={14} />
            {isAr ? "محمّي برمز" : "Protégé par un code"}
          </span>
        </div>
        <button>{isAr ? "تعديل" : "Modifier"}</button>
      </div>
      {requestSent && (
        <button className="active-request" onClick={() => go("request-success")}>
          <span className="status-dot"></span>
          <div>
            <small>{isAr ? "طلب مساندة تجريبي" : "DEMANDE D'AIDE FICTIVE"}</small>
            <b>{isAr ? "قيد المراجعة" : "En cours de lecture"}</b>
            <p>DEM-1899-24 · {isAr ? "منذ 10 دقائق" : "il y a 10 min"}</p>
          </div>
          <Icon name="arrow" />
        </button>
      )}
      <SectionHeader title={isAr ? "محتواي" : "Mes contenus"} />
      <div className="space-grid">
        <button onClick={() => go("stories")}>
          <Icon name="stories" />
          <b>{isAr ? "شهاداتي" : "Mes témoignages"}</b>
          <span>1 {isAr ? "مسودّة" : "brouillon"}</span>
        </button>
        <button onClick={() => go("learn")}>
          <Icon name="bookmark" />
          <b>{isAr ? "المحفوظات" : "Enregistrés"}</b>
          <span>
            {savedLesson ? "1" : "0"} {isAr ? "درس" : "leçon"}
          </span>
        </button>
        <button onClick={() => go("learn")}>
          <Icon name="learn" />
          <b>{isAr ? "تقدّمي" : "Ma progression"}</b>
          <span>35%</span>
        </button>
        <button onClick={() => go("help")}>
          <Icon name="message" />
          <b>{isAr ? "طلباتي" : "Mes demandes"}</b>
          <span>{requestSent ? 1 : 0}</span>
        </button>
      </div>
      <SectionHeader title={isAr ? "الإعدادات" : "Réglages"} />
      <div className="settings-list">
        <button onClick={() => go("privacy")}>
          <span>
            <Icon name="lock" />
          </span>
          <div>
            <b>{isAr ? "الخصوصية والأمان" : "Confidentialité et sécurité"}</b>
            <small>{isAr ? "الظهور، القفل، الجلسات" : "Visibilité, verrouillage, sessions"}</small>
          </div>
          <Icon name="arrow" />
        </button>
        <button>
          <span>
            <Icon name="message" />
          </span>
          <div>
            <b>{isAr ? "إشعارات متكتّمة" : "Notifications discrètes"}</b>
            <small>{isAr ? "المحتوى والتوقيت" : "Contenu et plages horaires"}</small>
          </div>
          <Icon name="arrow" />
        </button>
        <button onClick={() => setOffline(!offline)}>
          <span>
            <Icon name="offline" />
          </span>
          <div>
            <b>{isAr ? "تجربة دون اتصال" : "Mode hors connexion"}</b>
            <small>
              {offline
                ? isAr
                  ? "مفعّل للنموذج"
                  : "Activé pour la démo"
                : isAr
                  ? "اختبري المحتوى المحفوظ"
                  : "Tester le contenu enregistré"}
            </small>
          </div>
          <i className={offline ? "toggle on" : "toggle"}></i>
        </button>
      </div>
      <button className="switch-pro" onClick={() => go("pro-login")}>
        {isAr ? "الدخول لفضاء الجمعيات" : "Accéder à l'espace association"} <Icon name="arrow" />
      </button>
    </>
  );
}

function Privacy({ isAr, notify }: { isAr: boolean; notify: (s: string) => void }) {
  const [toggles, setToggles] = useState([true, true, false, true]);
  return (
    <>
      <PageTitle
        eyebrow={isAr ? "إعدادات" : "RÉGLAGES"}
        title={isAr ? "الخصوصية والأمان" : "Confidentialité et sécurité"}
        text={
          isAr
            ? "اختاري الإعدادات اللي تريحك. تنجّمي تبدّليهم في أي وقت."
            : "Choisissez ce qui vous convient. Vous pouvez modifier ces réglages à tout moment."
        }
      />
      <SectionHeader title={isAr ? "الخصوصية" : "Confidentialité"} />
      <div className="settings-list">
        {[
          [
            isAr ? "حسابي غير ظاهر" : "Profil non visible",
            isAr ? "اسمك ما يظهرش للآخرين" : "Votre pseudonyme reste privé",
          ],
          [
            isAr ? "النشر من غير اسم افتراضيا" : "Anonyme par défaut",
            isAr ? "للشهادات والنقاشات" : "Pour témoignages et discussions",
          ],
          [
            isAr ? "قفل التطبيق" : "Verrouillage de l'application",
            isAr ? "برمز بعد 1 دقيقة" : "Par code après 1 minute",
          ],
          [
            isAr ? "إشعارات بمحتوى محايد" : "Notifications au contenu neutre",
            isAr ? "من غير اسم سند" : "Sans mentionner SANAD",
          ],
        ].map(([a, b], i) => (
          <button key={a} onClick={() => setToggles(toggles.map((x, n) => (n === i ? !x : x)))}>
            <span>
              <Icon name={i < 2 ? "user" : i === 2 ? "lock" : "message"} />
            </span>
            <div>
              <b>{a}</b>
              <small>{b}</small>
            </div>
            <i className={toggles[i] ? "toggle on" : "toggle"}></i>
          </button>
        ))}
      </div>
      <SectionHeader title={isAr ? "الآثار على الجهاز" : "Traces sur l'appareil"} />
      <div className="trace-card">
        <Icon name="shield" />
        <div>
          <h3>{isAr ? "مسح تاريخ التطبيق" : "Effacer l'historique interne"}</h3>
          <p>
            {isAr
              ? "يمسح الصفحات الأخيرة داخل سند فقط. ما يمسحش تاريخ المتصفح، النظام، الإشعارات السابقة أو آثار الجهاز."
              : "Cela efface seulement les pages récentes dans SANAD. Cela n'efface pas l'historique du navigateur, du système, les notifications déjà reçues ou les traces de l'appareil."}
          </p>
          <button
            onClick={() =>
              notify(isAr ? "تمّ مسح تاريخ سند الداخلي" : "Historique interne de SANAD effacé")
            }
          >
            {isAr ? "نمسح التاريخ الداخلي" : "Effacer l'historique interne"}
          </button>
        </div>
      </div>
      <SectionHeader title={isAr ? "أمان الحساب" : "Sécurité du compte"} />
      <div className="simple-links">
        <button>
          {isAr ? "تغيير رمز الدخول" : "Modifier le code d'accès"}
          <Icon name="arrow" />
        </button>
        <button>
          {isAr ? "الجلسات المفتوحة" : "Sessions actives"}
          <span>1</span>
          <Icon name="arrow" />
        </button>
        <button className="danger-link">
          {isAr ? "حذف محتواي" : "Supprimer mes contenus"}
          <Icon name="arrow" />
        </button>
        <button className="danger-link">
          {isAr ? "حذف الحساب" : "Supprimer mon espace"}
          <Icon name="arrow" />
        </button>
      </div>
    </>
  );
}

function BottomNav({
  current,
  labels,
  go,
}: {
  current: Screen;
  labels: string[];
  isAr: boolean;
  go: (s: Screen) => void;
}) {
  const items: [string, Screen][] = [
    ["home", "home"],
    ["learn", "learn"],
    ["stories", "stories"],
    ["community", "community"],
    ["user", "space"],
  ];
  return (
    <nav className="bottom-nav">
      {items.map(([icon, target], i) => (
        <button
          key={target}
          className={
            current === target || (target === "stories" && current.startsWith("story"))
              ? "active"
              : ""
          }
          onClick={() => go(target)}
        >
          <Icon name={icon} />
          <span>{labels[i]}</span>
        </button>
      ))}
    </nav>
  );
}

function NeutralPage({ onReturn }: { onReturn: () => void }) {
  return (
    <div className="neutral-page" dir="ltr">
      <header>
        <b>Guide pratique</b>
        <nav>
          <span>Maison</span>
          <span>Organisation</span>
          <span>Recettes</span>
        </nav>
      </header>
      <main>
        <p className="neutral-label">CONSEIL DU JOUR</p>
        <h1>Une maison plus calme, une étape à la fois</h1>
        <p>Quelques idées simples pour organiser votre semaine et alléger votre quotidien.</p>
        <div className="neutral-hero">
          <div className="plant">
            <i></i>
            <i></i>
            <i></i>
            <span></span>
          </div>
          <div className="vase"></div>
        </div>
        <h2>3 habitudes faciles à adopter</h2>
        <div className="neutral-list">
          <article>
            <b>01</b>
            <h3>Préparer demain</h3>
            <p>Notez trois priorités avant de terminer la journée.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Ranger par petites zones</h3>
            <p>Dix minutes suffisent pour commencer.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Faire une pause</h3>
            <p>Gardez un moment calme dans votre journée.</p>
          </article>
        </div>
        <button className="neutral-more">Lire la suite</button>
        <button className="return-link" onClick={onReturn}>
          Retour au guide précédent
        </button>
      </main>
    </div>
  );
}

function ProDashboard({
  screen,
  setScreen,
  lang,
  setLang,
  assigned,
  setAssigned,
  status,
  setStatus,
  notify,
  toast,
}: {
  screen: Screen;
  setScreen: (s: Screen) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  assigned: string;
  setAssigned: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  notify: (s: string) => void;
  toast: string;
}) {
  const isAr = lang === "ar";
  if (screen === "pro-login")
    return (
      <div className="pro-login" dir={isAr ? "rtl" : "ltr"}>
        <div className="pro-login-brand">
          <div className="logo-large">
            <span>س</span>
            <div>
              SANAD<small>ESPACE ASSOCIATION</small>
            </div>
          </div>
          <h1>{isAr ? "نظّموا المساندة، بكل وضوح" : "Organiser l'aide, simplement et dignement"}</h1>
          <p>
            {isAr
              ? "فضاء مهني آمن للجمعيات الشريكة."
              : "Un espace de travail sécurisé pour les associations partenaires."}
          </p>
          <div className="pro-pattern"></div>
        </div>
        <div className="login-panel">
          <button className="lang-switch" onClick={() => setLang(isAr ? "fr" : "ar")}>
            {isAr ? "FR" : "ع"}
          </button>
          <p className="eyebrow">{isAr ? "دخول مهني" : "ACCÈS PROFESSIONNEL"}</p>
          <h2>{isAr ? "مرحبا بعودتك" : "Bienvenue"}</h2>
          <p>
            {isAr ? "استعملي بيانات الدخول التجريبية." : "Utilisez les accès de démonstration."}
          </p>
          <label>
            {isAr ? "البريد المهني" : "E-mail professionnel"}
            <input defaultValue="dorra@demo-sanad.tn" />
          </label>
          <label>
            {isAr ? "كلمة السر" : "Mot de passe"}
            <input type="password" defaultValue="demonstration" />
          </label>
          <button className="btn primary full" onClick={() => setScreen("pro")}>
            {isAr ? "ندخل للفضاء" : "Accéder au tableau de bord"}
          </button>
          <button className="btn text full" onClick={() => setScreen("home")}>
            {isAr ? "نرجع للتطبيق" : "Retour à l'application"}
          </button>
          <small className="demo-disclaimer">
            {isAr
              ? "فضاء تجريبي - لا يحتوي على بيانات حقيقية."
              : "Espace de démonstration - aucune donnée réelle."}
          </small>
        </div>
      </div>
    );

  const nav: [Screen, string, string][] = [
    ["pro", "home", isAr ? "نظرة عامة" : "Vue d'ensemble"],
    ["pro-request", "message", isAr ? "الطلبات" : "Demandes"],
    ["pro-publish", "learn", isAr ? "الموارد والأنشطة" : "Ressources et activités"],
    ["pro-stats", "community", isAr ? "الإحصائيات" : "Statistiques"],
    ["pro-team", "user", isAr ? "الفريق" : "Équipe"],
  ];
  return (
    <div className="pro-shell" dir={isAr ? "rtl" : "ltr"}>
      <aside className="pro-sidebar">
        <div className="pro-brand">
          <span>س</span>
          <div>
            SANAD<small>{isAr ? "فضاء الجمعيات" : "ESPACE ASSOCIATION"}</small>
          </div>
        </div>
        <div className="org-mini">
          <div>أ</div>
          <span>
            <b>Espace Écoute Kairouan</b>
            <small>
              <Icon name="shield" size={12} /> {isAr ? "ملف تجريبي" : "Compte de démo"}
            </small>
          </span>
        </div>
        <nav>
          {nav.map(([target, icon, label]) => (
            <button
              className={
                screen === target || (target === "pro-request" && screen === "pro-request")
                  ? "active"
                  : ""
              }
              onClick={() => setScreen(target)}
              key={target}
            >
              <Icon name={icon} />
              {label}
              {target === "pro-request" && <em>3</em>}
            </button>
          ))}
        </nav>
        <button className="pro-back" onClick={() => setScreen("home")}>
          <Icon name="back" />
          {isAr ? "تطبيق سند" : "Application SANAD"}
        </button>
      </aside>
      <div className="pro-main">
        <header>
          <div className="mobile-pro-brand">SANAD</div>
          <div>
            <button className="lang-switch" onClick={() => setLang(isAr ? "fr" : "ar")}>
              {isAr ? "FR" : "ع"}
            </button>
            <button className="notification">
              <Icon name="message" />
              <i></i>
            </button>
            <div className="dorra">
              D
              <span>
                <b>Dorra B.</b>
                <small>{isAr ? "منسّقة" : "Coordinatrice"}</small>
              </span>
            </div>
          </div>
        </header>
        <main>
          {screen === "pro" && <ProHome isAr={isAr} setScreen={setScreen} />}
          {screen === "pro-request" && (
            <ProRequest
              isAr={isAr}
              assigned={assigned}
              setAssigned={setAssigned}
              status={status}
              setStatus={setStatus}
              notify={notify}
              onBack={() => setScreen("pro")}
            />
          )}
          {screen === "pro-publish" && <ProPublish isAr={isAr} notify={notify} />}
          {screen === "pro-stats" && <ProStats isAr={isAr} />}
          {screen === "pro-team" && <ProTeam isAr={isAr} notify={notify} />}
        </main>
      </div>
      {toast && (
        <div className="toast">
          <Icon name="check" size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function ProHome({ isAr, setScreen }: { isAr: boolean; setScreen: (s: Screen) => void }) {
  return (
    <>
      <div className="pro-title">
        <div>
          <p className="eyebrow">{isAr ? "الثلاثاء 25 نوفمبر" : "MARDI 25 NOVEMBRE"}</p>
          <h1>{isAr ? "صباح الخير درّة" : "Bonjour Dorra"}</h1>
          <p>
            {isAr
              ? "هذه نظرة عامة على نشاط الجمعية التجريبي."
              : "Voici un aperçu de l'activité fictive de votre association."}
          </p>
        </div>
        <button className="btn primary" onClick={() => setScreen("pro-publish")}>
          <Icon name="plus" />
          {isAr ? "محتوى جديد" : "Nouveau contenu"}
        </button>
      </div>
      <div className="stats-row">
        {[
          [3, isAr ? "طلبات جديدة" : "Nouvelles demandes", "+2"],
          [8, isAr ? "قيد المعالجة" : "En cours", ""],
          [12, isAr ? "مكتملة هذا الشهر" : "Terminées ce mois", "+18%"],
          [2, isAr ? "أنشطة قادمة" : "Activités à venir", ""],
        ].map(([n, label, trend], i) => (
          <div className="stat-card" key={label}>
            <span className={`stat-icon s${i}`}>
              <Icon name={i === 2 ? "check" : i === 3 ? "community" : "message"} />
            </span>
            <div>
              <b>{n}</b>
              <p>{label}</p>
            </div>
            {trend && <em>{trend}</em>}
          </div>
        ))}
      </div>
      <div className="pro-columns">
        <section className="panel requests-panel">
          <div className="panel-title">
            <div>
              <h2>{isAr ? "طلبات جديدة" : "Demandes récentes"}</h2>
              <p>{isAr ? "مرتّبة حسب الاستعجال المصرّح به" : "Triées par urgence déclarée"}</p>
            </div>
            <button onClick={() => setScreen("pro-request")}>
              {isAr ? "الكل" : "Voir tout"} <Icon name="arrow" size={14} />
            </button>
          </div>
          <RequestTable isAr={isAr} onOpen={() => setScreen("pro-request")} />
        </section>
        <section className="panel activities">
          <div className="panel-title">
            <div>
              <h2>{isAr ? "أنشطة قادمة" : "Activités à venir"}</h2>
              <p>{isAr ? "الحملات واللقاءات" : "Campagnes et événements"}</p>
            </div>
          </div>
          <div className="activity">
            <div className="date">
              <b>25</b>
              <small>NOV</small>
            </div>
            <div>
              <b>{isAr ? "نساند من غير ما نضغط" : "Soutenir sans imposer"}</b>
              <p>Tunis · 10:00</p>
              <span>{isAr ? "24 مسجّلة" : "24 inscrites"}</span>
            </div>
          </div>
          <div className="activity">
            <div className="date pale">
              <b>02</b>
              <small>DEC</small>
            </div>
            <div>
              <b>{isAr ? "نفهم حقوقنا الرقمية" : "Comprendre ses droits numériques"}</b>
              <p>En ligne · 18:30</p>
              <span>{isAr ? "مجدول" : "Planifié"}</span>
            </div>
          </div>
          <button className="btn secondary full" onClick={() => setScreen("pro-publish")}>
            {isAr ? "إدارة الأنشطة" : "Gérer les activités"}
          </button>
        </section>
      </div>
      <section className="panel recent">
        <div className="panel-title">
          <div>
            <h2>{isAr ? "آخر النشاطات" : "Activité récente"}</h2>
          </div>
        </div>
        <div>
          <span className="timeline-icon">
            <Icon name="user" />
          </span>
          <p>
            <b>Sonia M.</b> {isAr ? "تكفّلت بالطلب" : "a pris en charge la demande"} <b>#DEM-2048</b>
            <small>{isAr ? "منذ 12 دقيقة" : "Il y a 12 min"}</small>
          </p>
        </div>
        <div>
          <span className="timeline-icon">
            <Icon name="check" />
          </span>
          <p>
            <b>Dorra B.</b> {isAr ? "نشرت مورد جديد" : "a publié une nouvelle ressource"}
            <small>{isAr ? "منذ ساعة" : "Il y a 1 h"}</small>
          </p>
        </div>
      </section>
    </>
  );
}

function RequestTable({ isAr, onOpen }: { isAr: boolean; onOpen: () => void }) {
  return (
    <div className="request-table">
      <div className="table-head">
        <span>{isAr ? "الطلب" : "DEMANDE"}</span>
        <span>{isAr ? "نوع المساندة" : "TYPE D'AIDE"}</span>
        <span>{isAr ? "استعجال مصرّح" : "URGENCE DÉCLARÉE"}</span>
        <span>{isAr ? "الوضع" : "STATUT"}</span>
      </div>
      {[
        ["DEM-2048", "Amel", "Information juridique", "À évaluer", "Nouvelle"],
        ["DEM-2045", "Jasmin", "Écoute et soutien", "Pas immédiat", "En cours"],
        ["DEM-2039", "Anonyme", "Je ne sais pas", "Immédiat déclaré", "Prioritaire"],
      ].map((r, i) => (
        <button className="table-row" onClick={onOpen} key={r[0]}>
          <span>
            <b>#{r[0]}</b>
            <small>
              {r[1]} · {i === 0 ? "10 min" : i === 1 ? "2 h" : "4 h"}
            </small>
          </span>
          <span>{r[2]}</span>
          <span className={i === 2 ? "urgency high" : "urgency"}>
            <i></i>
            {r[3]}
          </span>
          <span className={`status s${i}`}>{r[4]}</span>
          <Icon name="arrow" />
        </button>
      ))}
    </div>
  );
}

function ProRequest({
  isAr,
  assigned,
  setAssigned,
  status,
  setStatus,
  notify,
  onBack,
}: {
  isAr: boolean;
  assigned: string;
  setAssigned: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  notify: (s: string) => void;
  onBack: () => void;
}) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  return (
    <>
      <div className="pro-title compact">
        <div>
          <button className="backline" onClick={onBack}>
            <Icon name="back" />
            {isAr ? "كل الطلبات" : "Toutes les demandes"}
          </button>
          <p className="eyebrow">
            DEMANDE #DEM-2048 · {isAr ? "بيانات تجريبية" : "DONNÉES FICTIVES"}
          </p>
          <h1>{isAr ? "طلب أمل" : "Demande d'Amel"}</h1>
        </div>
        <select
          className="status-select"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            notify(isAr ? "تمّ تحديث الوضع" : "Statut mis à jour");
          }}
        >
          <option>{isAr ? "جديدة" : "Nouvelle"}</option>
          <option>{isAr ? "قيد المعالجة" : "En cours"}</option>
          <option>{isAr ? "موعد مقترح" : "Rendez-vous proposé"}</option>
          <option>{isAr ? "مغلقة" : "Clôturée"}</option>
        </select>
      </div>
      <div className="request-layout">
        <div>
          <section className="panel">
            <div className="request-summary">
              <div>
                <small>{isAr ? "نوع المساندة" : "TYPE D'AIDE"}</small>
                <b>{isAr ? "معلومة قانونية" : "Information juridique"}</b>
              </div>
              <div>
                <small>{isAr ? "الخطر المباشر المصرّح" : "DANGER IMMÉDIAT DÉCLARÉ"}</small>
                <b className="safe-dot">
                  <i></i>
                  {isAr ? "لا" : "Non"}
                </b>
              </div>
              <div>
                <small>{isAr ? "الولاية" : "GOUVERNORAT"}</small>
                <b>Kairouan</b>
              </div>
              <div>
                <small>{isAr ? "وسيلة الردّ" : "CANAL SOUHAITÉ"}</small>
                <b>{isAr ? "مراسلة آمنة" : "Messagerie sécurisée"}</b>
              </div>
            </div>
          </section>
          <section className="panel message-panel">
            <div className="panel-title">
              <div>
                <h2>{isAr ? "المراسلة الآمنة" : "Messagerie sécurisée"}</h2>
                <p>
                  {isAr
                    ? "لا تشاركي معلومات غير ضرورية."
                    : "Ne partagez aucune information non nécessaire."}
                </p>
              </div>
              <Icon name="lock" />
            </div>
            <div className="incoming-message">
              <small>Amel · {isAr ? "اليوم 09:42" : "Aujourd'hui, 09:42"}</small>
              <p>
                {isAr
                  ? "نحب نفهم حقوقي وكيفاش نتصرف من غير ما نعرّض روحي ولا صغاري للخطر. نفضّل نبدأ بالكتابة."
                  : "Je voudrais comprendre mes droits et savoir comment agir sans me mettre en danger, ni mes enfants. Je préfère commencer par écrit."}
              </p>
            </div>
            {sent.map((m, i) => (
              <div className="outgoing-message" key={i}>
                <small>{isAr ? "أنتِ · الآن" : "Vous · à l'instant"}</small>
                <p>{m}</p>
              </div>
            ))}
            <form
              className="pro-message-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (message.trim()) {
                  setSent([...sent, message]);
                  setMessage("");
                  notify(isAr ? "تمّ إرسال الرسالة التجريبية" : "Message de démonstration envoyé");
                }
              }}
            >
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isAr
                    ? "اكتبي إجابة تحترم اختياراتها..."
                    : "Écrire une réponse qui respecte ses choix..."
                }
              />
              <button className="btn primary">
                {isAr ? "إرسال" : "Envoyer"} <Icon name="arrow" />
              </button>
            </form>
          </section>
        </div>
        <aside>
          <section className="panel assignment">
            <h2>{isAr ? "التكفّل" : "Prise en charge"}</h2>
            <label>
              {isAr ? "مُعيّنة إلى" : "Assignée à"}
              <select
                value={assigned}
                onChange={(e) => {
                  setAssigned(e.target.value);
                  notify(isAr ? "تمّ التعيين" : "Demande assignée");
                }}
              >
                <option>{isAr ? "غير معيّنة" : "Non assignée"}</option>
                <option>Sonia M. · Juriste</option>
                <option>Rim K. · Psychologue</option>
                <option>Dorra B. · Coordinatrice</option>
              </select>
            </label>
            <label>
              {isAr ? "الإجراء التالي" : "Prochaine action"}
              <select>
                <option>{isAr ? "إجابة بالرسائل" : "Répondre par message"}</option>
                <option>{isAr ? "اقتراح موعد" : "Proposer un rendez-vous"}</option>
                <option>{isAr ? "توجيه" : "Orienter"}</option>
              </select>
            </label>
            <button
              className="btn secondary full"
              onClick={() => notify(isAr ? "تمّ حفظ المتابعة" : "Suivi enregistré")}
            >
              {isAr ? "حفظ المتابعة" : "Enregistrer le suivi"}
            </button>
          </section>
          <section className="panel honesty-pro">
            <Icon name="shield" />
            <h3>{isAr ? "التقييم يبقى بشري" : "L'évaluation reste humaine"}</h3>
            <p>
              {isAr
                ? "النظام يعرض الاستعجال اللي صرّحت به المستعملة. ما يشخّصش الخطر آليا."
                : "Le système affiche l'urgence déclarée par l'utilisatrice. Il ne diagnostique pas le danger automatiquement."}
            </p>
          </section>
          <section className="panel request-history">
            <h2>{isAr ? "المتابعة" : "Historique"}</h2>
            <div>
              <i></i>
              <p>
                <b>{isAr ? "تمّ استلام الطلب" : "Demande reçue"}</b>
                <small>{isAr ? "اليوم 09:42" : "Aujourd'hui, 09:42"}</small>
              </p>
            </div>
            <div>
              <i></i>
              <p>
                <b>{isAr ? "فتحته درّة" : "Ouverte par Dorra"}</b>
                <small>{isAr ? "اليوم 09:51" : "Aujourd'hui, 09:51"}</small>
              </p>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}

function ProPublish({ isAr, notify }: { isAr: boolean; notify: (s: string) => void }) {
  const [tab, setTab] = useState("Ressource");
  const [title, setTitle] = useState("");
  return (
    <>
      <div className="pro-title">
        <div>
          <p className="eyebrow">{isAr ? "النشر" : "RESSOURCES ET ACTIVITÉS"}</p>
          <h1>{isAr ? "محتوى جديد" : "Créer un contenu"}</h1>
          <p>
            {isAr
              ? "انشري معلومة أو نشاطا توعويا."
              : "Publiez une ressource ou programmez une activité."}
          </p>
        </div>
      </div>
      <div className="publisher">
        <section className="panel publish-form">
          <div className="tabs">
            <button
              className={tab === "Ressource" ? "active" : ""}
              onClick={() => setTab("Ressource")}
            >
              {isAr ? "مورد توعوي" : "Ressource"}
            </button>
            <button
              className={tab === "Événement" ? "active" : ""}
              onClick={() => setTab("Événement")}
            >
              {isAr ? "فعالية" : "Événement"}
            </button>
            <button
              className={tab === "Campagne" ? "active" : ""}
              onClick={() => setTab("Campagne")}
            >
              {isAr ? "حملة" : "Campagne"}
            </button>
          </div>
          <label>
            {isAr ? "العنوان" : "Titre"}
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isAr ? "عنوان واضح وقصير" : "Un titre clair et court"}
            />
          </label>
          <label>
            {isAr ? "الموضوع" : "Thème"}
            <select>
              <option>{isAr ? "العلاقات الصحية" : "Relations saines"}</option>
              <option>{isAr ? "الحقوق" : "Droits des femmes"}</option>
            </select>
          </label>
          <label>
            {isAr ? "المحتوى" : "Contenu"}
            <textarea
              defaultValue={
                isAr
                  ? "مساحة مفتوحة باش نتعلّموا كيفاش نسمعوا ونساندوا من غير ضغط."
                  : "Un espace ouvert pour apprendre à écouter et soutenir sans imposer."
              }
            />
          </label>
          <div className="form-two">
            <label>
              {isAr ? "المنطقة" : "Zone ciblée"}
              <select>
                <option>Toute la Tunisie</option>
                <option>Kairouan</option>
              </select>
            </label>
            <label>
              {isAr ? "النشر" : "Publication"}
              <select>
                <option>{isAr ? "الآن" : "Maintenant"}</option>
                <option>{isAr ? "برمجة" : "Programmer"}</option>
              </select>
            </label>
          </div>
          <div className="publish-actions">
            <button
              className="btn secondary"
              onClick={() => notify(isAr ? "تمّ حفظ المسودة" : "Brouillon enregistré")}
            >
              {isAr ? "حفظ مسودّة" : "Enregistrer le brouillon"}
            </button>
            <button
              className="btn primary"
              disabled={!title}
              onClick={() =>
                notify(isAr ? "تمّ نشر المحتوى التجريبي" : "Contenu de démonstration publié")
              }
            >
              {isAr ? "نشر" : "Publier"}
            </button>
          </div>
        </section>
        <aside className="panel preview-panel">
          <p className="eyebrow">{isAr ? "معاينة" : "APERÇU MOBILE"}</p>
          <div className="preview-phone">
            <span className="chip rose">{tab.toUpperCase()}</span>
            <h3>{title || (isAr ? "عنوان المحتوى" : "Titre de votre contenu")}</h3>
            <p>
              {isAr
                ? "مساحة مفتوحة باش نتعلّموا كيفاش نسمعوا ونساندوا من غير ضغط."
                : "Un espace ouvert pour apprendre à écouter et soutenir sans imposer."}
            </p>
            <small>Espace Écoute Kairouan · {isAr ? "بيانات تجريبية" : "Démo"}</small>
          </div>
        </aside>
      </div>
    </>
  );
}

function ProStats({ isAr }: { isAr: boolean }) {
  return (
    <>
      <div className="pro-title">
        <div>
          <p className="eyebrow">{isAr ? "بيانات مجمّعة فقط" : "DONNÉES AGRÉGÉES UNIQUEMENT"}</p>
          <h1>{isAr ? "إحصائيات النشاط" : "Statistiques d'activité"}</h1>
          <p>
            {isAr
              ? "لا تظهر أي هوية أو رسالة شخصية."
              : "Aucune identité ni message individuel ne sont affichés."}
          </p>
        </div>
        <select className="status-select">
          <option>{isAr ? "آخر 30 يوما" : "30 derniers jours"}</option>
        </select>
      </div>
      <div className="stats-row">
        {[
          [23, isAr ? "طلبات" : "Demandes"],
          [18, isAr ? "تمّ التكفّل بها" : "Prises en charge"],
          [14, isAr ? "مغلقة" : "Clôturées"],
          ["1j 6h", isAr ? "متوسط أول رد" : "Premier retour moyen"],
        ].map(([n, l], i) => (
          <div className="stat-card" key={l}>
            <span className={`stat-icon s${i}`}>
              <Icon name="message" />
            </span>
            <div>
              <b>{n}</b>
              <p>{l}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="charts">
        <section className="panel bar-chart">
          <h2>{isAr ? "الطلبات حسب الأسبوع" : "Demandes par semaine"}</h2>
          <div className="bars">
            {[48, 72, 55, 86].map((h, i) => (
              <div key={i}>
                <span style={{ height: `${h}%` }}>
                  <i>{[4, 7, 5, 8][i]}</i>
                </span>
                <small>S{i + 1}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="panel donut-panel">
          <h2>{isAr ? "نوع المساندة" : "Types d'aide"}</h2>
          <div className="donut">
            <b>
              23<small>{isAr ? "طلب" : "demandes"}</small>
            </b>
          </div>
          <ul>
            <li>
              <i></i>
              {isAr ? "استماع" : "Écoute"}
              <b>43%</b>
            </li>
            <li>
              <i></i>
              {isAr ? "قانوني" : "Juridique"}
              <b>35%</b>
            </li>
            <li>
              <i></i>
              {isAr ? "توجيه" : "Orientation"}
              <b>22%</b>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}

function ProTeam({ isAr, notify }: { isAr: boolean; notify: (s: string) => void }) {
  return (
    <>
      <div className="pro-title">
        <div>
          <p className="eyebrow">{isAr ? "إدارة النفاذ" : "GESTION DES ACCÈS"}</p>
          <h1>{isAr ? "الفريق والصلاحيات" : "Équipe et rôles"}</h1>
          <p>
            {isAr
              ? "كل عضوة تشوف فقط المعلومات اللازمة لدورها."
              : "Chaque membre accède seulement aux informations nécessaires à son rôle."}
          </p>
        </div>
        <button
          className="btn primary"
          onClick={() =>
            notify(isAr ? "تمّ فتح دعوة تجريبية" : "Invitation de démonstration ouverte")
          }
        >
          <Icon name="plus" />
          {isAr ? "دعوة عضوة" : "Inviter un membre"}
        </button>
      </div>
      <section className="panel team-table">
        {[
          ["DB", "Dorra B.", "Coordinatrice", "Actif"],
          ["SM", "Sonia M.", "Juriste", "Actif"],
          ["RK", "Rim K.", "Psychologue", "Actif"],
          ["AB", "Amira B.", "Autre personnel", "Invitation envoyée"],
        ].map((m, i) => (
          <div className="team-row" key={m[1]}>
            <span className={`team-avatar a${i}`}>{m[0]}</span>
            <div>
              <b>{m[1]}</b>
              <small>{m[1].toLowerCase().replace(" ", ".")}@demo-sanad.tn</small>
            </div>
            <span className="role">{m[2]}</span>
            <span className="member-status">
              <i></i>
              {m[3]}
            </span>
            <button>•••</button>
          </div>
        ))}
      </section>
    </>
  );
}

export default App;
