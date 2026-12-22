import React, { useState } from 'react';
import { InsurerRecord, RBAC_ROLES } from '../data/insureGrowData';

interface SuperAdminDashboardProps {
  insurers: InsurerRecord[];
  onAddInsurer: (insurer: InsurerRecord) => void;
  onOpenRoleModal: () => void;
  onToast: (msg: string) => void;
}

const RBAC_STYLES = [
  { bg: 'bg-[#F5F3FF]', border: 'border-[#DDD6FE]', title: 'text-[#5B21B6]', bar: 'bg-[#6D28D9]' },
  { bg: 'bg-[#F0F4FF]', border: 'border-[#C7D2FE]', title: 'text-[#1E3A8A]', bar: 'bg-[#445FE7]' },
  { bg: 'bg-[#ECFDF5]', border: 'border-[#A7F3D0]', title: 'text-[#065F46]', bar: 'bg-[#00B86C]' },
  { bg: 'bg-[#FFF1F5]', border: 'border-[#FBCFE8]', title: 'text-[#9D174D]', bar: 'bg-[#DE2567]' },
];

export const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({
  insurers,
  onAddInsurer,
  onOpenRoleModal,
  onToast,
}) => {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [carrierName, setCarrierName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [naicCode, setNaicCode] = useState('');
  const [primaryLine, setPrimaryLine] = useState('Life & Term');

  const pendingCount = insurers.filter((i) => i.status === 'Pending Review').length + 2;

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = carrierName.trim();
    if (!trimmedName) return;
    onAddInsurer({
      id: `i-${Date.now()}`,
      name: trimmedName,
      policies: 0,
      leads: 0,
      status: 'Pending Review',
      adminEmail: adminEmail.trim(),
      naicCode: naicCode.trim(),
      primaryLine,
    });
    setInviteOpen(false);
    setCarrierName('');
    setAdminEmail('');
    setNaicCode('');
    onToast(`Onboarding invite sent to ${trimmedName}.`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-canvas pb-24">
      <aside className="hidden lg:flex lg:w-14 shrink-0 flex-col items-center justify-between py-gutter-lg bg-spine-super text-white min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-gutter-md">
          <div className="w-8 h-8 bg-white/20 text-white border border-white/30 flex items-center justify-center rounded-sm">
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#FBCFE8]" />
        </div>
        <div className="vertical-spine-text font-label text-label-sm text-white/85 tracking-widest uppercase select-none">
          InsureGrow AI · Super Admin · SYS-05
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#F5D0DE]">
          <div className="h-1 w-full bg-rainbow-stripe" />
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div className="lg:hidden w-8 h-8 bg-gradient-to-br from-[#6D28D9] to-[#DE2567] text-white flex items-center justify-center rounded-sm shrink-0">
                <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
              </div>
              <span className="font-title text-title-lg text-[#062B20] whitespace-nowrap">
                InsureGrow AI
              </span>
              <span className="font-label text-label-sm text-[#DE2567] uppercase tracking-wider whitespace-nowrap">
                Super Admin
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="hidden sm:inline font-label text-label-sm text-[#4A6159] whitespace-nowrap">
                Platform Governance
              </span>
              <button
                type="button"
                onClick={onOpenRoleModal}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs bg-[#FFF1F5] text-[#9D174D] border border-[#FBCFE8] hover:border-[#DE2567] rounded-sm font-label text-label-md whitespace-nowrap"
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
              <span className="font-label text-label-sm text-[#6D28D9] uppercase tracking-wider">
                Platform-Wide Control
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                InsureGrow AI Platform Console
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              <article className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#6D28D9]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#5B21B6] uppercase tracking-wider">
                    Participating Insurers
                  </span>
                  <span className="font-headline text-headline-lg text-[#4C1D95] tabular-nums">
                    {11 + insurers.length}
                  </span>
                  <span className="font-body text-body-md text-[#6D28D9]">
                    {pendingCount} pending compliance review
                  </span>
                </div>
              </article>

              <article className="bg-[#F3F6FF] border border-[#C7D2FE] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#445FE7]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#2D45BF] uppercase tracking-wider">
                    AI Gap Assessments
                  </span>
                  <span className="font-headline text-headline-lg text-[#1E3A8A] tabular-nums">
                    9,120
                  </span>
                  <span className="font-body text-body-md text-[#3B4C80]">
                    Last 30 days across portals
                  </span>
                </div>
              </article>

              <article className="bg-[#FFF3EF] border border-[#FED7AA] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#D53811]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#9E280B] uppercase tracking-wider">
                    Qualified Leads Routed
                  </span>
                  <span className="font-headline text-headline-lg text-[#9A3412] tabular-nums">
                    3,840
                  </span>
                  <span className="font-body text-body-md text-[#008C52]">
                    99.4% consent-verified
                  </span>
                </div>
              </article>

              <article className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-md overflow-hidden shadow-sm">
                <div className="h-1.5 bg-[#00B86C]" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-[#00714B] uppercase tracking-wider">
                    AI Conversion Lift
                  </span>
                  <span className="font-headline text-headline-lg text-[#006C47] tabular-nums">
                    +38%
                  </span>
                  <span className="font-body text-body-md text-[#1F5E46]">
                    Vs. static quote forms
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-7 bg-white border border-[#DDD6FE] rounded-md overflow-hidden shadow-sm">
              <div className="p-gutter-lg border-b border-[#DDD6FE] bg-gradient-to-r from-[#F5F3FF] via-[#F3F6FF] to-[#FFF1F5] flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-lg text-[#062B20]">
                  Participating Insurance Companies
                </h2>
                <button
                  type="button"
                  onClick={() => setInviteOpen(true)}
                  className="px-gutter-md py-gutter-xs bg-gradient-to-r from-[#6D28D9] to-[#DE2567] text-white rounded-sm font-label text-label-sm hover:opacity-95 transition-opacity duration-100 whitespace-nowrap"
                >
                  Invite Insurer
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-body text-body-md">
                  <thead>
                    <tr className="border-b border-[#E5E0FA] bg-[#FAF8FF] font-label text-label-sm text-[#5B21B6] uppercase tracking-wider">
                      <th className="py-gutter-sm px-gutter-md">Carrier</th>
                      <th className="py-gutter-sm px-gutter-md">Policies</th>
                      <th className="py-gutter-sm px-gutter-md">Leads</th>
                      <th className="py-gutter-sm px-gutter-md">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE7FA]">
                    {insurers.map((ins) => (
                      <tr key={ins.id} className="hover:bg-[#FAF8FF]">
                        <td className="py-gutter-md px-gutter-md font-title text-title-md text-[#062B20]">
                          {ins.name}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums text-[#1E3A8A]">
                          {ins.policies}
                        </td>
                        <td className="py-gutter-md px-gutter-md tabular-nums text-[#4C1D95]">
                          {ins.leads}
                        </td>
                        <td
                          className={`py-gutter-md px-gutter-md font-label text-label-sm whitespace-nowrap ${
                            ins.status === 'Active' ? 'text-[#008C52]' : 'text-[#D53811]'
                          }`}
                        >
                          {ins.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DDD6FE] rounded-md p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-title text-title-lg text-[#062B20] border-b border-[#E5E0FA] pb-gutter-sm">
                Role-Based Access Permissions
              </h2>
              <div className="flex flex-col gap-gutter-sm font-body text-body-md">
                {RBAC_ROLES.map((r, idx) => {
                  const style = RBAC_STYLES[idx % RBAC_STYLES.length];
                  return (
                    <div
                      key={r.title}
                      className={`border ${style.border} ${style.bg} rounded-md overflow-hidden`}
                    >
                      <div className={`h-1 ${style.bar}`} />
                      <div className="p-gutter-sm">
                        <div className={`font-title text-title-md ${style.title}`}>{r.title}</div>
                        <div className="text-[#374151]">{r.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>

      {inviteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Invite Participating Insurer"
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-[#0B1F1A]/45 backdrop-blur-[2px]"
          onClick={() => setInviteOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border border-[#DDD6FE] rounded-md overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 bg-gradient-to-r from-[#6D28D9] to-[#DE2567]" />
            <header className="p-gutter-lg bg-[#F5F3FF] flex items-center justify-between border-b border-[#DDD6FE]">
              <div>
                <span className="font-label text-label-sm text-[#6D28D9] uppercase tracking-wider">
                  Carrier Onboarding
                </span>
                <h2 className="font-headline text-headline-md text-[#062B20]">
                  Invite Participating Insurer
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                aria-label="Close invite modal"
                className="w-8 h-8 bg-white border border-[#DDD6FE] rounded-sm flex items-center justify-center hover:border-[#6D28D9]"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </header>

            <form onSubmit={handleInviteSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#1A2622]">
                  Insurance Company Name
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Crestview Life & Annuity"
                  value={carrierName}
                  onChange={(e) => setCarrierName(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm bg-[#FAF8FF] border border-[#DDD6FE] rounded-sm font-body text-body-md focus:border-[#6D28D9] focus:outline-none focus:ring-1 focus:ring-[#6D28D9]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-[#1A2622]">
                    Company Admin Email
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="admin@carrier.co"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full px-gutter-md py-gutter-sm bg-[#FAF8FF] border border-[#DDD6FE] rounded-sm font-body text-body-md focus:border-[#6D28D9] focus:outline-none focus:ring-1 focus:ring-[#6D28D9]"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-[#1A2622]">
                    NAIC / Carrier Code
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="NAIC-60491"
                    value={naicCode}
                    onChange={(e) => setNaicCode(e.target.value)}
                    className="w-full px-gutter-md py-gutter-sm bg-[#FAF8FF] border border-[#DDD6FE] rounded-sm font-body text-body-md tabular-nums focus:border-[#6D28D9] focus:outline-none focus:ring-1 focus:ring-[#6D28D9]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#1A2622]">
                  Primary Product Line
                </span>
                <select
                  value={primaryLine}
                  onChange={(e) => setPrimaryLine(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm bg-[#FAF8FF] border border-[#DDD6FE] rounded-sm font-body text-body-md focus:border-[#6D28D9] focus:outline-none focus:ring-1 focus:ring-[#6D28D9]"
                >
                  <option value="Life & Term">Life &amp; Term</option>
                  <option value="Health & PPO">Health &amp; PPO</option>
                  <option value="Income & Disability">Income &amp; Disability</option>
                  <option value="Commercial & Property">Commercial &amp; Property</option>
                </select>
              </label>

              <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="px-gutter-md py-gutter-sm bg-white border border-[#DDD6FE] rounded-sm font-label text-label-md text-[#1A2622]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#6D28D9] to-[#DE2567] text-white rounded-sm font-label text-label-md hover:opacity-95"
                >
                  Send Onboarding Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
