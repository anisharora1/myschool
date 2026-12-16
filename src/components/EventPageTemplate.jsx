import React, { useEffect, useMemo, useState } from 'react';
import {
  FaCalendarAlt,
  FaFlask,
  FaImages,
  FaMapMarkerAlt,
  FaVideo,
  FaWhatsapp,
} from 'react-icons/fa';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Card from './Card';
import Button from './Button';
import PhotoLightbox from './PhotoLightbox';
import { usePageMeta } from '../hooks/usePageMeta';
import { isConfirmedValue, site } from '../data/site';

const getYouTubeEmbedUrl = (url) => {
  if (!isConfirmedValue(url)) return null;
  try {
    const parsed = new URL(url);
    let videoId = null;
    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1);
    } else if (parsed.pathname.startsWith('/embed/')) {
      videoId = parsed.pathname.replace('/embed/', '');
    } else if (parsed.pathname.startsWith('/shorts/')) {
      videoId = parsed.pathname.replace('/shorts/', '');
    } else {
      videoId = parsed.searchParams.get('v');
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
};

const EventPageTemplate = ({ event }) => {
  usePageMeta({
    title: `${event.title} | ${site.name}`,
    description: event.intro,
  });

  useEffect(() => {
    const scriptId = 'event-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const eventSchema = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: event.title,
      description: event.intro,
      startDate: event.date,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      image: event.heroPhoto?.src
        ? `https://myschoolbenipatti.com${event.heroPhoto.src}`
        : 'https://myschoolbenipatti.com/og-share.jpg',
      location: {
        '@type': 'Place',
        name: event.venue,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.state,
          postalCode: site.address.postalCode,
          addressCountry: 'IN',
        },
      },
      organizer: {
        '@type': 'School',
        name: site.name,
        url: 'https://myschoolbenipatti.com/',
      },
    };

    script.textContent = JSON.stringify(eventSchema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [event]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const photos = useMemo(() => event.photos || [], [event.photos]);
  const heroPhoto = event.heroPhoto || photos[0] || null;
  const embedUrl = getYouTubeEmbedUrl(event.videoUrl);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(photos.map((photo) => photo.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return photos;
    return photos.filter((photo) => photo.category === selectedCategory);
  }, [photos, selectedCategory]);

  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like to know more about ${event.title} at ${site.name}.`
  )}`;

  return (
    <>
      {/* Hero Section */}
      <Section bg="white" className="py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider text-teal-deep">
              <FaFlask aria-hidden="true" />
              <span>{event.eyebrow || 'Campus Event'}</span>
            </span>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-teal-deep leading-tight">
              {event.title}
            </h1>

            <p className="text-muted text-base sm:text-lg leading-relaxed">{event.intro}</p>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 text-sm font-semibold text-teal-deep justify-center lg:justify-start">
              <span className="inline-flex items-center justify-center lg:justify-start gap-2 rounded-xl bg-teal-soft px-4 py-2.5 break-words">
                <FaCalendarAlt className="text-teal shrink-0" aria-hidden="true" />
                <span>Date: {event.date}</span>
              </span>
              <span className="inline-flex items-center justify-center lg:justify-start gap-2 rounded-xl bg-gold-soft px-4 py-2.5 break-words">
                <FaMapMarkerAlt className="text-teal-dark shrink-0" aria-hidden="true" />
                <span>{event.venue}</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
              <Button variant="primary" size="lg" to="/admissions">
                Admissions {site.admissions.academicYear}
              </Button>
              <Button variant="accent" size="lg" href={whatsappUrl} target="_blank">
                <FaWhatsapp className="text-xl" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            {heroPhoto ? (
              <div className="overflow-hidden rounded-[var(--radius-card)] border-2 border-border shadow-[var(--shadow-card)] bg-surface">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  width={heroPhoto.width || 1600}
                  height={heroPhoto.height || 1200}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
              </div>
            ) : (
              <Card
                hover={false}
                className="p-8 sm:p-12 bg-teal text-white text-center space-y-4 border-4 border-gold/60"
              >
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gold text-teal-deep flex items-center justify-center">
                  <FaFlask className="text-3xl" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-extrabold text-white">
                  {event.title}
                </h2>
                <p className="text-white/90 text-sm sm:text-base max-w-md mx-auto">
                  Event photographs will appear here once uploaded and optimized.
                </p>
              </Card>
            )}
          </div>
        </div>
      </Section>

      {/* Highlights */}
      <Section bg="surface">
        <SectionHeading
          eyebrow="Event Overview"
          title="Highlights & Details"
          subtitle={`Key details for students and parents attending ${event.title}.`}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(event.highlights || []).map((item) => (
            <Card key={item.label} accentTop className="p-6 space-y-2">
              <h3 className="font-heading text-lg font-bold text-teal-deep">{item.label}</h3>
              <p className="text-muted text-base font-medium">{item.value}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Filterable Masonry Photo Grid */}
      <Section id="event-photos" bg="white">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="Exhibition Moments"
          subtitle="Click or tap any photo to open full-screen view with captions and WhatsApp sharing."
        />

        {photos.length > 0 ? (
          <>
            {categories.length > 1 && (
              <div
                role="group"
                aria-label="Filter exhibition photos by category"
                className="flex flex-wrap justify-center gap-2 mb-8"
              >
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedCategory(category);
                        setLightboxIndex(null);
                      }}
                      className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-heading font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal text-white shadow-sm'
                          : 'bg-surface text-teal-deep border border-border hover:bg-teal-soft'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {filteredPhotos.map((photo, index) => (
                <div key={photo.src} className="break-inside-avoid mb-4">
                  <Card className="overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Open photo: ${photo.caption || photo.alt}`}
                      className="w-full text-left block cursor-pointer focus-visible:outline-3 focus-visible:outline-gold"
                    >
                      <img
                        src={photo.thumb || photo.src}
                        alt={photo.alt}
                        width={photo.width || 400}
                        height={photo.height || 300}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-cover"
                      />
                      {(photo.caption || photo.category) && (
                        <div className="p-4 space-y-1.5">
                          {photo.category && (
                            <span className="inline-block rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-teal-dark">
                              {photo.category}
                            </span>
                          )}
                          {photo.caption && (
                            <p className="text-sm font-medium text-teal-deep leading-snug">
                              {photo.caption}
                            </p>
                          )}
                        </div>
                      )}
                    </button>
                  </Card>
                </div>
              ))}
            </div>
          </>
        ) : (
          <Card hover={false} className="p-8 sm:p-12 bg-surface text-center space-y-3 max-w-2xl mx-auto">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gold-soft text-teal-deep flex items-center justify-center">
              <FaImages className="text-2xl" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl font-bold text-teal-deep">
              Exhibition Photos Coming Soon
            </h3>
            <p className="text-muted text-sm sm:text-base">
              Photos for {event.title} have not been published yet. Check back soon or follow our
              school updates on Facebook and YouTube.
            </p>
          </Card>
        )}
      </Section>

      {/* Optional Lazy YouTube Embed */}
      <Section bg="surface">
        <SectionHeading
          eyebrow="Video Highlights"
          title="Watch the Exhibition"
          subtitle="Highlights from student demonstrations and science models."
        />

        {embedUrl ? (
          <div className="max-w-4xl mx-auto overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)] border border-border bg-teal-deep aspect-video">
            <iframe
              src={embedUrl}
              title={`${event.title} video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        ) : (
          <Card hover={false} className="p-8 bg-white text-center max-w-2xl mx-auto space-y-2">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-teal-soft text-teal flex items-center justify-center">
              <FaVideo className="text-xl" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-lg font-bold text-teal-deep">
              Event Video: {event.videoUrl}
            </h3>
            <p className="text-sm text-muted">
              A video link will be embedded here once confirmed.
            </p>
          </Card>
        )}
      </Section>

      {/* Bottom Admissions CTA */}
      <Section bg="tealSoft">
        <Card hover={false} className="p-6 sm:p-10 text-center space-y-5 bg-white">
          <span className="inline-block rounded-full bg-gold-soft border border-gold/50 px-4 py-1 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-teal-deep">
            Admissions Open {site.admissions.academicYear}
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-teal-deep">
            Interested in Joining {site.name}?
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Explore our {site.grades} ({site.medium} medium) programs or speak with our admissions
            office in Benipatti.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Button variant="primary" size="lg" to="/admissions">
              Explore Admissions
            </Button>
            <Button variant="secondary" size="lg" to="/contact">
              Contact Us
            </Button>
          </div>
        </Card>
      </Section>

      <PhotoLightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        eventTitle={event.title}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredPhotos.length
          )
        }
      />
    </>
  );
};

export default EventPageTemplate;
