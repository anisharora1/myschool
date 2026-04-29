import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaChevronRight } from 'react-icons/fa';
import { IoLogoYoutube } from "react-icons/io";

const Footer = () => {
  const scrollToSection = (sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Programs', id: 'program' },
    { name: 'About Us', id: 'about' }
  ];

  return (
    <footer className='bg-[#0295A9] text-gray-100 pt-16 pb-8 w-full relative border-t-[6px] border-[#FFBB12]'>

      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12'>

          {/* Brand & About */}
          <div className='flex flex-col space-y-6'>
            <Link to='/' className='flex gap-3 items-center'>
              <img src="/schoollogo.jpg" alt="School Logo" loading="lazy" className='w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg border-2 border-white' />
              <div>
                <h1 className='text-2xl font-bold tracking-wide text-white'>MY SCHOOL</h1>
                <p className='text-sm text-[#FFBB12] font-semibold tracking-widest uppercase'>Benipatti</p>
              </div>
            </Link>
            <p className='text-gray-100 text-sm md:text-base leading-relaxed opacity-90'>
              We provide a nurturing, high-quality educational environment designed to help your child excel academically, socially, and personally.
            </p>
          </div>

          {/* Quick Links */}
          <div className='flex flex-col space-y-6'>
            <h3 className='text-xl font-bold text-white relative inline-block'>
              Quick Links
              <span className='absolute -bottom-2 left-0 w-12 h-1 bg-[#FFBB12] rounded-full'></span>
            </h3>
            <ul className='space-y-3'>
              {quickLinks.map((item, index) => (
                <li key={index} onClick={() => scrollToSection(item.id)} className='group flex items-center cursor-pointer'>
                  <FaChevronRight className='text-[#FFBB12] text-xs opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300' />
                  <span className='ml-2 text-gray-100 group-hover:text-white transition-colors duration-300 font-medium'>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className='flex flex-col space-y-6'>
            <h3 className='text-xl font-bold text-white relative inline-block'>
              Contact Us
              <span className='absolute -bottom-2 left-0 w-12 h-1 bg-[#FFBB12] rounded-full'></span>
            </h3>
            <ul className='space-y-4'>
              <li className='flex items-start gap-3'>
                <FaMapMarkerAlt className='text-[#FFBB12] text-xl shrink-0 mt-1' />
                <span className='text-gray-100 text-sm leading-relaxed opacity-90'>Sansari Pokhar, Benipatti,<br />Bihar 847223</span>
              </li>
              <li className='flex items-center gap-3'>
                <FaEnvelope className='text-[#FFBB12] text-lg shrink-0' />
                <span className='text-gray-100 text-sm opacity-90'>myschoolbenipatti6@gmail.com</span>
              </li>
              <li className='flex items-center gap-3'>
                <FaPhoneAlt className='text-[#FFBB12] text-lg shrink-0' />
                <span className='text-gray-100 text-sm opacity-90'>(+91) 7079606060</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className='flex flex-col space-y-6'>
            <h3 className='text-xl font-bold text-white relative inline-block'>
              Follow Us
              <span className='absolute -bottom-2 left-0 w-12 h-1 bg-[#FFBB12] rounded-full'></span>
            </h3>
            <p className='text-gray-100 text-sm opacity-90'>Stay connected with us on social media for updates and events.</p>
            <div className='flex space-x-4'>
              <Link to='https://www.facebook.com/share/19i2VKmiWh/' target='_blank' className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFBB12] hover:-translate-y-1 transition-all duration-300 group'>
                <FaFacebook className='text-xl text-white group-hover:text-[#04162F]' />
              </Link>
              <Link to='https://www.instagram.com/pankajjha.kyc/' target='_blank' className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFBB12] hover:-translate-y-1 transition-all duration-300 group'>
                <FaInstagram className='text-xl text-white group-hover:text-[#04162F]' />
              </Link>
              <Link to='https://youtube.com/@myschoolbenipatti-c9z?si=cH3006cGE3uQTGNe' target='_blank' className='w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFBB12] hover:-translate-y-1 transition-all duration-300 group'>
                <IoLogoYoutube className='text-xl text-white group-hover:text-[#04162F]' />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className='border-t border-white/20 pt-6 pb-2 px-4'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6'>
          <p className='text-sm text-gray-200 opacity-90 text-center'>
            &copy; {new Date().getFullYear()} <span className='font-bold text-[#FFBB12]'>MY SCHOOL BENIPATTI</span>. All rights reserved.
          </p>
          <p className='text-sm text-gray-200 opacity-90 flex items-center justify-center gap-2'>
            Made by <span className='font-semibold text-white'>Anish</span>
            <a href='https://www.instagram.com/anish_arora91/' target='_blank' rel='noopener noreferrer' className='flex items-center hover:-translate-y-1 hover:text-[#FFBB12] transition-transform duration-300'>
              <FaInstagram className='text-xl' />
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;