import React from 'react';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';

const OurValues = ({ isPage = false }) => {
  const values = [
    {
      title: 'Art & Craft',
      description: 'Fostering creativity and imagination through hands-on artistic expression.',
      thumb: '/gallery/thumbs/gallery-01.webp',
      full: '/gallery/gallery-01.webp',
      width: 400,
      height: 300,
      alt: 'Students engaged in creative art and craft activities at MY SCHOOL Benipatti',
    },
    {
      title: 'Cultural Activities',
      description: 'Celebrating diversity and building confidence through varied cultural programs.',
      thumb: '/gallery/thumbs/gallery-02.webp',
      full: '/gallery/gallery-02.webp',
      width: 400,
      height: 225,
      alt: 'Students participating in cultural celebrations at MY SCHOOL Benipatti',
    },
    {
      title: 'Sports Activities',
      description: 'Promoting physical fitness, teamwork, and sportsmanship on campus.',
      thumb: '/gallery/thumbs/gallery-03.webp',
      full: '/gallery/gallery-03.webp',
      width: 400,
      height: 711,
      alt: 'Students participating in outdoor sports and games at MY SCHOOL Benipatti',
    },
    {
      title: "Child's Development",
      description: 'Focusing on holistic growth—cognitive, emotional, and social well-being.',
      thumb: '/gallery/thumbs/gallery-04.webp',
      full: '/gallery/gallery-04.webp',
      width: 400,
      height: 225,
      alt: 'Students smiling during holistic learning activities at MY SCHOOL Benipatti',
    },
    {
      title: 'Co-curricular Activities',
      description: 'Enhancing academic learning with diverse extracurricular engagements.',
      thumb: '/gallery/thumbs/gallery-06.webp',
      full: '/gallery/gallery-06.webp',
      width: 400,
      height: 225,
      alt: 'Students participating in co-curricular activities at MY SCHOOL Benipatti',
    },
    {
      title: 'Eco-friendly Environment',
      description: 'Instilling a sense of responsibility towards nature and our surroundings.',
      thumb: '/gallery/thumbs/gallery-05.webp',
      full: '/gallery/gallery-05.webp',
      width: 400,
      height: 225,
      alt: 'Students dressed up for an environmental awareness activity at MY SCHOOL Benipatti',
    },
    {
      title: 'Caring Teachers',
      description: 'Guided by attentive, dedicated educators who support every learner.',
      thumb: '/gallery/thumbs/gallery-08.webp',
      full: '/gallery/gallery-08.webp',
      width: 400,
      height: 267,
      alt: 'Teachers guiding students in classroom learning at MY SCHOOL Benipatti',
    },
    {
      title: 'High Quality Learning',
      description: 'Delivering an engaging English-medium curriculum with strong foundations.',
      thumb: '/gallery/thumbs/gallery-09.webp',
      full: '/gallery/gallery-09.webp',
      width: 400,
      height: 225,
      alt: 'Classroom learning session at MY SCHOOL Benipatti',
    },
  ];

  return (
    <Section id="values" bg="white">
      <SectionHeading
        as={isPage ? 'h1' : 'h2'}
        eyebrow="Why Choose Us"
        title="Our Core Values"
        subtitle="We provide a nurturing, high-quality educational environment designed to help your child excel academically, socially, and personally."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {values.map((item) => (
          <div
            key={item.title}
            className="group relative h-64 md:h-72 rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 border border-border"
          >
            <img
              src={item.thumb}
              srcSet={`${item.thumb} 400w, ${item.full} 1200w`}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 290px"
              width={item.width}
              height={item.height}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-deep via-teal-deep/70 to-transparent opacity-90 transition-opacity duration-300" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-left">
              <h3 className="font-heading text-xl font-bold text-white mb-1.5 group-hover:text-gold-text transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-white/95 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default OurValues;
