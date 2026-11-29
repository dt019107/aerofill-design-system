import { motion } from 'motion/react';

export interface TimelineItem {
  id: string;
  primary: string;
  secondary?: string;
  tertiary?: string;
  tone: 'muted' | 'blue';
  logoSrc?: string;
  logoAlt?: string;
}

interface TimelineNodeBarProps {
  items: TimelineItem[];
  ariaLabel: string;
}

export function TimelineNodeBar({ items, ariaLabel }: TimelineNodeBarProps) {
  return (
    <div className="timeline-bar" role="region" aria-label={ariaLabel}>
      <motion.div
        className="timeline-bar__rail"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left' }}
      />
      <ul className="timeline-bar__grid">
        {items.map((item, idx) => (
          <motion.li
            key={item.id}
            className="timeline-bar__node"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.38, delay: 0.1 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="timeline-bar__tick" aria-hidden="true" />
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className={`timeline-bar__card ${
                item.tone === 'blue' ? 'timeline-bar__card--blue' : 'timeline-bar__card--muted'
              }`}
            >
              <strong className="timeline-bar__primary">{item.primary}</strong>
              {item.secondary && <span className="timeline-bar__secondary">{item.secondary}</span>}
              {item.tertiary && <span className="timeline-bar__tertiary">{item.tertiary}</span>}
            </motion.div>
            {item.logoSrc && (
              <div className="timeline-bar__logo">
                <img src={item.logoSrc} alt={item.logoAlt ?? ''} loading="lazy" />
              </div>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
