import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
} from 'react-icons/fa';
import { IoLogoYoutube } from 'react-icons/io';
import { site, navLinks, isConfirmedValue } from '../data/site';

const Footer = () => {
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-teal text-white w-full border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & About */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex gap-3 items-center w-fit rounded-full pr-2">
              <img
                src="/schoollogo.webp"
                alt={`${site.name} logo`}
                loading="lazy"
                decoding="async"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full shadow-md border-2 border-gold object-cover"
              />
              <div>
                <span className="block font-heading text-xl font-extrabold tracking-wide text-white">
                  {site.shortName}
                </span>
                <span className="block text-xs text-gold-text font-bold tracking-widest uppercase">
                  {site.locationShort}
                </span>
              </div>
            </Link>
            <p className="text-white/90 text-sm leading-relaxed">
              {site.medium}-medium education from {site.grades} in {site.address.city},{' '}
              {site.address.state}, focused on joyful learning and holistic child development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-heading text-lg font-bold text-white mb-4 pb-2 border-b-2 border-gold/60 inline-block">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block text-sm font-medium text-white/90 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-heading text-lg font-bold text-white mb-4 pb-2 border-b-2 border-gold/60 inline-block">
              Contact Us
            </h2>
            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-gold text-base shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {site.address.street}, {site.address.city},<br />
                  {site.address.state} {site.address.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-gold text-base shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-gold text-base shrink-0" aria-hidden="true" />
                <a href={`tel:${site.phone}`} className="hover:text-gold transition-colors">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-gold text-base shrink-0" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-gold text-base shrink-0" aria-hidden="true" />
                <span>Hours: {site.hours}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="font-heading text-lg font-bold text-white mb-4 pb-2 border-b-2 border-gold/60 inline-block">
              Follow Us
            </h2>
            <p className="text-white/90 text-sm mb-4">
              Stay connected with school announcements, celebrations, and student activities.
            </p>
            <div className="flex items-center gap-3">
              {isConfirmedValue(site.social.facebook) && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MY SCHOOL Benipatti on Facebook"
                  className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-gold hover:text-teal-deep transition-colors"
                >
                  <FaFacebook className="text-xl" aria-hidden="true" />
                </a>
              )}
              {isConfirmedValue(site.social.instagram) && (
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MY SCHOOL Benipatti on Instagram"
                  className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-gold hover:text-teal-deep transition-colors"
                >
                  <FaInstagram className="text-xl" aria-hidden="true" />
                </a>
              )}
              {isConfirmedValue(site.social.youtube) && (
                <a
                  href={site.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MY SCHOOL Benipatti on YouTube"
                  className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-gold hover:text-teal-deep transition-colors"
                >
                  <IoLogoYoutube className="text-xl" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-teal-deep border-t border-white/15 pt-5 pb-24 md:pb-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-white/85">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()}{' '}
            <span className="font-heading font-bold text-gold-text">{site.name}</span>. All rights
            reserved.
          </p>
          <p className="flex items-center gap-2">
            <span>
              Made by <span className="font-semibold text-white">Anish</span>
            </span>
            <a
              href="https://www.instagram.com/anish_arora91/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer Instagram"
              className="inline-flex items-center justify-center text-white hover:text-gold transition-colors"
            >
              <FaInstagram className="text-lg" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
