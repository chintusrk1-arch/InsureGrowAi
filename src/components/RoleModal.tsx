import React from 'react';
import { PortalRoute } from '../data/insureGrowData';

interface RoleModalProps {
  open: boolean;
  currentRoute: PortalRoute;
  onClose: () => void;
  onSelectRoute: (route: PortalRoute) => void;
}

export const RoleModal: React.FC<RoleModalProps> = ({ open, currentRoute, onClose, onSelectRoute }) => {
  if (!open) return null;

  const isCustomer = currentRoute === 'gap-finder' || currentRoute === 'policy-explorer';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Select InsureGrow AI Portal"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-[#0B1F1A]/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest border border-[#C7D7D2] rounded-md overflow-hidden shadow-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-rainbow-stripe" />

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between border-b border-light-outline-variant/60 pb-gutter-sm">
            <div>
              <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider">
                Role-Based Access
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Select InsureGrow AI Portal
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 border border-light-outline-variant rounded-sm flex items-center justify-center hover:border-[#445FE7] hover:bg-[#F1F4FF] transition-colors duration-100"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                onSelectRoute('gap-finder');
                onClose();
              }}
              className={`p-gutter-md border rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-100 ${
                isCustomer
                  ? 'border-[#00B86C] bg-[#ECFDF5]'
                  : 'border-[#D2E8DE] bg-[#F7FDF9] hover:border-[#00B86C]'
              }`}
            >
              <span className="w-8 h-8 rounded-sm bg-[#00B86C] text-white flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-[18px]">person</span>
              </span>
              <span className="font-title text-title-md text-[#064E3B]">Customer Portal</span>
              <span className="font-body text-body-md text-[#166552]">
                {isCustomer ? 'Active · Gap Finder & Policy Explorer' : 'Gap Finder & Policy Explorer'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectRoute('agent');
                onClose();
              }}
              className={`p-gutter-md border rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-100 ${
                currentRoute === 'agent'
                  ? 'border-[#0F766E] bg-[#F0FDFA]'
                  : 'border-[#CBE7E3] bg-[#F7FEFC] hover:border-[#0F766E]'
              }`}
            >
              <span className="w-8 h-8 rounded-sm bg-[#0F766E] text-white flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-[18px]">support_agent</span>
              </span>
              <span className="font-title text-title-md text-[#115E59]">Insurance Agent</span>
              <span className="font-body text-body-md text-[#1E6B64]">
                {currentRoute === 'agent' ? 'Active · Assigned leads & callbacks' : 'Assigned leads & callbacks'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectRoute('company-admin');
                onClose();
              }}
              className={`p-gutter-md border rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-100 ${
                currentRoute === 'company-admin'
                  ? 'border-[#445FE7] bg-[#EEF2FF]'
                  : 'border-[#D3DBFA] bg-[#F8F9FF] hover:border-[#445FE7]'
              }`}
            >
              <span className="w-8 h-8 rounded-sm bg-[#445FE7] text-white flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-[18px]">apartment</span>
              </span>
              <span className="font-title text-title-md text-[#1E3A8A]">Company Admin</span>
              <span className="font-body text-body-md text-[#314B9E]">
                {currentRoute === 'company-admin' ? 'Active · Carrier metrics & agents' : 'Carrier metrics & agents'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectRoute('super-admin');
                onClose();
              }}
              className={`p-gutter-md border rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-100 ${
                currentRoute === 'super-admin'
                  ? 'border-[#DE2567] bg-[#FFF1F5]'
                  : 'border-[#F5D0DE] bg-[#FFF8FA] hover:border-[#DE2567]'
              }`}
            >
              <span className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#6D28D9] to-[#DE2567] text-white flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
              </span>
              <span className="font-title text-title-md text-[#831843]">Super Admin</span>
              <span className="font-body text-body-md text-[#9D174D]">
                {currentRoute === 'super-admin' ? 'Active · Platform governance & RBAC' : 'Platform governance & RBAC'}
              </span>
            </button>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant/60 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onSelectRoute('sign-in');
                onClose();
              }}
              className="font-label text-label-md text-[#445FE7] hover:underline inline-flex items-center gap-gutter-xs"
            >
              <span>Go to Role-Based Sign In</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
