import { useRef, useState } from 'react';
import { SlideShell } from '../ui/SlideShell';
import { BoardingPassCard } from '../ui/BoardingPassCard';
import { SLIDES_META } from '../../data/slides';

interface Slide5Props {
  onJumpToSlide: (index: number) => void;
}

export function Slide1Hero() {
  return (
    <SlideShell id="slide-1" label="Slide 1: Introduction" variant="primary">
      <div className="hero-slide">
        <img
          src="/assets/avatar-3d.png"
          alt="3D avatar of Deepak Tiwari"
          className="hero-slide__avatar"
          width={228}
          height={262}
        />
        <h1 className="display-title display-title--white hero-slide__title">
          HI I&rsquo;M
          <br />
          DEEPAK TIWARI
        </h1>
      </div>
    </SlideShell>
  );
}

export function Slide2About() {
  return (
    <SlideShell id="slide-2" label="Slide 2: About Me">
      <div className="about-slide">
        <div className="about-slide__left">
          <h2 className="display-title about-slide__title">
            ABOUT
            <br />
            ME
          </h2>
        </div>
        <div className="about-slide__right">
          <div className="about-slide__portrait-wrap">
            <img
              src="/assets/about-portrait.png"
              alt="Portrait of Deepak Tiwari"
              className="about-slide__portrait"
              width={280}
              height={280}
            />
          </div>
          <p className="about-slide__bio">
            I am a UI/UX designer, dedicated to addressing global issues through effective UX methods.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide3Cover() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (videoRef.current && !hasVideoError) {
      if (next) {
        void videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <SlideShell id="slide-3" label="Slide 3: AeroFill Case Study Cover">
      <div className="split-grid">
        <div className="split-grid__content cover-slide__left">
          <div className="case-pill" aria-label="Category: Conceptual Case Study">
            <span className="case-pill__part case-pill__part--cream">CONCEPTUAL CASE</span>
            <span className="case-pill__part case-pill__part--navy">STUDY</span>
          </div>
          <h2 className="display-title cover-slide__title">
            AeroFill: Occupying India&rsquo;s 71,400 Vacant Airline Seats
          </h2>
          <p className="cover-slide__subtitle">
            Why do 71,400 airplane seats fly empty every day in India? A UX concept exploring the
            space between an empty airline seat and an unaffordable journey.
          </p>
          <BoardingPassCard />
        </div>
        <div className="split-grid__media cover-slide__media">
          {!hasVideoError ? (
            <video
              ref={videoRef}
              className="cover-slide__video"
              src="/assets/cover-tarmac.mp4"
              poster="/assets/cover-tarmac.png"
              autoPlay
              loop
              muted
              playsInline
              onError={() => setHasVideoError(true)}
              onClick={togglePlayback}
              aria-label="Autoplaying airport tarmac video showing IndiGo and Air India aircraft"
            />
          ) : (
            <img
              src="/assets/cover-tarmac.png"
              alt="IndiGo and Air India aircraft parked at an Indian airport tarmac"
              className={`cover-slide__ambient ${isPlaying ? 'is-playing' : 'is-paused'}`}
              onClick={togglePlayback}
            />
          )}
          <button
            type="button"
            className="cover-slide__play-toggle"
            onClick={togglePlayback}
            aria-pressed={!isPlaying}
            aria-label={isPlaying ? 'Pause background motion' : 'Play background motion'}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide4Overview() {
  return (
    <SlideShell id="slide-4" label="Slide 4: Project Overview">
      <div className="overview-slide">
        <h2 className="display-title overview-slide__title">PROJECT OVERVIEW</h2>
        <div className="overview-slide__columns">
          <div className="overview-slide__col">
            <h3 className="display-title overview-slide__subhead">DURATION: 3 WEEKS</h3>
            <ul className="overview-slide__list overview-slide__list--bullets">
              <li>User research</li>
              <li>Ideations</li>
              <li>Prototyping</li>
              <li>User testing</li>
            </ul>
          </div>
          <div className="overview-slide__col">
            <h3 className="display-title overview-slide__subhead">TOOL USED</h3>
            <p className="overview-slide__tools-lead">Tools used</p>
            <p className="overview-slide__tools">
              Figma, Jira, Clevertap, EyeQuant, Metabase, Rapido Auto
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide5FlightPlan({ onJumpToSlide }: Slide5Props) {
  const chapters = [
    { label: '01 · The Problem', desc: "Ananya's emergency fare shortfall", slideIdx: 5 },
    { label: '02 · The Ghost Fleet', desc: '71,400 empty seats/day & ₹8,300 Cr ceiling', slideIdx: 6 },
    { label: '03 · Two-Sided Tension', desc: 'Traveller access vs. Airline control', slideIdx: 7 },
    { label: '04 · Product Boundaries', desc: 'What AeroFill is — and is not', slideIdx: 8 },
    { label: '05 · Aviation Market Scale', desc: 'DGCA domestic passenger & load factors', slideIdx: 9 },
    { label: '06 · Addressable Demand', desc: 'Filtering empty capacity to real pilots', slideIdx: 11 },
  ];

  return (
    <SlideShell id="slide-5" label="Slide 5: The Flight Plan for This Deck">
      <div className="flight-plan-slide">
        <h2 className="display-title flight-plan-slide__title">THE FLIGHT PLAN FOR THIS DECK</h2>
        <nav aria-label="Deck chapters">
          <ol className="flight-plan-grid">
            {chapters.map((ch) => {
              const target = SLIDES_META[ch.slideIdx];
              return (
                <li key={ch.label}>
                  <button
                    type="button"
                    className="flight-plan-card"
                    onClick={() => onJumpToSlide(ch.slideIdx)}
                  >
                    <span className="flight-plan-card__step">{ch.label}</span>
                    <span className="flight-plan-card__desc">{ch.desc}</span>
                    <span className="flight-plan-card__meta">Slide {target.number} →</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </SlideShell>
  );
}

export function Slide6Problem() {
  return (
    <SlideShell id="slide-6" label="Slide 6: The Problem">
      <div className="split-grid">
        <div className="split-grid__content problem-slide__left">
          <h2 className="display-title problem-slide__title">PROBLEM</h2>
          <p className="problem-slide__lead">
            Ananya&rsquo;s phone rings in
            <br />
            Bengaluru
          </p>
          <p className="problem-slide__body">
            Her mother has suffered an emergency surgery in Delhi.
            <br />
            The next flight out costs <strong className="text-orange">₹16,400</strong>. Her savings
            are <strong>₹4,800</strong> &mdash; a 78% shortfall.
          </p>
          <p className="problem-slide__footnote">
            Six hours later, flight 6E-205 pushes back with 20&ndash;24 empty seats
          </p>
        </div>
        <div className="split-grid__media">
          <img
            src="/assets/problem-collage.png"
            alt="Collage showing Ananya on an urgent phone call, India Gate on a phone screen, an IndiGo aircraft at night, and empty cabin seats"
          />
        </div>
      </div>
    </SlideShell>
  );
}
