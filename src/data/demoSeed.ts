import type { NewsItem, ProjectItem, PublicationItem, SiteSettings } from '../types';
import { MEDIA } from '../constants/media';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  orgName: 'United Youth For Action',
  orgShortMark: 'UYFA',
  heroHeadline: 'Young Voices. Sustainable Futures.',
  heroSubheading:
    'Empowering young people to research, advocate and take meaningful action towards a more sustainable, equitable and climate-resilient world.',
  missionStatement:
    'Empowering young people to research, advocate and take meaningful action towards a more sustainable, equitable and climate-resilient world.',
  visionStatement:
    'A world where young people actively participate in shaping sustainable policies, innovative solutions and inclusive communities.',
  contactEmail: 'contact@example.org',
  headquartersNote: 'Local, National & International Youth-Led Initiative (Demonstration Instance)',
  socialLinkedIn: 'https://linkedin.com',
  socialX: 'https://x.com',
  socialInstagram: 'https://instagram.com',
  socialYouTube: 'https://youtube.com',
  demoNoticeText:
    'Demonstration notice: Projects, publications, and updates displayed prior to live publishing are clearly labeled sample entries illustrating how this platform operates.',
};

export const DEMO_PROJECTS: ProjectItem[] = [
  {
    id: 'demo-watershed-restoration',
    title: 'Highland Watershed Restoration Blueprint',
    summary:
      'A demonstration framework for youth-led native sapling planting, erosion-control terracing, and two-year survival monitoring along vulnerable river basins.',
    description:
      'Note: This entry is demonstration data illustrating the organization project structure, not a completed field achievement.\n\nThis pilot framework outlines how local youth chapters can collaborate with forestry extension advisors and land stewards to stabilize degraded slopes using native tree species. Key components include baseline soil-moisture notes, seasonal volunteer planting schedules, biodegradable erosion matting, and quarterly survival audits published openly to guide future cohorts.\n\nDesigned for replication in temperate and highland watersheds, the blueprint emphasizes ecological suitability and long-term maintenance over one-day tree-planting counts.',
    sdgNumbers: [13, 15, 6],
    location: 'Sample Region · Highland Basin',
    status: 'Pilot Framework',
    focusArea: 'Climate Action',
    imageUrl: MEDIA.reforestation,
    isDemo: true,
  },
  {
    id: 'demo-community-solar-lab',
    title: 'Rural School Solar Literacy & Microgrid Study',
    summary:
      'A proposed concept pairing community clean-energy feasibility studies with hands-on renewable electricity workshops for secondary students.',
    description:
      'Note: This entry is demonstration data representing a proposed project concept, not an installed system or active partnership.\n\nThis concept pairs engineering student volunteers with community facilities to document roof orientation, daytime load profiles, battery safety requirements, and long-term maintenance budgets before seeking capital funding. Accompanying open-access curriculum guides introduce young learners to clean energy fundamentals and equitable energy access.',
    sdgNumbers: [7, 4, 13],
    location: 'Sample Region · Rural District',
    status: 'Proposed Concept',
    focusArea: 'Education and Awareness',
    imageUrl: MEDIA.solar,
    isDemo: true,
  },
  {
    id: 'demo-river-monitoring-network',
    title: 'Citizen River Water Quality Monitoring Protocol',
    summary:
      'An active demonstration protocol enabling student teams to record baseline turbidity, pH, and riparian habitat observations across local streams.',
    description:
      'Note: This entry is demonstration data showing how field initiatives are documented.\n\nHealthy freshwater ecosystems require consistent, transparent baseline observation. This standardized open protocol walks volunteer teams through safe riverbank sampling, duplicate verification checks, photo-point vegetation surveys, and plain-language reporting for municipal stakeholders and neighborhood residents.\n\nAll template spreadsheets emphasize honest data limitations and distinguish educational screening from certified laboratory testing.',
    sdgNumbers: [6, 14, 15],
    location: 'Sample Region · River Valley',
    status: 'Active Demonstration',
    focusArea: 'Sustainable Development Research',
    imageUrl: MEDIA.cleanWater,
    isDemo: true,
  },
  {
    id: 'demo-urban-agroecology-garden',
    title: 'Civic Rooftop & Courtyard Agroecology Guide',
    summary:
      'A demonstration design model integrating raised-bed food production, pollinator strips, and rainwater harvesting inside dense urban neighborhoods.',
    description:
      'Note: This entry is demonstration data for illustrative purposes.\n\nDeveloped as an adaptable urban sustainability guide, this model documents how unused courtyard plots can support seasonal vegetables, native pollinator habitat, and closed-loop rainwater barrels. It includes governance guidelines for shared maintenance rosters, equitable harvest distribution, and accessible gardening layouts.',
    sdgNumbers: [2, 11, 12],
    location: 'Sample City · Urban District',
    status: 'Pilot Framework',
    focusArea: 'Community-Based Projects',
    imageUrl: MEDIA.urbanGarden,
    isDemo: true,
  },
  {
    id: 'demo-youth-livelihoods-atlas',
    title: 'Equitable Green Livelihoods Mapping Study',
    summary:
      'A structured research template documenting local barriers and entry pathways for young workers entering circular economy and resilience trades.',
    description:
      'Note: This entry is demonstration data, not published empirical findings.\n\nThis comparative study framework equips youth researchers to survey training availability, fair wage benchmarks, mentorship access, and gender inclusion across local green sectors including building retrofit, repair services, and sustainable agriculture.',
    sdgNumbers: [1, 8, 10],
    location: 'Multi-Region · Desk Framework',
    status: 'Completed Study',
    focusArea: 'Poverty Reduction',
    isDemo: true,
  },
  {
    id: 'demo-civic-climate-charter',
    title: 'Youth Municipal Climate Consultation Toolkit',
    summary:
      'An open advocacy template helping local youth groups prepare structured, evidence-backed policy recommendations for city planning hearings.',
    description:
      'Note: This entry is demonstration data illustrating youth advocacy programming.\n\nThe toolkit provides meeting agendas, stakeholder mapping worksheets, concise two-page memo templates, and post-consultation follow-up checklists designed to make intergenerational civic engagement constructive, credible, and accessible.',
    sdgNumbers: [16, 17, 13],
    location: 'Global · Open Digital Toolkit',
    status: 'Active Demonstration',
    focusArea: 'Youth Advocacy',
    isDemo: true,
  },
];

export const DEMO_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'demo-pub-climate-adaptation-brief',
    title: 'Integrating Youth Observation into Local Climate Adaptation Plans',
    category: 'Policy Brief',
    authors: 'Editorial Demonstration Team (Sample Author)',
    abstract:
      'Demonstration entry: An illustrative policy brief exploring how municipal planning offices can incorporate structured youth vulnerability mapping alongside formal hydrological and meteorological assessments.',
    body: 'Demonstration Notice: This publication is sample placeholder text illustrating the structure and editorial format of the Research Library. It does not represent real empirical findings or a completed organization study.\n\n1. Purpose and Framing\nMunicipal adaptation planning often focuses on macro-level infrastructure while missing neighborhood-scale heat corridors, informal transit stops, and pedestrian flood bottlenecks. Structured youth observation offers a low-cost complement when paired with rigorous quality-control checklists.\n\n2. Methodological Safeguards\nTo maintain credibility with public agencies, youth contributions should rely on standardized geotagged forms, clear sampling dates, transparent limitations, and peer verification before submission.\n\n3. Recommended Consultation Steps\nPublic bodies can establish annual consultation windows, publish accessible plain-language drafts ahead of hearings, and document how submitted community evidence shaped final prioritization.',
    sdgNumbers: [13, 11, 16],
    publishedDate: 'March 2026',
    readTimeMinutes: 6,
    imageUrl: MEDIA.hero,
    isDemo: true,
  },
  {
    id: 'demo-pub-urban-rainwater-study',
    title: 'Small-Scale Rainwater Harvesting in Urban Community Gardens',
    category: 'Climate Research',
    authors: 'Sustainable Cities Working Template (Sample)',
    abstract:
      'Demonstration entry: A framework review outlining cistern sizing considerations, mosquito-safe screening, and dry-season irrigation budgeting for neighborhood food plots.',
    body: 'Demonstration Notice: This article is sample demonstration content created to showcase the research library reader interface.\n\nOverview\nUrban food gardens reduce local heat stress and strengthen social cohesion while introducing supplemental seasonal watering demands. Simple roof-fed barrel systems offset peak potable water usage during spring and early summer.\n\nDesign Considerations\nEffective layouts prioritize first-flush diverters, dark UV-resistant storage tanks to suppress algae growth, fine mesh overflow screens, and accessible spigots placed above watering-can clearance.\n\nMaintenance Routine\nSeasonal inspection logs—clearing gutters, verifying screen integrity, and winterizing valves—determine multi-year reliability far more than initial installation complexity.',
    sdgNumbers: [6, 11, 2],
    publishedDate: 'February 2026',
    readTimeMinutes: 8,
    imageUrl: MEDIA.urbanGarden,
    isDemo: true,
  },
  {
    id: 'demo-pub-annual-framework-report',
    title: 'Designing Transparent Youth-Led Sustainability Programs: A Guide',
    category: 'Sustainability Report',
    authors: 'Governance & Methods Draft (Sample)',
    abstract:
      'Demonstration entry: A sample annual report template detailing honest impact reporting, financial stewardship basics, and ethical partnership criteria for new youth initiatives.',
    body: 'Demonstration Notice: This document is a demonstration template and contains no real organizational metrics or financial figures.\n\nAccountability Principles\nEmerging youth-led organizations build long-term trust by distinguishing planned targets from verified outcomes, publishing clear methodologies, and acknowledging setbacks openly.\n\nRecommended Reporting Sections\nEach annual summary should document stated objectives, resources mobilized, verified outputs with exact timeframes, participant feedback summaries, and lessons carried into the following planning cycle.',
    sdgNumbers: [16, 17, 4],
    publishedDate: 'January 2026',
    readTimeMinutes: 10,
    isDemo: true,
  },
  {
    id: 'demo-pub-poverty-resilience-study',
    title: 'Climate Shocks and Household Resilience: A Youth Literature Synthesis',
    category: 'Development Study',
    authors: 'Social Equity Reading Group (Sample)',
    abstract:
      'Demonstration entry: An illustrative synthesis template examining how access to clean energy, savings cooperatives, and transparent early-warning alerts shapes household recovery.',
    body: 'Demonstration Notice: Sample literature review structure only; no original datasets or real findings are claimed.\n\nScope\nThis synthesis template brings together secondary frameworks connecting SDG 1 (No Poverty) and SDG 13 (Climate Action). It examines how compounding weather disruptions disproportionately affect informal livelihoods and renters.\n\nKey Research Questions\nFuture cohorts using this template can evaluate local early-warning reach, cooling-center accessibility, and barriers to micro-insurance or emergency community relief funds.',
    sdgNumbers: [1, 10, 13],
    publishedDate: 'December 2025',
    readTimeMinutes: 9,
    isDemo: true,
  },
  {
    id: 'demo-pub-clean-water-article',
    title: 'Community Water Literacy: Standards for Citizen Monitoring',
    category: 'Research Article',
    authors: 'Watershed Education Collective (Sample)',
    abstract:
      'Demonstration entry: A practical overview of calibration checklists, safety protocols, and honest data-communication standards for student river monitoring groups.',
    body: 'Demonstration Notice: Sample demonstration entry illustrating Research Article formatting.\n\nCitizen science plays an essential educational and civic role when teams clearly distinguish screening indicators from regulatory compliance testing. Consistent labeling, duplicate samples, calibrated meters, and transparent metadata ensure observations remain useful for watershed educators.',
    sdgNumbers: [6, 14, 15],
    publishedDate: 'November 2025',
    readTimeMinutes: 7,
    imageUrl: MEDIA.cleanWater,
    isDemo: true,
  },
  {
    id: 'demo-pub-youth-perspective-essay',
    title: 'From Symbolic Seats to Substantive Evidence in Youth Climate Dialogue',
    category: 'Youth Perspective',
    authors: 'Youth Editorial Contributor (Sample)',
    abstract:
      'Demonstration entry: A reflective commentary on how preparation, technical literacy, and cross-generational listening strengthen young advocates in public forums.',
    body: 'Demonstration Notice: Sample essay demonstrating the Youth Perspective publication category.\n\nMeaningful participation is built long before a microphone opens. When young delegates arrive with grounded community listening notes, clearly framed questions, and realistic implementation trade-offs, consultations shift from brief statements to lasting collaborative work.',
    sdgNumbers: [16, 17, 13],
    publishedDate: 'October 2025',
    readTimeMinutes: 5,
    imageUrl: MEDIA.about,
    isDemo: true,
  },
];

export const DEMO_NEWS: NewsItem[] = [
  {
    id: 'demo-news-launch-notice',
    title: 'Welcome to United Youth For Action (UYFA) (Demonstration Post)',
    category: 'Announcement',
    excerpt:
      'This demonstration announcement illustrates how UYFA milestones, calls for participation, and governance updates appear to visitors.',
    body: 'Demonstration Notice: This is sample content illustrating the News & Updates section.\n\nUnited Youth For Action (UYFA) connects young changemakers, researchers, advocates, and volunteers to create meaningful social and environmental impact across local, national, and international levels.\n\nAdministrators can replace or archive all demonstration entries at any time through the protected admin dashboard.',
    publishedDate: 'March 18, 2026',
    location: 'Local, National & International',
    isDemo: true,
  },
  {
    id: 'demo-news-research-roundtable',
    title: 'Sample Event: Open Methods Workshop on Writing Policy Briefs',
    category: 'Event',
    excerpt:
      'An illustrative workshop listing showing how upcoming virtual seminars, reading groups, and community forums can be announced.',
    body: 'Demonstration Notice: Placeholder event entry for design illustration; no live registration is scheduled.\n\nProposed Agenda:\n- Structuring concise evidence-based policy memos\n- Citing primary data and acknowledging methodological limits\n- Peer review and plain-language editing practice',
    publishedDate: 'April 12, 2026',
    location: 'Virtual Seminar (Sample)',
    isDemo: true,
  },
  {
    id: 'demo-news-library-update',
    title: 'Research Library Templates Added Across Six Publication Formats',
    category: 'Research Update',
    excerpt:
      'Illustrative update noting sample templates for Climate Research, Sustainability Reports, Policy Briefs, Articles, Perspectives, and Development Studies.',
    body: 'Demonstration Notice: Sample update illustrating publication announcements.\n\nThe searchable research library organizes entries by SDG alignment, publication format, and keyword so readers can quickly locate relevant briefs and open-access study templates.',
    publishedDate: 'February 24, 2026',
    location: 'Editorial Desk',
    isDemo: true,
  },
  {
    id: 'demo-news-watershed-briefing',
    title: 'Sample Activity: Community Watershed Mapping Discussion Guide',
    category: 'Community Activity',
    excerpt:
      'An example activity note demonstrating how local chapter toolkits and collaborative planning summaries are shared with members.',
    body: 'Demonstration Notice: Sample community update illustrating local activity documentation.\n\nThis downloadable-style guide outlines safety checklists, permission requirements with local landowners, and simple photo-point documentation techniques for youth groups exploring watershed stewardship.',
    publishedDate: 'January 30, 2026',
    location: 'Sample Community Chapter',
    isDemo: true,
  },
];
