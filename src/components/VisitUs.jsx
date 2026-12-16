import React from 'react';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaWhatsapp, FaDirections } from 'react-icons/fa';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Card from './Card';
import Button from './Button';
import { site } from '../data/site';

const VisitUs = ({ bg = 'white' }) => {
  const mapQuery = encodeURIComponent(site.address.full);
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <Section id="visit-us" bg={bg}>
      <SectionHeading
        eyebrow="Visit Our Campus"
        title="Visit Us in Benipatti"
        subtitle="Parents are welcome to visit our campus, meet our faculty, and see our classrooms in person."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card hover={false} className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-surface">
          <div className="space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-teal-deep flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-lg" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-teal-deep">Address</h3>
                <p className="text-muted text-sm sm:text-base">{site.address.full}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-teal-deep flex items-center justify-center shrink-0">
                <FaClock className="text-lg" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-teal-deep">School Hours</h3>
                <p className="text-muted text-sm sm:text-base">{site.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gold-soft text-teal-deep flex items-center justify-center shrink-0">
                <FaPhoneAlt className="text-lg" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-teal-deep">Phone &amp; WhatsApp</h3>
                <a
                  href={`tel:${site.phone}`}
                  className="text-teal font-semibold hover:underline text-sm sm:text-base"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-2">
            <Button variant="secondary" size="md" href={mapDirectionsUrl} target="_blank">
              <FaDirections aria-hidden="true" />
              <span>Open in Maps</span>
            </Button>
            <Button variant="accent" size="md" href={whatsappUrl} target="_blank">
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </Button>
          </div>
        </Card>

        <Card hover={false} className="lg:col-span-7 overflow-hidden min-h-[280px] sm:min-h-[340px]">
          <iframe
            title={`Map showing ${site.name} at ${site.address.full}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[280px] sm:min-h-[340px] border-0"
          />
        </Card>
      </div>
    </Section>
  );
};

export default VisitUs;
