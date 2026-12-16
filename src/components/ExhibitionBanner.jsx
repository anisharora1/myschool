import { Link } from 'react-router-dom'
import { photos } from '../data/events/scienceExhibition2026'

// Homepage teaser for the Science Exhibition 2026 page.
const pick = (slug) => photos.find((p) => p.slug === slug)

export default function ExhibitionBanner() {
  const big = pick('courtyard-red-carpet')
  const small = [pick('water-cycle-model'), pick('prize-winner-medal')].filter(Boolean)
  if (!big) return null

  return (
    <section
      id="science-exhibition"
      className="w-full overflow-hidden bg-gradient-to-br from-[#04162F] via-[#0E4DA4] to-[#036370] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-full bg-[#FFBB12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#04162F] md:text-sm">
            New: event highlights
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Science Exhibition 2026
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-100 md:text-lg lg:mx-0">
            See our students' working models, proud prize winners and the best moments of the day.
          </p>
          <Link
            to="/science-exhibition-2026"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#E74C3C] px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-red-600"
          >
            See photos and video
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-4">
          <img
            src={big.thumb}
            alt={big.alt}
            width={big.w}
            height={big.h}
            loading="lazy"
            decoding="async"
            className="col-span-3 h-48 w-full rounded-2xl object-cover shadow-xl md:h-64"
          />
          {small.map((p) => (
            <img
              key={p.slug}
              src={p.thumb}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading="lazy"
              decoding="async"
              className="col-span-1 h-36 w-full rounded-2xl object-cover shadow-xl md:h-48"
            />
          ))}
          <Link
            to="/science-exhibition-2026"
            className="col-span-1 flex h-36 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/60 text-center text-sm font-semibold text-white hover:bg-white/10 md:h-48 md:text-base"
          >
            <span className="text-3xl md:text-4xl" aria-hidden="true">+{photos.length - 3}</span>
            more photos
          </Link>
        </div>
      </div>
    </section>
  )
}
