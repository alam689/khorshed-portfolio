import { useState } from 'react';
import { experience } from '../data.js';
import Section from './Section.jsx';

function Job({ job, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const shown = open ? job.highlights : job.highlights.slice(0, 3);
  return (
    <article className="job reveal">
      <div className="job__marker" aria-hidden="true" />
      <div className="job__body">
        <div className="job__head">
          <div>
            <h3>{job.role}</h3>
            <p className="job__company">{job.company}</p>
          </div>
          <div className="job__when">
            <span className="pill">{job.period}</span>
            <span className="muted small">{job.location}</span>
          </div>
        </div>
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
      <div className="timeline">
        {experience.map((job, i) => (
          <Job key={job.company} job={job} defaultOpen={i === 0} />
        ))}
      </div>
    </Section>
  );
}
