import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Section from './Section';
import Button from './Button';
import { site } from '../data/site';

const ContactCta = () => {
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <Section id="contact-cta" bg="tealSoft">
      <div className="rounded-[var(--radius-card)] bg-white border-2 border-teal/20 shadow-[var(--shadow-card)] p-6 sm:p-10 md:p-12 text-center space-y-5">
        <span className="inline-block rounded-full bg-gold-soft border border-gold/50 px-4 py-1 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider text-teal-deep">
          Admissions &amp; Enquiries
        </span>
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-teal-deep">
          Ready to Enrol Your Child at {site.name}?
        </h2>
        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto">
          Talk with our admissions team, message us directly on WhatsApp, or send an online enquiry
          for {site.grades}.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
          <Button variant="primary" size="lg" to="/contact">
            Send Enquiry Online
          </Button>
          <Button variant="secondary" size="lg" href={`tel:${site.phone}`}>
            <FaPhoneAlt aria-hidden="true" />
            <span>Call {site.phoneDisplay}</span>
          </Button>
          <Button variant="accent" size="lg" href={whatsappUrl} target="_blank">
            <FaWhatsapp className="text-xl" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default ContactCta;
