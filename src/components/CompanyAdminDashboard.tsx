import React from 'react';
import { AgentPerformance, TOP_NORTHSTAR_POLICIES } from '../data/insureGrowData';

interface CompanyAdminDashboardProps {
  agents: AgentPerformance[];
  onAutoRouteLeads: () => void;
  onOpenRoleModal: () => void;
}

const POLICY_BARS = [
  { bg: 'bg-[#F3F6FF]', border: 'border-[#C7D2FE]', text: 'text-[#2D45BF]', fill: 'bg-[#445FE7]', width: '88%' },
  { bg: 'bg-[#FEFCE8]', border: 'border-[#FDE047]', text: 'text-[#856404]', fill: 'bg-[#E0B808]', width: '74%' },
  { bg: 'bg-[#FFF1F5]', border: 'border-[#FBCFE8]', text: 'text-[#A6174B]', fill: 'bg-[#DE2567]', width: '62%' },
];

export const CompanyAdminDashboard: React.FC<CompanyAdminDashboardProps> = ({
  agents,
  onAutoRouteLeads,
  onOpenRoleModal,
}) => {
  const totalLeads = agents.reduce((acc, a) => acc + a.activeLeads, 0) + 422;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas pb-24">
      <aside className="hidden lg:flex lg:w-14 shrink-0 flex-col items-center justify-between py-gutter-lg bg-spine-company text-white min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-gutter-md">
          <div className="w-8 h-8 bg-white/20 text-white border border-white/30 flex items-center justify-center rounded-sm">
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#BAE6FD]" />
        </div>
        <div className="vertical-spine-text font-label text-label-sm text-white/85 tracking-widest uppercase select-none">
          InsureGrow AI · Company Admin · CMP-04
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#C7D2FE]">
          <div className="h-1 w-full bg-rainbow-stripe" />
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div className="lg:hidden w-8 h-8 bg-gradient-to-br from-[#1E3A8A] to-[#445FE7] text-white flex items-center justify-center rounded-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
              </div>
              <span className="font-title text-title-lg text-[#062B20] whitespace-nowrap">
                InsureGrow AI
              </span>
              <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider whitespace-nowrap">
                Company Admin
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="hidden sm:inline font-label text-label-sm text-[#4A6159] whitespace-nowrap">
                Northstar Assurance Co.
              </span>
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs bg-[#F0F4FF] text-[#1E3A8A] border border-[#C7D2FE] hover:border-[#445FE7] rounded-sm font-label text-label-md whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  swap_horiz
                </span>
                <span>Switch Role</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
          <section className="flex flex-col gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                Carrier Growth Telemetry
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                Northstar Assurance Performance
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              <article className="bg-[#F3F6FF] border border-[#C7D2FE] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#445FE7]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#2D45BF] uppercase tracking-wider">
                    Monthly Policy Sales
                  </span>
                  <span className="font-headline text-headline-lg text-[#1E3A8A] tabular-nums">
                    142
                  </span>
                  <span className="font-body text-body-md text-[#008C52]">
                    +24% vs. prior month
                  </span>
                </div>
              </article>

              <article className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#00B86C]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#00714B] uppercase tracking-wider">
                    Qualified AI Leads
                  </span>
                  <span className="font-headline text-headline-lg text-[#006C47] tabular-nums">
                    {totalLeads}
                  </span>
                  <span className="font-body text-body-md text-[#1F5E46]">
                    Avg. protection gap $640k
                  </span>
                </div>
              </article>

              <article className="bg-[#FEFCE8] border border-[#FDE047] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#E0B808]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#856404] uppercase tracking-wider">
                    Active Agents
                  </span>
                  <span className="font-headline text-headline-lg text-[#715505] tabular-nums">
                    {15 + agents.length}
                  </span>
                  <span className="font-body text-body-md text-[#5A470A]">
                    94% SLA callback adherence
                  </span>
                </div>
              </article>

              <article className="bg-[#FFF1F5] border border-[#FBCFE8] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#DE2567]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#A6174B] uppercase tracking-wider">
                    New Annualized Premium
                  </span>
                  <span className="font-headline text-headline-lg text-[#BE123C] tabular-nums">
                    $116,400
                  </span>
                  <span className="font-body text-body-md text-[#7B2846]">
                    Across 6 active policy lines
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-7 bg-white border border-[#C7D2FE] rounded-md overflow-hidden shadow-sm">
              <div className="p-gutter-lg border-b border-[#C7D2FE] bg-gradient-to-r from-[#F0F4FF] to-[#ECFDF5] flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-lg text-[#062B20]">
                  Agent Performance &amp; Lead Load
                </h2>
                <button
                  type="button"
                  onClick={onAutoRouteLeads}
                  className="px-gutter-md py-gutter-xs bg-gradient-to-r from-[#445FE7] to-[#1D4ED8] text-white rounded-sm font-label text-label-sm hover:opacity-95 transition-opacity duration-100 whitespace-nowrap"
                >
                  Auto-Route Leads
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-body text-body-md">
                  <thead>
                    <tr className="border-b border-[#DCE4F5] bg-[#F8FAFF] font-label text-label-sm text-[#3B4C80] uppercase tracking-wider">
                      <th className="py-gutter-sm px-gutter-md">Agent</th>
                      <th className="py-gutter-sm px-gutter-md">Active Leads</th>
                      <th className="py-gutter-sm px-gutter-md">Converted</th>
                      <th className="py-gutter-sm px-gutter-md">Win Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6ECF8]">
                    {agents.map((a) => (
                      <tr key={a.id} className="hover:bg-[#F5F8FF]">
                        <td className="py-gutter-md px-gutter-md font-title text-title-md text-[#062B20]">
                          {a.name}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums text-[#1E3A8A]">
                          {a.activeLeads}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums text-[#062B20]">
                          {a.converted}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums font-medium text-[#008C52]">
                          {a.winRate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#C7D2FE] rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-title text-title-lg text-[#062B20] border-b border-[#DCE4F5] pb-gutter-sm">
                Top Converting Northstar Policies
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                {TOP_NORTHSTAR_POLICIES.map((pol, idx) => {
                  const style = POLICY_BARS[idx % POLICY_BARS.length];
                  return (
                    <div
                      key={pol.name}
                      className={`p-gutter-md border ${style.border} ${style.bg} rounded-md flex flex-col gap-gutter-xs`}
                    >
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <div>
                          <div className="font-title text-title-md text-[#062B20]">{pol.name}</div>
                          <div className="font-label text-label-sm text-[#4A6159]">
                            {pol.stats}
                          </div>
                        </div>
                        <span className={`font-label text-label-md ${style.text} tabular-nums whitespace-nowrap`}>
                          {pol.rate}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/80 rounded-full overflow-hidden mt-1">
                        <div className={`h-full ${style.fill}`} style={{ width: style.width }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
