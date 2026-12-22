import React from 'react';

interface ToastBannerProps {
  message: string | null;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#006C47] to-[#1D4ED8] text-white px-gutter-lg py-gutter-sm rounded-md shadow-lg flex items-center gap-gutter-sm max-w-md"
    >
      <span className="material-symbols-outlined text-[18px] shrink-0 text-[#8AF5BE]">check_circle</span>
      <span className="font-label text-label-md">{message}</span>
    </div>
  );
};
