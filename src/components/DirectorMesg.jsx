import React from 'react';
import directorImg400 from '../assets/myschoolDirectorImg-400.webp';
import directorImg800 from '../assets/myschoolDirectorImg-800.webp';
import { FaQuoteLeft } from 'react-icons/fa';
import Section from './Section';
import Card from './Card';
import Button from './Button';
import { site } from '../data/site';

const DirectorMesg = ({ compact = false }) => {
  return (
    <Section id="director" bg="white">
      <Card hover={false} className="bg-surface p-6 sm:p-8 md:p-12">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          <div className="w-full lg:w-2/5 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-gold rounded-[2rem] rotate-3 opacity-35" />
              <div className="absolute -inset-3 bg-teal rounded-[2rem] -rotate-2 opacity-20" />
              <img
                src={directorImg400}
                srcSet={`${directorImg400} 400w, ${directorImg800} 800w`}
                sizes="(max-width: 640px) 224px, 288px"
                width={400}
                height={400}
                alt="Director Pankaj Kumar Jha of MY SCHOOL Benipatti"
                loading="lazy"
                decoding="async"
                className="relative z-10 w-56 h-56 sm:w-72 sm:h-72 object-cover rounded-[1.5rem] shadow-lg border-4 border-white"
              />
            </div>
          </div>

          <div className="w-full lg:w-3/5 space-y-5 text-center lg:text-left">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-gold-soft border border-gold/40 px-3.5 py-1 text-xs sm:text-sm font-bold tracking-wider uppercase text-teal-dark">
                Director&apos;s Desk
              </span>
              <h2 className="font-heading font-extrabold text-teal-deep text-3xl md:text-4xl">
                Welcome to {site.shortName}
              </h2>
            </div>

            <div className="relative pt-2">
              <FaQuoteLeft
                className="hidden sm:block absolute -top-2 -left-6 text-4xl text-teal/20"
                aria-hidden="true"
              />
              <p className="text-ink/90 text-base sm:text-lg leading-relaxed italic">
                &ldquo;A child&rsquo;s childhood is precious, and we believe learning should be
                joyful and meaningful. At our school, we focus on overall development through
                &ldquo;learning by play.&rdquo;
              </p>
              {!compact && (
                <>
                  <p className="text-ink/90 text-base sm:text-lg leading-relaxed italic mt-3">
                    Every child gets personal attention, explores creativity, and learns with
                    confidence. Our aim is not just good marks, but to build good, confident, and
                    responsible individuals.
                  </p>
                  <p className="font-heading text-teal font-bold text-lg sm:text-xl mt-5">
                    Trust us to shape your child&rsquo;s bright future.&rdquo;
                  </p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-heading font-bold text-2xl text-teal-deep">Pankaj Kumar Jha</p>
                <p className="text-cta font-bold text-sm tracking-wider uppercase mt-0.5">
                  Director &middot; {site.name}
                </p>
              </div>
              {compact && (
                <Button variant="outline" size="sm" to="/about">
                  Read More About Us
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </Section>
  );
};

export default DirectorMesg;
