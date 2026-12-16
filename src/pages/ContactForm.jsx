import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  FaShapes,
  FaPuzzlePiece,
  FaRobot,
  FaDice,
  FaCalculator,
  FaRulerCombined,
  FaPencilAlt,
  FaCubes,
  FaRocket,
  FaPaintBrush,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const classOptions = [
  'Pre-Nursery',
  'Nursery',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'General Enquiry',
];

function ContactForm({ isPage = false }) {
  usePageMeta(
    isPage
      ? {
          title: `Contact Us | ${site.name}`,
          description: `Send an admission or general enquiry to ${site.name} or contact us via phone (${site.phoneDisplay}) and WhatsApp.`,
        }
      : {}
  );

  const form = useRef();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  const sendMessage = (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const formData = new FormData(formEl);

    // Silent spam drop when hidden honeypot field is filled
    if (formData.get('website')) {
      formEl.reset();
      setStatus({
        type: 'success',
        message: 'Thank you! Your enquiry has been received.',
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: `Online form is temporarily unavailable. Please call ${site.phoneDisplay} or message us on WhatsApp.`,
      });
      return;
    }

    setSending(true);
    setStatus({ type: '', message: '' });

    emailjs
      .sendForm(serviceId, templateId, form.current, publicKey)
      .then(
        () => {
          setStatus({
            type: 'success',
            message: 'Message sent successfully! Our school office will contact you soon.',
          });
          formEl.reset();
        },
        () => {
          setStatus({
            type: 'error',
            message: `Failed to send the message. Please try again, or call ${site.phoneDisplay} / WhatsApp us.`,
          });
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <Section id="contact-form" bg="white" className="relative overflow-hidden">
      {/* Subtle Playful Background Icons in Brand Palette */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <FaCalculator className="absolute top-10 left-8 text-5xl text-teal/15 -rotate-12" />
        <FaShapes className="absolute top-16 right-8 md:right-24 text-6xl text-gold/25 rotate-12" />
        <FaRocket className="hidden md:block absolute top-1/4 left-1/4 text-7xl text-cta/10 rotate-45" />
        <FaRobot className="hidden sm:block absolute top-1/2 left-6 md:left-16 text-6xl text-teal/15 -rotate-12" />
        <FaRulerCombined className="hidden md:block absolute top-1/2 right-1/4 text-7xl text-gold/20 -rotate-45" />
        <FaPencilAlt className="hidden md:block absolute top-1/3 left-1/3 text-5xl text-gold/20 rotate-90" />
        <FaPaintBrush className="hidden sm:block absolute top-2/3 right-8 md:right-20 text-5xl text-cta/15 -rotate-12" />
        <FaPuzzlePiece className="hidden md:block absolute bottom-10 left-1/4 text-6xl text-teal/15 rotate-12" />
        <FaCubes className="absolute bottom-16 left-8 text-7xl text-gold/20 -rotate-12" />
        <FaDice className="absolute bottom-10 right-8 md:right-32 text-6xl text-teal/15 rotate-12" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          as={isPage ? 'h1' : 'h2'}
          eyebrow="Contact Us"
          title="Get in Touch"
          subtitle="Send an admission or general enquiry and our school office in Benipatti will get back to you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Quick Direct Contact Info */}
          <Card hover={false} className="lg:col-span-4 p-6 bg-surface space-y-5">
            <h2 className="font-heading text-xl font-bold text-teal-deep">Direct Contact</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-teal text-lg shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-teal-deep">Campus Address</p>
                  <p className="text-muted">{site.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-teal text-base shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold text-teal-deep">Phone</p>
                  <a href={`tel:${site.phone}`} className="text-teal font-semibold hover:underline">
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
              <div>
                <p className="font-bold text-teal-deep">School Hours</p>
                <p className="text-muted">{site.hours}</p>
              </div>
            </div>
            <div className="pt-2 flex flex-col gap-3">
              <Button variant="accent" size="md" href={whatsappUrl} target="_blank">
                <FaWhatsapp className="text-lg" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </Button>
            </div>
          </Card>

          {/* Enquiry Form */}
          <Card hover={false} className="lg:col-span-8 p-6 sm:p-8 md:p-10 border-t-4 border-t-teal bg-surface/90">
            <form ref={form} onSubmit={sendMessage} className="space-y-5">
              {/* Hidden honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block font-heading text-sm sm:text-base font-bold text-teal-deep"
                  >
                    Parent / Student Name
                  </label>
                  <input
                    placeholder="Enter full name"
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="p-3.5 bg-white text-ink border-2 border-border focus:border-teal focus:ring-4 focus:ring-teal/15 outline-none rounded-[var(--radius-input)] w-full transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="block font-heading text-sm sm:text-base font-bold text-teal-deep"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    placeholder="e.g. 9876543210"
                    type="tel"
                    inputMode="tel"
                    id="phone"
                    name="phone"
                    required
                    autoComplete="tel"
                    className="p-3.5 bg-white text-ink border-2 border-border focus:border-teal focus:ring-4 focus:ring-teal/15 outline-none rounded-[var(--radius-input)] w-full transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="student_class"
                  className="block font-heading text-sm sm:text-base font-bold text-teal-deep"
                >
                  Class Interested In
                </label>
                <select
                  id="student_class"
                  name="student_class"
                  required
                  defaultValue=""
                  className="p-3.5 bg-white text-ink border-2 border-border focus:border-teal focus:ring-4 focus:ring-teal/15 outline-none rounded-[var(--radius-input)] w-full transition-colors"
                >
                  <option value="" disabled>
                    Select a class
                  </option>
                  {classOptions.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block font-heading text-sm sm:text-base font-bold text-teal-deep"
                >
                  Your Message
                </label>
                <textarea
                  placeholder="Share your question or preferred time to visit..."
                  id="message"
                  name="message"
                  rows="4"
                  required
                  className="p-3.5 bg-white text-ink border-2 border-border focus:border-teal focus:ring-4 focus:ring-teal/15 outline-none rounded-[var(--radius-input)] w-full transition-colors resize-none"
                />
              </div>

              {status.message && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-teal-soft text-teal-deep border border-teal/30'
                      : 'bg-cta-soft text-cta-hover border border-cta/30'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={sending}
                className="w-full"
              >
                {sending ? 'Sending Message...' : 'Send Message'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </Section>
  );
}

export default ContactForm;
