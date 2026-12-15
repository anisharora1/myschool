import React from 'react';
import { IoCallSharp } from 'react-icons/io5';
import { GrContact } from 'react-icons/gr';
import { LuCalendarDays, LuMedal } from 'react-icons/lu';
import { FaUsers } from 'react-icons/fa';
import { MdOutlineReviews } from 'react-icons/md';
import aboutusStud1_400 from '../assets/aboutusStud1-400.webp';
import aboutusStud1_800 from '../assets/aboutusStud1-800.webp';
import aboutusStud2_400 from '../assets/aboutusStud2-400.webp';
import aboutusStud2_800 from '../assets/aboutusStud2-800.webp';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import { site } from '../data/site';

const About = ({ isPage = false }) => {
  const stats = [
    {
      icon: LuCalendarDays,
      value: site.stats.yearsExperience,
      label: 'Years Experience',
    },
    {
      icon: LuMedal,
      value: site.stats.totalAchievements,
      label: 'Total Achievements',
    },
    {
      icon: FaUsers,
      value: site.stats.totalStudents,
      label: 'Happy Students',
    },
    {
      icon: MdOutlineReviews,
      value: site.stats.positiveReviews,
      label: 'Positive Reviews',
    },
  ];

  return (
    <Section id="about" bg="white">
      <SectionHeading
        as={isPage ? 'h1' : 'h2'}
        eyebrow="About Us"
        title="Guiding Your Kids To Build a Bright Future"
      />

      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="w-full lg:w-1/2 max-w-lg mx-auto">
          <div className="relative w-full h-72 sm:h-80 md:h-96">
            <div className="w-full h-full rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-card)] border border-border">
              <img
                src={aboutusStud1_400}
                srcSet={`${aboutusStud1_400} 400w, ${aboutusStud1_800} 800w`}
                sizes="(max-width: 640px) 92vw, 480px"
                width={400}
                height={533}
                alt="Students learning in a classroom at MY SCHOOL Benipatti"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 w-36 h-28 sm:w-48 sm:h-36 rounded-[var(--radius-card)] overflow-hidden border-4 border-gold shadow-lg bg-white">
              <img
                src={aboutusStud2_400}
                srcSet={`${aboutusStud2_400} 400w, ${aboutusStud2_800} 541w`}
                sizes="(max-width: 640px) 144px, 192px"
                width={400}
                height={946}
                alt="Students smiling during school activities at MY SCHOOL Benipatti"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <p className="font-heading font-bold text-xl sm:text-2xl text-teal">
            {site.name} ({site.grades})
          </p>
          <p className="text-muted text-base md:text-lg leading-relaxed">
            {site.tagline}
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
            <Button variant="primary" size="lg" to="/contact">
              <GrContact className="text-lg" aria-hidden="true" />
              <span>Contact Us</span>
            </Button>
            <Button variant="secondary" size="lg" href={`tel:${site.phone}`}>
              <IoCallSharp className="text-lg" aria-hidden="true" />
              <span>Call Us</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14 md:mt-16">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} hover={false} className="p-5 flex items-center gap-3.5 bg-surface">
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-teal flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-teal font-extrabold text-base sm:text-xl break-words">
                  {stat.value}
                </p>
                <p className="text-muted text-xs sm:text-sm font-medium">{stat.label}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};

export default About;
