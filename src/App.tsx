import { ArrowUpRight, Instagram, MoveUpRight, Send, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ParticleRays } from '@/components/ParticleRays';

type View = 'home' | 'experience';

const socials = [
  { label: 'YouTube', href: 'https://www.youtube.com/@colinuzb', icon: Youtube },
  { label: 'Telegram', href: 'https://t.me/colinuzb', icon: Send },
  { label: 'Instagram', href: 'https://www.instagram.com/ibrohimdev/', icon: Instagram },
];

function getView(): View {
  return window.location.hash === '#/experience' ? 'experience' : 'home';
}

function App() {
  const [view, setView] = useState<View>(getView);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setIsTransitioning(true);
      setView(getView());
      window.setTimeout(() => setIsTransitioning(false), 420);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextView: View) => {
    if (nextView === view) return;
    window.history.pushState({}, '', nextView === 'experience' ? '#/experience' : window.location.pathname + window.location.search);
    setIsTransitioning(true);
    setView(nextView);
    window.setTimeout(() => setIsTransitioning(false), 420);
  };

  return (
    <main className={`app-shell ${view === 'experience' ? 'is-experience' : 'is-home'} ${isTransitioning ? 'is-transitioning' : ''}`}>
      {view === 'home' ? <HomeView onEnter={() => navigate('experience')} /> : <ExperienceView onBack={() => navigate('home')} />}
    </main>
  );
}

interface HomeViewProps {
  onEnter: () => void;
}

function HomeView({ onEnter }: HomeViewProps) {
  return (
    <section className="home-view">
      <img className="portrait-wash" src={`${import.meta.env.BASE_URL}Colin_Logo.png`} alt="" aria-hidden="true" />
      <div className="home-grid-lines" aria-hidden="true" />
      <header className="site-header">
        <div className="header-mark"><span className="header-mark-dot" />COLIN / 26</div>
        <div className="header-note">PERSONAL DIGITAL SPACE</div>
      </header>

      <div className="hero-wrap">
        <div className="monogram" aria-label="Colin monogram"><span>C</span></div>
        <p className="eyebrow">CREATIVE DEVELOPER / DIGITAL EXPLORER</p>
        <h1>COLIN</h1>
        <p className="hero-subtitle">Personal space on the internet.</p>
        <div className="social-links" aria-label="Social links">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              className={`social-link social-${label.toLowerCase()}`}
              href={href}
              key={label}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Colin on ${label}`}
            >
              <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ))}
        </div>
        <button className="experience-button" type="button" onClick={onEnter}>
          <span>Enter the Experience</span>
          <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
        </button>
        <div className="hero-scroll-hint"><span />SCROLL TO EXPLORE</div>
      </div>

      <section className="about-section" aria-labelledby="about-title">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /></div>
        <div>
          <h2 id="about-title">About</h2>
          <p>A small corner of the internet where technology, creativity, and experimentation come together.</p>
        </div>
        <MoveUpRight className="about-arrow" size={18} strokeWidth={1.4} aria-hidden="true" />
      </section>

      <footer className="site-footer">
        <span>© 2026 Colin. All rights reserved.</span>
        <span className="footer-status"><span className="status-dot" />ONLINE / SOMEWHERE</span>
      </footer>
    </section>
  );
}

interface ExperienceViewProps {
  onBack: () => void;
}

function ExperienceView({ onBack }: ExperienceViewProps) {
  return (
    <section className="experience-view">
      <ParticleRays
        color="#424242"
        particleColor="#ffffff"
        angle={0}
        spread={2.5}
        particleCount={25500}
        sparkle={2.9}
        rippleStrength={1.05}
        intro
        intensity={1.35}
        length={1.2}
        originX={0.5}
        rayCount={25}
        particleSize={0.95}
        speed={0.9}
        hoverRadius={0.5}
        rippleSpeed={3}
        introDuration={5}
        lightMode={false}
      />
      <div className="experience-vignette" aria-hidden="true" />
      <button className="back-button" type="button" onClick={onBack}>
        <span className="back-arrow">←</span>
        <span>Back</span>
      </button>
      <div className="experience-label"><span className="status-dot" />INTERACTIVE FIELD</div>
      <p className="experience-prompt">Move through the light<br /><span>click to create a ripple</span></p>
      <div className="experience-footer"><span>COLIN / 26</span><span>WEBGL EXPERIENCE</span></div>
    </section>
  );
}

export default App;
