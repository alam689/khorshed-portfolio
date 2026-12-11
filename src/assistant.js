// Answer engine for the floating profile assistant. It runs entirely in the browser:
// each topic has keywords and builds its answer from data.js, so answers stay in step
// with the rest of the site. No external AI service is used.
import {
  profile, leadershipValue, experience, initiatives, skills, education, certifications, languages,
} from './data.js';

const current = experience[0];
const list = (items) => items.map((s) => `• ${s}`).join('\n');

const topics = [
  {
    keywords: ['who', 'about', 'summary', 'introduce', 'yourself', 'profile', 'background', 'overview'],
    generic: true,
    answer: () => profile.summary[0],
    action: { label: 'Read the full profile', href: '#about' },
  },
  {
    keywords: ['cio', 'cto', 'cbpo', 'cxo', 'executive', 'leadership', 'leader', 'hire', 'why', 'value', 'fit', 'bring', 'strength', 'strengths', 'suitable'],
    answer: () =>
      `${profile.shortName} brings CXO-level IT leadership, built over 17+ years from ERP engineering to running the IT function of a multi-business group:\n` +
      list(leadershipValue),
    action: { label: 'See key initiatives', href: '#initiatives' },
  },
  {
    keywords: ['current', 'now', 'premier', 'cement', 'head', 'today', 'present'],
    answer: () =>
      `${current.role} at ${current.company} since ${current.period.split(' – ')[0]}, accountable for IT strategy, governance, business systems, infrastructure and information security across the company and its sister concerns.\n\nScope: ${current.scope.join(' · ')}.\nFocus areas: ${current.groups.map((g) => g.title).join(', ')}.`,
    action: { label: 'See the role in detail', href: '#experience' },
  },
  {
    keywords: ['experience', 'career', 'jobs', 'work', 'history', 'worked', 'companies', 'years', 'employment'],
    generic: true,
    answer: () =>
      `17+ years in enterprise technology:\n` +
      list(experience.map((j) => `${j.role}, ${j.company} (${j.period})`)),
    action: { label: 'Open Experience', href: '#experience' },
  },
  {
    keywords: ['governance', 'board', 'policy', 'policies', 'steering', 'committee', 'compliance', 'audit'],
    answer: () => initiatives.find((i) => i.kicker === 'Governance').text + ' ' + initiatives.find((i) => i.kicker === 'Governance').why,
  },
  {
    keywords: ['security', 'cyber', 'firewall', 'waf', 'siem', 'risk'],
    answer: () => {
      const s = initiatives.find((i) => i.kicker === 'Cyber risk');
      return `${s.text} ${s.why}`;
    },
  },
  {
    keywords: ['ai', 'artificial', 'intelligence', 'analytics', 'predictive', 'forecast', 'forecasting', 'anomaly', 'insights', 'bi'],
    answer: () => {
      const a = initiatives.find((i) => i.kicker === 'AI & analytics');
      return `${a.text} ${a.why}`;
    },
    action: { label: 'Open Initiatives', href: '#initiatives' },
  },
  {
    keywords: ['erp', 'sap', 'finance', 'procurement', 'inventory', 'production', 'modules', 'system'],
    answer: () =>
      `${profile.shortName} owns the ERP end to end across finance, procurement, inventory, production, sales and distribution, for Premier Cement and sister concerns Delta LPG, Delta Agro Food Industries and Rupsha Edible Oil. Earlier, ${profile.shortName} built ERP products and implemented them for clients including Meghna Group, Concord Group, RAK Ceramics and Ibn Sina Pharmaceuticals.`,
  },
  {
    keywords: ['process', 'bpr', 're-engineering', 'reengineering', 'o2c', 'p2p', 'order', 'cash', 'procure', 'pay', 'automation', 'workflow', 'change'],
    answer: () => {
      const p = initiatives.find((i) => i.kicker === 'Business process');
      return `${p.text} ${p.why} The approach: redesign the process first, then automate it.`;
    },
  },
  {
    keywords: ['initiative', 'initiatives', 'project', 'projects', 'achievement', 'achievements', 'delivered', 'results', 'impact'],
    answer: () => `Key initiatives:\n` + list(initiatives.map((i) => `${i.title}: ${i.why}`)),
    action: { label: 'Open Initiatives', href: '#initiatives' },
  },
  {
    keywords: ['skills', 'skill', 'technology', 'technologies', 'tech', 'stack', 'tools', 'python', 'django', 'database', 'sql', 'programming', 'react', 'node'],
    answer: () => list(skills.map((s) => `${s.group}: ${s.items.join(', ')}`)),
    action: { label: 'Open Skills', href: '#skills' },
  },
  {
    keywords: ['certification', 'certifications', 'certified', 'oracle', 'ocp', 'oca', 'certificate', 'training', 'pmp', 'project management'],
    answer: () => list(certifications.map((c) => `${c.name}, ${c.issuer} (${c.year})`)),
    action: { label: 'Open Education', href: '#education' },
  },
  {
    keywords: ['education', 'degree', 'university', 'study', 'studied', 'masters', 'master', 'bsc', 'qualification', 'qualifications'],
    answer: () => list(education.slice(0, 3).map((e) => `${e.degree}, ${e.school} (${e.year})`)),
    action: { label: 'Open Education', href: '#education' },
  },
  {
    keywords: ['contact', 'email', 'phone', 'call', 'reach', 'hire', 'interview', 'connect', 'linkedin', 'talk', 'meet', 'touch'],
    answer: () => `Email: ${profile.email}\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedin}`,
    action: { label: 'Send a message', href: '#contact' },
  },
  {
    keywords: ['cv', 'resume', 'résumé', 'download'],
    answer: () => 'You can download the full CV here.',
    action: { label: 'Download CV', href: profile.cvFile, download: true },
  },
  {
    keywords: ['where', 'location', 'based', 'live', 'located', 'country', 'city', 'relocate'],
    answer: () => `Based in ${profile.location}.`,
  },
  {
    keywords: ['language', 'languages', 'english', 'bangla', 'bengali', 'speak'],
    answer: () => list(languages.map((l) => `${l.name}: ${l.level}`)),
  },
];

export const suggestions = [
  'Why hire Khorshed for IT leadership?',
  'What is the current role?',
  'Key initiatives',
  'Certifications',
  'How can I get in touch?',
];

export const greeting =
  `Hi! I can answer questions about ${profile.shortName}'s experience, leadership, skills and certifications. Try one of these:`;

function tokens(text) {
  return text.toLowerCase().replace(/[^a-z0-9\-é\s]/g, ' ').split(/\s+/).filter(Boolean);
}

// Pick the topic whose keywords best match the question.
export function answer(question) {
  const words = tokens(question);
  const joined = ` ${words.join(' ')} `;
  let best = null;
  let bestScore = 0;
  topics.forEach((t) => {
    let score = 0;
    for (const k of t.keywords) {
      if (k.includes(' ') ? joined.includes(` ${k} `) : words.includes(k)) score += 1;
    }
    // Broad topics (overview, job list) lose ties to specific ones; otherwise earlier topics win.
    if (score > 0 && t.generic) score -= 0.5;
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  });
  if (!best) {
    return {
      text: `I don't have an answer to that one. I can tell you about experience, IT leadership value, initiatives, skills, certifications, education or how to get in touch. For anything else, please email ${profile.email}.`,
      action: { label: 'Send a message', href: '#contact' },
      fallback: true,
    };
  }
  return { text: best.answer(), action: best.action };
}
