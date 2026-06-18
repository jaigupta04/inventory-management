import { X } from "lucide-react";

export function Modal({ title, subtitle, open, onClose, children }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-8 backdrop-blur-sm">
      <div className="panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <button
          type="button"
          className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
        <div className="mb-6">
          <h2 className="text-2xl font-bold">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </div>
  );
}
