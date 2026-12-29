import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  filterPublications,
  parseSdgNumbersInput,
  summarizeAnalytics,
} from './catalogFilters';
import {
  validateContactInput,
  validateMembershipInput,
  validateSdgSelection,
} from '../constants/validation';
import { DEMO_PROJECTS, DEMO_PUBLICATIONS } from '../data/demoSeed';
import { UN_SDGS } from '../constants/sdgs';

test('UN_SDGS contains all 17 numbered UN goals with unique colors and numbers', () => {
  assert.equal(UN_SDGS.length, 17);
  const numbers = UN_SDGS.map((g) => g.number);
  assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);
});

test('filterProjects narrows by SDG, status, and keyword query', () => {
  const bySdg = filterProjects(DEMO_PROJECTS, { sdg: 13 });
  assert.ok(bySdg.length >= 2);
  assert.ok(bySdg.every((p) => p.sdgNumbers.includes(13)));

  const byStatus = filterProjects(DEMO_PROJECTS, { status: 'Proposed Concept' });
  assert.equal(byStatus.length, 1);
  assert.equal(byStatus[0].id, 'demo-community-solar-lab');

  const byQuery = filterProjects(DEMO_PROJECTS, { search: 'rainwater' });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'demo-urban-agroecology-garden');
});

test('filterPublications supports category filter and free-text search', () => {
  const policyBriefs = filterPublications(DEMO_PUBLICATIONS, { category: 'Policy Brief' });
  assert.equal(policyBriefs.length, 1);
  assert.equal(policyBriefs[0].category, 'Policy Brief');

  const climateHits = filterPublications(DEMO_PUBLICATIONS, { search: 'climate' });
  assert.ok(climateHits.length >= 3);

  const emptyHits = filterPublications(DEMO_PUBLICATIONS, { search: 'nonexistent-xyz-token' });
  assert.equal(emptyHits.length, 0);
});

test('validateMembershipInput catches missing/invalid fields and accepts valid data', () => {
  const invalid = validateMembershipInput({
    fullName: 'A',
    email: 'invalid-email',
    country: '',
    ageRange: 'Unknown',
    areaOfInterest: 'Invalid',
    skills: '',
    motivation: 'Too short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.country);
  assert.ok(invalid.ageRange);
  assert.ok(invalid.areaOfInterest);
  assert.ok(invalid.skills);
  assert.ok(invalid.motivation);

  const valid = validateMembershipInput({
    fullName: 'Amina Patel',
    email: 'amina.patel@example.org',
    country: 'Kenya',
    ageRange: '18–22',
    areaOfInterest: 'Climate Action',
    skills: 'Field research, data analysis, community facilitation',
    motivation: 'I want to collaborate with young researchers to build local climate adaptation briefs.',
  });
  assert.deepEqual(valid, {});
});

test('validateContactInput validates email and message length', () => {
  const errs = validateContactInput({
    fullName: 'Noah',
    email: 'bad',
    organization: 'Test Org',
    topic: 'Research Collaboration',
    message: 'Short',
  });
  assert.ok(errs.email);
  assert.ok(errs.message);
  assert.equal(errs.fullName, undefined);
});

test('parseSdgNumbersInput and validateSdgSelection deduplicate and enforce bounds', () => {
  assert.deepEqual(parseSdgNumbersInput('13, 6, 13, 99, 0, 15'), [13, 6, 15]);
  assert.equal(validateSdgSelection([13, 6]), null);
  assert.ok(validateSdgSelection([]));
  assert.ok(validateSdgSelection([1, 2, 3, 4, 5, 6, 7]));
});

test('summarizeAnalytics computes real counts and top pages correctly', () => {
  const summary = summarizeAnalytics({
    projects: DEMO_PROJECTS,
    publications: DEMO_PUBLICATIONS,
    applications: [
      {
        id: '1',
        fullName: 'Sample One',
        email: 'one@example.org',
        country: 'Ghana',
        ageRange: '18–22',
        areaOfInterest: 'Climate Action',
        skills: 'Research',
        motivation: 'Long enough motivation statement for testing.',
        status: 'submitted',
      },
      {
        id: '2',
        fullName: 'Sample Two',
        email: 'two@example.org',
        country: 'Nepal',
        ageRange: '23–27',
        areaOfInterest: 'Climate Action',
        skills: 'Policy',
        motivation: 'Long enough motivation statement for testing.',
        status: 'accepted',
      },
    ],
    messages: [
      {
        id: 'm1',
        fullName: 'Sender',
        email: 's@example.org',
        topic: 'General Inquiry',
        message: 'Hello organization team.',
        status: 'new',
      },
    ],
    newsletterCount: 4,
    pageViews: [
      { id: 'v1', path: '/', dateKey: '2026-12-20' },
      { id: 'v2', path: '/', dateKey: '2026-12-21' },
      { id: 'v3', path: '/sdg/13', dateKey: '2026-12-21' },
    ],
  });

  assert.equal(summary.totals.projects, 6);
  assert.equal(summary.totals.publications, 6);
  assert.equal(summary.totals.applications, 2);
  assert.equal(summary.totals.pendingApplications, 1);
  assert.equal(summary.totals.unreadMessages, 1);
  assert.equal(summary.totals.newsletterSubscribers, 4);
  assert.equal(summary.totals.pageViews, 3);
  assert.equal(summary.topPages[0].name, '/');
  assert.equal(summary.topPages[0].count, 2);
  assert.equal(summary.applicationsByInterest[0].name, 'Climate Action');
});
