import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Card from './Card';
import { site } from '../data/site';

const FaqAccordion = ({ bg = 'surface' }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section id="faq" bg={bg}>
      <SectionHeading
        eyebrow="Parents FAQ"
        title="Frequently Asked Questions"
        subtitle="Quick answers to common questions from parents in Benipatti."
      />

      <div className="max-w-3xl mx-auto space-y-3">
        {site.faqs.map((item, index) => {
          const isOpen = openIndex === index;
          const buttonId = `faq-button-${index}`;
          const panelId = `faq-panel-${index}`;

          return (
            <Card key={item.question} hover={false} className="overflow-hidden">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-heading font-bold text-base sm:text-lg text-teal-deep hover:bg-teal-soft/40 transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <FaChevronDown
                    className={`shrink-0 text-teal transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 pb-5 sm:px-6 text-muted text-sm sm:text-base leading-relaxed border-t border-border/70 pt-3"
                >
                  {item.answer}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </Section>
  );
};

export default FaqAccordion;
