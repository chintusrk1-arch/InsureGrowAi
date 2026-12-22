export type PortalRoute =
  | 'gap-finder'
  | 'policy-explorer'
  | 'sign-in'
  | 'agent'
  | 'company-admin'
  | 'super-admin';

export type PolicyCategory = 'Life' | 'Health' | 'Business' | 'Disability' | 'Property';

export interface PolicyItem {
  id: string;
  key: string;
  name: string;
  company: string;
  category: PolicyCategory;
  dotClass: string;
  coverage: string;
  premium: number;
  duration: string;
  shortDesc: string;
  benefits: string;
  exclusions: string;
  eligibility: string;
  claims: string;
  waitingPeriod?: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  meta: string;
  gap: string;
  gapNumber: number;
  budget: string;
  budgetNumber: number;
  interest: string;
  status: 'Callback Requested' | 'New AI Lead' | 'Proposal Sent' | 'Converted' | 'Spoke — Interested' | 'Follow-Up Scheduled' | 'Left Voicemail';
  note: string;
  phone?: string;
  email?: string;
}

export interface AgentPerformance {
  id: string;
  name: string;
  licenseId: string;
  carrier: string;
  activeLeads: number;
  converted: number;
  winRate: string;
}

export interface InsurerRecord {
  id: string;
  name: string;
  policies: number;
  leads: number;
  status: 'Active' | 'Pending Review';
  adminEmail?: string;
  naicCode?: string;
  primaryLine?: string;
}

export interface ProtectionProfile {
  fullName: string;
  age: number;
  familyMembers: number;
  occupation: string;
  monthlyIncome: number;
  monthlyExpenses: number;
  existingCoverage: number;
  monthlyBudget: number;
  email: string;
  phone: string;
  consent: boolean;
  responsibilities: {
    mortgage: boolean;
    business: boolean;
    education: boolean;
    parents: boolean;
  };
  preferences: {
    life: boolean;
    health: boolean;
    business: boolean;
    disability: boolean;
    property: boolean;
  };
}

export interface AdvisorMessage {
  id: string;
  sender: 'ai' | 'user' | 'error';
  text: string;
}

export const DEFAULT_PROFILE: ProtectionProfile = {
  fullName: 'Maya Lin-Carter',
  age: 37,
  familyMembers: 3,
  occupation: 'Architecture Studio Owner',
  monthlyIncome: 7800,
  monthlyExpenses: 4400,
  existingCoverage: 250000,
  monthlyBudget: 220,
  email: 'maya@carterstudio.co',
  phone: '(415) 890-3412',
  consent: true,
  responsibilities: {
    mortgage: true,
    business: true,
    education: false,
    parents: false,
  },
  preferences: {
    life: true,
    health: true,
    business: true,
    disability: false,
    property: false,
  },
};

export function calculateGapStats(profile: ProtectionProfile) {
  let obligations = 0;
  if (profile.responsibilities.mortgage) obligations += 120000;
  if (profile.responsibilities.business) obligations += 80000;
  if (profile.responsibilities.education) obligations += 60000;
  if (profile.responsibilities.parents) obligations += 40000;

  const incomeReplacement = profile.monthlyIncome * 12 * 10;
  const need = incomeReplacement + obligations;
  const existing = Math.max(0, profile.existingCoverage);
  const gap = Math.max(0, need - existing);
  const pct = need > 0 ? Math.min(100, Math.round((existing / need) * 100)) : 100;

  const activeResponsibilities: string[] = [];
  if (profile.responsibilities.mortgage) activeResponsibilities.push('Home mortgage ($280,000 balance)');
  if (profile.responsibilities.business) activeResponsibilities.push('Business credit line & 4-person payroll');
  if (profile.responsibilities.education) activeResponsibilities.push("Children's future tuition fund");
  if (profile.responsibilities.parents) activeResponsibilities.push('Aging parent care support');

  return {
    incomeReplacement,
    obligations,
    need,
    existing,
    gap,
    pct,
    activeResponsibilities,
  };
}

export function fmtUSD(n: number): string {
  return '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
}

export const POLICIES: PolicyItem[] = [
  {
    id: 'p1',
    key: 'horizon',
    name: 'Horizon Term Life 20',
    company: 'Northstar Assurance Co.',
    category: 'Life',
    dotClass: 'bg-cat-life',
    coverage: '$900,000',
    premium: 68,
    duration: '20 Years',
    shortDesc: '20-year level term with convertible business loan rider and accelerated terminal benefit.',
    benefits: 'Death benefit, terminal illness advance, business loan rider',
    exclusions: '2-year contestability; undisclosed hazardous sports',
    eligibility: 'Ages 20–65, standard medical check',
    claims: 'Digital filing · 5-day target payout',
  },
  {
    id: 'p2',
    key: 'founders',
    name: 'Founders Shield Key-Person',
    company: 'Alder & Cedar Mutual',
    category: 'Business',
    dotClass: 'bg-cat-business',
    coverage: '$350,000',
    premium: 74,
    duration: '10 Years',
    shortDesc: 'Covers studio payroll continuity, commercial lease obligations, and key-partner replacement.',
    benefits: 'Payroll continuity, lease & credit line protection',
    exclusions: 'Pre-existing chronic illness in first 12 months',
    eligibility: 'Registered business operating 12+ months',
    claims: 'Dedicated commercial concierge',
  },
  {
    id: 'p3',
    key: 'steadypay',
    name: 'SteadyPay Own-Occupation',
    company: 'Harborline Benefits',
    category: 'Disability',
    dotClass: 'bg-cat-disability',
    coverage: '$5,000/mo',
    premium: 69,
    duration: 'To Age 65',
    shortDesc: '90-day waiting period, own-occupation definition, and partial recovery residual coverage.',
    benefits: 'Own-occupation income replacement + partial residual',
    exclusions: '90-day waiting period; undisclosed spine history',
    eligibility: 'Full-time earners ages 21–60',
    claims: 'Monthly direct deposit after 90-day wait',
    waitingPeriod: '90 days before first monthly benefit payout',
  },
  {
    id: 'p4',
    key: 'pacific',
    name: 'Pacific Crest PPO Family',
    company: 'Pacific Crest Health',
    category: 'Health',
    dotClass: 'bg-cat-health',
    coverage: '$2,000,000/yr',
    premium: 185,
    duration: 'Annual Renewable',
    shortDesc: 'Comprehensive inpatient, specialist network, preventive visits, and 24/7 telehealth care.',
    benefits: 'Hospitalization, specialist network, preventive & telehealth',
    exclusions: 'Cosmetic procedures; 30-day illness wait',
    eligibility: 'Individuals & families under 65',
    claims: 'Cashless network billing',
  },
  {
    id: 'p5',
    key: 'beacon',
    name: 'Beacon Studio & Equipment',
    company: 'Beacon Commercial',
    category: 'Property',
    dotClass: 'bg-cat-property',
    coverage: '$250,000',
    premium: 58,
    duration: '12 Months',
    shortDesc: 'All-risk studio contents, workstation hardware, fire, theft, and commercial general liability.',
    benefits: 'Office equipment, fire, theft & general liability',
    exclusions: 'Flooding without rider; intentional damage',
    eligibility: 'Small offices & design studios',
    claims: '48-hour adjuster assignment',
  },
  {
    id: 'p6',
    key: 'summit',
    name: 'Summit Whole Life Legacy',
    company: 'Summit Family Life',
    category: 'Life',
    dotClass: 'bg-cat-life',
    coverage: '$500,000',
    premium: 162,
    duration: 'Lifetime',
    shortDesc: 'Permanent lifelong death benefit paired with guaranteed tax-deferred cash value accumulation.',
    benefits: 'Permanent death benefit + guaranteed cash value growth',
    exclusions: '2-year suicide/contestability clause',
    eligibility: 'Ages 18–70',
    claims: '24/7 beneficiary support',
  },
];

export const INITIAL_LEADS: LeadRecord[] = [
  {
    id: 'l1',
    name: 'Maya Lin-Carter',
    meta: 'Architecture Studio Owner · Age 37',
    gap: '$886,000',
    gapNumber: 886000,
    budget: '$220/mo',
    budgetNumber: 220,
    interest: 'Term Life, Key-Person',
    status: 'Callback Requested',
    note: 'Requested callback on Horizon Term Life 20 ($68/mo). Asked about 90-day disability waiting periods.',
    phone: '(415) 890-3412',
    email: 'maya@carterstudio.co',
  },
  {
    id: 'l2',
    name: 'Devon Brooks',
    meta: 'Pediatric Physical Therapist · Age 34',
    gap: '$610,000',
    gapNumber: 610000,
    budget: '$165/mo',
    budgetNumber: 165,
    interest: 'Own-Occupation Disability',
    status: 'New AI Lead',
    note: 'Completed AI Protection Gap Finder with 2 dependents and $3,800/mo household expenses.',
    phone: '(503) 442-1988',
    email: 'devon.brooks@healthmail.co',
  },
  {
    id: 'l3',
    name: 'Priya Nair',
    meta: 'SaaS Operations Lead · Age 41',
    gap: '$450,000',
    gapNumber: 450000,
    budget: '$190/mo',
    budgetNumber: 190,
    interest: 'Family Health PPO, Life',
    status: 'Proposal Sent',
    note: 'Reviewing Pacific Crest PPO Family alongside Summit Whole Life Legacy quote.',
    phone: '(206) 718-0042',
    email: 'priya.nair@cloudops.io',
  },
  {
    id: 'l4',
    name: 'Carlos Mendez',
    meta: 'Commercial Bakery Owner · Age 46',
    gap: '$720,000',
    gapNumber: 720000,
    budget: '$260/mo',
    budgetNumber: 260,
    interest: 'Commercial Property, Life',
    status: 'Callback Requested',
    note: 'Needs Beacon Studio & Equipment quote plus key-person coverage for head baker.',
    phone: '(303) 619-8834',
    email: 'carlos@mendezbakery.co',
  },
];

export const INITIAL_AGENTS: AgentPerformance[] = [
  { id: 'a1', name: 'Elena Rostova', licenseId: 'Lic #482910', carrier: 'Northstar Assurance Co.', activeLeads: 24, converted: 19, winRate: '31.4%' },
  { id: 'a2', name: 'Marcus Vance', licenseId: 'Lic #519044', carrier: 'Northstar Assurance Co.', activeLeads: 21, converted: 15, winRate: '28.9%' },
  { id: 'a3', name: 'Hannah Kim', licenseId: 'Lic #604218', carrier: 'Northstar Assurance Co.', activeLeads: 19, converted: 16, winRate: '33.0%' },
];

export const INITIAL_INSURERS: InsurerRecord[] = [
  { id: 'i1', name: 'Northstar Assurance Co.', policies: 12, leads: 486, status: 'Active', primaryLine: 'Life & Term' },
  { id: 'i2', name: 'Alder & Cedar Mutual', policies: 8, leads: 312, status: 'Active', primaryLine: 'Business & Commercial' },
  { id: 'i3', name: 'Harborline Benefits', policies: 6, leads: 249, status: 'Active', primaryLine: 'Income & Disability' },
];

export const TOP_NORTHSTAR_POLICIES = [
  { name: 'Horizon Term Life 20', stats: '184 AI recommendations · 62 bound', rate: '33.7%' },
  { name: 'Northstar Business Shield', stats: '112 AI recommendations · 34 bound', rate: '30.3%' },
  { name: 'Family Income Protector', stats: '98 AI recommendations · 26 bound', rate: '26.5%' },
];

export const RBAC_ROLES = [
  {
    title: 'Super Admin',
    desc: 'Full platform governance, carrier onboarding, AI model & RBAC controls.',
  },
  {
    title: 'Insurance Company Admin',
    desc: 'Company KPIs, agent roster, lead routing, and carrier policy catalog.',
  },
  {
    title: 'Insurance Agent',
    desc: 'Assigned lead queue, customer contact logs, and conversion tracking.',
  },
  {
    title: 'Customer',
    desc: 'AI Gap Finder, AI Advisor chat, Policy Explorer, and callback requests.',
  },
];
