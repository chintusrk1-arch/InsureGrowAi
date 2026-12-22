import React from 'react';
import { PolicyCategory, PolicyItem } from '../data/insureGrowData';

interface PolicyModalProps {
  policy: PolicyItem | null;
  onClose: () => void;
  onRequestCallback: (policy: PolicyItem) => void;
}

const CAT_STYLES: Record<PolicyCategory, { bar: string; headerBg: string; text: string; btn: string }> = {
  Life: { bar: 'bg-[#445FE7]', headerBg: 'bg-[#F0F4FF]', text: 'text-[#2D45BF]', btn: 'bg-[#445FE7] hover:bg-[#334CD1]' },
  Health: { bar: 'bg-[#00B86C]', headerBg: 'bg-[#ECFDF5]', text: 'text-[#00714B]', btn: 'bg-[#008C52] hover:bg-[#006C47]' },
  Business: { bar: 'bg-[#E0B808]', headerBg: 'bg-[#FEFCE8]', text: 'text-[#856404]', btn: 'bg-[#B48A04] hover:bg-[#916E03]' },
  Disability: { bar: 'bg-[#DE2567]', headerBg: 'bg-[#FFF1F5]', text: 'text-[#A6174B]', btn: 'bg-[#DE2567] hover:bg-[#B81C54]' },
  Property: { bar: 'bg-[#D53811]', headerBg: 'bg-[#FFF3EF]', text: 'text-[#9E280B]', btn: 'bg-[#D53811] hover:bg-[#B02D0D]' },
};

export const PolicyModal: React.FC<PolicyModalProps> = ({ policy, onClose, onRequestCallback }) => {
  if (!policy) return null;

  const theme = CAT_STYLES[policy.category];

  const rows: Array<[string, string]> = [
    ['Category', policy.category],
    ['Coverage & Duration', `${policy.coverage} · ${policy.duration}`],
    ['Estimated Premium', `$${policy.premium} / month (subject to underwriting)`],
    ['Key Benefits', policy.benefits],
    ...(policy.waitingPeriod ? [['Waiting Period', policy.waitingPeriod] as [string, string]] : []),
    ['Exclusions', policy.exclusions],
    ['Eligibility', policy.eligibility],
    ['Claims', policy.claims],
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={policy.name}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-[#0B1F1A]/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-1.5 w-full ${theme.bar}`} />

        <header className={`p-gutter-lg ${theme.headerBg} flex items-start justify-between border-b border-light-outline-variant/60`}>
          <div>
            <span className={`font-label text-label-sm ${theme.text} uppercase tracking-wider`}>
              {policy.company} · {policy.category}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">{policy.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy details"
            className="w-8 h-8 bg-white border border-light-outline-variant rounded-sm flex items-center justify-center hover:border-light-primary transition-colors duration-100"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
          {rows.map(([label, val]) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row sm:justify-between gap-gutter-xs py-gutter-xs border-b border-dashed border-light-outline-variant last:border-b-0"
            >
              <span className="font-label text-label-md text-light-on-surface shrink-0">{label}</span>
              <span className="font-body text-body-md text-light-on-surface-variant sm:text-right">{val}</span>
            </div>
          ))}
        </div>

        <footer className="px-gutter-lg py-gutter-md bg-light-surface-container-low/70 border-t border-light-outline-variant/60 flex justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-xs bg-white border border-light-outline-variant rounded-sm font-label text-label-md hover:border-light-primary transition-colors duration-100"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onRequestCallback(policy);
              onClose();
            }}
            className={`px-gutter-md py-gutter-xs text-white rounded-sm font-label text-label-md transition-colors duration-100 ${theme.btn}`}
          >
            Request Callback
          </button>
        </footer>
      </div>
    </div>
  );
};
