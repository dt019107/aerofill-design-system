import { motion } from 'motion/react';
import { SlideShell } from '../ui/SlideShell';
import { GhostFleetPlaneSvg } from '../ui/GhostFleetPlaneSvg';
import { TimelineNodeBar, type TimelineItem } from '../ui/TimelineNodeBar';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MARKET_SCALE_ITEMS: TimelineItem[] = [
  {
    id: 'sept-2026',
    primary: 'Sept 2026',
    secondary: '11.82 million',
    tertiary: 'passengers',
    tone: 'muted',
  },
  {
    id: 'yoy',
    primary: 'Year-on-Year',
    secondary: '-6.49%',
    tertiary: 'vs Sept 2025',
    tone: 'blue',
  },
  {
    id: 'jan-sept',
    primary: 'Jan–Sept 2026',
    secondary: '122.35 million',
    tertiary: 'passengers',
    tone: 'muted',
  },
  {
    id: 'source',
    primary: 'Source',
    secondary: 'DGCA Monthly',
    tertiary: 'Flash Report',
    tone: 'blue',
  },
  {
    id: 'note',
    primary: 'Note: YoY decline',
    secondary: 'does not imply',
    tertiary: 'lower capacity',
    tone: 'muted',
  },
];

const LOAD_FACTOR_ITEMS: TimelineItem[] = [
  {
    id: 'akasa',
    primary: '88.1%',
    tone: 'muted',
    logoSrc: '/assets/logo-akasa.png',
    logoAlt: 'Akasa Air',
  },
  {
    id: 'indigo',
    primary: '81.1%',
    tone: 'blue',
    logoSrc: '/assets/logo-indigo.png',
    logoAlt: 'IndiGo',
  },
  {
    id: 'airindia',
    primary: '79.9%',
    tone: 'muted',
    logoSrc: '/assets/logo-airindia.png',
    logoAlt: 'Air India',
  },
  {
    id: 'spicejet',
    primary: '78.8%',
    tone: 'blue',
    logoSrc: '/assets/logo-spicejet.png',
    logoAlt: 'SpiceJet',
  },
  {
    id: 'dgca',
    primary: 'VERIFIED FACT',
    secondary: 'Source: DGCA',
    tone: 'muted',
  },
];

export function Slide7GhostFleet() {
  const kpis = [
    { value: '71,400', label: 'EMPTY SEATS/DAY', highlight: true },
    { value: '₹8,300 CR', label: 'CEILING', highlight: false },
    { value: '₹1,700–3,300 CR', label: 'REALISTIC', highlight: false },
    { value: '531K', label: 'SEATS/DAY', highlight: false },
  ];

  return (
    <SlideShell id="slide-7" label="Slide 7: The Ghost Fleet">
      <div className="split-grid">
        <div className="split-grid__content ghost-slide__left">
          <h2 className="display-title display-title--navy ghost-slide__title">THE GHOST FLEET</h2>
          <dl className="ghost-kpi-grid">
            {kpis.map((kpi, idx) => (
              <motion.div
                key={kpi.label}
                className="ghost-kpi"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.38, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              >
                <dt className={`ghost-kpi__value ${kpi.highlight ? 'ghost-kpi__value--blue' : ''}`}>
                  {kpi.value}
                </dt>
                <dd className={`ghost-kpi__label ${kpi.highlight ? 'ghost-kpi__label--blue' : ''}`}>
                  {kpi.label}
                </dd>
                <motion.span
                  className="ghost-kpi__bar"
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.08, ease: EASE_OUT_EXPO }}
                  style={{ transformOrigin: 'left' }}
                />
              </motion.div>
            ))}
          </dl>
          <motion.div
            className="ghost-slide__diagram"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            <GhostFleetPlaneSvg />
          </motion.div>
          <p className="ghost-slide__formula">
            166.95m annual passengers &divide; 86% load factor &rarr; 531k seats/day &rarr; 14% empty
          </p>
        </div>
        <div className="split-grid__media">
          <img
            src="/assets/ghost-fleet-terminal.png"
            alt="Airport departure terminal with flight information displays"
          />
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide8TwoProblems() {
  return (
    <SlideShell id="slide-8" label="Slide 8: Two Problems. One Departure.">
      <div className="two-problems-slide">
        <h2 className="display-title two-problems-slide__title">TWO PROBLEMS. ONE DEPARTURE.</h2>

        <div className="two-problems-slide__stage">
          <div className="two-problems-slide__cutout">
            <img
              src="/assets/traveller-cutout.png"
              alt="Traveller standing with a backpack and rolling suitcase"
              width={188}
              height={367}
            />
          </div>

          <div className="two-problems-slide__columns">
            <motion.div
              className="two-problems-col"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            >
              <h3 className="two-problems-col__heading">The traveller needs access.</h3>
              <ul className="two-problems-col__list">
                <li>Limited budget</li>
                <li>A destination that matters</li>
                <li>Some flexibility on departure</li>
              </ul>
            </motion.div>

            <motion.div
              className="two-problems-col"
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT_EXPO }}
            >
              <h3 className="two-problems-col__heading">The airline needs control.</h3>
              <ul className="two-problems-col__list">
                <li>Protect existing revenue</li>
                <li>Meet operating deadlines</li>
                <li>Avoid additional disruption</li>
              </ul>
            </motion.div>
          </div>

          <div className="two-problems-slide__cutout">
            <img
              src="/assets/seat-window-cutout.png"
              alt="Commercial airline seat beside an airplane window"
              width={222}
              height={317}
            />
          </div>
        </div>

        <div className="plane-divider" aria-hidden="true">
          <span className="plane-divider__line" />
          <svg className="plane-divider__icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" />
          </svg>
          <span className="plane-divider__line" />
        </div>

        <p className="display-title two-problems-slide__takeaway">
          A VIABLE PRODUCT MUST WORK FOR BOTH SIDES.
        </p>
      </div>
    </SlideShell>
  );
}

export function Slide9Definition() {
  const boundaries = [
    {
      id: 'is-release',
      symbol: '✓',
      text: 'IS: Airline-controlled seat release',
      tone: 'muted',
    },
    {
      id: 'is-baggage',
      symbol: '✓',
      text: 'IS: Restricted baggage & no seat choice',
      tone: 'blue',
    },
    {
      id: 'not-fare',
      symbol: '✕',
      text: 'IS NOT: Guaranteed empty seats or ₹3,200 fare',
      tone: 'blue',
    },
    {
      id: 'not-proven',
      symbol: '✕',
      text: 'IS NOT: Proven revenue programme',
      tone: 'muted',
    },
  ] as const;

  return (
    <SlideShell id="slide-9" label="Slide 9: What AeroFill Is and Is Not">
      <div className="split-grid">
        <div className="split-grid__content definition-slide__left">
          <h2 className="display-title definition-slide__title">
            &ldquo;WHAT AEROFILL IS - AND IS NOT&rdquo;
          </h2>
          <p className="definition-slide__intro">
            AeroFill is a last-minute standby ticket with clear rules. Here is what it includes
            &mdash; and what it does not.
          </p>
          <ul className="definition-grid">
            {boundaries.map((b, idx) => (
              <motion.li
                key={b.id}
                className={`boundary-pill ${
                  b.tone === 'blue' ? 'boundary-pill--blue' : 'boundary-pill--muted'
                }`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -2 }}
              >
                <span aria-hidden="true">{b.symbol}</span>
                <span>{b.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="split-grid__media">
          <img
            src="/assets/cabin-aisle.png"
            alt="Interior aisle of a commercial passenger aircraft"
          />
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide10MarketScale() {
  return (
    <SlideShell id="slide-10" label="Slide 10: India's Aviation Market Scale">
      <div className="market-scale-slide">
        <div className="market-scale-slide__top">
          <div className="market-scale-slide__header">
            <h2 className="display-title market-scale-slide__title">
              INDIA&rsquo;S AVIATION
              <br />
              MARKET SCALE
            </h2>
            <p className="market-scale-slide__subtitle">
              Domestic passenger volumes,
              <br />
              September 2026 &amp; Jan&ndash;Sept 2026
            </p>
          </div>
          <div className="market-scale-slide__photo">
            <img
              src="/assets/market-scale-airport.png"
              alt="Commercial aircraft lined up at airport boarding gates"
            />
          </div>
        </div>
        <TimelineNodeBar
          items={MARKET_SCALE_ITEMS}
          ariaLabel="India domestic passenger volume metrics"
        />
      </div>
    </SlideShell>
  );
}

export function Slide11LoadFactors() {
  return (
    <SlideShell id="slide-11" label="Slide 11: Airline Load Factors Sept 2026">
      <div className="split-grid load-factors-grid">
        <div className="split-grid__content load-factors-slide__left">
          <h2 className="display-title load-factors-slide__title">
            AIRLINE LOAD FACTORS
            <br />
            SEPT 2026
          </h2>
          <p className="load-factors-slide__subtitle">
            Domestic airline seat occupancy &mdash; September 2026.
            <br />
            Note: Empty seats do not automatically mean seats ready for standby.
          </p>
          <TimelineNodeBar
            items={LOAD_FACTOR_ITEMS}
            ariaLabel="September 2026 domestic airline load factors"
          />
        </div>
        <div className="split-grid__media">
          <img
            src="/assets/wing-sunset.png"
            alt="Aircraft wing viewed through a cabin window at sunset"
          />
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide12AddressableDemand() {
  return (
    <SlideShell id="slide-12" label="Slide 12: From Empty Capacity to Addressable Demand">
      <div className="demand-slide">
        <div className="demand-slide__content">
          <h2 className="display-title demand-slide__title">
            FROM EMPTY CAPACITY TO ADDRESSABLE DEMAND
          </h2>
          <div className="demand-cards">
            <motion.article
              className="demand-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            >
              <p>
                Not all empty seats are releasable. Operational constraints, route demand profiles,
                customer readiness, and airport cut-offs each reduce the addressable pool at every
                stage of the funnel.
              </p>
            </motion.article>
            <motion.article
              className="demand-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT_EXPO }}
            >
              <span className="demand-card__badge">RESEARCH INSIGHT</span>
              <p>
                The 71,400 daily empty seats figure is an unverified ceiling &mdash; the actual
                addressable market after these filters is materially smaller and must be estimated
                through data access and pilot testing.
              </p>
            </motion.article>
          </div>
        </div>
        <div className="demand-slide__panorama">
          <img
            src="/assets/demand-panorama.png"
            alt="Wide panoramic view of aircraft parked at an international airport terminal"
          />
        </div>
      </div>
    </SlideShell>
  );
}
