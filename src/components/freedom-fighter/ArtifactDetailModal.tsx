import { useEffect } from 'react';
import type { CollectionItem } from '../../data/freedomFighterCollection';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { CloudinaryImage } from '../common/CloudinaryImage';

interface ArtifactDetailModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}

export function ArtifactDetailModal({ item, onClose }: ArtifactDetailModalProps) {
  useEscapeKey(onClose, item !== null);

  useEffect(() => {
    if (!item) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = prevOverflow || '';
      document.body.style.paddingRight = prevPaddingRight || '';
    };
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-3 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="collection-modal-title"
        className="relative grid max-h-[90vh] w-[min(820px,94vw)] grid-cols-[220px_1fr] overflow-y-auto rounded-2xl bg-[#221a16] shadow-[0_12px_40px_rgba(0,0,0,0.5)] outline outline-1 outline-white/[0.06] max-[640px]:grid-cols-1"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2.5 right-2.5 flex min-h-[44px] min-w-[44px] cursor-pointer appearance-none items-center justify-center rounded-[10px] border-none bg-[#2b211c] text-[22px] text-[#f1d5b1] shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset] transition-transform duration-150 hover:scale-[1.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          ×
        </button>

        <div className="grid place-items-center bg-black/[0.12] p-4 pt-12 sm:pt-4">
          <CloudinaryImage
            asset={item.image}
            preset="FULL"
            priority
            className="h-[140px] w-[140px] object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.55)]"
          />
        </div>

        <div className="px-5 py-5 sm:px-6 sm:py-[22px]">
          <h3
            id="collection-modal-title"
            className="mb-2.5 pr-10 text-xl font-bold text-[#f1d5b1] sm:text-[24px]"
          >
            {item.title}
          </h3>
          <p className="mb-4 text-sm leading-[1.6] text-[#caa07a] sm:text-base">{item.fullText}</p>
          <div className="flex flex-col gap-2 text-sm sm:text-base">
            <div className="flex flex-wrap gap-2">
              <span className="font-semibold text-[#f1d5b1]">Origin:</span>
              <span className="text-[#f1d5b1]/90">{item.origin}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="font-semibold text-[#f1d5b1]">Age:</span>
              <span className="text-[#f1d5b1]/90">{item.age}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="font-semibold text-[#f1d5b1]">Materials:</span>
              <span className="text-[#f1d5b1]/90">{item.materials}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="font-semibold text-[#f1d5b1]">Category:</span>
              <span className="text-[#f1d5b1]/90">{item.categoryDisplay}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
