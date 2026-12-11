import { skills, skillPillars, provenSkills } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

const proven = new Set(provenSkills);

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technology & Technical Skills"
      title="Technical depth behind the strategy"
      intro="Architecture-level depth that keeps executive decisions grounded in what technology can actually deliver."
    >
      <p className="skills__legend reveal">
        <span className="chip chip--proven">Highlighted</span> skills were used in the key initiatives at Premier Cement.
      </p>
      <div className="pillars">
        {skillPillars.map((p, i) => (
          <article key={p.title} className="pillar reveal" style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
            <header className="pillar__head">
              <span className="pillar__icon"><Icon name={p.icon} size={22} /></span>
              <div>
                <h3>{p.title}</h3>
                <p className="pillar__value">{p.value}</p>
              </div>
            </header>
            {p.groups.map((name) => {
              const group = skills.find((s) => s.group === name);
              return (
                <div key={name} className="pillar__group">
                  <p className="pillar__label">{name}</p>
                  <div className="chips">
                    {group.items.map((it) => (
                      <span key={it} className={`chip ${proven.has(it) ? 'chip--proven' : ''}`}>{it}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </article>
        ))}
      </div>
    </Section>
  );
}
