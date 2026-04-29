import React from 'react'
import { IoCallSharp } from "react-icons/io5";
import { GrContact } from "react-icons/gr";
import { LuCalendarDays } from "react-icons/lu";
import { LuMedal } from "react-icons/lu";
import { FaUsers } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import { Link } from 'react-router-dom';
import aboutusStud1 from '../assets/aboutusStud1.jpeg';
import aboutusStud2 from '../assets/aboutusStud2.jpeg';

const About = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    }
    const handleLinkClick = (sectionId) => {
        scrollToSection(sectionId)
    }
    return (
        <div id="about" className='flex flex-col w-full px-4 md:px-8 py-12 md:py-16 space-y-8 md:space-y-12'>
            <div className='w-full text-center'>
                <h1 className='font-bold text-3xl md:text-4xl lg:text-5xl drop-shadow-xl/50'>About us</h1>
            </div>

            <div className='flex flex-col lg:flex-row w-full lg:justify-evenly gap-8 lg:gap-12 items-center'>
                <div className='w-full max-w-lg lg:max-w-none'>
                    <div className="relative w-full h-64 md:h-80 lg:w-[488px] lg:h-[481px]">
                        {/* Top Card (First Image) */}
                        <div className="absolute top-0 left-0 w-full h-full rounded-2xl overflow-hidden shadow-lg z-10">
                            <img
                                src={aboutusStud1}
                                alt="Student 1"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Bottom Card (Second Image) */}
                        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 lg:bottom-[-84px] lg:right-[-94px] w-32 h-24 md:w-40 md:h-32 lg:w-[429px] lg:h-[309px] rounded-2xl overflow-hidden border-4 border-dashed border-white shadow-md z-20">
                            <img
                                src={aboutusStud2}
                                alt="Student 2"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                <div className='space-y-6 md:space-y-8 lg:space-y-10 flex flex-col w-full max-w-2xl lg:max-w-none'>
                    <div className='w-full lg:w-[700px] lg:pl-10'>
                        <h1 className='font-medium text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl text-[#04162F] tracking-wide leading-tight drop-shadow-xl/30'>Guiding Your Kids To Be Success Generation</h1>
                    </div>
                    <div className='w-full lg:w-[500px] lg:pl-10'>
                        <p className='text-gray-500 text-base md:text-lg lg:text-xl leading-relaxed drop-shadow-gray-500'>We offer high quality Daycare Services for your kids, contact us or visit us today for more information</p>
                    </div>
                    <div className='flex flex-col sm:flex-row gap-4 lg:pl-10'>
                        <Link to="#contact-form" onClick={() => handleLinkClick('contact-form')}> <button className='bg-[#E74C3C] w-full sm:w-[183px] h-[50px] md:h-[60px] flex rounded-[60px] text-white p-2 tracking-[0.5px] text-base md:text-lg items-center justify-center drop-shadow-xl/20 hover:bg-red-600 transition-colors duration-300 cursor-pointer'>
                            <span className='mr-2'><GrContact className='text-lg md:text-xl' /></span>Contact us
                        </button></Link>
                        <a href="tel:+917079606060" className='bg-[#3ce742] w-full sm:w-[183px] flex h-[50px] md:h-[60px] rounded-[60px] text-white p-2 tracking-[0.5px] text-base md:text-lg items-center justify-center drop-shadow-xl/20 hover:bg-green-600 transition-colors duration-300 cursor-pointer text-center'>
                            <span className='mr-2'><IoCallSharp className='text-lg md:text-xl' /></span> Call us
                        </a>
                    </div>
                </div>
            </div>

            <div className='w-full grid grid-cols-2 lg:flex gap-6 md:gap-8 lg:gap-10 justify-center lg:justify-evenly items-center py-8 md:py-12'>
                <div className='flex items-center gap-3 md:gap-4 justify-center lg:justify-start'>
                    <span className='text-[#4583DA]'>
                        <LuCalendarDays className='w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9' />
                    </span>
                    <div>
                        <h1 className='text-[#10C700] font-bold text-xl md:text-2xl lg:text-3xl font-sans'>4</h1>
                        <h3 className='text-[#323232] text-sm md:text-base lg:text-lg'>Years Experience</h3>
                    </div>
                </div>
                <div className='flex items-center gap-3 md:gap-4 justify-center lg:justify-start'>
                    <span className='text-[#4583DA]'>
                        <LuMedal className='w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9' />
                    </span>
                    <div>
                        <h1 className='text-[#10C700] font-bold text-xl md:text-2xl lg:text-3xl font-sans'>200+</h1>
                        <h3 className='text-[#323232] text-sm md:text-base lg:text-lg'>Total Achievment</h3>
                    </div>
                </div>
                <div className='flex items-center gap-3 md:gap-4 justify-center lg:justify-start'>
                    <span className='text-[#4583DA]'>
                        <FaUsers className='w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9' />
                    </span>
                    <div>
                        <h1 className='text-[#10C700] font-bold text-xl md:text-2xl lg:text-3xl font-sans'>500+</h1>
                        <h3 className='text-[#323232] text-sm md:text-base lg:text-lg'>Happy Students</h3>
                    </div>
                </div>
                <div className='flex items-center gap-3 md:gap-4 justify-center lg:justify-start'>
                    <span className='text-[#4583DA]'>
                        <MdOutlineReviews className='w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9' />
                    </span>
                    <div>
                        <h1 className='text-[#10C700] font-bold text-xl md:text-2xl lg:text-3xl font-sans'>1.1K+</h1>
                        <h3 className='text-[#323232] text-sm md:text-base lg:text-lg'>Positive Reviews</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
