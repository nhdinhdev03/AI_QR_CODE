import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

/* eslint-disable react/prop-types */
export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      className="toast-stack"
      role="status"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === "danger"
            ? AlertCircle
            : toast.variant === "info"
            ? Info
            : CheckCircle2;

        return (
          <div
            key={toast.id}
            className={`toast-item toast-item--${toast.variant || "success"}`}
          >
            <Icon size={16} strokeWidth={2} aria-hidden="true" />
            <span className="toast-item__text">{toast.message}</span>
            <button
              type="button"
              className="toast-item__close"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
