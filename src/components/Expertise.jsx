import { competencies, expertiseTiers } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

export default function Expertise() {
  return (
    <Section
      id="expertise"
      alt
      eyebrow="Leadership & Core Competencies"
      title="Where I add value"
      intro="Leadership range from boardroom governance down to database performance."
    >
      <div className="tiers">
        {expertiseTiers.map((t, n) => (
          <section key={t.key} className={`tier tier--${t.key} reveal`}>
            <header className="tier__head">
              <span className="tier__num">{String(n + 1).padStart(2, '0')}</span>
              <p className="tier__label">{t.label}</p>
              <h3>{t.title}</h3>
              <p className="tier__text">{t.text}</p>
            </header>
            <div className="tier__cards">
              {competencies
                .filter((c) => c.tier === t.key)
                .map((c) => (
                  <article key={c.title} className="card">
                    <div className="card__icon"><Icon name={c.icon} /></div>
                    <div>
                      <h4>{c.title}</h4>
                      <p>{c.text}</p>
                    </div>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
