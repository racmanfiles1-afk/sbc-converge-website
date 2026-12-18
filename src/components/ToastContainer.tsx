import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useChurchData();
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg text-sm bg-white dark:bg-[#0F1B33] ${
            toast.tone === 'success'
              ? 'border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
              : toast.tone === 'error'
                ? 'border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                : 'border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-100'
          }`}
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-[#B8860B] dark:text-[#E7C25A] shrink-0 mt-0.5" />
          )}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
