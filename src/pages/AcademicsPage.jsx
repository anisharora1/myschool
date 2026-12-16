import React from 'react';
import OurProgram from './OurProgram';
import OurValues from './OurValues';
import ContactCta from '../components/ContactCta';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const AcademicsPage = () => {
  usePageMeta({
    title: `Academics & Programs | ${site.name}`,
    description: `Explore Pre-Primary, Primary, and Middle School programs (${site.grades}) and co-curricular values at ${site.name}.`,
  });

  return (
    <>
      <OurProgram isPage />
      <OurValues />
      <ContactCta />
    </>
  );
};

export default AcademicsPage;
