import { CheckCircle2, X } from 'lucide-react';

export interface NotificationItem {
  id: number;
  message: string;
}

interface LiveToastProps {
  notification: NotificationItem | null;
  onDismiss: () => void;
}

export function LiveToast({ notification, onDismiss }: LiveToastProps) {
  if (!notification) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-5 z-50 max-w-[calc(100vw-2rem)] sm:max-w-sm rounded-lg bg-[#1A1613]/95 dark:bg-[#231D18]/95 text-[#FBF9F5] border border-[#C89D48]/45 px-4 py-3 shadow-2xl flex items-center gap-3 backdrop-blur-md"
    >
      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
      <p className="text-xs sm:text-sm leading-snug flex-1">{notification.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-1 rounded hover:bg-white/10 text-stone-400 hover:text-white cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
