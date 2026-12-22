import React, { useMemo, useState } from 'react';
import { LeadRecord } from '../data/insureGrowData';

interface AgentDashboardProps {
  leads: LeadRecord[];
  onUpdateLead: (leadId: string, updater: (l: LeadRecord) => LeadRecord) => void;
  onOpenRoleModal: () => void;
  onToast: (msg: string) => void;
}

const STATUS_COLOR: Record<LeadRecord['status'], string> = {
  'Callback Requested': 'text-[#DE2567]',
  'New AI Lead': 'text-[#445FE7]',
  'Proposal Sent': 'text-[#B48A04]',
  Converted: 'text-[#008C52]',
  'Spoke — Interested': 'text-[#0F766E]',
  'Follow-Up Scheduled': 'text-[#D53811]',
  'Left Voicemail': 'text-[#64748B]',
};

export const AgentDashboard: React.FC<AgentDashboardProps> = ({
  leads,
  onUpdateLead,
  onOpenRoleModal,
  onToast,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'Callback Requested' | 'New AI Lead'>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id ?? 'l1');
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callOutcome, setCallOutcome] = useState<LeadRecord['status']>('Spoke — Interested');
  const [callFollowUp, setCallFollowUp] = useState('Tomorrow · 10:30 AM');
  const [callNotes, setCallNotes] = useState('');

  const filteredLeads = useMemo(
    () => leads.filter((l) => activeFilter === 'all' || l.status === activeFilter),
    [leads, activeFilter]
  );

  const selectedLead = leads.find((l) => l.id === selectedLeadId) ?? leads[0];

  const callbackCount = leads.filter((l) => l.status === 'Callback Requested').length + 5;
  const convertedCount = leads.filter((l) => l.status === 'Converted').length;
  const totalAssigned = 20 + leads.length;

  const handleSaveCallLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    onUpdateLead(selectedLead.id, (l) => ({
      ...l,
      note: `${callOutcome} (${callFollowUp}): ${callNotes.trim()}`,
      status: callOutcome === 'Converted' || callOutcome === 'Proposal Sent' ? callOutcome : l.status,
    }));
    setCallModalOpen(false);
    setCallNotes('');
    onToast(`Call logged for ${selectedLead.name} (${callOutcome}).`);
  };

  const handleMarkConverted = () => {
    if (!selectedLead) return;
    onUpdateLead(selectedLead.id, (l) => ({ ...l, status: 'Converted' }));
    onToast(`${selectedLead.name} marked as Converted.`);
  };

  const handleSendProposal = () => {
    if (!selectedLead) return;
    onUpdateLead(selectedLead.id, (l) => ({ ...l, status: 'Proposal Sent' }));
    onToast(`Proposal sent to ${selectedLead.name}.`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas pb-24">
      <aside className="hidden lg:flex lg:w-14 shrink-0 flex-col items-center justify-between py-gutter-lg bg-spine-agent text-white min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-gutter-md">
          <div className="w-8 h-8 bg-white/20 text-white border border-white/30 flex items-center justify-center rounded-sm">
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#8AF5BE]" />
        </div>
        <div className="vertical-spine-text font-label text-label-sm text-white/85 tracking-widest uppercase select-none">
          InsureGrow AI · Agent Workspace · AGT-03
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#CFE0DA]">
          <div className="h-1 w-full bg-rainbow-stripe" />
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div className="lg:hidden w-8 h-8 bg-gradient-to-br from-[#006C47] to-[#0F766E] text-white flex items-center justify-center rounded-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
              </div>
              <span className="font-title text-title-lg text-[#062B20] whitespace-nowrap">
                InsureGrow AI
              </span>
              <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider whitespace-nowrap">
                Agent
              </span>
            </div>

            <nav aria-label="Agent Navigation" className="hidden md:flex items-center gap-gutter-xs">
              <a
                href="#pipeline"
                className="px-gutter-md py-gutter-xs bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm font-label text-label-md whitespace-nowrap"
              >
                Assigned Leads
              </a>
              <a
                href="#callbacks"
                className="px-gutter-md py-gutter-xs text-[#31423D] hover:bg-[#ECFDF5] rounded-sm font-label text-label-md whitespace-nowrap"
              >
                Callback Queue
              </a>
            </nav>

            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="hidden sm:inline font-label text-label-sm text-[#4A6159] whitespace-nowrap">
                Elena Rostova · Lic #482910
              </span>
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs bg-[#ECFDF5] text-[#006C47] border border-[#A7F3D0] hover:border-[#008C52] rounded-sm font-label text-label-md whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  swap_horiz
                </span>
                <span>Switch Role</span>
              </button>
            </div>
          </div>
        </header>

        <main
          id="pipeline"
          className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl"
        >
          <section className="flex flex-col gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                Conversion Pipeline
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                Assigned Leads &amp; Gap Conversions
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              <article className="bg-[#F3F6FF] border border-[#C7D2FE] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#445FE7]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#2D45BF] uppercase tracking-wider">
                    Assigned Leads
                  </span>
                  <span className="font-headline text-headline-lg text-[#1E3A8A] tabular-nums">
                    {totalAssigned}
                  </span>
                  <span className="font-body text-body-md text-[#3B4C80]">
                    6 new AI Gap assessments today
                  </span>
                </div>
              </article>

              <article className="bg-[#FFF1F5] border border-[#FBCFE8] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#DE2567]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#A6174B] uppercase tracking-wider">
                    Pending Callbacks
                  </span>
                  <span className="font-headline text-headline-lg text-[#BE123C] tabular-nums">
                    {callbackCount}
                  </span>
                  <span className="font-body text-body-md text-[#7B2846]">
                    High-intent policy requests
                  </span>
                </div>
              </article>

              <article className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#00B86C]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#00714B] uppercase tracking-wider">
                    Conversion Rate
                  </span>
                  <span className="font-headline text-headline-lg text-[#006C47] tabular-nums">
                    {(31.4 + convertedCount * 1.2).toFixed(1)}%
                  </span>
                  <span className="font-body text-body-md text-[#1F5E46]">
                    +6.2% vs. last 30 days
                  </span>
                </div>
              </article>

              <article className="bg-[#FEFCE8] border border-[#FDE047] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#E0B808]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#856404] uppercase tracking-wider">
                    Bound Monthly Premium
                  </span>
                  <span className="font-headline text-headline-lg text-[#715505] tabular-nums">
                    ${(18420 + convertedCount * 210).toLocaleString('en-US')}
                  </span>
                  <span className="font-body text-body-md text-[#5A470A]">
                    Across {19 + convertedCount} converted households
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-8 bg-white border border-[#C7DDD4] rounded-md overflow-hidden shadow-sm">
              <div className="p-gutter-lg border-b border-[#DCECE5] flex flex-wrap items-center justify-between gap-gutter-sm bg-gradient-to-r from-[#ECFDF5] to-[#F3F6FF]">
                <h2 className="font-title text-title-lg text-[#062B20]">
                  Qualified Lead Queue
                </h2>
                <div className="flex flex-wrap gap-gutter-xs">
                  {(
                    [
                      { key: 'all', label: 'All', active: 'bg-[#006C47] text-white' },
                      { key: 'Callback Requested', label: 'Callbacks', active: 'bg-[#DE2567] text-white' },
                      { key: 'New AI Lead', label: 'New AI Leads', active: 'bg-[#445FE7] text-white' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm transition-colors duration-100 whitespace-nowrap ${
                        activeFilter === f.key
                          ? f.active
                          : 'bg-white border border-[#CBD8D2] text-[#1A2622] hover:border-[#008C52]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#DCECE5] bg-[#F6FAF8] font-label text-label-sm text-[#4A6159] uppercase tracking-wider">
                      <th className="py-gutter-sm px-gutter-md">Prospect</th>
                      <th className="py-gutter-sm px-gutter-md">Est. Gap</th>
                      <th className="py-gutter-sm px-gutter-md">Budget</th>
                      <th className="py-gutter-sm px-gutter-md">Status</th>
                      <th className="py-gutter-sm px-gutter-md text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4EFEA] font-body text-body-md">
                    {filteredLeads.map((l) => (
                      <tr
                        key={l.id}
                        className={
                          selectedLead?.id === l.id
                            ? 'bg-[#ECFDF5]/60'
                            : 'hover:bg-[#F7FAF9]'
                        }
                      >
                        <td className="py-gutter-md px-gutter-md">
                          <div className="font-title text-title-md text-[#062B20]">{l.name}</div>
                          <div className="font-label text-label-sm text-[#4A6159]">{l.interest}</div>
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums font-title text-title-md text-[#DE2567] whitespace-nowrap">
                          {l.gap}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums text-[#1E3A8A] whitespace-nowrap">
                          {l.budget}
                        </td>
                        <td
                          className={`py-gutter-md px-gutter-md font-label text-label-sm whitespace-nowrap ${STATUS_COLOR[l.status]}`}
                        >
                          {l.status}
                        </td>
                        <td className="py-gutter-md px-gutter-md text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedLeadId(l.id)}
                            className="px-gutter-sm py-gutter-xs bg-white border border-[#C7D2FE] text-[#2D45BF] rounded-sm font-label text-label-sm hover:bg-[#F0F4FF] transition-colors duration-100 whitespace-nowrap"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedLead && (
              <aside
                id="callbacks"
                className="lg:col-span-4 bg-white border border-[#A7F3D0] rounded-md overflow-hidden shadow-sm"
              >
                <div className="h-1.5 bg-gradient-to-r from-[#00B86C] to-[#445FE7]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <header className="border-b border-[#DCECE5] pb-gutter-sm">
                    <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                      Selected Lead Brief
                    </span>
                    <h3 className="font-title text-title-lg text-[#062B20]">
                      {selectedLead.name}
                    </h3>
                    <p className="font-body text-body-md text-[#4A6159]">{selectedLead.meta}</p>
                  </header>

                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex justify-between py-gutter-xs border-b border-dashed border-[#D3E4DC]">
                      <span className="font-body text-body-md text-[#4A6159]">
                        Protection Gap (Est.)
                      </span>
                      <span className="font-title text-title-md text-[#DE2567] tabular-nums">
                        {selectedLead.gap}
                      </span>
                    </div>
                    <div className="flex justify-between py-gutter-xs border-b border-dashed border-[#D3E4DC]">
                      <span className="font-body text-body-md text-[#4A6159]">Target Budget</span>
                      <span className="font-title text-title-md text-[#1E3A8A] tabular-nums">
                        {selectedLead.budget}
                      </span>
                    </div>
                    <div className="flex justify-between py-gutter-xs gap-gutter-sm">
                      <span className="font-body text-body-md text-[#4A6159] shrink-0">
                        Matched Interest
                      </span>
                      <span className="font-label text-label-md text-[#006C47] text-right">
                        {selectedLead.interest}
                      </span>
                    </div>
                  </div>

                  <div className="p-gutter-md bg-[#F0F4FF] border border-[#C7D2FE] rounded-sm">
                    <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                      AI Advisor Note
                    </span>
                    <p className="font-body text-body-md text-[#1E3A8A] mt-gutter-xs">
                      {selectedLead.note}
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setCallOutcome('Spoke — Interested');
                        setCallFollowUp('Tomorrow · 10:30 AM');
                        setCallNotes('');
                        setCallModalOpen(true);
                      }}
                      className="w-full py-gutter-sm bg-gradient-to-r from-[#445FE7] to-[#1D4ED8] text-white rounded-sm font-label text-label-md hover:opacity-95 transition-opacity duration-100"
                    >
                      Log Customer Call
                    </button>
                    <button
                      type="button"
                      onClick={handleSendProposal}
                      className="w-full py-gutter-sm bg-[#FEFCE8] border border-[#E0B808] text-[#715505] rounded-sm font-label text-label-md hover:bg-[#FEF9C3] transition-colors duration-100"
                    >
                      Send Policy Proposal
                    </button>
                    <button
                      type="button"
                      onClick={handleMarkConverted}
                      className="w-full py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#00B86C] text-white rounded-sm font-label text-label-md hover:opacity-95 transition-opacity duration-100"
                    >
                      Mark Converted Policy
                    </button>
                  </div>
                </div>
              </aside>
            )}
          </section>
        </main>
      </div>

      {callModalOpen && selectedLead && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Log Customer Call"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-[#0B1F1A]/45 backdrop-blur-[2px]"
          onClick={() => setCallModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border border-[#A7F3D0] rounded-md overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 bg-gradient-to-r from-[#00B86C] to-[#445FE7]" />
            <header className="p-gutter-lg bg-[#ECFDF5] flex items-center justify-between border-b border-[#A7F3D0]">
              <div>
                <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                  Customer Contact Log
                </span>
                <h2 className="font-headline text-headline-md text-[#062B20]">
                  Log Call — {selectedLead.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCallModalOpen(false)}
                aria-label="Close call log modal"
                className="w-8 h-8 bg-white border border-[#A7F3D0] rounded-sm flex items-center justify-center hover:border-[#008C52]"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </header>

            <form onSubmit={handleSaveCallLog} className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-[#1A2622]">Call Outcome</span>
                  <select
                    value={callOutcome}
                    onChange={(e) => setCallOutcome(e.target.value as LeadRecord['status'])}
                    className="w-full px-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md focus:border-[#008C52] focus:outline-none focus:ring-1 focus:ring-[#008C52]"
                  >
                    <option value="Spoke — Interested">Spoke — Interested</option>
                    <option value="Follow-Up Scheduled">Follow-Up Scheduled</option>
                    <option value="Left Voicemail">Left Voicemail</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Converted">Policy Bound (Converted)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-[#1A2622]">Next Follow-Up</span>
                  <input
                    type="text"
                    value={callFollowUp}
                    onChange={(e) => setCallFollowUp(e.target.value)}
                    className="w-full px-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md focus:border-[#008C52] focus:outline-none focus:ring-1 focus:ring-[#008C52]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#1A2622]">
                  Call Summary &amp; Coverage Notes
                </span>
                <textarea
                  rows={3}
                  required
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="e.g. Confirmed $886k gap estimate; sending 20-year term + disability rider comparison."
                  className="w-full px-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md focus:border-[#008C52] focus:outline-none focus:ring-1 focus:ring-[#008C52]"
                />
              </label>

              <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setCallModalOpen(false)}
                  className="px-gutter-md py-gutter-sm bg-white border border-[#C7DDD4] rounded-sm font-label text-label-md text-[#1A2622]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#00B86C] text-white rounded-sm font-label text-label-md hover:opacity-95"
                >
                  Save Call Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
