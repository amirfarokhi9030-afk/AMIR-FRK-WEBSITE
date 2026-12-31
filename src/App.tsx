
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

const activities = [
  {
    icon: Cpu,
    title: "Technology",
    description: "Technology and computer science",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description: "Exploring the future of AI",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    description: "Building interactive worlds",
  },
  {
    icon: Atom,
    title: "Physics & Mathematics",
    description: "Understanding the universe",
  },
  {
    icon: Telescope,
    title: "Space Science",
    description: "Exploring space and astronomy",
  },
  {
    icon: Globe2,
    title: "Virtual Worlds",
    description: "Designing digital environments",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="site-shell">
      <nav className="navbar">
        <a className="brand" href="#">
          AMIR<span>FRK</span>
          <small>DIGITAL IDENTITY</small>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#activities" onClick={() => setMenuOpen(false)}>Activities</a>
          <a href="#social" onClick={() => setMenuOpen(false)}>Social Hub</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="status-label">
            <span className="status-dot" />
            PERSONAL DIGITAL IDENTITY
          </div>

          <p className="eyebrow">WELCOME TO MY DIGITAL SPACE</p>

          <h1>
            THINK BEYOND.
            <br />
            <span>BUILD THE FUTURE.</span>
          </h1>

          <p className="hero-description">
            Exploring technology, artificial intelligence, science
            and the limitless possibilities of digital worlds.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#activities">
              Explore My World <ArrowUpRight size={18} />
            </a>
            <a className="secondary-button" href="#about">
              About Me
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
        <p className="section-kicker">01 / ABOUT</p>
        <h2>A mind driven by <span>curiosity.</span></h2>
        <p>
          I am Amir, a student interested in technology, science,
          digital creativity and discovering how the world works.
          This is my personal space on the internet.
        </p>
      </section>

      <section className="activities-section" id="activities">
        <p className="section-kicker">02 / WHAT I EXPLORE</p>
        <h2>Areas of <span>Interest</span></h2>

        <div className="activity-grid">
          {activities.map((item) => {
            const Icon = item.icon;

            return (
              <article className="activity-card" key={item.title}>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="social-section" id="social">
        <p className="section-kicker">03 / CONNECT</p>
        <h2>Find me <span>online.</span></h2>
        <p>Explore my public digital profiles.</p>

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
          <span>PLAYSTATION NETWORK</span>
          <strong>AMIR_STAR-9030</strong>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          AMIR<span>FRK</span>
        </a>
        <p>Dream big. Build bigger.</p>
        <small>© {new Date().getFullYear()} AMIR FRK. All rights reserved.</small>
      </footer>
    </main>
  );
}
