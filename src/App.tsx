/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvisorMessage,
  AgentPerformance,
  DEFAULT_PROFILE,
  INITIAL_AGENTS,
  INITIAL_INSURERS,
  INITIAL_LEADS,
  InsurerRecord,
  LeadRecord,
  PolicyItem,
  PortalRoute,
  ProtectionProfile,
  calculateGapStats,
  fmtUSD,
} from './data/insureGrowData';
import { CustomerPortalGapFinder } from './components/CustomerPortalGapFinder';
import { CustomerPortalPolicyExplorer } from './components/CustomerPortalPolicyExplorer';
import { RoleSignIn } from './components/RoleSignIn';
import { AgentDashboard } from './components/AgentDashboard';
import { CompanyAdminDashboard } from './components/CompanyAdminDashboard';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';
import { AdvisorDrawer } from './components/AdvisorDrawer';
import { RoleModal } from './components/RoleModal';
import { PolicyModal } from './components/PolicyModal';
import { ToastBanner } from './components/ToastBanner';

const STORAGE_KEYS = {
  profile: 'insuregrow_profile_v1',
  leads: 'insuregrow_leads_v1',
  agents: 'insuregrow_agents_v1',
  insurers: 'insuregrow_insurers_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<PortalRoute>('gap-finder');
  const [profile, setProfile] = useState<ProtectionProfile>(() =>
    loadFromStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [leads, setLeads] = useState<LeadRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.leads, INITIAL_LEADS)
  );
  const [agents, setAgents] = useState<AgentPerformance[]>(() =>
    loadFromStorage(STORAGE_KEYS.agents, INITIAL_AGENTS)
  );
  const [insurers, setInsurers] = useState<InsurerRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.insurers, INITIAL_INSURERS)
  );

  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(null);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [pendingAdvisorPrompt, setPendingAdvisorPrompt] = useState<string | null>(null);
  const [advisorMessages, setAdvisorMessages] = useState<AdvisorMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello ${DEFAULT_PROFILE.fullName.split(' ')[0]}. I can explain insurance terms like waiting periods or exclusions, compare Term Life vs. Key-Person coverage, or connect you with a licensed agent. What would you like to clarify?`,
    },
  ]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.agents, JSON.stringify(agents));
    } catch {
      // Ignore storage quota errors
    }
  }, [agents]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.insurers, JSON.stringify(insurers));
    } catch {
      // Ignore storage quota errors
    }
  }, [insurers]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  }, []);

  const handleNavigate = useCallback((nextRoute: PortalRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenAdvisor = useCallback((preset?: string) => {
    setAdvisorOpen(true);
    if (preset) {
      setPendingAdvisorPrompt(preset);
    }
  }, []);

  const handleRequestCallback = useCallback(
    (policy: PolicyItem) => {
      const stats = calculateGapStats(profile);
      const customerName = profile.fullName.trim() || 'Customer';

      setLeads((prev) => {
        const existingIndex = prev.findIndex(
          (l) => l.name.toLowerCase() === customerName.toLowerCase()
        );
        const note = `Requested callback on ${policy.name} ($${policy.premium}/mo) from Customer Portal.`;
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            gap: fmtUSD(stats.gap),
            gapNumber: stats.gap,
            budget: `${fmtUSD(profile.monthlyBudget)}/mo`,
            budgetNumber: profile.monthlyBudget,
            status: 'Callback Requested',
            note,
          };
          return next;
        }
        return [
          {
            id: `l-${Date.now()}`,
            name: customerName,
            meta: `${profile.occupation} · Age ${profile.age}`,
            gap: fmtUSD(stats.gap),
            gapNumber: stats.gap,
            budget: `${fmtUSD(profile.monthlyBudget)}/mo`,
            budgetNumber: profile.monthlyBudget,
            interest: policy.name,
            status: 'Callback Requested',
            note,
            phone: profile.phone,
            email: profile.email,
          },
          ...prev,
        ];
      });

      showToast(`Callback requested for ${policy.name}. An agent will contact you.`);
    },
    [profile, showToast]
  );

  const handleAssessmentSaved = useCallback((savedProfile: ProtectionProfile) => {
    const stats = calculateGapStats(savedProfile);
    const name = savedProfile.fullName.trim() || 'Customer';
    setLeads((prev) => {
      const idx = prev.findIndex((l) => l.name.toLowerCase() === name.toLowerCase());
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          meta: `${savedProfile.occupation} · Age ${savedProfile.age}`,
          gap: fmtUSD(stats.gap),
          gapNumber: stats.gap,
          budget: `${fmtUSD(savedProfile.monthlyBudget)}/mo`,
          budgetNumber: savedProfile.monthlyBudget,
          phone: savedProfile.phone,
          email: savedProfile.email,
        };
        return next;
      }
      return [
        {
          id: `l-${Date.now()}`,
          name,
          meta: `${savedProfile.occupation} · Age ${savedProfile.age}`,
          gap: fmtUSD(stats.gap),
          gapNumber: stats.gap,
          budget: `${fmtUSD(savedProfile.monthlyBudget)}/mo`,
          budgetNumber: savedProfile.monthlyBudget,
          interest: 'AI Gap Assessment',
          status: 'New AI Lead',
          note: `Completed AI Protection Gap Finder with ${savedProfile.familyMembers} dependents and ${fmtUSD(savedProfile.monthlyExpenses)}/mo expenses.`,
          phone: savedProfile.phone,
          email: savedProfile.email,
        },
        ...prev,
      ];
    });
  }, []);

  const handleUpdateLead = useCallback(
    (leadId: string, updater: (l: LeadRecord) => LeadRecord) => {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updater(l) : l)));
    },
    []
  );

  const handleAutoRouteLeads = useCallback(() => {
    setAgents((prev) =>
      prev.map((a, idx) => ({
        ...a,
        activeLeads: a.activeLeads + (idx === 2 ? 2 : 1),
      }))
    );
    showToast('Unassigned AI leads auto-routed by territory.');
  }, [showToast]);

  const handleAgentRegistered = useCallback(
    (agent: { name: string; licenseId: string; carrier: string }) => {
      setAgents((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          name: agent.name,
          licenseId: agent.licenseId,
          carrier: agent.carrier,
          activeLeads: 4,
          converted: 0,
          winRate: '—',
        },
      ]);
    },
    []
  );

  const handleAddInsurer = useCallback((insurer: InsurerRecord) => {
    setInsurers((prev) => [...prev, insurer]);
  }, []);

  return (
    <>
      {route === 'gap-finder' && (
        <CustomerPortalGapFinder
          profile={profile}
          setProfile={setProfile}
          onNavigate={handleNavigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onOpenAdvisor={handleOpenAdvisor}
          onOpenPolicyModal={setSelectedPolicy}
          onRequestCallback={handleRequestCallback}
          onAssessmentSaved={handleAssessmentSaved}
          onToast={showToast}
        />
      )}

      {route === 'policy-explorer' && (
        <CustomerPortalPolicyExplorer
          onNavigate={handleNavigate}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onOpenAdvisor={handleOpenAdvisor}
          onOpenPolicyModal={setSelectedPolicy}
          onRequestCallback={handleRequestCallback}
          onToast={showToast}
        />
      )}

      {route === 'sign-in' && (
        <RoleSignIn
          onNavigate={handleNavigate}
          onAgentRegistered={handleAgentRegistered}
          onToast={showToast}
        />
      )}

      {route === 'agent' && (
        <AgentDashboard
          leads={leads}
          onUpdateLead={handleUpdateLead}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onToast={showToast}
        />
      )}

      {route === 'company-admin' && (
        <CompanyAdminDashboard
          agents={agents}
          onAutoRouteLeads={handleAutoRouteLeads}
          onOpenRoleModal={() => setRoleModalOpen(true)}
        />
      )}

      {route === 'super-admin' && (
        <SuperAdminDashboard
          insurers={insurers}
          onAddInsurer={handleAddInsurer}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onToast={showToast}
        />
      )}

      <AdvisorDrawer
        open={advisorOpen}
        onClose={() => setAdvisorOpen(false)}
        profile={profile}
        messages={advisorMessages}
        setMessages={setAdvisorMessages}
        pendingPrompt={pendingAdvisorPrompt}
        onClearPendingPrompt={() => setPendingAdvisorPrompt(null)}
      />

      <RoleModal
        open={roleModalOpen}
        currentRoute={route}
        onClose={() => setRoleModalOpen(false)}
        onSelectRoute={handleNavigate}
      />

      <PolicyModal
        policy={selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
        onRequestCallback={handleRequestCallback}
      />

      <ToastBanner message={toastMsg} />
    </>
  );
}
