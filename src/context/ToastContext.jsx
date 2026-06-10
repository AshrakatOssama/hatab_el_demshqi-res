import { useCallback, useMemo, useState } from 'react';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { ToastContext } from './toastContextValue';

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 4200);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);
  const Icon = toast?.type === 'success' ? FiCheckCircle : FiXCircle;

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="fixed inset-x-4 top-4 z-50 flex justify-center">
        {toast ? (
          <div className="flex max-w-md items-center gap-3 rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white shadow-soft">
            <Icon className="h-5 w-5 shrink-0 text-saffron" aria-hidden="true" />
            <span>{toast.message}</span>
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}
