import React from 'react';
import { FaFlask, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import Section from './Section';
import Button from './Button';
import { scienceExhibition2026 } from '../data/events/scienceExhibition2026';

const ExhibitionBanner = () => {
  return (
    <Section id="science-exhibition-banner" bg="teal">
      <div className="rounded-[var(--radius-card)] bg-teal-deep/70 border border-gold/40 p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-4 text-center lg:text-left max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1 text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider text-teal-deep">
            <FaFlask aria-hidden="true" />
            <span>{scienceExhibition2026.eyebrow}</span>
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white">
            {scienceExhibition2026.title}
          </h2>
          <p className="text-white/90 text-sm sm:text-base leading-relaxed">
            {scienceExhibition2026.intro}
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs sm:text-sm text-gold-text font-semibold pt-1">
            <span className="inline-flex items-center gap-1.5">
              <FaCalendarAlt aria-hidden="true" />
              <span>Date: {scienceExhibition2026.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaMapMarkerAlt aria-hidden="true" />
              <span>{scienceExhibition2026.venue}</span>
            </span>
          </div>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row gap-3">
          <Button variant="accent" size="lg" to="/science-exhibition-2026">
            Explore Event &amp; Gallery
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default ExhibitionBanner;
