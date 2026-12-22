import React, { useRef, useState } from 'react';
import {
  DEFAULT_PROFILE,
  POLICIES,
  PolicyCategory,
  PolicyItem,
  PortalRoute,
  ProtectionProfile,
  calculateGapStats,
  fmtUSD,
} from '../data/insureGrowData';

const POLICY_ACCENT: Record<PolicyCategory, { bar: string; bg: string; text: string; btn: string; border: string }> = {
  Life: { bar: 'bg-[#445FE7]', bg: 'bg-[#F3F6FF]', text: 'text-[#2D45BF]', btn: 'bg-[#445FE7] hover:bg-[#334CD1]', border: 'border-[#C7D2FE]' },
  Health: { bar: 'bg-[#00B86C]', bg: 'bg-[#ECFDF5]', text: 'text-[#00714B]', btn: 'bg-[#008C52] hover:bg-[#006C47]', border: 'border-[#A7F3D0]' },
  Business: { bar: 'bg-[#E0B808]', bg: 'bg-[#FEFCE8]', text: 'text-[#856404]', btn: 'bg-[#B48A04] hover:bg-[#916E03]', border: 'border-[#FDE047]' },
  Disability: { bar: 'bg-[#DE2567]', bg: 'bg-[#FFF1F5]', text: 'text-[#A6174B]', btn: 'bg-[#DE2567] hover:bg-[#B81C54]', border: 'border-[#FBCFE8]' },
  Property: { bar: 'bg-[#D53811]', bg: 'bg-[#FFF3EF]', text: 'text-[#9E280B]', btn: 'bg-[#D53811] hover:bg-[#B02D0D]', border: 'border-[#FED7AA]' },
};

interface CustomerPortalGapFinderProps {
  profile: ProtectionProfile;
  setProfile: React.Dispatch<React.SetStateAction<ProtectionProfile>>;
  onNavigate: (route: PortalRoute) => void;
  onOpenRoleModal: () => void;
  onOpenAdvisor: (preset?: string) => void;
  onOpenPolicyModal: (policy: PolicyItem) => void;
  onRequestCallback: (policy: PolicyItem) => void;
  onAssessmentSaved: (profile: ProtectionProfile) => void;
  onToast: (msg: string) => void;
}

export const CustomerPortalGapFinder: React.FC<CustomerPortalGapFinderProps> = ({
  profile,
  setProfile,
  onNavigate,
  onOpenRoleModal,
  onOpenAdvisor,
  onOpenPolicyModal,
  onRequestCallback,
  onAssessmentSaved,
  onToast,
}) => {
  const [openSections, setOpenSections] = useState({ sec1: true, sec2: true, sec3: true });
  const [snapshotName, setSnapshotName] = useState(profile.fullName);
  const [snapshotStats, setSnapshotStats] = useState(() => ({
    ...calculateGapStats(profile),
    budget: profile.monthlyBudget,
  }));
  const resultsRef = useRef<HTMLElement>(null);

  const liveStats = calculateGapStats(profile);
  const matchedPolicies = POLICIES.slice(0, 3);

  const toggleSection = (key: 'sec1' | 'sec2' | 'sec3') => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stats = calculateGapStats(profile);
    setSnapshotName(profile.fullName || 'Customer');
    setSnapshotStats({ ...stats, budget: profile.monthlyBudget || 200 });
    onAssessmentSaved(profile);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onToast('Protection Gap Assessment updated.');
  };

  const handleResetSample = () => {
    setProfile(DEFAULT_PROFILE);
    setSnapshotName(DEFAULT_PROFILE.fullName);
    setSnapshotStats({ ...calculateGapStats(DEFAULT_PROFILE), budget: DEFAULT_PROFILE.monthlyBudget });
    onToast('Sample profile restored.');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas pb-24">
      {/* Left Architectural Spine (Desktop) */}
      <aside className="hidden lg:flex lg:w-14 shrink-0 flex-col items-center justify-between py-gutter-lg bg-spine-customer text-white min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-gutter-md">
          <div
            className="w-8 h-8 bg-white/20 text-white border border-white/30 flex items-center justify-center rounded-sm"
            aria-label="InsureGrow AI Mark"
          >
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#8AF5BE]" />
        </div>

        <div className="vertical-spine-text font-label text-label-sm text-white/85 tracking-widest uppercase select-none">
          InsureGrow AI · Gap Finder · GAP-01
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <button
            type="button"
            onClick={() => onOpenAdvisor()}
            aria-label="Open AI Insurance Advisor"
            className="w-9 h-9 rounded-full border border-white/35 bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors duration-100"
          >
            <span className="material-symbols-outlined text-[18px]">smart_toy</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#CFE0DA]">
          <div className="h-1 w-full bg-rainbow-stripe" />
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm min-w-0 shrink-0">
              <div className="lg:hidden w-8 h-8 bg-gradient-to-br from-[#006C47] to-[#445FE7] text-white flex items-center justify-center rounded-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
              </div>
              <div className="flex items-baseline gap-gutter-sm min-w-0">
                <span className="font-title text-title-lg text-[#062B20] tracking-tight whitespace-nowrap">
                  InsureGrow AI
                </span>
                <span className="hidden sm:inline-block font-label text-label-sm text-[#008C52] uppercase tracking-wider whitespace-nowrap">
                  Customer Portal
                </span>
              </div>
            </div>

            <nav aria-label="Customer Portal Navigation" className="hidden md:flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('gap-finder')}
                className="px-gutter-md py-gutter-xs bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm font-label text-label-md whitespace-nowrap"
              >
                Gap Finder
              </button>
              <button
                type="button"
                onClick={() => onNavigate('policy-explorer')}
                className="px-gutter-md py-gutter-xs text-[#31423D] hover:text-[#2D45BF] hover:bg-[#F0F4FF] rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap"
              >
                Policy Explorer
              </button>
              <button
                type="button"
                onClick={() => onOpenAdvisor()}
                className="px-gutter-md py-gutter-xs text-[#31423D] hover:text-[#006C47] hover:bg-[#ECFDF5] rounded-sm font-label text-label-md inline-flex items-center gap-gutter-xs transition-colors duration-100 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px] text-[#00B86C]" aria-hidden="true">
                  chat
                </span>
                <span>AI Advisor</span>
              </button>
            </nav>

            <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs bg-[#F0F4FF] text-[#1E3A8A] rounded-sm border border-[#C7D2FE] hover:border-[#445FE7] hover:bg-[#E0E7FF] transition-colors duration-100 shrink-0 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  badge
                </span>
                <span className="font-label text-label-md whitespace-nowrap">Partner Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAdvisor()}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 bg-gradient-to-br from-[#008C52] to-[#445FE7] text-white rounded-sm shrink-0"
                aria-label="Open AI Advisor"
              >
                <span className="material-symbols-outlined text-[18px]">smart_toy</span>
              </button>
            </div>
          </div>

          <div className="md:hidden border-t border-[#CFE0DA] px-gutter-md py-gutter-xs flex items-center gap-gutter-xs bg-[#F3F8F6]">
            <button
              type="button"
              onClick={() => onNavigate('gap-finder')}
              className="flex-1 py-gutter-xs bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm font-label text-label-sm whitespace-nowrap"
            >
              Gap Finder
            </button>
            <button
              type="button"
              onClick={() => onNavigate('policy-explorer')}
              className="flex-1 py-gutter-xs bg-white border border-[#C7D2FE] text-[#2D45BF] rounded-sm font-label text-label-sm whitespace-nowrap"
            >
              Policy Explorer
            </button>
          </div>
        </header>

        {/* Colorful Editorial Header Band with Botanical Linework */}
        <section className="relative border-b border-[#CFE0DA] bg-hero-wash overflow-hidden">
          <svg
            aria-hidden="true"
            className="hidden md:block absolute right-8 -bottom-4 w-64 h-44 pointer-events-none opacity-80"
            viewBox="0 0 240 170"
            fill="none"
          >
            <path
              d="M195 165 C175 118, 145 92, 98 66 C66 48, 38 32, 18 12"
              stroke="#008C52"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M148 96 C166 76, 194 68, 222 72 C202 92, 176 102, 148 96 Z"
              fill="#00B86C"
              fillOpacity="0.18"
              stroke="#00B86C"
              strokeWidth="1.2"
            />
            <path
              d="M104 68 C94 40, 98 18, 116 6 C124 30, 120 52, 104 68 Z"
              fill="#445FE7"
              fillOpacity="0.18"
              stroke="#445FE7"
              strokeWidth="1.2"
            />
            <path
              d="M66 46 C40 48, 24 60, 10 78 C34 76, 56 62, 66 46 Z"
              fill="#DE2567"
              fillOpacity="0.16"
              stroke="#DE2567"
              strokeWidth="1.2"
            />
            <circle cx="152" cy="40" r="10" fill="#E0B808" fillOpacity="0.22" stroke="#E0B808" strokeWidth="1.2" />
          </svg>

          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl relative">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-[#00714B] uppercase tracking-wider">
                  AI Protection Gap Finder
                </span>
                <span aria-hidden="true" className="text-[#445FE7]">
                  ·
                </span>
                <span className="font-label text-label-sm text-[#2D45BF] uppercase tracking-wider">
                  Turning Every Potential Customer into a Protected Customer
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[#062B20] text-balance">
                Measure what your family and business need before comparing a single policy.
              </h1>

              <p className="font-body text-body-md text-[#314A42] max-w-prose">
                Complete the 3-part financial protection blueprint below. Our model estimates your target
                coverage, highlights existing gaps across five insurance lines, and matches transparent
                policies from participating carriers.
              </p>
            </div>
          </div>
        </section>

        {/* Main 4:8 Asymmetric Workspace */}
        <main id="gap-finder" className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* LEFT RAIL (4 Columns) */}
            <aside className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
              {/* Card 1: Live Protection Gap Meter */}
              <article className="bg-white border border-[#C7DDD4] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#00B86C] via-[#445FE7] to-[#DE2567]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-sm border-b border-[#DCECE5] pb-gutter-sm">
                    <div>
                      <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                        Live Projection · Estimate
                      </span>
                      <h2 className="font-title text-title-lg text-[#062B20]">
                        Protection Gap Summary
                      </h2>
                    </div>
                    <span className="font-label text-label-sm text-[#00714B] tabular-nums whitespace-nowrap shrink-0">
                      {liveStats.pct}% covered
                    </span>
                  </header>

                  <div className="grid grid-cols-1 gap-gutter-sm">
                    <div className="flex items-baseline justify-between py-gutter-xs border-b border-dashed border-[#D3E4DC]">
                      <span className="font-body text-body-md text-[#3B5149]">
                        Estimated requirement
                      </span>
                      <span className="font-title text-title-lg text-[#1E3A8A] tabular-nums">
                        {fmtUSD(liveStats.need)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between py-gutter-xs border-b border-dashed border-[#D3E4DC]">
                      <span className="font-body text-body-md text-[#3B5149]">
                        Existing coverage
                      </span>
                      <span className="font-title text-title-md text-[#008C52] tabular-nums">
                        {fmtUSD(liveStats.existing)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between py-gutter-xs">
                      <span className="font-title text-title-md text-[#062B20]">
                        Potential coverage gap
                      </span>
                      <span className="font-headline text-headline-md text-[#DE2567] tabular-nums">
                        {fmtUSD(liveStats.gap)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <div className="w-full h-3 bg-[#FFE4EC] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-gradient-to-r from-[#00B86C] to-[#0F766E] transition-all duration-150"
                        style={{ width: `${liveStats.pct}%` }}
                      />
                    </div>
                    <p className="font-label text-label-sm text-[#4A6159]">
                      Updates live as you adjust income, obligations, and existing policies.
                    </p>
                  </div>
                </div>
              </article>

              {/* Card 2: Coverage Lines Tracked */}
              <article className="bg-white border border-[#C7DDD4] rounded-md p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                <h3 className="font-label text-label-md text-[#062B20] uppercase tracking-wider">
                  Coverage Lines Tracked
                </h3>
                <ul className="flex flex-col gap-gutter-xs">
                  {[
                    { dot: 'bg-[#445FE7]', tint: 'bg-[#F3F6FF]', text: 'text-[#2D45BF]', name: 'Term & Key-Person Life', status: 'Priority' },
                    { dot: 'bg-[#00B86C]', tint: 'bg-[#ECFDF5]', text: 'text-[#00714B]', name: 'Comprehensive Health', status: 'Active' },
                    { dot: 'bg-[#E0B808]', tint: 'bg-[#FEFCE8]', text: 'text-[#856404]', name: 'Business Continuity', status: 'Recommended' },
                    { dot: 'bg-[#DE2567]', tint: 'bg-[#FFF1F5]', text: 'text-[#A6174B]', name: 'Income Protection', status: 'Gap Noted' },
                    { dot: 'bg-[#D53811]', tint: 'bg-[#FFF3EF]', text: 'text-[#9E280B]', name: 'Commercial Property', status: 'Optional' },
                  ].map((line) => (
                    <li
                      key={line.name}
                      className={`flex items-center justify-between px-gutter-sm py-gutter-xs rounded-sm ${line.tint}`}
                    >
                      <span className="inline-flex items-center gap-gutter-sm font-body text-body-md text-[#1A2622]">
                        <span className={`w-2.5 h-2.5 rounded-full ${line.dot} shrink-0`} />
                        {line.name}
                      </span>
                      <span className={`font-label text-label-sm ${line.text}`}>{line.status}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Card 3: AI Insurance Advisor Quick-Launch */}
              <div className="bg-gradient-to-br from-[#ECFDF5] via-[#F0F4FF] to-[#FFF1F5] border border-[#BFD8CE] rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                <div className="flex items-start gap-gutter-sm">
                  <span className="w-9 h-9 rounded-md bg-gradient-to-br from-[#008C52] to-[#445FE7] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      smart_toy
                    </span>
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-[#062B20]">
                      Unsure about a term or exclusion?
                    </h3>
                    <p className="font-body text-body-md text-[#364E46]">
                      Ask our AI Insurance Advisor in plain English, or request a licensed agent.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onOpenAdvisor('What is a waiting period?')}
                    className="px-gutter-sm py-gutter-xs bg-white border border-[#C7D2FE] hover:border-[#445FE7] rounded-sm font-label text-label-sm text-[#2D45BF] transition-colors duration-100"
                  >
                    Explain waiting periods
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAdvisor('How does Key-Person Life differ from personal Term Life?')
                    }
                    className="px-gutter-sm py-gutter-xs bg-white border border-[#FBCFE8] hover:border-[#DE2567] rounded-sm font-label text-label-sm text-[#A6174B] transition-colors duration-100"
                  >
                    Key-Person vs. Term Life
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAdvisor()}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-gradient-to-r from-[#006C47] via-[#0F766E] to-[#445FE7] text-white rounded-sm hover:opacity-95 transition-opacity duration-100"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span className="font-label text-label-lg whitespace-nowrap">
                    Open AI Insurance Advisor
                  </span>
                </button>
              </div>
            </aside>

            {/* RIGHT WORKSPACE (8 Columns) */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              {/* Assessment Form */}
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-[#C7DDD4] rounded-md overflow-hidden divide-y divide-[#DCECE5] shadow-sm"
              >
                <div className="p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm bg-gradient-to-r from-[#F0FDF4] via-[#F4F7FF] to-[#FEFCE8]">
                  <div>
                    <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                      Assessment Blueprint
                    </span>
                    <h2 className="font-headline text-headline-md text-[#062B20]">
                      Personal &amp; Business Protection Profile
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetSample}
                    className="font-label text-label-md text-[#445FE7] hover:underline whitespace-nowrap"
                  >
                    Load Sample Profile
                  </button>
                </div>

                {/* Section 01 - Cobalt */}
                <section className="p-gutter-lg">
                  <button
                    type="button"
                    onClick={() => toggleSection('sec1')}
                    aria-expanded={openSections.sec1}
                    className="w-full flex items-center justify-between gap-gutter-sm text-left"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[#445FE7] text-white rounded-sm font-label text-label-sm tabular-nums">
                        01
                      </span>
                      <span className="font-title text-title-lg text-[#062B20]">
                        Household, Occupation &amp; Cash Flow
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[20px] text-[#445FE7]">
                      {openSections.sec1 ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {openSections.sec1 && (
                    <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs sm:col-span-2 lg:col-span-1">
                        <span className="font-label text-label-md text-[#1A2622]">Full name</span>
                        <input
                          type="text"
                          required
                          value={profile.fullName}
                          onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">Age</span>
                        <input
                          type="number"
                          min={18}
                          max={85}
                          required
                          value={profile.age}
                          onChange={(e) =>
                            setProfile({ ...profile, age: Number(e.target.value) || 0 })
                          }
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Family members (dependents)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={15}
                          required
                          value={profile.familyMembers}
                          onChange={(e) =>
                            setProfile({ ...profile, familyMembers: Number(e.target.value) || 0 })
                          }
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Occupation / Role
                        </span>
                        <input
                          type="text"
                          required
                          value={profile.occupation}
                          onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Monthly income (USD)
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          required
                          value={profile.monthlyIncome}
                          onChange={(e) =>
                            setProfile({ ...profile, monthlyIncome: Number(e.target.value) || 0 })
                          }
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>

                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Monthly expenses (USD)
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          required
                          value={profile.monthlyExpenses}
                          onChange={(e) =>
                            setProfile({ ...profile, monthlyExpenses: Number(e.target.value) || 0 })
                          }
                          className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] text-light-on-surface border border-[#CBD5E1] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                        />
                      </label>
                    </div>
                  )}
                </section>

                {/* Section 02 - Emerald */}
                <section className="p-gutter-lg">
                  <button
                    type="button"
                    onClick={() => toggleSection('sec2')}
                    aria-expanded={openSections.sec2}
                    className="w-full flex items-center justify-between gap-gutter-sm text-left"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[#00B86C] text-white rounded-sm font-label text-label-sm tabular-nums">
                        02
                      </span>
                      <span className="font-title text-title-lg text-[#062B20]">
                        Existing Coverage, Obligations &amp; Budget
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[20px] text-[#008C52]">
                      {openSections.sec2 ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {openSections.sec2 && (
                    <div className="mt-gutter-md flex flex-col gap-gutter-md">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-md text-[#1A2622]">
                            Existing insurance coverage (USD)
                          </span>
                          <input
                            type="number"
                            min={0}
                            step={5000}
                            required
                            value={profile.existingCoverage}
                            onChange={(e) =>
                              setProfile({
                                ...profile,
                                existingCoverage: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] text-light-on-surface border border-[#BCDFD0] rounded-sm font-body text-body-md tabular-nums focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                          />
                          <span className="font-label text-label-sm text-[#4A6159]">
                            Combined personal + employer life/disability policies
                          </span>
                        </label>

                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-md text-[#1A2622]">
                            Expected monthly premium budget (USD)
                          </span>
                          <input
                            type="number"
                            min={20}
                            step={10}
                            required
                            value={profile.monthlyBudget}
                            onChange={(e) =>
                              setProfile({
                                ...profile,
                                monthlyBudget: Number(e.target.value) || 0,
                              })
                            }
                            className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] text-light-on-surface border border-[#BCDFD0] rounded-sm font-body text-body-md tabular-nums focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                          />
                          <span className="font-label text-label-sm text-[#4A6159]">
                            Target monthly allocation across recommended policies
                          </span>
                        </label>
                      </div>

                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Financial responsibilities
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                          {[
                            { key: 'mortgage' as const, label: 'Home mortgage ($280,000 balance)', accent: 'accent-[#445FE7]' },
                            {
                              key: 'business' as const,
                              label: 'Business credit line & 4-person payroll',
                              accent: 'accent-[#B48A04]',
                            },
                            { key: 'education' as const, label: "Children's future tuition fund", accent: 'accent-[#00B86C]' },
                            { key: 'parents' as const, label: 'Aging parent care support', accent: 'accent-[#DE2567]' },
                          ].map((item) => {
                            const checked = profile.responsibilities[item.key];
                            return (
                              <label
                                key={item.key}
                                className={`flex items-center gap-gutter-sm p-gutter-sm border rounded-sm cursor-pointer transition-colors duration-100 ${
                                  checked
                                    ? 'border-[#00B86C] bg-[#ECFDF5]'
                                    : 'border-[#DCECE5] bg-[#F8FBFA] hover:border-[#00B86C]'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) =>
                                    setProfile({
                                      ...profile,
                                      responsibilities: {
                                        ...profile.responsibilities,
                                        [item.key]: e.target.checked,
                                      },
                                    })
                                  }
                                  className={`rounded-sm ${item.accent}`}
                                />
                                <span className="font-body text-body-md text-[#1A2622]">
                                  {item.label}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-[#1A2622]">
                          Insurance preferences
                        </span>
                        <div className="flex flex-wrap gap-gutter-sm">
                          {[
                            { key: 'life' as const, label: 'Term Life', dot: 'bg-[#445FE7]', activeBg: 'bg-[#EEF2FF] border-[#445FE7] text-[#1E3A8A]' },
                            { key: 'health' as const, label: 'Health', dot: 'bg-[#00B86C]', activeBg: 'bg-[#ECFDF5] border-[#00B86C] text-[#006C47]' },
                            { key: 'business' as const, label: 'Business Continuity', dot: 'bg-[#E0B808]', activeBg: 'bg-[#FEFCE8] border-[#E0B808] text-[#856404]' },
                            { key: 'disability' as const, label: 'Income Disability', dot: 'bg-[#DE2567]', activeBg: 'bg-[#FFF1F5] border-[#DE2567] text-[#9D174D]' },
                            { key: 'property' as const, label: 'Commercial Property', dot: 'bg-[#D53811]', activeBg: 'bg-[#FFF3EF] border-[#D53811] text-[#9E280B]' },
                          ].map((pref) => {
                            const checked = profile.preferences[pref.key];
                            return (
                              <label
                                key={pref.key}
                                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs border rounded-sm cursor-pointer transition-colors duration-100 ${
                                  checked
                                    ? pref.activeBg
                                    : 'border-[#D3E0DA] bg-white text-[#31423D] hover:border-[#8BA39A]'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) =>
                                    setProfile({
                                      ...profile,
                                      preferences: {
                                        ...profile.preferences,
                                        [pref.key]: e.target.checked,
                                      },
                                    })
                                  }
                                  className="rounded-sm accent-[#006C47]"
                                />
                                <span className={`w-2 h-2 rounded-full ${pref.dot}`} />
                                <span className="font-label text-label-md whitespace-nowrap">
                                  {pref.label}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                {/* Section 03 - Berry Rose */}
                <section className="p-gutter-lg">
                  <button
                    type="button"
                    onClick={() => toggleSection('sec3')}
                    aria-expanded={openSections.sec3}
                    className="w-full flex items-center justify-between gap-gutter-sm text-left"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-[#DE2567] text-white rounded-sm font-label text-label-sm tabular-nums">
                        03
                      </span>
                      <span className="font-title text-title-lg text-[#062B20]">
                        Contact &amp; Data Processing Consent
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[20px] text-[#DE2567]">
                      {openSections.sec3 ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {openSections.sec3 && (
                    <div className="mt-gutter-md flex flex-col gap-gutter-md">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-md text-[#1A2622]">
                            Email address
                          </span>
                          <div className="relative flex items-center">
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined text-[18px] text-[#DE2567] absolute left-3 pointer-events-none"
                            >
                              mail
                            </span>
                            <input
                              type="email"
                              required
                              value={profile.email}
                              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                              className="w-full pl-9 pr-gutter-md py-gutter-sm bg-[#FFF8FA] text-light-on-surface border border-[#F3CBD9] rounded-sm font-body text-body-md focus:border-[#DE2567] focus:outline-none focus:ring-1 focus:ring-[#DE2567]"
                            />
                          </div>
                        </label>

                        <label className="flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-md text-[#1A2622]">
                            Phone number
                          </span>
                          <div className="relative flex items-center">
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined text-[18px] text-[#DE2567] absolute left-3 pointer-events-none"
                            >
                              call
                            </span>
                            <input
                              type="tel"
                              required
                              value={profile.phone}
                              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                              className="w-full pl-9 pr-gutter-md py-gutter-sm bg-[#FFF8FA] text-light-on-surface border border-[#F3CBD9] rounded-sm font-body text-body-md tabular-nums focus:border-[#DE2567] focus:outline-none focus:ring-1 focus:ring-[#DE2567]"
                            />
                          </div>
                        </label>
                      </div>

                      <label className="flex items-start gap-gutter-sm p-gutter-md bg-[#FFF5F8] border border-[#F5D0DE] rounded-sm cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={profile.consent}
                          onChange={(e) => setProfile({ ...profile, consent: e.target.checked })}
                          className="mt-0.5 rounded-sm accent-[#DE2567]"
                        />
                        <span className="font-body text-body-md text-[#4A2D39]">
                          I consent to InsureGrow AI processing my financial profile to generate an
                          estimated protection assessment and connect me with participating insurers
                          or licensed agents upon my request.
                        </span>
                      </label>
                    </div>
                  )}
                </section>

                {/* Form Submit Bar */}
                <div className="p-gutter-lg bg-[#F5F9F7] flex flex-wrap items-center justify-between gap-gutter-md">
                  <p className="font-label text-label-sm text-[#4A6159]">
                    Educational estimate only — not guaranteed or licensed financial advice.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#445FE7] text-white rounded-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#445FE7] transition-opacity duration-100 whitespace-nowrap shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      analytics
                    </span>
                    <span className="font-label text-label-lg">Calculate Protection Gap</span>
                  </button>
                </div>
              </form>

              {/* PERSONALIZED PROTECTION ASSESSMENT RESULTS */}
              <section ref={resultsRef} id="assessmentResults" className="flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-end justify-between gap-gutter-sm border-b border-[#C7DDD4] pb-gutter-sm">
                  <div>
                    <div className="flex flex-wrap items-center gap-gutter-xs mb-gutter-xs font-label text-label-sm">
                      <span className="text-[#008C52] uppercase tracking-wider">
                        Estimate · Personalized Report
                      </span>
                      <span aria-hidden="true" className="text-[#445FE7]">
                        ·
                      </span>
                      <span className="text-[#4A6159]">Prepared for {snapshotName}</span>
                    </div>
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                      Your Protection Gap Assessment
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAdvisor()}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-[#445FE7] hover:underline whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]">smart_toy</span>
                    Discuss this report with AI Advisor
                  </button>
                </div>

                {/* 3-Column Color-Coded Metric Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                  <article className="h-full bg-[#F3F6FF] border border-[#C7D2FE] rounded-md overflow-hidden flex flex-col justify-between">
                    <div className="h-1.5 bg-[#445FE7]" />
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1">
                      <span className="font-label text-label-sm text-[#2D45BF] uppercase tracking-wider">
                        Estimated Requirement
                      </span>
                      <p className="font-headline text-headline-lg text-[#1E3A8A] tabular-nums">
                        {fmtUSD(snapshotStats.need)}
                      </p>
                      <p className="font-body text-body-md text-[#3B4C80]">
                        10× annual income + declared mortgage &amp; business obligations.
                      </p>
                    </div>
                  </article>

                  <article className="h-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-md overflow-hidden flex flex-col justify-between">
                    <div className="h-1.5 bg-[#00B86C]" />
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1">
                      <span className="font-label text-label-sm text-[#00714B] uppercase tracking-wider">
                        Existing Coverage
                      </span>
                      <p className="font-headline text-headline-lg text-[#006C47] tabular-nums">
                        {fmtUSD(snapshotStats.existing)}
                      </p>
                      <p className="font-body text-body-md text-[#1F5E46]">
                        Declared active policies currently protecting your household.
                      </p>
                    </div>
                  </article>

                  <article className="h-full bg-[#FFF1F5] border border-[#FBCFE8] rounded-md overflow-hidden flex flex-col justify-between">
                    <div className="h-1.5 bg-[#DE2567]" />
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm flex-1">
                      <span className="font-label text-label-sm text-[#A6174B] uppercase tracking-wider">
                        Potential Coverage Gap
                      </span>
                      <p className="font-headline text-headline-lg text-[#BE123C] tabular-nums">
                        {fmtUSD(snapshotStats.gap)}
                      </p>
                      <p className="font-body text-body-md text-[#7B2846]">
                        Estimated shortfall to close within your {fmtUSD(snapshotStats.budget)}/mo
                        budget.
                      </p>
                    </div>
                  </article>
                </div>

                {/* Assumptions & Disclaimer Box */}
                <div className="bg-[#FEFCE8] border border-dashed border-[#E0B808] rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px] text-[#B48A04] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#715505]">
                      Model Assumptions &amp; Educational Notice
                    </span>
                    <p className="font-body text-body-md text-[#5A470A]">
                      This estimate assumes 10 years of income replacement (
                      {fmtUSD(snapshotStats.incomeReplacement)}) plus{' '}
                      {fmtUSD(snapshotStats.obligations)} in net obligation buffers, minus your{' '}
                      {fmtUSD(snapshotStats.existing)} existing coverage, targeting a{' '}
                      {fmtUSD(snapshotStats.budget)}/mo premium budget. These figures are
                      informational estimates only and do not constitute guaranteed underwriting or
                      licensed financial advice.
                    </p>
                  </div>
                </div>

                {/* Recommended Insurance Categories */}
                <div className="bg-white border border-[#C7DDD4] rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                  <h3 className="font-title text-title-lg text-[#062B20]">
                    Recommended Insurance Categories &amp; Rationale
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                    <div className="p-gutter-md border border-[#C7D2FE] rounded-md bg-[#F3F6FF] flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-xs">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#445FE7] shrink-0" />
                        <span className="font-title text-title-md text-[#1E3A8A]">
                          Term Life (20-Yr)
                        </span>
                      </div>
                      <p className="font-body text-body-md text-[#3B4C80]">
                        Covers the {fmtUSD(snapshotStats.gap)} family &amp; mortgage shortfall at
                        the lowest monthly premium per dollar of protection.
                      </p>
                    </div>

                    <div className="p-gutter-md border border-[#FDE047] rounded-md bg-[#FEFCE8] flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-xs">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E0B808] shrink-0" />
                        <span className="font-title text-title-md text-[#715505]">
                          Business Key-Person
                        </span>
                      </div>
                      <p className="font-body text-body-md text-[#5A470A]">
                        Protects your 4-person studio payroll and active credit line if you are
                        unable to lead projects.
                      </p>
                    </div>

                    <div className="p-gutter-md border border-[#FBCFE8] rounded-md bg-[#FFF1F5] flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-xs">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#DE2567] shrink-0" />
                        <span className="font-title text-title-md text-[#9D174D]">
                          Income Disability
                        </span>
                      </div>
                      <p className="font-body text-body-md text-[#7B2846]">
                        Replaces up to 65% of your {fmtUSD(profile.monthlyIncome)}/mo earnings
                        during extended illness or injury recovery.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Suitable Available Policies */}
                <div id="recommended-policies" className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-title text-title-lg text-[#062B20]">
                        Suitable Available Policies
                      </h3>
                      <p className="font-body text-body-md text-[#4A6159]">
                        Matched from participating insurers within your{' '}
                        {fmtUSD(snapshotStats.budget)}/mo target budget.
                      </p>
                    </div>
                    <div className="flex items-center gap-gutter-md">
                      <span className="font-label text-label-sm text-[#4A6159] uppercase tracking-wider">
                        3 Matched Products
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('policy-explorer')}
                        className="font-label text-label-sm text-[#445FE7] hover:underline whitespace-nowrap"
                      >
                        Browse all 6
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                    {matchedPolicies.map((p) => {
                      const accent = POLICY_ACCENT[p.category];
                      return (
                        <article
                          key={p.id}
                          className={`h-full bg-white border ${accent.border} rounded-md overflow-hidden flex flex-col justify-between shadow-sm`}
                        >
                          <div className={`h-1.5 ${accent.bar}`} />
                          <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                            <div className="flex flex-col gap-gutter-sm">
                              <header className="flex items-center justify-between gap-gutter-sm">
                                <div>
                                  <h4 className="font-title text-title-lg text-[#062B20] text-balance">
                                    {p.name}
                                  </h4>
                                  <p className={`font-label text-label-sm ${accent.text}`}>
                                    {p.company}
                                  </p>
                                </div>
                                <span className={`w-3 h-3 rounded-full ${p.dotClass} shrink-0`} />
                              </header>
                              <div className={`flex items-baseline justify-between px-gutter-sm py-gutter-xs rounded-sm ${accent.bg} gap-gutter-xs`}>
                                <span className="font-title text-title-md text-[#062B20] tabular-nums">
                                  {p.coverage}
                                </span>
                                <span className={`font-label text-label-md ${accent.text} tabular-nums whitespace-nowrap`}>
                                  Est. ${p.premium}/mo
                                </span>
                              </div>
                              <p className="font-body text-body-md text-[#4A6159]">
                                {p.shortDesc}
                              </p>
                            </div>
                            <footer className="pt-gutter-sm border-t border-light-outline-variant/50 flex items-center gap-gutter-sm">
                              <button
                                type="button"
                                onClick={() => onOpenPolicyModal(p)}
                                className={`flex-1 px-gutter-sm py-gutter-xs text-white rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap ${accent.btn}`}
                              >
                                View Details
                              </button>
                              <button
                                type="button"
                                onClick={() => onRequestCallback(p)}
                                className="flex-1 px-gutter-sm py-gutter-xs bg-white text-[#1A2622] border border-light-outline-variant rounded-sm font-label text-label-md hover:border-[#006C47] transition-colors duration-100 whitespace-nowrap"
                              >
                                Callback
                              </button>
                            </footer>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>

        <footer className="border-t border-[#CFE0DA] bg-white mt-section">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-label text-label-sm text-[#4A6159]">
              InsureGrow AI — Intelligent Insurance Growth Platform · Educational estimates only.
            </p>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="font-label text-label-sm text-[#445FE7] hover:underline whitespace-nowrap"
              >
                Switch Role Portal
              </button>
              <button
                type="button"
                onClick={() => onOpenAdvisor()}
                className="font-label text-label-sm text-[#008C52] hover:underline whitespace-nowrap"
              >
                AI Advisor
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
