import React, { useEffect, useRef, useState } from 'react';
import { AdvisorMessage, ProtectionProfile, calculateGapStats } from '../data/insureGrowData';

interface AdvisorDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: ProtectionProfile;
  messages: AdvisorMessage[];
  setMessages: React.Dispatch<React.SetStateAction<AdvisorMessage[]>>;
  pendingPrompt?: string | null;
  onClearPendingPrompt?: () => void;
}

export const AdvisorDrawer: React.FC<AdvisorDrawerProps> = ({
  open,
  onClose,
  profile,
  messages,
  setMessages,
  pendingPrompt,
  onClearPendingPrompt,
}) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendQuestion = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: AdvisorMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg]
      .filter((m): m is AdvisorMessage & { sender: 'user' | 'ai' } => m.sender !== 'error')
      .map((m) => ({ role: m.sender, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const stats = calculateGapStats(profile);

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(0, -1),
          profile: {
            fullName: profile.fullName,
            age: profile.age,
            familyMembers: profile.familyMembers,
            occupation: profile.occupation,
            monthlyIncome: profile.monthlyIncome,
            monthlyExpenses: profile.monthlyExpenses,
            existingCoverage: profile.existingCoverage,
            monthlyBudget: profile.monthlyBudget,
            estimatedNeed: stats.need,
            estimatedGap: stats.gap,
            responsibilities: stats.activeResponsibilities,
          },
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            sender: 'error',
            text: data.error || 'Unable to get a response from the AI Advisor right now.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            sender: 'ai',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'error',
          text: 'Network error contacting the AI Advisor. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && pendingPrompt) {
      void sendQuestion(pendingPrompt);
      onClearPendingPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pendingPrompt]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-[#0B1F1A]/35 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="AI Insurance Advisor"
        className="fixed top-0 right-0 z-50 w-full max-w-md h-screen bg-light-surface-container-lowest border-l border-[#C5DDD5] shadow-2xl flex flex-col justify-between"
      >
        <div className="p-gutter-lg bg-gradient-to-r from-[#006C47] via-[#0F766E] to-[#445FE7] text-white flex items-center justify-between gap-gutter-sm shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-md bg-white/20 text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">smart_toy</span>
            </span>
            <div>
              <h2 className="font-title text-title-md text-white">AI Insurance Advisor</h2>
              <p className="font-label text-label-sm text-white/85">
                Educational coverage guidance
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Advisor"
            className="w-8 h-8 rounded-sm border border-white/30 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-100"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md bg-[#F7FAF9]"
        >
          {messages.map((msg) =>
            msg.sender === 'user' ? (
              <div
                key={msg.id}
                className="p-gutter-md bg-gradient-to-br from-[#445FE7] to-[#2D45BF] text-white rounded-md self-end max-w-[85%] shadow-sm"
              >
                <p className="font-body text-body-md whitespace-pre-wrap">{msg.text}</p>
              </div>
            ) : msg.sender === 'error' ? (
              <div
                key={msg.id}
                role="alert"
                className="p-gutter-md bg-[#FFF1F2] border border-[#FECDD3] text-[#9F1239] rounded-md flex flex-col gap-gutter-xs max-w-[92%]"
              >
                <span className="font-label text-label-sm uppercase tracking-wider">Notice</span>
                <p className="font-body text-body-md">{msg.text}</p>
              </div>
            ) : (
              <div
                key={msg.id}
                className="p-gutter-md bg-white border border-[#D4E7DF] rounded-md flex flex-col gap-gutter-xs max-w-[92%] shadow-sm"
              >
                <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                  AI Advisor
                </span>
                <p className="font-body text-body-md text-light-on-surface whitespace-pre-wrap">
                  {msg.text}
                </p>
              </div>
            )
          )}

          {loading && (
            <div className="p-gutter-md bg-white border border-[#D4E7DF] rounded-md flex flex-col gap-gutter-xs max-w-[80%]">
              <span className="font-label text-label-sm text-[#008C52] uppercase tracking-wider">
                AI Advisor
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Reviewing your protection profile…
              </p>
            </div>
          )}
        </div>

        <div className="p-gutter-md border-t border-[#D4E7DF] bg-white flex flex-col gap-gutter-sm shrink-0">
          <div className="flex flex-wrap gap-gutter-xs">
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendQuestion('What is a waiting period?')}
              className="px-gutter-sm py-gutter-xs bg-[#F0F4FF] border border-[#C7D2FE] rounded-sm font-label text-label-sm text-[#2D45BF] hover:bg-[#E0E7FF] disabled:opacity-50 whitespace-nowrap"
            >
              Waiting periods?
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendQuestion('What are common exclusions?')}
              className="px-gutter-sm py-gutter-xs bg-[#FFF1F5] border border-[#FBCFE8] rounded-sm font-label text-label-sm text-[#A6174B] hover:bg-[#FCE7F3] disabled:opacity-50 whitespace-nowrap"
            >
              Exclusions?
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void sendQuestion('Connect me to a human agent')}
              className="px-gutter-sm py-gutter-xs bg-[#ECFDF5] border border-[#A7F3D0] text-[#006C47] rounded-sm font-label text-label-sm hover:bg-[#D1FAE5] disabled:opacity-50 whitespace-nowrap"
            >
              Human agent
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="flex gap-gutter-xs"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask about eligibility, benefits, or policies..."
              className="flex-1 px-gutter-md py-gutter-sm bg-[#F8FAF9] border border-[#C5DDD5] rounded-sm font-body text-body-md focus:border-[#445FE7] focus:outline-none focus:ring-1 focus:ring-[#445FE7] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-gutter-md py-gutter-sm bg-gradient-to-r from-[#006C47] to-[#0F766E] text-white rounded-sm font-label text-label-md hover:opacity-95 transition-opacity duration-100 disabled:opacity-50 whitespace-nowrap"
            >
              Send
            </button>
          </form>
        </div>
      </aside>
    </>
  );
};
