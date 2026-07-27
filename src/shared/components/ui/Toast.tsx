'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

// Simple global store
let listeners: ((toasts: ToastMessage[]) => void)[] = [];
let toasts: ToastMessage[] = [];

const notify = (toast: Omit<ToastMessage, 'id'>) => {
  const id = Math.random().toString(36).slice(2);
  toasts = [...toasts, { ...toast, id }];
  listeners.forEach((fn) => fn(toasts));

  const duration = toast.duration ?? 4000;
  if (duration > 0) {
    setTimeout(() => dismiss(id), duration);
  }
};

const dismiss = (id: string) => {
  toasts = toasts.filter((t) => t.id !== id);
  listeners.forEach((fn) => fn(toasts));
};

export const toast = {
  success: (title: string, description?: string) =>
    notify({ type: 'success', title, description }),
  error: (title: string, description?: string) =>
    notify({ type: 'error', title, description }),
  warning: (title: string, description?: string) =>
    notify({ type: 'warning', title, description }),
  info: (title: string, description?: string) =>
    notify({ type: 'info', title, description }),
};

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle2 size={18} className="text-[#22C55E]" />,
  error: <AlertCircle size={18} className="text-[#EF4444]" />,
  warning: <AlertTriangle size={18} className="text-[#F59E0B]" />,
  info: <Info size={18} className="text-[#3B82F6]" />,
};

const borderColors: Record<ToastType, string> = {
  success: 'border-l-[#22C55E]',
  error: 'border-l-[#EF4444]',
  warning: 'border-l-[#F59E0B]',
  info: 'border-l-[#3B82F6]',
};

const Toaster = () => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    listeners.push(setMessages);
    return () => {
      listeners = listeners.filter((l) => l !== setMessages);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      role="region"
      aria-label="Notificações"
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none"
    >
      {messages.map((t) => (
        <div
          key={t.id}
          className={[
            'pointer-events-auto flex items-start gap-3',
            'bg-white border border-[#E5E7EB] border-l-4 rounded-[12px]',
            'shadow-xl px-4 py-3.5 min-w-[300px] max-w-[380px]',
            'animate-[slideInRight_0.2s_ease-out]',
            borderColors[t.type],
          ].join(' ')}
        >
          <span className="shrink-0 mt-0.5">{icons[t.type]}</span>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1F2937]">{t.title}</p>
            {t.description && (
              <p className="text-xs text-[#6B7280] mt-0.5">{t.description}</p>
            )}
          </div>

          <button
            onClick={() => dismiss(t.id)}
            aria-label="Fechar notificação"
            className="shrink-0 p-0.5 text-[#9CA3AF] hover:text-[#1F2937] transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ))}

      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>,
    document.body
  );
};

export { Toaster };
