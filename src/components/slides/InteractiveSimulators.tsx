import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SlideShell } from '../ui/SlideShell';

const AUDIT_STAGES = [
  { id: 'ocr', num: '01', title: 'Scan Hospital Slip', desc: "Doctor's note & admission slip scanned." },
  { id: 'abha', num: '02', title: 'Instant Health Check', desc: 'Verified via India ABHA network (0.8s).' },
  { id: 'priority', num: '03', title: 'Top Gate Priority', desc: 'Marked Class Alpha — cleared first at gate.' },
  { id: 'cleared', num: '04', title: 'Fast Boarding Pass', desc: 'Pass issued with Gate B12 airside escort.' },
];

export function Slide16Sanjeevani() {
  const [auditStep, setAuditStep] = useState<number>(0);

  const runAudit = () => {
    setAuditStep(1);
    setTimeout(() => setAuditStep(2), 450);
    setTimeout(() => setAuditStep(3), 900);
    setTimeout(() => setAuditStep(4), 1350);
  };

  return (
    <SlideShell id="slide-16" label="Slide 16: Project Sanjeevani Medical Tier">
      <div className="split-grid">
        <div className="split-grid__content sim-navy-panel">
          <div className="sim-tag-row">
            <motion.span
              className="pulse-cross"
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 0.83, repeat: Infinity, ease: 'easeInOut' }}
            >
              ✚
            </motion.span>
            <span className="sim-kicker">MEDICAL EMERGENCY TIER · 72 BPM</span>
          </div>
          <h2 className="display-title display-title--white" style={{ fontSize: 'var(--text-display-md)' }}>
            PROJECT SANJEEVANI
          </h2>
          <p className="sim-navy-desc">
            Saves 14% of standby seats (~3 per flight) at a flat ₹3,200 for ICU and medical
            emergencies.
          </p>
          <svg
            className="ecg-wave"
            viewBox="0 0 320 56"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M0 32 H48 L60 32 L68 18 L76 44 L86 8 L96 48 L104 32 H160 L172 32 L180 18 L188 44 L198 8 L208 48 L216 32 H320"
              stroke="var(--color-orange)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="sim-highlight-card">
            <strong>₹22,000 → ₹3,200</strong>
            <span>Saves families ₹18,800 (85% off) · Airline still earns +₹1,366</span>
          </div>
        </div>

        <div className="split-grid__content">
          <div className="sim-header-row">
            <div>
              <h3 className="display-title" style={{ fontSize: 'var(--text-display-sm)' }}>
                INSTANT HOSPITAL CHECK (&lt; 90S)
              </h3>
              <p className="sim-muted-copy">
                Simulated ABHA verification replaces slow manual paperwork at the gate.
              </p>
            </div>
            <button type="button" className="sim-action-btn" onClick={runAudit}>
              {auditStep === 4 ? 'Re-run ABHA Check' : 'Run ABHA Check'}
            </button>
          </div>

          <ol className="audit-list">
            {AUDIT_STAGES.map((st, i) => {
              const active = auditStep >= i + 1;
              return (
                <motion.li
                  key={st.id}
                  className={`audit-row ${active ? 'is-active' : ''}`}
                  animate={{ opacity: auditStep === 0 || active ? 1 : 0.45, x: active ? 4 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="audit-row__badge">{st.num}</span>
                  <div>
                    <strong>{st.title}</strong>
                    <p>{st.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide17Dilemma() {
  const [guarded, setGuarded] = useState(true);

  return (
    <SlideShell id="slide-17" label="Slide 17: Why Not Just Lower Prices?">
      <div className="sim-centered-slide">
        <div className="sim-header-row">
          <div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-display-md)' }}>
              WHY NOT JUST LOWER PRICES?
            </h2>
            <p className="sim-muted-copy">
              Toggle between a public sale and Guarded Standby to see how airline revenue reacts.
            </p>
          </div>
          <div className="sim-toggle-group" role="group" aria-label="Pricing strategy toggle">
            <button
              type="button"
              className={`sim-toggle-btn ${!guarded ? 'is-selected' : ''}`}
              aria-pressed={!guarded}
              onClick={() => setGuarded(false)}
            >
              Public Discount
            </button>
            <button
              type="button"
              className={`sim-toggle-btn ${guarded ? 'is-selected' : ''}`}
              aria-pressed={guarded}
              onClick={() => setGuarded(true)}
            >
              Guarded Standby
            </button>
          </div>
        </div>

        <div className="dilemma-cards">
          <div className="dilemma-card dilemma-card--muted">
            <span className="dilemma-card__tag">
              {guarded ? 'BUSINESS FLYER · FULL FARE PROTECTED' : 'BUSINESS FLYER · REVENUE LEAK!'}
            </span>
            <h3>PRIYA (AGE 36) — VP OF TECH</h3>
            <AnimatePresence mode="wait">
              <motion.p
                key={guarded ? 'protected' : 'leaked'}
                className={`dilemma-card__price ${guarded ? 'text-blue' : 'text-orange'}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {guarded ? '₹16,500 Corporate Fare' : '₹3,000 Public Drop (−₹13,500 loss)'}
              </motion.p>
            </AnimatePresence>
            <ul>
              <li>Needs guaranteed aisle seat (2C) &amp; 15 kg bag</li>
              <li>Must reach Mumbai for a 10:00 AM meeting</li>
              <li>
                {guarded
                  ? "Won't accept middle seats or waiting at the gate"
                  : 'Company booking tool waits for the late public discount'}
              </li>
            </ul>
          </div>

          <div className="dilemma-card dilemma-card--blue">
            <span className="dilemma-card__tag">STANDBY FLYER · +₹1,366 NEW PROFIT</span>
            <h3>ANANYA (AGE 22) — STUDENT</h3>
            <p className="dilemma-card__price">₹3,200 Standby Fare (19.4%)</p>
            <ul>
              <li>Happy with middle seat (28B) &amp; 7 kg backpack</li>
              <li>Can wait for a flexible 90-minute window</li>
              <li>Verifies student ID via DigiLocker</li>
              <li>Fills a seat that would otherwise earn ₹0</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide18CabinMap() {
  const [activated, setActivated] = useState(false);

  const rows = [21, 22, 23, 24, 25, 26, 27, 28];
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <SlideShell id="slide-18" label="Slide 18: Where Standby Flyers Sit">
      <div className="sim-centered-slide">
        <div className="sim-header-row">
          <div>
            <h2 className="display-title display-title--navy" style={{ fontSize: 'var(--text-display-md)' }}>
              WHERE STANDBY FLYERS SIT (186 SEATS)
            </h2>
            <p className="sim-muted-copy">
              On a standard 186-seat plane, all 24 empty seats are middle seats (columns B and E).
            </p>
          </div>
          <button
            type="button"
            className="sim-action-btn"
            aria-pressed={activated}
            onClick={() => setActivated((v) => !v)}
          >
            {activated ? 'Reset Empty Seats' : 'Activate AeroFill'}
          </button>
        </div>

        <div className="cabin-sim-grid">
          <div className="cabin-kpis">
            <div className="cabin-kpi">
              <strong>162 (87%)</strong>
              <span>Regular Paid Tickets</span>
            </div>
            <div className="cabin-kpi">
              <strong>{activated ? '0 Empty' : '24 (13%)'}</strong>
              <span>Empty Middle Seats (B &amp; E)</span>
            </div>
            <div className="cabin-kpi cabin-kpi--blue">
              <strong>{activated ? '+₹31,450' : '₹0'}</strong>
              <span>Extra Profit Per Flight</span>
            </div>
          </div>

          <div className="cabin-map" role="region" aria-label="A320neo rear cabin seat map">
            <div className="cabin-map__header">
              <span>AIRBUS A320NEO · COLUMNS A B C | D E F</span>
            </div>
            <div className="cabin-map__rows">
              {rows.map((r, rIdx) => (
                <div key={r} className="cabin-row">
                  <span className="cabin-row__num">R{r}</span>
                  {cols.map((c) => {
                    const isMiddle = c === 'B' || c === 'E';
                    const isMedical =
                      (r === 22 && c === 'B') || (r === 24 && c === 'E') || (r === 27 && c === 'B');
                    return (
                      <motion.span
                        key={c}
                        className={`cabin-seat ${
                          !isMiddle
                            ? 'cabin-seat--paid'
                            : !activated
                              ? 'cabin-seat--empty'
                              : isMedical
                                ? 'cabin-seat--medical'
                                : 'cabin-seat--standby'
                        }`}
                        animate={{ scale: activated && isMiddle ? [0.85, 1.05, 1] : 1 }}
                        transition={{ duration: 0.28, delay: activated ? rIdx * 0.035 : 0 }}
                        title={
                          !isMiddle
                            ? `Seat ${r}${c} — Full Fare`
                            : isMedical
                              ? `Seat ${r}${c} — Medical Tier (₹3,200)`
                              : `Seat ${r}${c} — AeroFill Standby (₹3,200)`
                        }
                      >
                        {c}
                      </motion.span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide19AirlineMath() {
  const [fare, setFare] = useState(3200);
  const variableCosts = 1450; // fuel + airport/CISF
  const techFee = Math.round(fare * 0.12);
  const netPerSeat = fare - techFee - variableCosts;
  const clearedSeats = 17;
  const legProfit = clearedSeats * netPerSeat;
  const annualClusterCr = ((legProfit * 40 * 365) / 1e7).toFixed(1);

  const bars = [
    { label: 'Airline Net Profit', val: netPerSeat, pct: Math.round((netPerSeat / fare) * 100), color: 'var(--color-primary)' },
    { label: 'Extra Jet Fuel Burn', val: 820, pct: Math.round((820 / fare) * 100), color: 'var(--color-navy)' },
    { label: 'Airport & CISF Fees', val: 630, pct: Math.round((630 / fare) * 100), color: 'var(--color-orange)' },
    { label: 'Platform Tech Fee (12%)', val: techFee, pct: 12, color: 'var(--color-surface-bar)' },
  ];

  return (
    <SlideShell id="slide-19" label="Slide 19: How the Airline Math Works">
      <div className="sim-centered-slide">
        <h2 className="display-title" style={{ fontSize: 'var(--text-display-md)' }}>
          HOW THE AIRLINE MATH WORKS
        </h2>
        <p className="sim-muted-copy">
          Adjust the standby fare to see how profit per seat and annual route-cluster ROI respond.
        </p>

        <div className="yield-grid">
          <div className="yield-bars">
            <label className="yield-slider-label" htmlFor="fare-slider">
              Standby Ticket Price: <strong>₹{fare.toLocaleString('en-IN')}</strong>
            </label>
            <input
              id="fare-slider"
              type="range"
              min={2500}
              max={5000}
              step={100}
              value={fare}
              onChange={(e) => setFare(Number(e.target.value))}
              className="yield-slider"
            />
            {bars.map((b) => (
              <div key={b.label} className="yield-bar-row">
                <div className="yield-bar-row__meta">
                  <span>{b.label}</span>
                  <strong>
                    ₹{b.val.toLocaleString('en-IN')} ({b.pct}%)
                  </strong>
                </div>
                <div className="yield-bar-track">
                  <motion.div
                    className="yield-bar-fill"
                    style={{ background: b.color, transformOrigin: 'left' }}
                    animate={{ scaleX: Math.min(1, Math.max(0.08, b.pct / 60)) }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="yield-navy-card">
            <span className="yield-navy-card__kicker">ESTIMATED AIRLINE PROFIT</span>
            <strong className="yield-navy-card__big">+₹{legProfit.toLocaleString('en-IN')} / LEG</strong>
            <p>If 17 of 24 empty seats are filled 3 hours before takeoff</p>
            <div className="yield-navy-card__roi">
              <strong>₹{annualClusterCr} CR / YEAR</strong>
              <span>Across 40 daily flights</span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide21Balance() {
  const [standbyLoaded, setStandbyLoaded] = useState(true);

  return (
    <SlideShell id="slide-21" label="Slide 21: Aircraft Balance & Trim Drag">
      <div className="sim-centered-slide">
        <div className="sim-header-row">
          <div>
            <h2 className="display-title display-title--navy" style={{ fontSize: 'var(--text-display-md)' }}>
              AIRCRAFT BALANCE &amp; TRIM DRAG
            </h2>
            <p className="sim-muted-copy">
              Rear middle-seat standby passengers shift the Center of Gravity aft, reducing tail
              downforce and trim drag.
            </p>
          </div>
          <button
            type="button"
            className="sim-action-btn"
            aria-pressed={standbyLoaded}
            onClick={() => setStandbyLoaded((v) => !v)}
          >
            {standbyLoaded ? 'Show Empty Rear Cabin' : 'Load Standby Passengers'}
          </button>
        </div>

        <div className="cg-panel">
          <div className="cg-metrics">
            <div className="cg-metric">
              <span>Center of Gravity</span>
              <strong>{standbyLoaded ? '28.4% MAC' : '25.1% MAC'}</strong>
            </div>
            <div className="cg-metric cg-metric--blue">
              <span>Trim Drag Impact</span>
              <strong>{standbyLoaded ? '−0.8% Drag' : 'Baseline (0.0%)'}</strong>
            </div>
          </div>

          <div className="cg-track-wrap" role="region" aria-label="Center of gravity MAC scale">
            <div className="cg-scale-labels">
              <span>20% MAC (Forward)</span>
              <span>28.4% MAC (Optimal Aft)</span>
              <span>34% MAC (Aft Limit)</span>
            </div>
            <div className="cg-track">
              <div className="cg-safe-zone" aria-hidden="true" />
              <motion.div
                className="cg-marker"
                animate={{ left: standbyLoaded ? '60%' : '36%' }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              >
                <span className="cg-marker__dot" />
                <span className="cg-marker__tag">
                  {standbyLoaded ? '28.4% MAC' : '25.1% MAC'}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function Slide23ThankYou() {
  return (
    <SlideShell id="slide-23" label="Slide 23: Thank You & Links" variant="primary">
      <div className="thankyou-slide">
        <div className="thankyou-slide__left">
          <span className="thankyou-slide__kicker">AEROFILL · UX SYSTEMS CASE STUDY</span>
          <motion.h2
            className="display-title display-title--white"
            style={{ fontSize: 'var(--text-hero)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            THANK YOU
          </motion.h2>
          <p className="thankyou-slide__sub">
            Open to UX Design, Product Systems &amp; Aviation Research collaborations.
          </p>
          <div className="thankyou-actions">
            <motion.a
              href="https://dt019107.github.io/deepak-portfolio-website/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill contact-pill--white"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span aria-hidden="true">🌐</span>
              <span>Portfolio ↗</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/deepak-tiwari2205/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill contact-pill--navy"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="li-badge" aria-hidden="true">in</span>
              <span>LinkedIn ↗</span>
            </motion.a>
          </div>
        </div>
        <motion.div
          className="thankyou-slide__portrait"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src="/assets/about-portrait.png" alt="Deepak Tiwari" width={220} height={220} />
        </motion.div>
      </div>
    </SlideShell>
  );
}
