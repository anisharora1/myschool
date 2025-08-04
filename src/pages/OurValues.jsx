import React from 'react'
import { FaCheckCircle } from "react-icons/fa";

const OurValues = () => {
  return (
    <div id="values" className='flex flex-col items-center w-full px-4 md:px-8 py-12 md:py-16 space-y-8 md:space-y-12'>
        <div className='text-center'>
            <h1 className='font-bold text-[#04162F] text-3xl md:text-4xl lg:text-5xl drop-shadow-xl/50'>Our Core Values</h1>
        </div>
        <div className='w-full max-w-2xl text-center'>
             <p className='text-gray-500 text-base md:text-lg lg:text-xl leading-relaxed drop-shadow-gray-500'>We offer high quality Daycare Services for your kids, contact us or visit us today for more information</p>
        </div>
        <div className='flex flex-col sm:flex-row w-full max-w-6xl justify-center gap-4 md:gap-6 lg:gap-10'>
             <button className='bg-[#FFBB12] w-full sm:w-[200px] md:w-[220px] lg:w-[250px] h-[80px] md:h-[90px] lg:h-[100px] flex rounded-[60px] text-[#04162F] p-3 md:p-4 tracking-[0.5px] text-lg md:text-xl lg:text-2xl text-center items-center justify-center drop-shadow-xl/50 hover:bg-yellow-300 transition-colors duration-300 cursor-pointer'> 
             <span className='mr-2 md:mr-4'><FaCheckCircle className='text-lg md:text-xl'/></span>
             <span className='text-sm md:text-base lg:text-lg'>Licensed Child Care</span>
             </button>
              <button className='bg-[#FFBB12] w-full sm:w-[200px] md:w-[220px] lg:w-[250px] h-[80px] md:h-[90px] lg:h-[100px] flex rounded-[60px] text-[#04162F] p-3 md:p-4 tracking-[0.5px] text-lg md:text-xl lg:text-2xl text-center items-center justify-center drop-shadow-xl/50 hover:bg-yellow-300 transition-colors duration-300 cursor-pointer'>
               <span className='mr-2 md:mr-4'><FaCheckCircle className='text-lg md:text-xl'/></span>
               <span className='text-sm md:text-base lg:text-lg'>High Quality Learning</span>
              </button>
               <button className='bg-[#FFBB12] w-full sm:w-[200px] md:w-[220px] lg:w-[250px] h-[80px] md:h-[90px] lg:h-[100px] flex rounded-[60px] text-[#04162F] p-3 md:p-4 tracking-[0.5px] text-lg md:text-xl lg:text-2xl text-center items-center justify-center drop-shadow-xl/50 hover:bg-yellow-300 transition-colors duration-300 cursor-pointer'>
                <span className='mr-2 md:mr-4'><FaCheckCircle className='text-lg md:text-xl'/></span>
                <span className='text-sm md:text-base lg:text-lg'>Super Talented Staff</span>
               </button>

        </div>
    </div>
  )
}

export default OurValues