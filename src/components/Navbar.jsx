import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { HiMenu, HiX } from 'react-icons/hi'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
        // Close mobile menu if open
        setIsOpen(false)
    }

    const handleLinkClick = (sectionId) => {
        scrollToSection(sectionId)
    }

    return (
        <div className='fixed top-0 right-0 left-0 w-full h-16 md:h-20 bg-[#036370] shadow-xl/30 flex items-center z-50'>
            <div className='flex justify-between w-full px-4 md:px-6 lg:px-20 items-center relative z-50'>
                <div className=''>
                    <img src="/schoollogo.jpg" alt="School Logo" loading="lazy" height={50} width={50} className='md:h-[70px] md:w-[70px] cursor-pointer rounded-full shadow-xl/30' />
                </div>

                {/* Mobile School Name */}
                <div className='md:hidden absolute left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center mt-1'>
                    <h1 className='text-xl sm:text-2xl font-black tracking-[0.2em] uppercase whitespace-nowrap drop-shadow-[0_3px_3px_rgba(0,0,0,0.4)]'>
                        <span className='text-white'>MY</span>
                        <span className='text-[#FFBB12] ml-1'>SCHOOL</span>
                    </h1>
                </div>

                {/* Desktop Menu */}
                <div className='hidden md:block'>
                    <ul className='flex justify-center gap-4 lg:gap-6'>
                        <li>
                            <Link to="/#home" onClick={() => handleLinkClick('home')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg lg:text-2xl hover:text-yellow-300 transition-colors'>Home</Link>
                        </li>
                        <li>
                            <Link to="/#program" onClick={() => handleLinkClick('program')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg lg:text-2xl hover:text-yellow-300 transition-colors'>Program</Link>
                        </li>
                        <li>
                            <Link to="/#about" onClick={() => handleLinkClick('about')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg lg:text-2xl hover:text-yellow-300 transition-colors'>About</Link>
                        </li>
                        <li>
                            <Link to="/#gallery" onClick={() => handleLinkClick('gallery')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg lg:text-2xl hover:text-yellow-300 transition-colors'>Gallery</Link>
                        </li>
                    </ul>
                </div>

                {/* Desktop Contact Button */}
                <div className='hidden md:block'>
                    <a href="tel:+917079606060" className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg lg:text-2xl bg-[#036370] p-2 lg:p-3 rounded-2xl border-2 border-white hover:bg-white hover:text-[#036370] transition-all duration-300 inline-block'>Contact us</a>
                </div>

                {/* Mobile Menu Button */}
                <div className='md:hidden'>
                    <button onClick={toggleMenu} className='text-white p-2'>
                        {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className='md:hidden absolute top-16 left-0 right-0 bg-[#036370] shadow-lg border-t border-white/20'>
                    <ul className='flex flex-col items-center py-4 space-y-4'>
                        <li>
                            <Link to="/#home" onClick={() => handleLinkClick('home')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg hover:text-yellow-300 transition-colors'>Home</Link>
                        </li>
                        <li>
                            <Link to="/#program" onClick={() => handleLinkClick('program')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg hover:text-yellow-300 transition-colors'>Program</Link>
                        </li>
                        <li>
                            <Link to="/#about" onClick={() => handleLinkClick('about')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg hover:text-yellow-300 transition-colors'>About</Link>
                        </li>
                        <li>
                            <Link to="/#gallery" onClick={() => handleLinkClick('gallery')} className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg hover:text-yellow-300 transition-colors'>Gallery</Link>
                        </li>
                        <li className='mt-4'>
                            <a href="tel:+917079606060" className='cursor-pointer font-medium tracking-[0.5px] text-white text-lg bg-[#036370] p-3 rounded-2xl border-2 border-white hover:bg-white hover:text-[#036370] transition-all duration-300 inline-block'>Contact us</a>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar;
