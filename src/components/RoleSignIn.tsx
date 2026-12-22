import React, { useState } from 'react';
import { PortalRoute } from '../data/insureGrowData';

type AuthRole = 'agent' | 'company' | 'super' | 'customer';
type AuthView = 'signin' | 'forgot' | 'register' | 'mfa' | 'customerSignup';

const ROLE_CONFIG: Record<
  AuthRole,
  {
    tab: string;
    label: string;
    demoId: string;
    perm: string;
    cta: string;
    dest: PortalRoute;
    activeTab: string;
    permBox: string;
    accentText: string;
    submitBtn: string;
  }
> = {
  agent: {
    tab: 'Insurance Agent',
    label: 'Agent email or License ID',
    demoId: 'elena.rostova@northstar.co',
    perm: 'Access: Assigned AI leads, customer callback queue, and policy conversion tracking.',
    cta: 'Sign In to Agent Dashboard',
    dest: 'agent',
    activeTab: 'bg-[#008C52] text-white',
    permBox: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]',
    accentText: 'text-[#008C52]',
    submitBtn: 'bg-gradient-to-r from-[#006C47] to-[#0F766E] hover:opacity-95',
  },
  company: {
    tab: 'Company Admin',
    label: 'Company Admin work email',
    demoId: 'admin@northstar.co',
    perm: 'Access: Carrier performance, agent roster, lead routing, and policy catalog.',
    cta: 'Sign In to Company Admin',
    dest: 'company-admin',
    activeTab: 'bg-[#445FE7] text-white',
    permBox: 'bg-[#EEF2FF] border-[#C7D2FE] text-[#1E3A8A]',
    accentText: 'text-[#445FE7]',
    submitBtn: 'bg-gradient-to-r from-[#1E3A8A] to-[#445FE7] hover:opacity-95',
  },
  super: {
    tab: 'Super Admin',
    label: 'Super Admin email',
    demoId: 'governance@insuregrow.ai',
    perm: 'Access: Participating insurers, platform AI telemetry, and RBAC permissions.',
    cta: 'Sign In to Super Admin Console',
    dest: 'super-admin',
    activeTab: 'bg-gradient-to-r from-[#6D28D9] to-[#DE2567] text-white',
    permBox: 'bg-[#FFF1F5] border-[#FBCFE8] text-[#9D174D]',
    accentText: 'text-[#DE2567]',
    submitBtn: 'bg-gradient-to-r from-[#6D28D9] to-[#DE2567] hover:opacity-95',
  },
  customer: {
    tab: 'Customer',
    label: 'Customer email address',
    demoId: 'maya@carterstudio.co',
    perm: 'Access: AI Protection Gap Finder, AI Advisor chat, and Policy Explorer.',
    cta: 'Sign In to Customer Portal',
    dest: 'gap-finder',
    activeTab: 'bg-[#D53811] text-white',
    permBox: 'bg-[#FFF3EF] border-[#FED7AA] text-[#9E280B]',
    accentText: 'text-[#D53811]',
    submitBtn: 'bg-gradient-to-r from-[#D53811] to-[#E0B808] hover:opacity-95',
  },
};

interface RoleSignInProps {
  onNavigate: (route: PortalRoute) => void;
  onAgentRegistered?: (agent: { name: string; licenseId: string; carrier: string }) => void;
  onToast: (msg: string) => void;
}

export const RoleSignIn: React.FC<RoleSignInProps> = ({
  onNavigate,
  onAgentRegistered,
  onToast,
}) => {
  const [role, setRole] = useState<AuthRole>('agent');
  const [view, setView] = useState<AuthView>('signin');
  const [loginId, setLoginId] = useState(ROLE_CONFIG.agent.demoId);
  const [loginPassword, setLoginPassword] = useState('••••••••••••');
  const [showPw, setShowPw] = useState(false);

  const [forgotStep, setForgotStep] = useState<1 | 2>(1);
  const [recoveryEmail, setRecoveryEmail] = useState(ROLE_CONFIG.agent.demoId);
  const [recoveryCode, setRecoveryCode] = useState('482910');
  const [newPassword, setNewPassword] = useState('••••••••••••');
  const [showNewPw, setShowNewPw] = useState(false);

  const [mfaCode, setMfaCode] = useState('619402');
  const [trustDevice, setTrustDevice] = useState(true);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regLicense, setRegLicense] = useState('');
  const [regCarrier, setRegCarrier] = useState('Northstar Life & Health');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPw, setShowRegPw] = useState(false);
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custPassword, setCustPassword] = useState('');
  const [showCustPw, setShowCustPw] = useState(false);
  const [custConsent, setCustConsent] = useState(true);
  const [custSuccess, setCustSuccess] = useState<string | null>(null);

  const cfg = ROLE_CONFIG[role];

  const handleSelectRole = (nextRole: AuthRole) => {
    setRole(nextRole);
    setLoginId(ROLE_CONFIG[nextRole].demoId);
  };

  const openForgot = () => {
    setForgotStep(1);
    if (loginId.trim()) setRecoveryEmail(loginId.trim());
    setView('forgot');
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setView('mfa');
    onToast('6-digit MFA code sent to your device.');
  };

  const handleMfaVerify = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate(cfg.dest);
  };

  const handleSendRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotStep(2);
    onToast(`Verification code sent to ${recoveryEmail.trim()}`);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginId(recoveryEmail.trim());
    setLoginPassword(newPassword);
    setView('signin');
    onToast('Password updated. You can now sign in.');
  };

  const handleAgentRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = `${regName.trim()} (${regLicense.trim()}) is registered with ${regCarrier}. Your Agent Dashboard and assigned AI lead queue are ready.`;
    setRegSuccess(summary);
    onAgentRegistered?.({
      name: regName.trim(),
      licenseId: regLicense.trim(),
      carrier: regCarrier,
    });
    onToast('Agent account created.');
  };

  const handleCustomerSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setCustSuccess(
      `Welcome, ${custName.trim()}. Your profile (${custEmail.trim()}) is ready to save protection gap assessments and policy comparisons.`
    );
    onToast('Customer account created.');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-gutter-md py-gutter-xl pb-24 bg-brand-canvas">
      {/* Minimal Brand Header */}
      <div className="w-full max-w-md flex items-center justify-between mb-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('gap-finder')}
          className="inline-flex items-center gap-gutter-sm text-[#062B20] hover:opacity-80"
        >
          <span className="w-8 h-8 bg-gradient-to-br from-[#006C47] to-[#445FE7] text-white flex items-center justify-center rounded-sm shadow-sm">
            <span className="material-symbols-outlined text-[18px]">shield_with_heart</span>
          </span>
          <span className="font-title text-title-lg">InsureGrow AI</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('gap-finder')}
          className="font-label text-label-sm text-[#445FE7] hover:underline inline-flex items-center gap-gutter-xs"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Portal</span>
        </button>
      </div>

      {/* Centered Auth Card */}
      <section className="w-full max-w-md bg-white border border-[#C7DDD4] rounded-md overflow-hidden shadow-lg relative">
        <div className="h-1.5 w-full bg-rainbow-stripe" />

        <div className="p-gutter-xl flex flex-col gap-gutter-lg">
          {/* VIEW 1: Sign In */}
          {view === 'signin' && (
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs">
                <span className={`font-label text-label-sm ${cfg.accentText} uppercase tracking-wider`}>
                  Role-Based Authentication
                </span>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                  Sign in to your workspace
                </h1>
                <p className="font-body text-body-md text-[#4A6159]">
                  Select your role to access assigned leads, carrier telemetry, or your protection plan.
                </p>
              </header>

              <div
                role="tablist"
                aria-label="User role"
                className="grid grid-cols-2 gap-gutter-xs p-gutter-xs bg-[#F3F6F5] border border-[#CFE0DA] rounded-md"
              >
                {(Object.keys(ROLE_CONFIG) as AuthRole[]).map((rKey) => {
                  const isActive = role === rKey;
                  return (
                    <button
                      key={rKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectRole(rKey)}
                      className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm text-center transition-colors duration-100 whitespace-nowrap ${
                        isActive
                          ? ROLE_CONFIG[rKey].activeTab
                          : 'text-[#314A42] hover:bg-white/70'
                      }`}
                    >
                      {ROLE_CONFIG[rKey].tab}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSignIn} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-[#1A2622]">{cfg.label}</span>
                  <div className="relative flex items-center">
                    <span
                      className={`material-symbols-outlined text-[18px] ${cfg.accentText} absolute left-3 pointer-events-none`}
                      aria-hidden="true"
                    >
                      badge
                    </span>
                    <input
                      type="text"
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      className="w-full pl-9 pr-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-[#1A2622]">Password</span>
                    <button
                      type="button"
                      onClick={openForgot}
                      className={`font-label text-label-sm ${cfg.accentText} hover:underline`}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      className={`material-symbols-outlined text-[18px] ${cfg.accentText} absolute left-3 pointer-events-none`}
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      type={showPw ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 text-[#4A6159] hover:text-[#062B20]"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showPw ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                <div className={`p-gutter-sm border border-dashed rounded-sm flex items-start gap-gutter-xs ${cfg.permBox}`}>
                  <span
                    className="material-symbols-outlined text-[16px] mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <p className="font-label text-label-sm">{cfg.perm}</p>
                </div>

                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm text-white rounded-sm transition-opacity duration-100 shadow-sm ${cfg.submitBtn}`}
                >
                  <span className="font-label text-label-lg">{cfg.cta}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>

              <div className="pt-gutter-md border-t border-[#DCECE5] flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-[#4A6159]">
                    Demo account pre-filled
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginId(cfg.demoId);
                      setLoginPassword('••••••••••••');
                      onToast('Demo credentials loaded.');
                    }}
                    className={`font-label text-label-sm ${cfg.accentText} hover:underline whitespace-nowrap`}
                  >
                    Reset demo credentials
                  </button>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-[#4A6159]">
                    New insurance agent?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRegSuccess(null);
                      setView('register');
                    }}
                    className="font-label text-label-sm text-[#008C52] hover:underline whitespace-nowrap"
                  >
                    Register as an Agent
                  </button>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-[#4A6159]">New customer?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setCustSuccess(null);
                      setView('customerSignup');
                    }}
                    className="font-label text-label-sm text-[#445FE7] hover:underline whitespace-nowrap"
                  >
                    Create an account
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: Forgot Password */}
          {view === 'forgot' && (
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setView('signin')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-[#445FE7] hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>Back to Sign In</span>
                </button>
                <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider mt-gutter-xs">
                  Account Recovery
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                  Reset your password
                </h2>
                <p className="font-body text-body-md text-[#4A6159]">
                  Enter your registered email or Agent License ID to receive a 6-digit verification code.
                </p>
              </header>

              {forgotStep === 1 ? (
                <form onSubmit={handleSendRecovery} className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">
                      Registered Email or License ID
                    </span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined text-[18px] text-[#445FE7] absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      >
                        mail
                      </span>
                      <input
                        type="text"
                        required
                        value={recoveryEmail}
                        onChange={(e) => setRecoveryEmail(e.target.value)}
                        className="w-full pl-9 pr-gutter-md py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                      />
                    </div>
                  </label>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#445FE7] to-[#1D4ED8] text-white rounded-sm hover:opacity-95 transition-opacity duration-100"
                  >
                    <span className="font-label text-label-lg">Send Verification Code</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      send
                    </span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPassword} className="flex flex-col gap-gutter-md">
                  <div className="p-gutter-sm bg-[#ECFDF5] border border-[#A7F3D0] rounded-sm flex items-start gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-[16px] text-[#008C52] mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      mark_email_read
                    </span>
                    <p className="font-label text-label-sm text-[#065F46]">
                      Verification code sent to <strong>{recoveryEmail}</strong>.
                    </p>
                  </div>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">
                      6-Digit Verification Code
                    </span>
                    <input
                      type="text"
                      required
                      value={recoveryCode}
                      onChange={(e) => setRecoveryCode(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">New Password</span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined text-[18px] text-[#445FE7] absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      >
                        lock_reset
                      </span>
                      <input
                        type={showNewPw ? 'text' : 'password'}
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-9 pr-10 py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPw((v) => !v)}
                        aria-label="Toggle new password visibility"
                        className="absolute right-3 text-[#4A6159]"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {showNewPw ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </label>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm hover:opacity-95"
                  >
                    <span className="font-label text-label-lg">Update Password &amp; Sign In</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      check
                    </span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* VIEW 3: New Agent Registration */}
          {view === 'register' && (
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setView('signin')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-[#008C52] hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>Back to Sign In</span>
                </button>
                <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider mt-gutter-xs">
                  Agent Onboarding
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                  Register as an agent
                </h2>
                <p className="font-body text-body-md text-[#4A6159]">
                  Verify your carrier license to receive AI-qualified leads and manage customer callbacks.
                </p>
              </header>

              {!regSuccess ? (
                <form onSubmit={handleAgentRegister} className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Full Name</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jordan Mercer"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] border border-[#BCDFD0] rounded-sm font-body text-body-md focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Work Email</span>
                    <input
                      type="email"
                      required
                      placeholder="agent@carrier.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] border border-[#BCDFD0] rounded-sm font-body text-body-md focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-[#1A2622]">
                        NPN / License ID
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="NPN-8492014"
                        value={regLicense}
                        onChange={(e) => setRegLicense(e.target.value)}
                        className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] border border-[#BCDFD0] rounded-sm font-body text-body-md tabular-nums focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-[#1A2622]">
                        Carrier Affiliation
                      </span>
                      <select
                        value={regCarrier}
                        onChange={(e) => setRegCarrier(e.target.value)}
                        className="w-full px-gutter-md py-gutter-sm bg-[#F6FDF9] border border-[#BCDFD0] rounded-sm font-body text-body-md focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                      >
                        <option value="Northstar Life & Health">Northstar Life &amp; Health</option>
                        <option value="Aegis Mutual">Aegis Mutual</option>
                        <option value="Harborstone Commercial">Harborstone Commercial</option>
                        <option value="Independent Broker">Independent Broker</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">
                      Create Password
                    </span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined text-[18px] text-[#008C52] absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      >
                        lock
                      </span>
                      <input
                        type={showRegPw ? 'text' : 'password'}
                        required
                        minLength={8}
                        placeholder="Minimum 8 characters"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full pl-9 pr-10 py-gutter-sm bg-[#F6FDF9] border border-[#BCDFD0] rounded-sm font-body text-body-md focus:border-[#00B86C] focus:outline-none focus:ring-1 focus:ring-[#00B86C]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPw((v) => !v)}
                        aria-label="Toggle registration password visibility"
                        className="absolute right-3 text-[#4A6159]"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {showRegPw ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </label>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#00B86C] text-white rounded-sm hover:opacity-95"
                  >
                    <span className="font-label text-label-lg">Create Agent Account</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      person_add
                    </span>
                  </button>
                </form>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  <div className="p-gutter-md bg-[#ECFDF5] border border-[#A7F3D0] rounded-sm flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-xs text-[#008C52]">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-label text-label-md">Agent Profile Created</span>
                    </div>
                    <p className="font-body text-body-md text-[#065F46]">{regSuccess}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('agent')}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm hover:opacity-95"
                  >
                    <span className="font-label text-label-lg">Continue to Agent Dashboard</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 4: Multi-Factor Verification */}
          {view === 'mfa' && (
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setView('signin')}
                  className={`inline-flex items-center gap-gutter-xs font-label text-label-sm ${cfg.accentText} hover:underline w-fit`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>Back to Sign In</span>
                </button>
                <span className={`font-label text-label-sm ${cfg.accentText} uppercase tracking-wider mt-gutter-xs`}>
                  Multi-Factor Verification
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                  Verify your identity
                </h2>
                <p className="font-body text-body-md text-[#4A6159]">
                  Enter the 6-digit code from your authenticator app or SMS for{' '}
                  <strong className="text-[#062B20]">{loginId.trim()}</strong>.
                </p>
              </header>

              <form onSubmit={handleMfaVerify} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-[#1A2622]">
                      6-Digit Security Code
                    </span>
                    <button
                      type="button"
                      onClick={() => onToast('New 6-digit MFA code sent.')}
                      className={`font-label text-label-sm ${cfg.accentText} hover:underline`}
                    >
                      Resend code
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      className={`material-symbols-outlined text-[18px] ${cfg.accentText} absolute left-3 pointer-events-none`}
                      aria-hidden="true"
                    >
                      pin
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={mfaCode}
                      onChange={(e) => setMfaCode(e.target.value)}
                      className="w-full pl-9 pr-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C7DDD4] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </div>
                </label>

                <label className="flex items-center gap-gutter-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={trustDevice}
                    onChange={(e) => setTrustDevice(e.target.checked)}
                    className="rounded-sm accent-[#006C47]"
                  />
                  <span className="font-label text-label-sm text-[#4A6159]">
                    Trust this device for 30 days
                  </span>
                </label>

                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm text-white rounded-sm transition-opacity duration-100 ${cfg.submitBtn}`}
                >
                  <span className="font-label text-label-lg">Verify &amp; {cfg.cta}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    verified
                  </span>
                </button>
              </form>
            </div>
          )}

          {/* VIEW 5: Customer Sign-Up */}
          {view === 'customerSignup' && (
            <div className="flex flex-col gap-gutter-lg">
              <header className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => setView('signin')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-[#445FE7] hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>Back to Sign In</span>
                </button>
                <span className="font-label text-label-sm text-[#445FE7] uppercase tracking-wider mt-gutter-xs">
                  Customer Portal
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#062B20]">
                  Create your account
                </h2>
                <p className="font-body text-body-md text-[#4A6159]">
                  Save your AI Protection Gap assessment, compare policies, and connect with an advisor.
                </p>
              </header>

              {!custSuccess ? (
                <form onSubmit={handleCustomerSignUp} className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Full Name</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Carter"
                      value={custName}
                      onChange={(e) => setCustName(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Email Address</span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={custEmail}
                      onChange={(e) => setCustEmail(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Phone Number</span>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 234-8910"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      className="w-full px-gutter-md py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md tabular-nums focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-[#1A2622]">Password</span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined text-[18px] text-[#445FE7] absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      >
                        lock
                      </span>
                      <input
                        type={showCustPw ? 'text' : 'password'}
                        required
                        minLength={8}
                        placeholder="Minimum 8 characters"
                        value={custPassword}
                        onChange={(e) => setCustPassword(e.target.value)}
                        className="w-full pl-9 pr-10 py-gutter-sm bg-[#F8FAFF] border border-[#C7D2FE] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCustPw((v) => !v)}
                        aria-label="Toggle customer password visibility"
                        className="absolute right-3 text-[#4A6159]"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {showCustPw ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </label>

                  <label className="flex items-start gap-gutter-xs cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={custConsent}
                      onChange={(e) => setCustConsent(e.target.checked)}
                      className="mt-0.5 rounded-sm accent-[#445FE7]"
                    />
                    <span className="font-label text-label-sm text-[#4A6159]">
                      I consent to data processing for personalized protection estimates and advisor
                      callbacks.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#445FE7] to-[#00B86C] text-white rounded-sm hover:opacity-95"
                  >
                    <span className="font-label text-label-lg">Create Customer Account</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </form>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  <div className="p-gutter-md bg-[#F0F4FF] border border-[#C7D2FE] rounded-sm flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-xs text-[#445FE7]">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-label text-label-md">Customer Account Ready</span>
                    </div>
                    <p className="font-body text-body-md text-[#1E3A8A]">{custSuccess}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('gap-finder')}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#445FE7] text-white rounded-sm hover:opacity-95"
                  >
                    <span className="font-label text-label-lg">
                      Continue to Protection Gap Finder
                    </span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
