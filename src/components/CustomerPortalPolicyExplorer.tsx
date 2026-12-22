import React, { useMemo, useState } from 'react';
import { POLICIES, PolicyCategory, PolicyItem, PortalRoute } from '../data/insureGrowData';

interface CustomerPortalPolicyExplorerProps {
  onNavigate: (route: PortalRoute) => void;
  onOpenRoleModal: () => void;
  onOpenAdvisor: (preset?: string) => void;
  onOpenPolicyModal: (policy: PolicyItem) => void;
  onRequestCallback: (policy: PolicyItem) => void;
  onToast: (msg: string) => void;
}

const CAT_THEME: Record<
  PolicyCategory,
  { bar: string; bg: string; border: string; text: string; btn: string; filterActive: string }
> = {
  Life: {
    bar: 'bg-[#445FE7]',
    bg: 'bg-[#F3F6FF]',
    border: 'border-[#C7D2FE]',
    text: 'text-[#2D45BF]',
    btn: 'bg-[#445FE7] hover:bg-[#334CD1]',
    filterActive: 'bg-[#445FE7] text-white border-[#445FE7]',
  },
  Health: {
    bar: 'bg-[#00B86C]',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    text: 'text-[#00714B]',
    btn: 'bg-[#008C52] hover:bg-[#006C47]',
    filterActive: 'bg-[#00B86C] text-white border-[#00B86C]',
  },
  Business: {
    bar: 'bg-[#E0B808]',
    bg: 'bg-[#FEFCE8]',
    border: 'border-[#FDE047]',
    text: 'text-[#856404]',
    btn: 'bg-[#B48A04] hover:bg-[#916E03]',
    filterActive: 'bg-[#E0B808] text-[#3B2F00] border-[#CA9F05]',
  },
  Disability: {
    bar: 'bg-[#DE2567]',
    bg: 'bg-[#FFF1F5]',
    border: 'border-[#FBCFE8]',
    text: 'text-[#A6174B]',
    btn: 'bg-[#DE2567] hover:bg-[#B81C54]',
    filterActive: 'bg-[#DE2567] text-white border-[#DE2567]',
  },
  Property: {
    bar: 'bg-[#D53811]',
    bg: 'bg-[#FFF3EF]',
    border: 'border-[#FED7AA]',
    text: 'text-[#9E280B]',
    btn: 'bg-[#D53811] hover:bg-[#B02D0D]',
    filterActive: 'bg-[#D53811] text-white border-[#D53811]',
  },
};

const CATEGORY_OPTIONS: Array<{ value: 'all' | PolicyCategory; label: string; dot?: string }> = [
  { value: 'all', label: 'All' },
  { value: 'Life', label: 'Life', dot: 'bg-[#445FE7]' },
  { value: 'Health', label: 'Health', dot: 'bg-[#00B86C]' },
  { value: 'Business', label: 'Business', dot: 'bg-[#E0B808]' },
  { value: 'Disability', label: 'Disability', dot: 'bg-[#DE2567]' },
  { value: 'Property', label: 'Property', dot: 'bg-[#D53811]' },
];

export const CustomerPortalPolicyExplorer: React.FC<CustomerPortalPolicyExplorerProps> = ({
  onNavigate,
  onOpenRoleModal,
  onOpenAdvisor,
  onOpenPolicyModal,
  onRequestCallback,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'all' | PolicyCategory>('all');
  const [maxPremium, setMaxPremium] = useState(999);
  const [selectedCompare, setSelectedCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filteredPolicies = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return POLICIES.filter((p) => {
      const matchCat = activeCat === 'all' || p.category === activeCat;
      const matchP = p.premium <= maxPremium;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.company.toLowerCase().includes(q) ||
        p.benefits.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchP && matchQ;
    });
  }, [searchQuery, activeCat, maxPremium]);

  const comparePolicies = useMemo(
    () => POLICIES.filter((p) => selectedCompare.includes(p.id)),
    [selectedCompare]
  );

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        onToast('Compare up to 3 policies at once.');
        return prev;
      }
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas pb-24">
      {/* Left Architectural Spine */}
      <aside className="hidden lg:flex lg:w-14 shrink-0 flex-col items-center justify-between py-gutter-lg bg-spine-explorer text-white min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-gutter-md">
          <div className="w-8 h-8 bg-white/20 text-white border border-white/30 flex items-center justify-center rounded-sm">
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#8AF5BE]" />
        </div>
        <div className="vertical-spine-text font-label text-label-sm text-white/85 tracking-widest uppercase select-none">
          InsureGrow AI · Policy Explorer · CAT-02
        </div>
        <div className="flex flex-col items-center gap-gutter-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <button
            type="button"
            onClick={() => onOpenAdvisor('Compare the policies currently available in the Policy Explorer.')}
            aria-label="AI Advisor"
            className="w-9 h-9 rounded-full border border-white/35 bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors duration-100"
          >
            <span className="material-symbols-outlined text-[18px]">smart_toy</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Shared Customer Portal Top Nav */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#CFE0DA]">
          <div className="h-1 w-full bg-rainbow-stripe" />
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm min-w-0 shrink-0">
              <div className="lg:hidden w-8 h-8 bg-gradient-to-br from-[#445FE7] to-[#00B86C] text-white flex items-center justify-center rounded-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
              </div>
              <div className="flex items-baseline gap-gutter-sm min-w-0">
                <span className="font-title text-title-lg text-[#062B20] tracking-tight whitespace-nowrap">
                  InsureGrow AI
                </span>
                <span className="hidden sm:inline-block font-label text-label-sm text-[#445FE7] uppercase tracking-wider whitespace-nowrap">
                  Customer Portal
                </span>
              </div>
            </div>

            <nav aria-label="Customer Portal Navigation" className="hidden md:flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('gap-finder')}
                className="px-gutter-md py-gutter-xs text-[#31423D] hover:text-[#006C47] hover:bg-[#ECFDF5] rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap"
              >
                Gap Finder
              </button>
              <button
                type="button"
                onClick={() => onNavigate('policy-explorer')}
                className="px-gutter-md py-gutter-xs bg-gradient-to-r from-[#445FE7] to-[#1D4ED8] text-white rounded-sm font-label text-label-md whitespace-nowrap"
              >
                Policy Explorer
              </button>
              <button
                type="button"
                onClick={() => onOpenAdvisor('Help me compare these participating carrier policies.')}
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
                className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs bg-[#F0F4FF] text-[#1E3A8A] rounded-sm border border-[#C7D2FE] hover:border-[#445FE7] hover:bg-[#E0E7FF] shrink-0 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  badge
                </span>
                <span className="font-label text-label-md whitespace-nowrap">Partner Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAdvisor()}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 bg-gradient-to-br from-[#445FE7] to-[#00B86C] text-white rounded-sm shrink-0"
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
              className="flex-1 py-gutter-xs bg-white border border-[#A7F3D0] text-[#006C47] rounded-sm font-label text-label-sm whitespace-nowrap"
            >
              Gap Finder
            </button>
            <button
              type="button"
              onClick={() => onNavigate('policy-explorer')}
              className="flex-1 py-gutter-xs bg-gradient-to-r from-[#445FE7] to-[#1D4ED8] text-white rounded-sm font-label text-label-sm whitespace-nowrap"
            >
              Policy Explorer
            </button>
          </div>
        </header>

        {/* Colorful Header Band */}
        <section className="border-b border-[#CFE0DA] bg-hero-wash">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                  Participating Insurers · Transparent Terms
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[#062B20] text-balance">
                  Insurance Policy Explorer
                </h1>
                <p className="font-body text-body-md text-[#314A42]">
                  Search, filter, and compare participating carrier policies side by side—with full
                  benefits, exclusions, eligibility, and claim timelines upfront.
                </p>
              </div>
              <button
                type="button"
                disabled={selectedCompare.length < 2}
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#445FE7] to-[#DE2567] text-white rounded-sm font-label text-label-md disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-95 transition-opacity duration-100 whitespace-nowrap shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  compare_arrows
                </span>
                <span className="tabular-nums">Compare Selected ({selectedCompare.length})</span>
              </button>
            </div>

            {/* Search & Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm pt-gutter-sm border-t border-[#C7DDD4]">
              <div className="md:col-span-5 relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-[#445FE7] absolute left-3 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by policy name, insurer, or benefit..."
                  className="w-full pl-9 pr-gutter-md py-gutter-sm bg-white border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                />
              </div>

              <div className="md:col-span-5 flex flex-wrap items-center gap-gutter-xs">
                {CATEGORY_OPTIONS.map((opt) => {
                  const isActive = activeCat === opt.value;
                  const activeStyle =
                    opt.value === 'all'
                      ? 'bg-gradient-to-r from-[#006C47] to-[#445FE7] text-white border-transparent'
                      : CAT_THEME[opt.value].filterActive;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setActiveCat(opt.value)}
                      className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm border inline-flex items-center gap-gutter-xs transition-colors duration-100 whitespace-nowrap ${
                        isActive
                          ? `${activeStyle} px-gutter-md`
                          : 'bg-white border-[#CBD8D2] text-[#1A2622] hover:border-[#445FE7]'
                      }`}
                    >
                      {opt.dot && (
                        <span
                          className={`w-2 h-2 rounded-full ${isActive ? 'bg-white' : opt.dot}`}
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Max monthly premium"
                  value={maxPremium}
                  onChange={(e) => setMaxPremium(Number(e.target.value))}
                  className="w-full px-gutter-sm py-gutter-sm bg-white border border-[#CBD8D2] rounded-sm font-label text-label-sm focus:border-[#445FE7] focus:outline-none"
                >
                  <option value={999}>Any premium</option>
                  <option value={75}>Up to $75/mo</option>
                  <option value={120}>Up to $120/mo</option>
                  <option value={200}>Up to $200/mo</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Policy Grid */}
        <main id="explorer" className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl">
          {filteredPolicies.length === 0 ? (
            <div className="bg-white border border-[#C7DDD4] rounded-md p-gutter-xl flex flex-col items-center gap-gutter-md text-center">
              <p className="font-title text-title-lg text-[#062B20]">
                No policies match those filters
              </p>
              <p className="font-body text-body-md text-[#4A6159] max-w-md">
                Try clearing your search term or widening the monthly premium range.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCat('all');
                  setMaxPremium(999);
                }}
                className="px-gutter-md py-gutter-xs bg-[#445FE7] text-white rounded-sm font-label text-label-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredPolicies.map((p) => {
                const isChecked = selectedCompare.includes(p.id);
                const theme = CAT_THEME[p.category];
                return (
                  <article
                    key={p.id}
                    className={`h-full bg-white border rounded-md overflow-hidden flex flex-col justify-between shadow-sm transition-colors duration-100 ${
                      isChecked ? 'border-[#062B20] ring-2 ring-[#445FE7]/30' : theme.border
                    }`}
                  >
                    <div className={`h-1.5 ${theme.bar}`} />
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                      <div className="flex flex-col gap-gutter-sm">
                        <header className="flex items-center justify-between gap-gutter-sm">
                          <div>
                            <h3 className="font-title text-title-lg text-[#062B20] text-balance">
                              {p.name}
                            </h3>
                            <p className={`font-label text-label-sm ${theme.text}`}>
                              {p.company} · {p.category}
                            </p>
                          </div>
                          <span className={`w-3 h-3 rounded-full ${p.dotClass} shrink-0`} />
                        </header>
                        <div className={`flex items-baseline justify-between px-gutter-sm py-gutter-xs rounded-sm ${theme.bg} gap-gutter-xs`}>
                          <span className="font-title text-title-md text-[#062B20] tabular-nums">
                            {p.coverage}
                          </span>
                          <span className={`font-label text-label-md ${theme.text} tabular-nums whitespace-nowrap`}>
                            ${p.premium}/mo · {p.duration}
                          </span>
                        </div>
                        <div className="flex flex-col gap-gutter-xs font-body text-body-md text-[#4A6159]">
                          <p>
                            <strong className="text-[#1A2622] font-medium">Benefits:</strong>{' '}
                            {p.benefits}
                          </p>
                          <p>
                            <strong className="text-[#1A2622] font-medium">Exclusions:</strong>{' '}
                            {p.exclusions}
                          </p>
                          <p>
                            <strong className="text-[#1A2622] font-medium">Claims:</strong>{' '}
                            {p.claims}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/50">
                        <label className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-[#4A6159] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleCompare(p.id)}
                            className="rounded-sm accent-[#445FE7]"
                          />
                          <span>Select to compare</span>
                        </label>
                        <footer className="flex items-center gap-gutter-sm">
                          <button
                            type="button"
                            onClick={() => onOpenPolicyModal(p)}
                            className={`flex-1 px-gutter-sm py-gutter-xs text-white rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap ${theme.btn}`}
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onRequestCallback(p)}
                            className="flex-1 px-gutter-sm py-gutter-xs bg-white border border-light-outline-variant rounded-sm font-label text-label-md text-[#1A2622] hover:border-[#006C47] transition-colors duration-100 whitespace-nowrap"
                          >
                            Request Callback
                          </button>
                        </footer>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Selected Insurance Policies Comparison"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-[#0B1F1A]/45 backdrop-blur-[2px]"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white border border-[#C7D2FE] rounded-md overflow-hidden shadow-xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-rainbow-stripe shrink-0" />
            <header className="p-gutter-lg bg-hero-wash flex items-center justify-between border-b border-[#CFE0DA] shrink-0">
              <div>
                <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                  Side-by-Side Comparison
                </span>
                <h2 className="font-headline text-headline-md text-[#062B20]">
                  Selected Insurance Policies
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="w-8 h-8 bg-white border border-light-outline-variant rounded-sm flex items-center justify-center hover:border-[#445FE7]"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </header>

            <div className="overflow-auto p-gutter-lg">
              <table className="w-full border-collapse text-left font-body text-body-md">
                <thead>
                  <tr className="border-b border-[#CFE0DA]">
                    <th className="py-gutter-sm pr-gutter-md font-label text-label-sm text-[#4A6159]">
                      Attribute
                    </th>
                    {comparePolicies.map((p) => (
                      <th
                        key={p.id}
                        className={`py-gutter-sm px-gutter-md font-title text-title-md ${CAT_THEME[p.category].text}`}
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Carrier', (p: PolicyItem) => p.company],
                    ['Category', (p: PolicyItem) => p.category],
                    ['Coverage', (p: PolicyItem) => p.coverage],
                    ['Monthly Premium', (p: PolicyItem) => `$${p.premium}/mo`],
                    ['Duration', (p: PolicyItem) => p.duration],
                    ['Benefits', (p: PolicyItem) => p.benefits],
                    ['Exclusions', (p: PolicyItem) => p.exclusions],
                    ['Eligibility', (p: PolicyItem) => p.eligibility],
                    ['Claims', (p: PolicyItem) => p.claims],
                  ].map(([label, getter]) => (
                    <tr
                      key={label as string}
                      className="border-b border-dashed border-[#D3E4DC]"
                    >
                      <td className="py-gutter-sm pr-gutter-md font-label text-label-md text-[#062B20] whitespace-nowrap">
                        {label as string}
                      </td>
                      {comparePolicies.map((p) => (
                        <td
                          key={p.id}
                          className="py-gutter-sm px-gutter-md text-[#4A6159] tabular-nums"
                        >
                          {(getter as (x: PolicyItem) => string)(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
