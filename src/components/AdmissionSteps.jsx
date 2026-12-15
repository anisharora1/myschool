import React from 'react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Card from './Card';
import Button from './Button';
import { site } from '../data/site';

const AdmissionSteps = ({ bg = 'white', showCta = true }) => {
  return (
    <Section id="admission-steps" bg={bg}>
      <SectionHeading
        eyebrow={`Admissions ${site.admissions.academicYear}`}
        title="How to Apply in 4 Simple Steps"
        subtitle={`Simple and transparent admission process for ${site.grades} (${site.medium} medium).`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {site.admissions.steps.map((item) => (
          <Card key={item.step} accentTop className="p-6 flex flex-col">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white font-heading font-extrabold text-sm mb-4">
              {item.step}
            </span>
            <h3 className="font-heading text-xl font-bold text-teal-deep mb-2">
              {item.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed">{item.description}</p>
          </Card>
        ))}
      </div>

      {showCta && (
        <div className="mt-10 flex justify-center">
          <Button variant="primary" size="lg" to="/admissions">
            View Full Admissions Details
          </Button>
        </div>
      )}
    </Section>
  );
};

export default AdmissionSteps;
