import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useBookStore } from '../context/BookStoreContext';

/**
 * ToastNotification Component
 * 
 * Beginner Concept Explanation:
 * Renders lightweight floating feedback notifications.
 * Automatically clears after a short delay or on manual click.
 */
export default function ToastNotification() {
  const { toasts, removeToast } = useBookStore();

  if (toasts.length === 0) return null;

  const getToastIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={18} color="#10B981" />;
      case 'error':
        return <AlertCircle size={18} color="#EF4444" />;
      default:
        return <Info size={18} color="var(--accent-primary)" />;
    }
  };

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item ${toast.type}`}>
          {getToastIcon(toast.type)}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            style={{ color: 'var(--text-muted)', marginLeft: 'auto', padding: '2px' }}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
