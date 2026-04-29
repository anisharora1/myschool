import React from 'react'
import { FaUsers } from "react-icons/fa";
import img1 from '../assets/myschoolstud1.jpeg';
import img2 from '../assets/myschoolstud2.jpeg';
import img3 from '../assets/myschoolstud3.jpeg';
import img4 from '../assets/myschoolstud4.jpeg';

const HeroCard = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
  const handleLinkClick = (sectionId) => {
    scrollToSection(sectionId)
  }
  return (
    <div className="relative w-full max-w-5xl mx-auto flex items-center justify-center p-2 sm:p-4">

      {/* 4 Boxes Grid - Positioned first so the yellow box can overlap */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8">
        {/* Top Left - Square */}
        <div className="w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 lg:w-52 lg:h-52 xl:w-56 xl:h-56 2xl:w-60 2xl:h-60 bg-cover bg-center rounded-lg md:rounded-xl shadow-lg border border-gray-300"
          style={{ backgroundImage: `url(${img3})` }}>
        </div>

        {/* Top Right - Rectangle */}
        <div className="w-32 h-36 sm:w-44 sm:h-48 md:w-48 md:h-52 lg:w-52 lg:h-56 xl:w-56 xl:h-60 2xl:w-60 2xl:h-64 bg-cover bg-center rounded-lg md:rounded-xl shadow-lg border border-gray-300"
          style={{ backgroundImage: `url(${img2})` }}>
        </div>

        {/* Bottom Left - Rectangle */}
        <div className="w-32 h-36 sm:w-44 sm:h-48 md:w-48 md:h-52 lg:w-52 lg:h-56 xl:w-56 xl:h-60 2xl:w-60 2xl:h-64 bg-cover bg-center rounded-lg md:rounded-xl shadow-lg border border-gray-300"
          style={{ backgroundImage: `url(${img1})` }}>
        </div>

        {/* Bottom Right - Rectangle */}
        <div className="w-32 h-36 sm:w-44 sm:h-48 md:w-48 md:h-52 lg:w-52 lg:h-56 xl:w-56 xl:h-60 2xl:w-60 2xl:h-64 bg-cover bg-center rounded-lg md:rounded-xl shadow-lg border border-gray-300"
          style={{ backgroundImage: `url(${img4})` }}>
        </div>
      </div>

      {/* Yellow Stats Box - Overlapping the top images */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-28 h-36 sm:w-36 sm:h-44 md:w-40 md:h-48 lg:w-44 lg:h-52 xl:w-48 xl:h-56 2xl:w-52 2xl:h-60 bg-[#FFBB12] flex flex-col items-center justify-center rounded-[20px] drop-shadow-xl/50 z-10">
        <FaUsers className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-[#0E4DA4]' />
        <h3 className='text-[#1BB55C] font-bold tracking-[0.5px] text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl mt-1'>2468</h3>
        <p className='font-normal tracking-[0.5px] text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-center px-1 sm:px-2 text-gray-700'>Total students</p>
        <button className='bg-[#0E4DA4] flex rounded-[60px] text-white p-1.5 sm:p-2 tracking-[0.5px] text-xs sm:text-sm md:text-base text-center items-center mt-1 sm:mt-2 md:mt-3 inset-shadow-sm hover:bg-blue-600 transition-colors duration-300 cursor-pointer' onClick={() => handleLinkClick('contact-form')}>Get started</button>
      </div>

    </div>
  )
}

export default HeroCard