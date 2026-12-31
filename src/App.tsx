
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  Gamepad2,
  Globe2,
  Languages,
  Menu,
  Orbit,
  Rocket,
  Telescope,
  X,
  Youtube,
  Send,
  MessageCircle,
  ExternalLink,
  Monitor,
} from "lucide-react";

type Language = "en" | "fa";

type TranslationKey =
  | "telegram"
  | "youtube"
  | "rubika"
  | "eitaa";

type ActivityKey =
  | "activity1"
  | "activity2"
  | "activity3"
  | "activity4"
  | "activity5"
  | "activity6";

type ActivityDescriptionKey =
  | "activity1Desc"
  | "activity2Desc"
  | "activity3Desc"
  | "activity4Desc"
  | "activity5Desc"
  | "activity6Desc";

type SocialLink = {
  nameKey: TranslationKey;
  username: string;
  url: string;
  icon: typeof Send;
};

const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navActivities: "Activities",
    navSocial: "Social Hub",

    heroEyebrow: "PERSONAL DIGITAL IDENTITY",
    heroTitle: "Exploring Ideas.\nBuilding the Future.",
    heroDescription:
      "A personal digital space focused on technology, science, creativity and the limitless possibilities of the digital world.",

    explore: "Explore More",
    connect: "Connect With Me",
    scroll: "SCROLL TO EXPLORE",

    status: "DIGITAL IDENTITY",
    statusText: "Online presence & personal interests",

    aboutKicker: "A LITTLE INTRODUCTION",
    aboutTitle: "Curiosity Drives Innovation.",
    aboutDescription:
      "I'm Amir Farokhi, a student interested in technology, artificial intelligence, game development and the mysteries of the universe. I enjoy exploring new ideas, learning how things work and imagining what could be built next.",
    aboutExtra:
      "This website is my personal digital space — a place to bring together my interests, activities and public online presence.",

    activitiesKicker: "AREAS OF INTEREST",
    activitiesTitle: "What I'm Exploring",
    activitiesDescription:
      "A collection of subjects that inspire me to learn, experiment and create.",

    activity1: "Technology & Computer Science",
    activity1Desc: "Computers, software and emerging technologies.",

    activity2: "Artificial Intelligence",
    activity2Desc: "Exploring intelligent systems and the future of AI.",

    activity3: "Game Development",
    activity3Desc: "Interactive experiences and virtual worlds.",

    activity4: "Physics & Mathematics",
    activity4Desc: "Understanding the principles behind our universe.",

    activity5: "Space Science & Astronomy",
    activity5Desc: "Exploring space, planets and the cosmos.",

    activity6: "Virtual World Design",
    activity6Desc: "Imagining and building immersive digital environments.",

    socialKicker: "FIND ME ONLINE",
    socialTitle: "Social Hub",
    socialDescription:
      "My public accounts and digital platforms in one place.",

    telegram: "Telegram",
    youtube: "YouTube",
    rubika: "Rubika",
    eitaa: "Eitaa",

    playstation: "PlayStation Network",
    psnLabel: "PSN ID",

    footerText: "Personal Digital Identity",
    footerRights: "All rights reserved.",
    backTop: "Back to top",
  },

  fa: {
    navHome: "خانه",
    navAbout: "درباره من",
    navActivities: "حوزه‌های فعالیت",
    navSocial: "شبکه‌های اجتماعی",

    heroEyebrow: "هویت دیجیتال شخصی",
    heroTitle: "کشف ایده‌ها.\nساختن آینده.",
    heroDescription:
      "فضایی شخصی با تمرکز بر فناوری، علم، خلاقیت و فرصت‌های بی‌پایان دنیای دیجیتال.",

    explore: "بیشتر بشناسید",
    connect: "ارتباط با من",
    scroll: "برای کاوش بیشتر حرکت کنید",

    status: "هویت دیجیتال",
    statusText: "حضور آنلاین و علایق شخصی",

    aboutKicker: "معرفی کوتاه",
    aboutTitle: "کنجکاوی، آغاز نوآوری است.",
    aboutDescription:
      "من امیر فرخی هستم؛ دانش‌آموزی علاقه‌مند به فناوری، هوش مصنوعی، بازی‌سازی و رازهای جهان هستی. از کشف ایده‌های جدید، یادگیری سازوکار پدیده‌ها و تصور چیزهایی که می‌توان در آینده ساخت لذت می‌برم.",
    aboutExtra:
      "این وب‌سایت فضای دیجیتال شخصی من است؛ جایی برای گردآوری علایق، فعالیت‌ها و راه‌های ارتباطی عمومی من در اینترنت.",

    activitiesKicker: "حوزه‌های مورد علاقه",
    activitiesTitle: "در حال کاوش در چه زمینه‌هایی هستم؟",
    activitiesDescription:
      "مجموعه‌ای از موضوعاتی که به یادگیری، تجربه و خلق ایده‌های جدید الهام می‌دهند.",

    activity1: "فناوری و علوم کامپیوتر",
    activity1Desc: "کامپیوترها، نرم‌افزارها و فناوری‌های نوظهور.",

    activity2: "هوش مصنوعی",
    activity2Desc: "کاوش در سیستم‌های هوشمند و آینده هوش مصنوعی.",

    activity3: "بازی‌سازی",
    activity3Desc: "تجربه‌های تعاملی و جهان‌های مجازی.",

    activity4: "فیزیک و ریاضیات",
    activity4Desc: "درک اصول و قوانین حاکم بر جهان هستی.",

    activity5: "علوم فضایی و نجوم",
    activity5Desc: "کاوش در فضا، سیارات و کیهان.",

    activity6: "طراحی جهان‌های مجازی",
    activity6Desc: "تصور و ساخت محیط‌های دیجیتال فراگیر.",

    socialKicker: "حضور من در اینترنت",
    socialTitle: "شبکه‌های اجتماعی",
    socialDescription:
      "حساب‌های عمومی و پلتفرم‌های دیجیتال من در یک مکان.",

    telegram: "تلگرام",
    youtube: "یوتیوب",
    rubika: "روبیکا",
    eitaa: "ایتا",

    playstation: "پلی‌استیشن نتورک",
    psnLabel: "شناسه PSN",

    footerText: "هویت دیجیتال شخصی",
    footerRights: "تمامی حقوق محفوظ است.",
    backTop: "بازگشت به بالا",
  },
};

type Translation = typeof translations.en;

const activities: {
  icon: typeof Cpu;
  titleKey: ActivityKey;
  descKey: ActivityDescriptionKey;
}[] = [
  {
    icon: Cpu,
    titleKey: "activity1",
    descKey: "activity1Desc",
  },
  {
    icon: BrainCircuit,
    titleKey: "activity2",
    descKey: "activity2Desc",
  },
  {
    icon: Gamepad2,
    titleKey: "activity3",
    descKey: "activity3Desc",
  },
  {
    icon: Orbit,
    titleKey: "activity4",
    descKey: "activity4Desc",
  },
  {
    icon: Telescope,
    titleKey: "activity5",
    descKey: "activity5Desc",
  },
  {
    icon: Globe2,
    titleKey: "activity6",
    descKey: "activity6Desc",
  },
];

const socialLinks: SocialLink[] = [
  {
    nameKey: "telegram",
    username: "@Amir_Farokhi9030",
    url: "https://t.me/Amir_Farokhi9030",
    icon: Send,
  },
  {
    nameKey: "youtube",
    username: "@Amir.farokhi_gamer",
    url: "https://www.youtube.com/@Amir.farokhi_gamer",
    icon: Youtube,
  },
  {
    nameKey: "rubika",
    username: "@Amir_Farokhi9030",
    url: "https://rubika.ir/Amir_Farokhi9030",
    icon: MessageCircle,
  },
  {
    nameKey: "eitaa",
    username: "@Amir_Farokhi9030",
    url: "https://eitaa.com/Amir_Farokhi9030",
    icon: MessageCircle,
  },
];

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const t: Translation = translations[language];
  const isPersian = language === "fa";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isPersian ? "rtl" : "ltr";

    document.title = isPersian
      ? "AMIR FRK | هویت دیجیتال شخصی"
      : "AMIR FRK | Personal Digital Identity";
  }, [language, isPersian]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <main
      className={`site-shell ${isPersian ? "persian" : "english"}`}
      dir={isPersian ? "rtl" : "ltr"}
      lang={language}
    >
      <div className="background-effects">
        <div className="glow glow-one" />
        <div className="glow glow-two" />
        <div className="grid-overlay" />
      </div>

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          AMIR <span>FRK</span>
          <small>PERSONAL DIGITAL IDENTITY</small>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            {t.navHome}
          </a>

          <a href="#about" onClick={closeMenu}>
            {t.navAbout}
          </a>

          <a href="#activities" onClick={closeMenu}>
            {t.navActivities}
          </a>

          <a href="#social" onClick={closeMenu}>
            {t.navSocial}
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="language-toggle"
            onClick={() => setLanguage(isPersian ? "en" : "fa")}
            aria-label="Change language"
            type="button"
          >
            <Languages size={16} />
            {isPersian ? "EN | English" : "FA | فارسی"}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            type="button"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            {t.heroEyebrow}
          </div>

          <h1>
            {t.heroTitle.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                {index === 0 && <br />}
              </span>
            ))}
          </h1>

          <p className="hero-description">
            {t.heroDescription}
          </p>

          <div className="hero-actions">
            <a href="#about" className="primary-button">
              {t.explore}
              <ArrowUpRight size={18} />
            </a>

            <a href="#social" className="secondary-button">
              {t.connect}
              <ArrowUpRight size={18} />
            </a>
          </div>

          <a href="#about" className="scroll-indicator">
            <ArrowDown size={15} />
            {t.scroll}
          </a>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />

          <div className="core-glow">
            <div className="core-logo">FRK</div>
            <span>AMIR</span>
          </div>

          <div className="floating-label label-top">
            <Cpu size={15} />
            TECHNOLOGY
          </div>

          <div className="floating-label label-right">
            <BrainCircuit size={15} />
            INNOVATION
          </div>

          <div className="floating-label label-bottom">
            <Rocket size={15} />
            SCIENCE
          </div>

          <div className="visual-status">
            <span className="status-dot" />
            <div>
              <strong>{t.status}</strong>
              <small>{t.statusText}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section section-container" id="about">
        <div className="section-kicker">
          {t.aboutKicker}
        </div>

        <h2>{t.aboutTitle}</h2>

        <div className="about-content">
          <div className="about-icon">
            <Monitor size={34} />
          </div>

          <div className="about-text">
            <p>{t.aboutDescription}</p>
            <p>{t.aboutExtra}</p>
          </div>
        </div>
      </section>

      <section
        className="activities-section section-container"
        id="activities"
      >
        <div className="section-kicker">
          {t.activitiesKicker}
        </div>

        <h2>{t.activitiesTitle}</h2>

        <p className="section-description">
          {t.activitiesDescription}
        </p>

        <div className="activities-grid">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <article
                className="activity-card"
                key={activity.titleKey}
              >
                <div className="activity-icon">
                  <Icon size={25} />
                </div>

                <h3>{t[activity.titleKey]}</h3>
                <p>{t[activity.descKey]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="social-section section-container"
        id="social"
      >
        <div className="section-kicker">
          {t.socialKicker}
        </div>

        <h2>{t.socialTitle}</h2>

        <p>{t.socialDescription}</p>

        <div className="social-grid">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                className="social-card"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                key={social.nameKey}
              >
                <div className="social-icon">
                  <Icon size={24} />
                </div>

                <div className="social-info">
                  <h3>{t[social.nameKey]}</h3>
                  <span>{social.username}</span>
                </div>

                <ExternalLink
                  size={17}
                  className="social-arrow"
                />
              </a>
            );
          })}

          <div className="social-card psn-card">
            <div className="social-icon">
              <Gamepad2 size={24} />
            </div>

            <div className="social-info">
              <h3>{t.playstation}</h3>
              <span>
                {t.psnLabel}: AMIR_STAR-9030
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">
          AMIR <span>FRK</span>
        </a>

        <p>{t.footerText}</p>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} AMIR FRK.{" "}
            {t.footerRights}
          </span>

          <a href="#home" className="back-to-top">
            {t.backTop}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
