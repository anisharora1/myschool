import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import exhibition, { photos } from '../data/events/scienceExhibition2026'
import Lightbox from '../components/Lightbox'

const ALL = 'All'

export default function ScienceExhibition() {
  const [filter, setFilter] = useState(ALL)
  const [openIndex, setOpenIndex] = useState(null)

  // Page title + description (full per-page SEO is a separate task).
  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content')
    document.title = 'Science Exhibition 2026 | MY SCHOOL Benipatti'
    meta?.setAttribute(
      'content',
      'Photos and video from the Science Exhibition 2026 at MY SCHOOL Benipatti: student models, prize winners and moments from the day.'
    )
    return () => {
      document.title = prevTitle
      if (meta && prevDesc) meta.setAttribute('content', prevDesc)
    }
  }, [])

  const hero = photos.find((p) => p.slug === exhibition.heroSlug) ?? photos[0]

  const counts = useMemo(() => {
    const c = { [ALL]: photos.length }
    photos.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1
    })
    return c
  }, [])

  const visible = useMemo(
    () => (filter === ALL ? photos : photos.filter((p) => p.category === filter)),
    [filter]
  )

  const chips = [ALL, ...exhibition.categories.filter((c) => counts[c])]

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#04162F]">
        <img
          src={hero.src}
          alt=""
          fetchPriority="high"
          width={1280}
          height={960}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04162F] via-[#04162F]/60 to-[#036370]/30" />

        <div className="mx-auto flex min-h-[55vh] max-w-6xl flex-col justify-end px-4 py-14 md:px-8 md:py-20">
          <span className="mb-4 w-max rounded-full bg-[#FFBB12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#04162F] md:text-sm">
            Event highlights
          </span>
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
            {exhibition.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-100 md:text-2xl">{exhibition.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-gray-100">
            {exhibition.date && (
              <span className="inline-flex items-center gap-2">
                <FaCalendarAlt className="text-[#FFBB12]" aria-hidden="true" />
                {exhibition.date}
              </span>
            )}
            {exhibition.venue && (
              <span className="inline-flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#FFBB12]" aria-hidden="true" />
                {exhibition.venue}
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#photos"
              className="inline-flex items-center justify-center rounded-full bg-[#E74C3C] px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-red-600"
            >
              See the photos
            </a>
            {exhibition.video && (
              <a
                href="#video"
                className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-3 text-lg font-semibold text-white hover:bg-white hover:text-[#04162F]"
              >
                Watch the video
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-3xl px-4 py-12 text-center md:py-16">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#E74C3C] md:text-base">
          A day of curiosity
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-700 md:text-xl">{exhibition.intro}</p>
      </section>

      {/* Photos */}
      <section id="photos" className="scroll-mt-24 bg-gray-50 px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-[#0E4DA4] md:text-5xl">
            Photo Gallery
          </h2>

          <div
            className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3"
            role="group"
            aria-label="Filter photos by category"
          >
            {chips.map((chip) => {
              const active = chip === filter
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setFilter(chip)}
                  aria-pressed={active}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-semibold md:text-base ${
                    active
                      ? 'border-[#036370] bg-[#036370] text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-[#036370] hover:text-[#036370]'
                  }`}
                >
                  {chip} <span className="opacity-70">({counts[chip]})</span>
                </button>
              )
            })}
          </div>

          {/* Masonry via CSS columns: tiles keep their natural shape, no cropping. */}
          <ul className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4">
            {visible.map((photo, i) => (
              <li key={photo.slug} className="mb-3 break-inside-avoid md:mb-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-gray-200 shadow-md hover:shadow-xl focus-visible:outline-4 focus-visible:outline-[#036370]"
                >
                  <img
                    src={photo.thumb}
                    alt={photo.alt}
                    width={photo.w}
                    height={photo.h}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
                    {photo.caption}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Video */}
      {exhibition.video && (
        <section id="video" className="scroll-mt-24 px-4 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-md text-center">
            <h2 className="text-3xl font-extrabold text-[#0E4DA4] md:text-5xl">Watch the Exhibition</h2>
            <video
              controls
              playsInline
              preload="none"
              poster={exhibition.video.poster}
              className="mt-8 w-full rounded-3xl bg-black shadow-xl"
              aria-label={exhibition.video.caption}
            >
              <source src={exhibition.video.src} type="video/mp4" />
              Your browser does not support video playback.
            </video>
            <p className="mt-4 text-gray-600">{exhibition.video.caption}</p>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-[#036370] px-4 py-14 text-center text-white md:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold md:text-4xl">
          Want your child to learn by doing?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-gray-100">
          Admissions are open for 2026-27, from Pre-Nursery to Class 8.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/#contact-form"
            className="inline-flex items-center justify-center rounded-full bg-[#E74C3C] px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-red-600"
          >
            Enquire about admissions
          </Link>
          <a
            href="tel:+917079606060"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-3 text-lg font-semibold hover:bg-white hover:text-[#036370]"
          >
            <FaPhoneAlt aria-hidden="true" /> Call us
          </a>
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox
          items={visible}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
          shareTitle={`${exhibition.title}, ${exhibition.venue}`}
        />
      )}
    </div>
  )
}
