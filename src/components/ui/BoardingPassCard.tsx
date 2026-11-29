import { motion } from 'motion/react';

export function BoardingPassCard() {
  return (
    <motion.aside
      className="boarding-pass"
      aria-label="Standby Boarding Pass preview"
      initial={{ opacity: 0, y: 20, rotate: -6 }}
      whileInView={{ opacity: 1, y: 0, rotate: -4 }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      tabIndex={0}
    >
      <div className="boarding-pass__row">
        <span className="boarding-pass__title">BOARDING PASS - STAND BY</span>
      </div>
      <div className="boarding-pass__row boarding-pass__route">
        <span>BLR</span>
        <span className="boarding-pass__route-sep" aria-hidden="true">-</span>
        <span>DEL</span>
      </div>
      <div className="boarding-pass__footer">
        <span className="boarding-pass__status">DOOR CLOSED</span>
        <span className="boarding-pass__seat">SEAT 24B · UNPAID</span>
      </div>
    </motion.aside>
  );
}
