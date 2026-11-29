import { motion, useScroll, useSpring, useTransform } from 'motion/react';

interface FlightProgressRailProps {
  mode: 'scroll' | 'deck';
  activeSlide: number;
  totalSlides: number;
}

export function FlightProgressRail({ mode, activeSlide, totalSlides }: FlightProgressRailProps) {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  const planeLeft = useTransform(smoothScroll, (v) => `${Math.min(98, Math.max(1, v * 100))}%`);

  const deckPct = ((activeSlide + 1) / totalSlides) * 100;

  return (
    <div className="flight-progress" aria-hidden="true">
      {mode === 'scroll' ? (
        <>
          <motion.div className="flight-progress__fill" style={{ scaleX: smoothScroll }} />
          <motion.div className="flight-progress__plane" style={{ left: planeLeft }}>
            ✈
          </motion.div>
        </>
      ) : (
        <>
          <motion.div
            className="flight-progress__fill"
            animate={{ scaleX: deckPct / 100 }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          />
          <motion.div
            className="flight-progress__plane"
            animate={{ left: `${Math.min(98, Math.max(2, deckPct))}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          >
            ✈
          </motion.div>
        </>
      )}
    </div>
  );
}
