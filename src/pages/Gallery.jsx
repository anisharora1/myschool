import React from 'react';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const galleryImages = [
  { id: 1, thumb: '/gallery/thumbs/gallery-01.webp', full: '/gallery/gallery-01.webp', width: 400, height: 300, alt: 'MY SCHOOL Benipatti students and campus photo 1' },
  { id: 2, thumb: '/gallery/thumbs/gallery-02.webp', full: '/gallery/gallery-02.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti students and campus photo 2' },
  { id: 3, thumb: '/gallery/thumbs/gallery-03.webp', full: '/gallery/gallery-03.webp', width: 400, height: 711, alt: 'MY SCHOOL Benipatti students and campus photo 3' },
  { id: 4, thumb: '/gallery/thumbs/gallery-04.webp', full: '/gallery/gallery-04.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti students and campus photo 4' },
  { id: 5, thumb: '/gallery/thumbs/gallery-05.webp', full: '/gallery/gallery-05.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti environmental activity photo 5' },
  { id: 6, thumb: '/gallery/thumbs/gallery-06.webp', full: '/gallery/gallery-06.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti students and campus photo 6' },
  { id: 7, thumb: '/gallery/thumbs/gallery-07.webp', full: '/gallery/gallery-07.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti students and campus photo 7' },
  { id: 8, thumb: '/gallery/thumbs/gallery-08.webp', full: '/gallery/gallery-08.webp', width: 400, height: 267, alt: 'MY SCHOOL Benipatti students and campus photo 8' },
  { id: 9, thumb: '/gallery/thumbs/gallery-09.webp', full: '/gallery/gallery-09.webp', width: 400, height: 225, alt: 'MY SCHOOL Benipatti students and campus photo 9' },
  { id: 10, thumb: '/gallery/thumbs/gallery-10.webp', full: '/gallery/gallery-10.webp', width: 400, height: 267, alt: 'MY SCHOOL Benipatti students and campus photo 10' },
  { id: 11, thumb: '/gallery/thumbs/gallery-11.webp', full: '/gallery/gallery-11.webp', width: 400, height: 300, alt: 'MY SCHOOL Benipatti students and campus photo 11' },
  { id: 12, thumb: '/gallery/thumbs/gallery-12.webp', full: '/gallery/gallery-12.webp', width: 400, height: 395, alt: 'MY SCHOOL Benipatti students and campus photo 12' },
  { id: 13, thumb: '/gallery/thumbs/gallery-13.webp', full: '/gallery/gallery-13.webp', width: 400, height: 533, alt: 'MY SCHOOL Benipatti students and campus photo 13' },
];

const Gallery = ({ isPage = false, teaser = false }) => {
  usePageMeta(
    isPage
      ? {
          title: `Photo Gallery | ${site.name}`,
          description: `Browse classroom, campus, and student activity photos from ${site.name}.`,
        }
      : {}
  );

  const displayedImages = teaser ? galleryImages.slice(0, 5) : galleryImages;

  return (
    <Section id="gallery" bg="white">
      <SectionHeading
        as={isPage ? 'h1' : 'h2'}
        eyebrow="School Life"
        title="Campus & Activity Gallery"
        subtitle="Moments from classrooms, celebrations, and everyday learning at MY SCHOOL Benipatti."
      />

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {displayedImages.map((image) => (
          <div
            key={image.id}
            className="overflow-hidden rounded-[var(--radius-card)] aspect-square border border-border bg-surface shadow-[var(--shadow-card)]"
          >
            <img
              src={image.thumb}
              srcSet={`${image.thumb} 400w, ${image.full} 1200w`}
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 220px"
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      {teaser && (
        <div className="text-center mt-8">
          <Button variant="primary" size="lg" to="/gallery">
            View Full Gallery
          </Button>
        </div>
      )}
    </Section>
  );
};

export default Gallery;
