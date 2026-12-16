import React from 'react';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const NotFound = () => {
  usePageMeta({
    title: `Page Not Found | ${site.name}`,
    description: `The page you requested could not be found on ${site.name}.`,
  });

  return (
    <Section bg="surface" className="py-20">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <SectionHeading
          as="h1"
          eyebrow="404 · Page Not Found"
          title="We Couldn't Find That Page"
          subtitle="The link you followed may have moved or does not exist. Use the buttons below to return home or contact our school office."
          className="mb-6"
        />
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="primary" size="lg" to="/">
            Back to Home
          </Button>
          <Button variant="secondary" size="lg" to="/admissions">
            Admissions
          </Button>
          <Button variant="outline" size="lg" to="/contact">
            Contact Us
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default NotFound;
