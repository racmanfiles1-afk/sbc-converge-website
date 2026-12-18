import React from 'react';
import { CHURCH_LOGO_PATH } from '../data/seedData';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'Something went wrong while loading this section. Please reload the page.';
      try {
        const parsed = JSON.parse(this.state.message) as { error?: string; operationType?: string };
        if (parsed?.error?.toLowerCase().includes('permission')) {
          friendly = 'You do not have permission to complete that action. Please sign in with an authorized account.';
        } else if (parsed?.error?.toLowerCase().includes('quota')) {
          friendly = 'The database reached its daily free usage quota. It resets automatically at midnight Pacific time.';
        }
      } catch {
        // non-JSON error
      }
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] dark:bg-[#080F1E] px-6 py-16">
          <div className="max-w-md w-full bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
            <img
              src={CHURCH_LOGO_PATH}
              alt="SBC CONVERGE logo"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full mx-auto mb-5 object-cover ring-2 ring-[#D4A42B]/50"
            />
            <h1 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white mb-2">
              Unable to Display Page
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
