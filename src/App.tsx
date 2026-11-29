import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { FIGMA_DECK_URL } from './data/slides';
import { FlightProgressRail } from './components/ui/FlightProgressRail';
import {
  Slide1Hero,
  Slide2About,
  Slide3Cover,
  Slide4Overview,
  Slide5FlightPlan,
  Slide6Problem,
} from './components/slides/OpeningSlides';
import {
  Slide7GhostFleet,
  Slide8TwoProblems,
  Slide9Definition,
  Slide10MarketScale,
  Slide11LoadFactors,
  Slide12AddressableDemand,
} from './components/slides/MarketSlides';
import {
  Slide16Sanjeevani,
  Slide17Dilemma,
  Slide18CabinMap,
  Slide19AirlineMath,
  Slide21Balance,
  Slide23ThankYou,
} from './components/slides/InteractiveSimulators';

type ViewMode = 'scroll' | 'deck';

const SLIDE_IDS = [
  'slide-1',
  'slide-2',
  'slide-3',
  'slide-4',
  'slide-5',
  'slide-6',
  'slide-7',
  'slide-8',
  'slide-9',
  'slide-10',
  'slide-11',
  'slide-12',
  'slide-16',
  'slide-17',
  'slide-18',
  'slide-19',
  'slide-21',
  'slide-23',
];

export function App() {
  const [mode, setMode] = useState<ViewMode>('scroll');
  const [activeSlide, setActiveSlide] = useState(0);

  const totalSlides = SLIDE_IDS.length;

  const goToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, index));
    setActiveSlide(clamped);
    if (mode === 'scroll') {
      const target = document.getElementById(SLIDE_IDS[clamped]);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (mode !== 'deck') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveSlide((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveSlide((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, totalSlides]);

  const slides = [
    <Slide1Hero key="slide-1" />,
    <Slide2About key="slide-2" />,
    <Slide3Cover key="slide-3" />,
    <Slide4Overview key="slide-4" />,
    <Slide5FlightPlan key="slide-5" onJumpToSlide={goToSlide} />,
    <Slide6Problem key="slide-6" />,
    <Slide7GhostFleet key="slide-7" />,
    <Slide8TwoProblems key="slide-8" />,
    <Slide9Definition key="slide-9" />,
    <Slide10MarketScale key="slide-10" />,
    <Slide11LoadFactors key="slide-11" />,
    <Slide12AddressableDemand key="slide-12" />,
    <Slide16Sanjeevani key="slide-16" />,
    <Slide17Dilemma key="slide-17" />,
    <Slide18CabinMap key="slide-18" />,
    <Slide19AirlineMath key="slide-19" />,
    <Slide21Balance key="slide-21" />,
    <Slide23ThankYou key="slide-23" />,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className={mode === 'deck' ? 'app--deck' : 'app--scroll'}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <FlightProgressRail mode={mode} activeSlide={activeSlide} totalSlides={totalSlides} />

        <div className="deck-toolbar" role="region" aria-label="Presentation controls">
          <button
            type="button"
            className="deck-toolbar__btn"
            aria-pressed={mode === 'scroll'}
            onClick={() => setMode('scroll')}
          >
            Interactive
          </button>
          <button
            type="button"
            className="deck-toolbar__btn"
            aria-pressed={mode === 'deck'}
            onClick={() => setMode('deck')}
          >
            16:9 Deck
          </button>
          <a
            href={FIGMA_DECK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="deck-toolbar__link"
          >
            Open Figma ↗
          </a>
          {mode === 'deck' && (
            <>
              <button
                type="button"
                className="deck-toolbar__btn"
                onClick={() => setActiveSlide((prev) => Math.max(0, prev - 1))}
                disabled={activeSlide === 0}
                aria-label="Previous slide"
              >
                ←
              </button>
              <span className="deck-toolbar__counter" aria-live="polite">
                {activeSlide + 1} / {totalSlides}
              </span>
              <button
                type="button"
                className="deck-toolbar__btn"
                onClick={() => setActiveSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
                disabled={activeSlide === totalSlides - 1}
                aria-label="Next slide"
              >
                →
              </button>
            </>
          )}
        </div>

        <main id="main-content">
          {mode === 'deck' ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={SLIDE_IDS[activeSlide]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {slides[activeSlide]}
              </motion.div>
            </AnimatePresence>
          ) : (
            slides
          )}
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
