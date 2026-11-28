export function BoardingPassCard() {
  return (
    <aside className="boarding-pass" aria-label="Standby Boarding Pass preview">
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
    </aside>
  );
}
