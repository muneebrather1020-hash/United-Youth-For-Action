import type { FocusAreaDefinition } from '../types';

export const FOCUS_AREAS: FocusAreaDefinition[] = [
  {
    id: 'climate-action',
    number: '01',
    title: 'Climate Action',
    shortDescription:
      'Advancing science-based climate literacy, local adaptation frameworks, and nature-based resilience strategies shaped by young people.',
    objectives: [
      'Translate global climate assessments into practical local adaptation briefs.',
      'Document community-led watershed, canopy, and urban cooling initiatives.',
      'Strengthen youth participation in municipal and regional climate planning.',
    ],
    sdgNumbers: [7, 13, 14, 15],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 7, 13, 14, 15',
  },
  {
    id: 'poverty-reduction',
    number: '02',
    title: 'Poverty Reduction',
    shortDescription:
      'Examining equitable livelihood pathways, social protection literacy, and community resilience strategies that leave no one behind.',
    objectives: [
      'Highlight barriers affecting youth economic security and skills access.',
      'Research inclusive social protection and cooperative livelihood frameworks.',
      'Promote dignity-first, participatory approaches to community development.',
    ],
    sdgNumbers: [1, 2, 8, 10],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 1, 2, 8, 10',
  },
  {
    id: 'youth-advocacy',
    number: '03',
    title: 'Youth Advocacy',
    shortDescription:
      'Equipping emerging voices with structured policy literacy, respectful civic dialogue skills, and credible evidence for public consultations.',
    objectives: [
      'Prepare accessible youth policy memos for local and international forums.',
      'Build inclusive representation across underrepresented regions and campuses.',
      'Foster constructive, non-partisan dialogue with institutions and leaders.',
    ],
    sdgNumbers: [5, 10, 16, 17],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 5, 10, 16, 17',
  },
  {
    id: 'sustainable-development-research',
    number: '04',
    title: 'Sustainable Development Research',
    shortDescription:
      'Supporting rigorous, open-access inquiry, literature syntheses, policy briefs, and field methodology guides led by young scholars.',
    objectives: [
      'Publish transparent, peer-reviewed youth working papers and policy briefs.',
      'Maintain an openly searchable library spanning all 17 UN SDGs.',
      'Encourage reproducible methods, honest limitations, and clear citations.',
    ],
    sdgNumbers: [4, 9, 13, 17],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 4, 9, 13, 17',
  },
  {
    id: 'education-and-awareness',
    number: '05',
    title: 'Education and Awareness',
    shortDescription:
      'Creating plain-language learning resources, workshops, and reading groups that turn complex sustainability challenges into informed action.',
    objectives: [
      'Design open curriculum modules for schools, universities, and youth clubs.',
      'Host thematic webinars and public explainers on priority SDG topics.',
      'Support critical media and climate-science literacy among young learners.',
    ],
    sdgNumbers: [3, 4, 5, 12],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 3, 4, 5, 12',
  },
  {
    id: 'community-based-projects',
    number: '06',
    title: 'Community-Based Projects',
    shortDescription:
      'Designing locally rooted, measurable pilot frameworks that pair ecological stewardship with neighborhood needs and transparent reporting.',
    objectives: [
      'Co-design practical small-scale projects alongside local residents.',
      'Embed clear baseline tracking and honest post-project reflection.',
      'Publish adaptable project blueprints for replication in other regions.',
    ],
    sdgNumbers: [2, 6, 11, 15],
    leadMetricLabel: 'Core SDGs',
    leadMetricNote: 'Goals 2, 6, 11, 15',
  },
];
