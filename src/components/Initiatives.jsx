import { useState } from 'react';
import { initiatives, initiativeOutcomes } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

const outcomeLabel = Object.fromEntries(initiativeOutcomes.map((o) => [o.key, o.label]));

export default function Initiatives() {
  const [active, setActive] = useState(null);
  const toggle = (key) => setActive((cur) => (cur === key ? null : key));

  return (
    <Section
      id="initiatives"
      alt
      eyebrow="Key Initiatives"
      title="Transformation in practice"
      intro="Selected programs led as Head of IT at Premier Cement Mills Limited, organized by the business outcome each one delivers."
    >
      <div className="outcomes reveal" role="group" aria-label="Filter initiatives by business outcome">
        {initiativeOutcomes.map((o) => {
          const count = initiatives.filter((it) => it.outcome === o.key).length;
          return (
            <button
              key={o.key}
              type="button"
              className={`outcome${active === o.key ? ' outcome--on' : ''}`}
              aria-pressed={active === o.key}
              onClick={() => toggle(o.key)}
            >
              <span className="outcome__icon"><Icon name={o.icon} size={18} /></span>
              <span className="outcome__body">
                <span className="outcome__label">{o.label}</span>
                <span className="outcome__text">{o.text}</span>
              </span>
              <span className="outcome__count">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="outcomes__hint" aria-live="polite">
        {active ? (
          <>
            Showing <strong>{outcomeLabel[active]}</strong> ·{' '}
            <button type="button" className="outcomes__reset" onClick={() => setActive(null)}>Show all</button>
          </>
        ) : (
          'Select an outcome to focus the initiatives that deliver it.'
        )}
      </p>

      <div className="initiatives">
        {initiatives.map((it, i) => {
          const dim = active && it.outcome !== active;
          return (
            <div key={it.title} className="initiative-wrap reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <article
                className={`initiative${dim ? ' initiative--dim' : ''}${active && !dim ? ' initiative--match' : ''}`}
                aria-hidden={dim || undefined}
              >
                <span className="initiative__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="initiative__top">
                  <span className="initiative__icon"><Icon name={it.icon} size={20} /></span>
                  <span className="initiative__outcome">{outcomeLabel[it.outcome]}</span>
                </div>
                <p className="initiative__kicker">{it.kicker}</p>
                <h3>{it.title}</h3>
                <p className="initiative__text">{it.text}</p>
                <div className="initiative__why">
                  <span>Why it matters</span>
                  <p>{it.why}</p>
                </div>
                <p className="initiative__serves">
                  <Icon name="users" size={15} /> <span>Serves: {it.serves}</span>
                </p>
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
