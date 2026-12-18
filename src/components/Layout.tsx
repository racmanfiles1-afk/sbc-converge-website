import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BackgroundMusicPlayer } from './BackgroundMusicPlayer';
import { ToastContainer } from './ToastContainer';

export function PublicLayout({
  children,
  quotaExceeded,
}: {
  children: React.ReactNode;
  quotaExceeded: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] dark:bg-[#080F1E] text-[#0F1F3D] dark:text-[#F1F4F9]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackgroundMusicPlayer />
      <ToastContainer />
    </div>
  );
}
