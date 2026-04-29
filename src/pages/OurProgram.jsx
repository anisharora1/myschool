import React from 'react';
import { Link } from 'react-router-dom';
import progImg1 from '../assets/image6.png';
import progImg2 from '../assets/image7.png';
import progImg3 from '../assets/image8.png';
import { FaBookReader, FaChalkboardTeacher, FaMicroscope } from 'react-icons/fa';

const OurProgram = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }

    const handleLinkClick = (sectionId) => {
        scrollToSection(sectionId)
    }

    const programs = [
        {
            title: "Pre-Primary",
            classes: "Pre-Nursery to UKG",
            description: "A nurturing environment focusing on foundational skills, play-way learning, and holistic development for our youngest learners.",
            image: progImg1,
            icon: <FaBookReader className="text-2xl text-white" />,
            color: "from-pink-500 to-rose-400",
            textColor: "text-rose-500",
            bgLight: "bg-rose-50"
        },
        {
            title: "Primary",
            classes: "Class 1 to 5",
            description: "Building strong academic fundamentals with a focus on conceptual clarity, creativity, and active learning.",
            image: progImg2,
            icon: <FaChalkboardTeacher className="text-2xl text-white" />,
            color: "from-blue-500 to-cyan-400",
            textColor: "text-blue-500",
            bgLight: "bg-blue-50"
        },
        {
            title: "Middle School",
            classes: "Class 6 to 8",
            description: "Encouraging critical thinking, scientific temperament, and comprehensive skill development to prepare for higher education.",
            image: progImg3,
            icon: <FaMicroscope className="text-2xl text-white" />,
            color: "from-amber-500 to-orange-400",
            textColor: "text-orange-500",
            bgLight: "bg-orange-50"
        }
    ];

    return (
        <div id="program" className='w-full px-4 md:px-8 py-16 md:py-24 bg-gray-50 flex flex-col items-center'>
            {/* Header Section */}
            <div className='text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4'>
                <h2 className='text-[#E74C3C] font-bold tracking-wider uppercase text-sm md:text-base'>Our Academic Journey</h2>
                <h1 className='text-[#0E4DA4] text-3xl md:text-4xl lg:text-5xl font-extrabold'>
                    Programs We Offer
                </h1>
                <p className='text-gray-600 md:text-lg'>
                    We provide a comprehensive curriculum designed to foster academic excellence, character building, and overall growth from early years to middle school.
                </p>
            </div>

            {/* Programs Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl'>
                {programs.map((prog, index) => (
                    <div 
                        key={index} 
                        className='group flex flex-col bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2'
                    >
                        {/* Image Container */}
                        <div className="relative h-56 sm:h-64 overflow-hidden">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                            <img 
                                src={prog.image} 
                                alt={prog.title} 
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                            />
                            {/* Floating Icon */}
                            <div className={`absolute -bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br ${prog.color} flex items-center justify-center shadow-lg z-20 border-4 border-white`}>
                                {prog.icon}
                            </div>
                        </div>

                        {/* Content Container */}
                        <div className="p-6 md:p-8 flex flex-col flex-grow">
                            <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 w-max ${prog.bgLight} ${prog.textColor}`}>
                                {prog.classes}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-[#0E4DA4] transition-colors duration-300">
                                {prog.title}
                            </h3>
                            <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                                {prog.description}
                            </p>
                            
                            <Link 
                                to="#contact-form" 
                                onClick={() => handleLinkClick('contact-form')}
                                className={`mt-auto inline-flex items-center font-bold text-sm ${prog.textColor} hover:opacity-80 transition-opacity uppercase tracking-wide`}
                            >
                                Learn More 
                                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Call to Action */}
            <div className='mt-16 w-full flex justify-center'>
                <Link to={'/#contact-form'} onClick={() => handleLinkClick('contact-form')}>
                    <button className='bg-[#E74C3C] px-8 py-4 h-[50px] md:h-[60px] flex rounded-full text-white tracking-[0.5px] text-base md:text-lg font-semibold items-center justify-center shadow-lg shadow-red-500/30 hover:bg-red-600 hover:shadow-red-500/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer'>
                        Enroll Your Child Today
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default OurProgram;