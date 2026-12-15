import React from 'react';
import About from './About';
import DirectorMesg from '../components/DirectorMesg';
import VisitUs from '../components/VisitUs';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const AboutPage = () => {
  usePageMeta({
    title: `About Us | ${site.name}`,
    description: `Learn about ${site.name}, our Director's message, and our approach to ${site.medium}-medium education from ${site.grades} in ${site.address.city}, ${site.address.state}.`,
  });

  return (
    <>
      <About isPage />
      <DirectorMesg />
      <VisitUs bg="surface" />
    </>
  );
};

export default AboutPage;
