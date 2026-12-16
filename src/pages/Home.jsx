import React from 'react';
import HeroCard from '../components/HeroCard';
import Section from '../components/Section';
import Button from '../components/Button';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { site } from '../data/site';

const Home = () => {
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <Section id="home" bg="white" className="py-10 sm:py-14 lg:py-16">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider text-teal-deep shadow-sm">
            Admissions Open {site.admissions.academicYear}
          </span>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-teal-deep leading-tight">
            Pre-Nursery to Class 8 &middot;{' '}
            <span className="text-teal underline decoration-gold decoration-4 underline-offset-4">
              English Medium
            </span>
          </h1>

          <p className="text-muted text-base sm:text-lg md:text-xl leading-relaxed max-w-xl">
            <span className="font-heading font-bold text-teal-deep">{site.name}</span> &mdash;{' '}
            {site.tagline}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto pt-2">
            <Button variant="primary" size="lg" to="/admissions" className="w-full sm:w-auto">
              Apply for Admission
            </Button>
            <Button variant="accent" size="lg" href={whatsappUrl} target="_blank" className="w-full sm:w-auto">
              <FaWhatsapp className="text-xl" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </Button>
            <Button variant="outline" size="lg" href={`tel:${site.phone}`} className="w-full sm:w-auto">
              <FaPhoneAlt className="text-sm" aria-hidden="true" />
              <span>Call Office</span>
            </Button>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <HeroCard />
        </div>
      </div>
    </Section>
  );
};

export default Home;
