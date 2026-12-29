import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed bottom-24 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full bg-acai-deep px-4 py-2.5 text-sm font-medium text-white shadow-lg sm:bottom-6"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4D078]" aria-hidden="true" />
      <span className="truncate">{message}</span>
    </div>
  );
}
