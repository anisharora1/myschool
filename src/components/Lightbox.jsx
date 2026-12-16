import { useCallback, useEffect, useRef } from 'react'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'

// Full-screen photo viewer.
// Keyboard: Esc closes, arrows move. Touch: swipe left/right.
// Accessibility: it is a modal dialog, focus moves into it and is kept inside it,
// and goes back to the photo you clicked when it closes.
export default function Lightbox({ items, index, onClose, onIndexChange, shareTitle }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const touchStartX = useRef(null)

  const item = items[index]
  const count = items.length

  const prev = useCallback(
    () => onIndexChange((index - 1 + count) % count),
    [index, count, onIndexChange]
  )
  const next = useCallback(
    () => onIndexChange((index + 1) % count),
    [index, count, onIndexChange]
  )

  // Lock page scroll and manage focus while open.
  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      if (opener && typeof opener.focus === 'function') opener.focus()
    }
  }, [])

  // Keyboard controls + focus trap.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        prev()
      } else if (e.key === 'ArrowRight') {
        next()
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button, a[href]')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, prev, next])

  // Warm the cache for the neighbours so next/prev feels instant.
  useEffect(() => {
    if (count < 2) return
    ;[items[(index + 1) % count], items[(index - 1 + count) % count]].forEach((n) => {
      const img = new Image()
      img.src = n.src
    })
  }, [index, count, items])

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) > 50 && count > 1) dx > 0 ? prev() : next()
  }

  const pageUrl = `${window.location.origin}${window.location.pathname}`
  const shareText = `${item.caption} - ${shareTitle}\n${pageUrl}`
  const shareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${shareTitle} photo viewer`}
      className="fixed inset-0 z-[60] bg-black/95 flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="text-sm md:text-base" aria-live="polite">
          {index + 1} / {count}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={shareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
          >
            <FaWhatsapp className="text-lg" aria-hidden="true" />
            Share
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="inline-flex items-center justify-center rounded-full bg-white/10 p-2 hover:bg-white/25"
          >
            <HiX size={26} />
          </button>
        </div>
      </div>

      {/* Photo stage */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center px-2 md:px-16"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {count > 1 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-white/25"
          >
            <HiChevronLeft size={30} />
          </button>
        )}

        <img
          key={item.slug}
          src={item.src}
          alt={item.alt}
          className="max-h-full max-w-full object-contain rounded-lg select-none"
          draggable={false}
        />

        {count > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-white/25"
          >
            <HiChevronRight size={30} />
          </button>
        )}
      </div>

      {/* Caption */}
      <p className="px-4 py-4 text-center text-white text-base md:text-lg">{item.caption}</p>
    </div>
  )
}
