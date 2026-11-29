import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { SlideShell } from '../ui/SlideShell';
import { BoardingPassCard } from '../ui/BoardingPassCard';
import { SLIDES_META } from '../../data/slides';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Slide5Props {
  onJumpToSlide: (index: number) => void;
}

export function Slide1Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 24 });
  const springY = useSpring(y, { stiffness: 180, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <SlideShell id="slide-1" label="Slide 1: Introduction" variant="primary">
      <div
        className="hero-slide"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.img
          src="/assets/avatar-3d.png"
          alt="3D avatar of Deepak Tiwari"
          className="hero-slide__avatar"
          width={228}
          height={262}
          style={{ x: springX, y: springY }}
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        />
        <motion.h1
          className="display-title display-title--white hero-slide__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
        >
          HI I&rsquo;M
          <br />
          DEEPAK TIWARI
        </motion.h1>
      </div>
    </SlideShell>
  );
}

export function Slide2About() {
  return (
    <SlideShell id="slide-2" label="Slide 2: About Me">
      <div className="about-slide">
        <motion.div
          className="about-slide__left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <h2 className="display-title about-slide__title">
            ABOUT
            <br />
            ME
          </h2>
        </motion.div>
        <div className="about-slide__right">
          <motion.div
            className="about-slide__portrait-wrap"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            <img
              src="/assets/about-portrait.png"
              alt="Portrait of Deepak Tiwari"
              className="about-slide__portrait"
              width={280}
              height={280}
            />
          </motion.div>
          <motion.p
            className="about-slide__bio"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            I am a UI/UX designer focused on solving real-world problems through simple,
            human-centered design.
          </motion.p>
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
        <motion.div
          className="split-grid__content cover-slide__left"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <div className="case-pill" aria-label="Category: Conceptual Case Study">
            <span className="case-pill__part case-pill__part--cream">CONCEPTUAL CASE</span>
            <span className="case-pill__part case-pill__part--navy">STUDY</span>
          </div>
          <h2 className="display-title cover-slide__title">
            AeroFill: Occupying India&rsquo;s 71,400 Vacant Airline Seats
          </h2>
          <p className="cover-slide__subtitle">
            Every day, 71,400 airplane seats fly empty in India while urgent travellers are priced
            out. AeroFill connects empty seats with people who need to fly.
          </p>
          <BoardingPassCard />
        </motion.div>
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
          <motion.div
            className="overview-slide__col"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <h3 className="display-title overview-slide__subhead">DURATION: 3 WEEKS</h3>
            <ul className="overview-slide__list overview-slide__list--bullets">
              <li>User research</li>
              <li>Ideations</li>
              <li>Prototyping</li>
              <li>User testing</li>
            </ul>
          </motion.div>
          <motion.div
            className="overview-slide__col"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT_EXPO }}
          >
            <h3 className="display-title overview-slide__subhead">TOOL USED</h3>
            <p className="overview-slide__tools-lead">Tools used</p>
            <p className="overview-slide__tools">
              Figma, Jira, Clevertap, EyeQuant, Metabase, Rapido Auto
            </p>
          </motion.div>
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
            {chapters.map((ch, idx) => {
              const target = SLIDES_META[ch.slideIdx];
              return (
                <motion.li
                  key={ch.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.38, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                >
                  <motion.button
                    type="button"
                    className="flight-plan-card"
                    onClick={() => onJumpToSlide(ch.slideIdx)}
                    whileHover={{ y: -4, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  >
                    <span className="flight-plan-card__step">{ch.label}</span>
                    <span className="flight-plan-card__desc">{ch.desc}</span>
                    <span className="flight-plan-card__meta">Slide {target.number} →</span>
                  </motion.button>
                </motion.li>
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
        <motion.div
          className="split-grid__content problem-slide__left"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <h2 className="display-title problem-slide__title">PROBLEM</h2>
          <p className="problem-slide__lead">
            Ananya&rsquo;s phone rings in
            <br />
            Bengaluru
          </p>
          <p className="problem-slide__body">
            Her mother needs emergency surgery in Delhi.
            <br />
            The next flight costs{' '}
            <motion.strong
              className="text-orange"
              style={{ display: 'inline-block' }}
              initial={{ scale: 1 }}
              whileInView={{ scale: [1, 1.08, 1] }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.3 }}
            >
              ₹16,400
            </motion.strong>
            , but Ananya only has <strong>₹4,800</strong> &mdash; 78% short.
          </p>
          <motion.p
            className="problem-slide__footnote"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.25, ease: EASE_OUT_EXPO }}
          >
            Six hours later, flight 6E-205 pushes back with 20&ndash;24 empty seats
          </motion.p>
        </motion.div>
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
