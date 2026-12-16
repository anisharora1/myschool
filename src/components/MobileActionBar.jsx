import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaWhatsapp, FaEnvelopeOpenText } from 'react-icons/fa';
import { site } from '../data/site';

const MobileActionBar = () => {
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-[0_-4px_18px_rgba(1,54,62,0.14)] px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${site.phone}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-teal px-2 py-2 text-xs sm:text-sm font-heading font-bold text-white hover:bg-teal-dark transition-colors"
        >
          <FaPhoneAlt className="shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-gold px-2 py-2 text-xs sm:text-sm font-heading font-bold text-teal-deep hover:bg-gold-dark transition-colors"
        >
          <FaWhatsapp className="shrink-0 text-base" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          to="/contact"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-cta px-2 py-2 text-xs sm:text-sm font-heading font-bold text-white hover:bg-cta-hover transition-colors"
        >
          <FaEnvelopeOpenText className="shrink-0" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </div>
  );
};

export default MobileActionBar;
