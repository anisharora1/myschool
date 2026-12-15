import React, { useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes, FaWhatsapp } from 'react-icons/fa';

const PhotoLightbox = ({
  photos,
  activeIndex,
  eventTitle,
  onClose,
  onPrev,
  onNext,
}) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const touchStartX = useRef(null);

  const isOpen = activeIndex !== null && photos[activeIndex];
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }

      // Focus trap inside dialog
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !currentPhoto) return null;

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `${eventTitle}${currentPhoto.caption ? ` — ${currentPhoto.caption}` : ''} ${pageUrl}`.trim();
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) {
      onPrev();
    } else {
      onNext();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex items-center justify-center bg-teal-deep/95 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-5xl rounded-[var(--radius-card)] bg-white shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 bg-teal text-white">
          <p className="font-heading font-bold text-sm sm:text-base truncate">
            {eventTitle} &middot; {activeIndex + 1} / {photos.length}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-gold hover:text-teal-deep transition-colors cursor-pointer"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative flex-1 bg-teal-deep flex items-center justify-center min-h-[260px] max-h-[65vh] overflow-hidden">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            width={currentPhoto.width || 1600}
            height={currentPhoto.height || 1200}
            className="max-h-[65vh] w-auto max-w-full object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-teal-deep shadow-lg hover:bg-gold transition-colors cursor-pointer"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-teal-deep shadow-lg hover:bg-gold transition-colors cursor-pointer"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption & WhatsApp Share */}
        <div className="p-4 sm:p-5 bg-white border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            {currentPhoto.category && (
              <span className="inline-block rounded-full bg-gold-soft border border-gold/40 px-3 py-0.5 text-xs font-bold text-teal-dark">
                {currentPhoto.category}
              </span>
            )}
            <p id="lightbox-caption" className="font-heading font-bold text-teal-deep text-base sm:text-lg">
              {currentPhoto.caption || currentPhoto.alt}
            </p>
          </div>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-heading font-bold text-teal-deep hover:bg-gold-dark transition-colors shrink-0"
          >
            <FaWhatsapp className="text-lg" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PhotoLightbox;
