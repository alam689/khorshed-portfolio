// Content tests: check data.js is consistent and the profile assistant answers sensibly.
// These run in Node without a browser.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as data from '../src/data.js';
import { answer, suggestions } from '../src/assistant.js';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));

export function runContentTests(check) {
  const { profile, initiatives, initiativeOutcomes, competencies, expertiseTiers, navLinks, certifications } = data;

  // Profile
  for (const key of ['name', 'shortName', 'title', 'currentRole', 'email', 'tagline', 'seeking']) {
    check(`Profile has ${key}`, typeof profile[key] === 'string' && profile[key].trim().length > 0);
  }
  check('Profile email looks valid', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email), profile.email);
  check('Photo file exists in public/', existsSync(publicDir + profile.photo), profile.photo);
  check('CV file exists in public/', existsSync(publicDir + profile.cvFile), profile.cvFile);

  // Links between data lists
  const outcomeKeys = new Set(initiativeOutcomes.map((o) => o.key));
  const badOutcomes = initiatives.filter((it) => !outcomeKeys.has(it.outcome)).map((it) => it.title);
  check('Every initiative has a known outcome', badOutcomes.length === 0, badOutcomes.join(', '));
  const unused = initiativeOutcomes.filter((o) => !initiatives.some((it) => it.outcome === o.key)).map((o) => o.label);
  check('Every outcome filter has an initiative', unused.length === 0, unused.join(', '));
  const noServes = initiatives.filter((it) => !it.serves || !it.why).map((it) => it.title);
  check('Every initiative says why it matters and whom it serves', noServes.length === 0, noServes.join(', '));

  const tierKeys = new Set(expertiseTiers.map((t) => t.key));
  const badTiers = competencies.filter((c) => !tierKeys.has(c.tier)).map((c) => c.title);
  check('Every competency belongs to a known tier', badTiers.length === 0, badTiers.join(', '));

  const navIds = navLinks.map((l) => l.href ?? l.id);
  check('Menu has no duplicate links', new Set(navIds).size === navIds.length, navIds.join(', '));

  const years = certifications.map((c) => parseInt(String(c.year).match(/\d{4}/g)?.pop(), 10));
  const sorted = years.every((y, i) => i === 0 || y <= years[i - 1]);
  check('Certifications are listed newest first', sorted, years.join(', '));

  // Profile assistant
  for (const q of suggestions) {
    const a = answer(q);
    check(`Assistant answers suggestion "${q}"`, !a.fallback && a.text.length > 20);
  }
  const expected = [
    ['What ERP experience do you have?', /ERP/i],
    ['Where is he based?', /Dhaka/],
    ['Can I download the CV?', /CV/],
    ['oracle certified?', /Oracle/],
    ['Do you have AI experience?', /AI/],
    ['How can I contact you?', new RegExp(profile.email.replace(/[.]/g, '\\.'))],
  ];
  for (const [q, re] of expected) {
    const a = answer(q);
    check(`Assistant answers "${q}"`, !a.fallback && re.test(a.text), a.text.slice(0, 70));
  }
  check('Assistant admits when it has no answer', answer('What is the weather?').fallback === true);
  const pronouns = suggestions.map((q) => answer(q).text).filter((t) => /\b(he|him|his)\b/i.test(t));
  check('Assistant answers avoid he/him pronouns', pronouns.length === 0, pronouns.map((t) => t.slice(0, 60)).join(' | '));
}
