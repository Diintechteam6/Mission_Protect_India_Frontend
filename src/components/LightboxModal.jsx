import { useEffect } from 'react';
import { X } from 'lucide-react';

export function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Image preview'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cross button above the image */}
        <div className="mb-2.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-105 hover:bg-[#E48200] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-hidden rounded-2xl border border-white/15 bg-[#0B1F3A] text-white shadow-2xl">
          <img
            src={item.imageUrl || item.src}
            alt={item.title || item.alt}
            className="max-h-[68vh] w-full bg-black object-contain"
          />

          <div className="p-4 sm:p-5">
            {item.categoryLabel && (
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FDBA74]">
                {item.categoryLabel}
              </span>
            )}
            <h3 className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
              {item.title || item.alt}
            </h3>
            {item.caption && (
              <p className="mt-1 text-xs text-slate-300">{item.caption}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
