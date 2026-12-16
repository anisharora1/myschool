import React from 'react';
import Home from './Home';
import TrustStrip from '../components/TrustStrip';
import OurProgram from './OurProgram';
import ExhibitionBanner from '../components/ExhibitionBanner';
import OurValues from './OurValues';
import DirectorMesg from '../components/DirectorMesg';
import Testimonials from '../components/Testimonials';
import Gallery from './Gallery';
import AdmissionSteps from '../components/AdmissionSteps';
import FaqAccordion from '../components/FaqAccordion';
import VisitUs from '../components/VisitUs';
import ContactCta from '../components/ContactCta';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const HomePage = () => {
  usePageMeta({
    title: `${site.name} | ${site.grades} · ${site.medium} Medium`,
    description: `${site.name} offers quality ${site.medium}-medium education from ${site.grades} at ${site.address.full}. Admissions open ${site.admissions.academicYear}.`,
  });

  return (
    <>
      <Home />
      <TrustStrip />
      <OurProgram summary />
      <ExhibitionBanner />
      <OurValues />
      <DirectorMesg compact />
      <Testimonials />
      <Gallery teaser />
      <AdmissionSteps bg="surface" />
      <FaqAccordion bg="white" />
      <VisitUs bg="surface" />
      <div id="contact-form">
        <ContactCta />
      </div>
    </>
  );
};

export default HomePage;
