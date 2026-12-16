import React from 'react';
import { Link } from 'react-router-dom';
import progImg1 from '../assets/image6.webp';
import progImg2 from '../assets/image7.webp';
import progImg3 from '../assets/image8.webp';
import { FaBookReader, FaChalkboardTeacher, FaMicroscope, FaArrowRight } from 'react-icons/fa';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';

const OurProgram = ({ isPage = false, summary = false }) => {
  const programs = [
    {
      title: 'Pre-Primary',
      classes: 'Pre-Nursery to UKG',
      description:
        'A nurturing environment focusing on foundational skills, play-way learning, and holistic development for our youngest learners.',
      image: progImg1,
      width: 398,
      height: 355,
      icon: FaBookReader,
      iconBg: 'bg-gold text-teal-deep',
      badgeClass: 'bg-gold-soft text-teal-deep border border-gold/50',
      linkClass: 'text-teal-dark hover:text-teal',
    },
    {
      title: 'Primary',
      classes: 'Class 1 to 5',
      description:
        'Building strong academic fundamentals with a focus on conceptual clarity, creativity, and active learning.',
      image: progImg2,
      width: 387,
      height: 345,
      icon: FaChalkboardTeacher,
      iconBg: 'bg-teal text-white',
      badgeClass: 'bg-teal-soft text-teal-dark border border-teal/20',
      linkClass: 'text-teal hover:text-teal-dark',
    },
    {
      title: 'Middle School',
      classes: 'Class 6 to 8',
      description:
        'Encouraging critical thinking, scientific temperament, and comprehensive skill development to prepare for higher education.',
      image: progImg3,
      width: 400,
      height: 329,
      icon: FaMicroscope,
      iconBg: 'bg-cta text-white',
      badgeClass: 'bg-cta-soft text-cta-hover border border-cta/25',
      linkClass: 'text-cta hover:text-cta-hover',
    },
  ];

  return (
    <Section id="program" bg="surface">
      <SectionHeading
        as={isPage ? 'h1' : 'h2'}
        eyebrow="Our Academic Journey"
        title="Programs We Offer"
        subtitle="We provide a comprehensive curriculum designed to foster academic excellence, character building, and overall growth from early years to middle school."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {programs.map((prog) => {
          const Icon = prog.icon;
          return (
            <Card key={prog.title} className="group flex flex-col overflow-hidden">
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={prog.image}
                  width={prog.width}
                  height={prog.height}
                  alt={`${prog.title} students at MY SCHOOL Benipatti`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`absolute bottom-3 right-4 w-12 h-12 rounded-full ${prog.iconBg} flex items-center justify-center shadow-lg border-4 border-white`}
                >
                  <Icon className="text-xl" aria-hidden="true" />
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <span
                  className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold mb-3 w-max ${prog.badgeClass}`}
                >
                  {prog.classes}
                </span>
                <h3 className="font-heading text-2xl font-bold text-teal-deep mb-2.5 group-hover:text-teal transition-colors">
                  {prog.title}
                </h3>
                <p className="text-muted mb-6 flex-grow leading-relaxed text-sm sm:text-base">
                  {prog.description}
                </p>

                <Link
                  to={summary ? '/academics' : '/admissions'}
                  className={`mt-auto inline-flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wide ${prog.linkClass} transition-colors`}
                >
                  <span>{summary ? 'Explore Academics' : 'Learn More'}</span>
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
        {summary ? (
          <Button variant="secondary" size="lg" to="/academics">
            Explore Full Academics
          </Button>
        ) : (
          <Button variant="primary" size="lg" to="/admissions">
            Enroll Your Child Today
          </Button>
        )}
      </div>
    </Section>
  );
};

export default OurProgram;
