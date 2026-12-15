import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import img1_400 from '../assets/myschoolstud1-400.webp';
import img1_800 from '../assets/myschoolstud1-800.webp';
import img2_400 from '../assets/myschoolstud2-400.webp';
import img2_800 from '../assets/myschoolstud2-800.webp';
import img3_400 from '../assets/myschoolstud3-400.webp';
import img3_800 from '../assets/myschoolstud3-800.webp';
import img4_400 from '../assets/myschoolstud4-400.webp';
import img4_800 from '../assets/myschoolstud4-800.webp';
import Button from './Button';
import { site } from '../data/site';

const HeroCard = () => {
  const photos = [
    {
      src: img3_400,
      src800: img3_800,
      width: 400,
      height: 358,
      alt: 'Students participating in classroom activities at MY SCHOOL Benipatti',
    },
    {
      src: img2_400,
      src800: img2_800,
      width: 400,
      height: 533,
      alt: 'Young learners smiling together at MY SCHOOL Benipatti',
    },
    {
      src: img1_400,
      src800: img1_800,
      width: 400,
      height: 533,
      alt: 'Students learning together at MY SCHOOL Benipatti',
    },
    {
      src: img4_400,
      src800: img4_800,
      width: 400,
      height: 300,
      alt: 'Students engaged in school activities at MY SCHOOL Benipatti',
    },
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto flex items-center justify-center p-2 sm:p-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 w-full">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="h-36 sm:h-44 md:h-48 lg:h-52 overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)] border-2 border-border bg-surface"
          >
            <img
              src={photo.src}
              srcSet={`${photo.src} 400w, ${photo.src800} 800w`}
              sizes="(max-width: 640px) 44vw, 250px"
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              fetchPriority={index === 0 ? 'high' : undefined}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Center School Badge */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 sm:w-44 bg-gold border-4 border-white flex flex-col items-center justify-center rounded-[var(--radius-card)] px-3 py-4 shadow-[var(--shadow-card-hover)] z-10 text-center">
        <FaGraduationCap className="text-2xl sm:text-3xl text-teal-deep" aria-hidden="true" />
        <p className="font-heading text-teal-deep font-extrabold text-sm sm:text-base mt-1 leading-tight">
          {site.shortName}
        </p>
        <p className="font-semibold text-xs text-teal-deep mt-0.5">
          {site.address.city}, {site.address.state}
        </p>
        <Button
          variant="secondary"
          size="sm"
          to="/contact"
          className="mt-2.5 text-xs px-3 py-1.5 min-h-[36px]"
        >
          Enquire Now
        </Button>
      </div>
    </div>
  );
};

export default HeroCard;
