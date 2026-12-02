import { useEffect, useRef } from 'react';
import type { AssetEntry } from '../../config/assets';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import { CloudinaryImage } from './CloudinaryImage';

export interface CarouselSlide {
  asset: AssetEntry;
  title?: string;
  caption?: string;
}

interface MuseumCarouselProps {
  slides: CarouselSlide[];
  currentIndex: number | null;
  heading?: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function MuseumCarousel({
  slides,
  currentIndex,
  heading,
  onClose,
  onSelectIndex,
  onPrev,
  onNext,
}: MuseumCarouselProps) {
  const isOpen = currentIndex !== null && slides.length > 0;
  const safeIndex = isOpen ? Math.max(0, Math.min(currentIndex, slides.length - 1)) : 0;
  const activeSlide = isOpen ? slides[safeIndex] : null;
  const hasMultiple = slides.length > 1;

  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEscapeKey(onClose, isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!hasMultiple) return;
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow || '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasMultiple, onNext, onPrev]);

  useEffect(() => {
    if (!isOpen) return;
    const activeThumb = thumbRefs.current[safeIndex];
    activeThumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [isOpen, safeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) onNext();
    else onPrev();
  };

  if (!isOpen || !activeSlide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading || activeSlide.title || 'Museum image carousel'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/85 p-3 text-white backdrop-blur-sm sm:p-6"
    >
      {/* Top Controls Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-end gap-3">
        <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-sm">
          {safeIndex + 1} / {slides.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close carousel"
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-lg font-bold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ✕
        </button>
      </div>

      {/* Main Stage */}
      <div className="relative mx-auto my-2 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
        {hasMultiple && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-1 z-10 flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-2xl font-bold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-3"
          >
            ‹
          </button>
        )}

        <div className="flex max-h-full w-full flex-col items-center justify-center px-2 sm:px-16">
          <CloudinaryImage
            asset={activeSlide.asset}
            alt={activeSlide.title || activeSlide.asset.alt}
            preset="FULL"
            priority
            className="max-h-[60vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-[0_10px_40px_rgba(0,0,0,0.6)] sm:max-h-[66vh]"
          />

          {activeSlide.caption && (
            <p className="mt-3 max-w-3xl rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-center text-xs leading-relaxed text-white/90 sm:text-sm">
              {activeSlide.caption}
            </p>
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="absolute right-1 z-10 flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-2xl font-bold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-3"
          >
            ›
          </button>
        )}
      </div>

      {/* Bottom Filmstrip Thumbnails */}
      {hasMultiple && (
        <div
          aria-label="Slide thumbnails"
          className="no-scrollbar mx-auto flex w-fit max-w-full items-center gap-2.5 overflow-x-auto rounded-xl border border-white/15 bg-black/45 px-3 py-2.5 sm:max-w-5xl"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`${slide.asset.publicId}-${idx}`}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`View slide ${idx + 1}${slide.title ? `: ${slide.title}` : ''}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 p-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:h-16 sm:w-24 ${
                  isActive
                    ? 'scale-105 border-white shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                    : 'border-transparent opacity-50 hover:opacity-85'
                }`}
              >
                <CloudinaryImage
                  asset={slide.asset}
                  preset="THUMB"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
