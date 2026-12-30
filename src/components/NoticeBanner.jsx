import { Info, ShieldAlert } from 'lucide-react';

export function NoticeBanner({ variant = 'info', title, children }) {
  const styles =
    variant === 'disclaimer'
      ? 'border-saffron-500/50 bg-saffron-100/70 text-navy-950'
      : variant === 'green'
        ? 'border-india-green/40 bg-india-green-light text-navy-950'
        : 'border-navy-700/25 bg-slate-100 text-navy-900';

  const Icon = variant === 'disclaimer' ? ShieldAlert : Info;

  return (
    <div className={`rounded-lg border p-4 sm:p-5 ${styles}`} role="note">
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-navy-900" aria-hidden="true" />
        <div className="text-sm leading-relaxed">
          {title && <p className="font-semibold text-navy-950">{title}</p>}
          <div className={title ? 'mt-1' : ''}>{children}</div>
        </div>
      </div>
    </div>
  );
}
