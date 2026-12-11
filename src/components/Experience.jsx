import { useState } from 'react';
import { careerPath, experience } from '../data.js';
import Section from './Section.jsx';
import Icon from './Icon.jsx';

function JobHead({ job }) {
  return (
    <div className="job__head">
      <div>
        {job.level && <p className="job__level">{job.level}</p>}
        <h3>{job.role}</h3>
        <p className="job__company">{job.company}</p>
      </div>
      <div className="job__when">
        <span className="pill">{job.period}</span>
        <span className="muted small">{job.location}</span>
      </div>
    </div>
  );
}

// Current role: scope bar plus achievements grouped by leadership theme.
function FeaturedJob({ job }) {
  return (
    <article className="job job--featured reveal">
      <div className="job__marker" aria-hidden="true" />
      <div className="job__body">
        <JobHead job={job} />
        <p className="job__summary">{job.summary}</p>
        <ul className="job__scope" aria-label="Scope of role">
          {job.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="job__groups">
          {job.groups.map((g) => (
            <section key={g.title} className="job__group">
              <h4>
                <span className="job__group-icon"><Icon name={g.icon} size={18} /></span>
                {g.title}
              </h4>
              <ul>
                {g.items.map((it) => (
                  <li key={it.lead}>
                    <strong>{it.lead}</strong>
                    <span>{it.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

function Job({ job }) {
  const [open, setOpen] = useState(false);
  const shown = open ? job.highlights : job.highlights.slice(0, 3);
  return (
    <article className="job reveal">
      <div className="job__marker" aria-hidden="true" />
      <div className="job__body">
        <JobHead job={job} />
        <p className="job__summary">{job.summary}</p>
        <ul className="job__list">
          {shown.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
        {job.highlights.length > 3 && (
          <button className="link-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? 'Show less' : `Show all ${job.highlights.length} highlights`}
          </button>
        )}
        <div className="tags">
          {job.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Professional Experience"
      title="17+ years, from code to the boardroom"
      intro="A progression from ERP engineering to running the IT function of a multi-business manufacturing group."
    >
      <ol className="path reveal" aria-label="Career progression">
        {careerPath.map((p) => (
          <li key={p.year} className={p.next ? 'path__step path__step--next' : 'path__step'}>
            <span className="path__year">{p.year}</span>
            <span className="path__role">{p.role}</span>
            <span className="path__org">{p.org}</span>
          </li>
        ))}
      </ol>
      <div className="timeline">
        {experience.map((job) =>
          job.featured ? <FeaturedJob key={job.company} job={job} /> : <Job key={job.company} job={job} />,
        )}
      </div>
    </Section>
  );
}
