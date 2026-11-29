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
      <div className="timeline-bar__rail" aria-hidden="true" />
      <ul className="timeline-bar__grid">
        {items.map((item) => (
          <li key={item.id} className="timeline-bar__node">
            <span className="timeline-bar__tick" aria-hidden="true" />
            <div
              className={`timeline-bar__card ${
                item.tone === 'blue' ? 'timeline-bar__card--blue' : 'timeline-bar__card--muted'
              }`}
            >
              <strong className="timeline-bar__primary">{item.primary}</strong>
              {item.secondary && <span className="timeline-bar__secondary">{item.secondary}</span>}
              {item.tertiary && <span className="timeline-bar__tertiary">{item.tertiary}</span>}
            </div>
            {item.logoSrc && (
              <div className="timeline-bar__logo">
                <img src={item.logoSrc} alt={item.logoAlt ?? ''} loading="lazy" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
