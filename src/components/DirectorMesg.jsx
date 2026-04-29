import React from 'react';
import directorImg from '../assets/myschoolDirectorImg.jpeg';
import { FaQuoteLeft } from 'react-icons/fa';

const DirectorMesg = () => {
    return (
        <div className="w-full py-16 md:py-24 bg-white flex flex-col items-center">
            <div className="max-w-6xl w-full px-4 md:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 bg-gray-50 rounded-[40px] p-8 md:p-12 shadow-xl border border-gray-100">
                    
                    {/* Image Section */}
                    <div className="w-full lg:w-2/5 flex justify-center">
                        <div className="relative">
                            {/* Decorative background shapes */}
                            <div className="absolute -inset-4 bg-[#FFBB12] rounded-[40px] rotate-6 opacity-30"></div>
                            <div className="absolute -inset-4 bg-[#0E4DA4] rounded-[40px] -rotate-3 opacity-20"></div>
                            
                            <img 
                                src={directorImg} 
                                alt="Director Pankaj Kumar Jha" 
                                loading="lazy"
                                className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-[30px] shadow-2xl border-4 border-white"
                                onError={(e) => {
                                    // Fallback if image not found
                                    e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop";
                                }}
                            />
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full lg:w-3/5 space-y-6 md:space-y-8 text-center lg:text-left">
                        <div className="space-y-2">
                            <h2 className="text-[#E74C3C] font-bold tracking-wider uppercase text-sm md:text-base">Director's Desk</h2>
                            <h1 className="font-extrabold text-[#0E4DA4] text-3xl md:text-4xl">
                                Welcome to MY SCHOOL
                            </h1>
                        </div>

                        <div className="relative">
                            <FaQuoteLeft className="absolute -top-6 -left-4 md:-top-8 md:-left-8 text-4xl md:text-6xl text-[#21C1D7] opacity-20" />
                            <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic relative z-10">
                                "A child’s childhood is precious, and we believe learning should be joyful and meaningful. At our school, we focus on overall development through “learning by play.”
                            </p>
                            <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic relative z-10 mt-4">
                                Every child gets personal attention, explores creativity, and learns with confidence. Our aim is not just good marks, but to build good, confident, and responsible individuals.
                            </p>
                            <p className="text-[#0E4DA4] font-semibold text-xl md:text-2xl mt-6 relative z-10">
                                Trust us to shape your child’s bright future."
                            </p>
                        </div>

                        <div className="pt-4 border-t-2 border-gray-200 inline-block w-full lg:w-auto">
                            <h3 className="font-bold text-2xl text-[#04162F]">Pankaj Kumar Jha</h3>
                            <p className="text-[#E74C3C] font-semibold text-lg tracking-wide uppercase mt-1">Director</p>
                            <p className="text-gray-500 font-medium mt-1">MY SCHOOL BENIPATTI</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DirectorMesg;