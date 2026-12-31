
import { useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  BrainCircuit,
  Gamepad2,
  Atom,
  Telescope,
  Globe2,
  Menu,
  X,
} from "lucide-react";

type Language = "en" | "fa";

const translations = {
  en: {
    home: "Home",
    about: "About",
    activities: "Activities",
    social: "Social Hub",
    welcome: "WELCOME TO MY DIGITAL SPACE",
    status: "PERSONAL DIGITAL IDENTITY",
    headline1: "THINK BEYOND.",
    headline2: "BUILD THE FUTURE.",
    description:
      "Exploring technology, artificial intelligence, science and the limitless possibilities of digital worlds.",
    explore: "Explore My World",
    aboutButton: "About Me",
    aboutLabel: "01 / ABOUT",
    aboutTitle: "A mind driven by curiosity.",
    aboutText:
      "I am Amir, a student interested in technology, science, digital creativity and discovering how the world works. This is my personal space on the internet.",
    activityLabel: "02 / WHAT I EXPLORE",
    activityTitle: "Areas of Interest",
    socialLabel: "03 / CONNECT",
    socialTitle: "Find me online.",
    socialText: "Explore my public digital profiles.",
    psn: "PLAYSTATION NETWORK",
    footer: "Dream big. Build bigger.",
    activities: [
      ["Technology", "Technology and computer science"],
      ["Artificial Intelligence", "Exploring the future of AI"],
      ["Game Development", "Building interactive worlds"],
      ["Physics & Mathematics", "Understanding the universe"],
      ["Space Science", "Exploring space and astronomy"],
      ["Virtual Worlds", "Designing digital environments"],
    ],
  },
  fa: {
    home: "خانه",
    about: "درباره من",
    activities: "حوزه‌های فعالیت",
    social: "شبکه‌های اجتماعی",
    welcome: "به فضای دیجیتال من خوش آمدید",
    status: "هویت دیجیتال شخصی",
    headline1: "فراتر از امروز فکر کن.",
    headline2: "آینده را بساز.",
    description:
      "کاوش در فناوری، هوش مصنوعی، علم و فرصت‌های بی‌پایان جهان‌های دیجیتال.",
    explore: "کاوش در دنیای من",
    aboutButton: "درباره من",
    aboutLabel: "۰۱ / درباره من",
    aboutTitle: "ذهنی با انگیزه کنجکاوی.",
    aboutText:
      "من امیر هستم؛ دانش‌آموزی علاقه‌مند به فناوری، علم، خلاقیت دیجیتال و کشف سازوکار جهان. اینجا فضای شخصی من در اینترنت است.",
    activityLabel: "۰۲ / حوزه‌های مورد علاقه",
    activityTitle: "زمینه‌های فعالیت",
    socialLabel: "۰۳ / ارتباط",
    socialTitle: "من را در فضای مجازی پیدا کنید.",
    socialText: "حساب‌های عمومی من را مشاهده کنید.",
    psn: "شناسه پلی‌استیشن",
    footer: "بزرگ رؤیاپردازی کن؛ بزرگ‌تر بساز.",
    activities: [
      ["فناوری", "فناوری و علوم کامپیوتر"],
      ["هوش مصنوعی", "کاوش در آینده هوش مصنوعی"],
      ["بازی‌سازی", "ساخت جهان‌های تعاملی"],
      ["فیزیک و ریاضیات", "درک بهتر جهان هستی"],
      ["علوم فضایی", "کاوش فضا و اخترشناسی"],
      ["جهان‌های مجازی", "طراحی محیط‌های دیجیتال"],
    ],
  },
};

const icons = [
  Cpu,
  BrainCircuit,
  Gamepad2,
  Atom,
  Telescope,
  Globe2,
];

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];
  const isPersian = language === "fa";

  return (
    <main
      className={`site-shell ${isPersian ? "persian" : "english"}`}
      dir={isPersian ? "rtl" : "ltr"}
      lang={language}
    >
      <nav className="navbar">
        <a className="brand" href="#home">
          AMIR<span>FRK</span>
          <small>{t.status}</small>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>{t.home}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
          <a href="#activities" onClick={() => setMenuOpen(false)}>{t.activities}</a>
          <a href="#social" onClick={() => setMenuOpen(false)}>{t.social}</a>

          <button
            className="language-toggle"
            onClick={() =>
              setLanguage(isPersian ? "en" : "fa")
            }
          >
            {isPersian ? "EN | English" : "FA | فارسی"}
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="status-label">
            <span className="status-dot" />
            {t.status}
          </div>

          <p className="eyebrow">{t.welcome}</p>

          <h1>
            {t.headline1}
            <br />
            <span>{t.headline2}</span>
          </h1>

          <p className="hero-description">{t.description}</p>

          <div className="hero-actions">
            <a className="primary-button" href="#activities">
              {t.explore} <ArrowUpRight size={18} />
            </a>
            <a className="secondary-button" href="#about">
              {t.aboutButton}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="core">
            <span>AF</span>
            <small>20XX</small>
          </div>
          <div className="floating-tag tag-one">TECHNOLOGY</div>
          <div className="floating-tag tag-two">INNOVATION</div>
          <div className="floating-tag tag-three">SCIENCE</div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <p className="section-kicker">{t.aboutLabel}</p>
        <h2>
          {isPersian ? (
            <>ذهنی با انگیزه <span>کنجکاوی.</span></>
          ) : (
            <>A mind driven by <span>curiosity.</span></>
          )}
        </h2>
        <p>{t.aboutText}</p>
      </section>

      <section className="activities-section" id="activities">
        <p className="section-kicker">{t.activityLabel}</p>
        <h2>
          {isPersian ? <>زمینه‌های <span>فعالیت</span></> : <>Areas of <span>Interest</span></>}
        </h2>

        <div className="activity-grid">
          {t.activities.map((item, index) => {
            const Icon = icons[index];

            return (
              <article className="activity-card" key={item[0]}>
                <Icon size={28} />
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="social-section" id="social">
        <p className="section-kicker">{t.socialLabel}</p>
        <h2>
          {isPersian ? <>من را در <span>فضای مجازی</span> پیدا کنید.</> : <>Find me <span>online.</span></>}
        </h2>
        <p>{t.socialText}</p>

        <div className="social-grid">
          <a href="https://t.me/Amir_Farokhi9030" target="_blank" rel="noreferrer">
            Telegram <ArrowUpRight size={17} />
          </a>
          <a href="https://www.youtube.com/@Amir.farokhi_gamer" target="_blank" rel="noreferrer">
            YouTube <ArrowUpRight size={17} />
          </a>
          <a href="https://rubika.ir/Amir_Farokhi9030" target="_blank" rel="noreferrer">
            Rubika <ArrowUpRight size={17} />
          </a>
          <a href="https://eitaa.com/Amir_Farokhi9030" target="_blank" rel="noreferrer">
            Eitaa <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="psn-card">
          <span>{t.psn}</span>
          <strong>AMIR_STAR-9030</strong>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#home">
          AMIR<span>FRK</span>
        </a>
        <p>{t.footer}</p>
        <small>
          © {new Date().getFullYear()} AMIR FRK. All rights reserved.
        </small>
      </footer>
    </main>
  );
}
