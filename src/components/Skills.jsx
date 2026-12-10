import { useState } from 'react';
import { skills } from '../data.js';
import Section from './Section.jsx';

export default function Skills() {
  const [filter, setFilter] = useState('All');
  const groups = ['All', ...skills.map((s) => s.group)];
  const visible = filter === 'All' ? skills : skills.filter((s) => s.group === filter);

  return (
    <Section
      id="skills"
      eyebrow="Technology & Technical Skills"
      title="A hands-on technical foundation"
      intro="Architecture-level depth that keeps strategy grounded in what technology can actually deliver."
    >
      <div className="filters reveal" role="tablist" aria-label="Filter skills">
        {groups.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={filter === g}
            className={`filter ${filter === g ? 'filter--active' : ''}`}
            onClick={() => setFilter(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="skills">
        {visible.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <div className="chips">
              {s.items.map((it) => (
                <span key={it} className="chip">{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
