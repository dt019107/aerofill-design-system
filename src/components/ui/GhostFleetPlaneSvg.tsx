export function GhostFleetPlaneSvg() {
  return (
    <svg
      viewBox="0 0 520 260"
      className="ghost-plane-svg"
      role="img"
      aria-label="Top-down airplane diagram highlighting 6 empty orange seats along the cabin"
    >
      {/* Fuselage */}
      <path
        d="M32 130 C32 114, 78 106, 130 106 L375 106 L445 120 L485 130 L445 140 L375 154 L130 154 C78 154, 32 146, 32 130 Z"
        fill="#0B1F3A"
      />
      {/* Left Wing */}
      <path d="M195 106 L275 14 L320 14 L258 106 Z" fill="#0B1F3A" />
      {/* Right Wing */}
      <path d="M195 154 L275 246 L320 246 L258 154 Z" fill="#0B1F3A" />
      {/* Tail Stabilizers */}
      <path d="M402 114 L455 56 L478 56 L442 122 Z" fill="#0B1F3A" />
      <path d="M402 146 L455 204 L478 204 L442 138 Z" fill="#0B1F3A" />
      {/* Engines */}
      <rect x="172" y="64" width="38" height="18" rx="4" fill="#0B1F3A" />
      <rect x="172" y="178" width="38" height="18" rx="4" fill="#0B1F3A" />
      {/* Cockpit */}
      <path
        d="M52 130 C52 122, 68 118, 80 119 L80 141 C68 142, 52 138, 52 130 Z"
        fill="#1E3A5F"
      />
      {/* 6 Highlighted Empty Seats (Orange) */}
      {[176, 224, 272].map((x) => (
        <g key={x}>
          {/* Top row seat */}
          <rect x={x} y="82" width="34" height="24" rx="5" fill="#FF7B42" />
          <rect x={x + 24} y="85" width="7" height="18" rx="2" fill="#E05A24" />
          {/* Bottom row seat */}
          <rect x={x} y="154" width="34" height="24" rx="5" fill="#FF7B42" />
          <rect x={x + 24} y="157" width="7" height="18" rx="2" fill="#E05A24" />
        </g>
      ))}
    </svg>
  );
}
