import React from 'react'
import { Link } from 'react-router-dom'
import HeroCard from '../components/HeroCard'

const Home = () => {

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

  return (
    <div id="home" className='flex flex-col lg:flex-row min-h-screen pt-16 md:pt-20'>
      <div className='flex flex-col lg:h-screen items-center justify-center px-4 md:px-8 lg:px-12 py-8 lg:py-0'> 
        
          <div className='text-center lg:text-left w-full max-w-2xl lg:w-[488px] mb-6 lg:mb-8'>
               <h1 className='font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#04162F] tracking-wide leading-tight drop-shadow-xl/30'>A Brighter Future For your kids</h1>
          </div>
         
          <div className='w-full max-w-lg lg:w-[420px] mb-8 lg:mb-10'>
            <p className='text-gray-500 text-base md:text-lg lg:text-xl text-center lg:text-left leading-relaxed drop-shadow-gray-500'>We offer high quality Daycare Services for your kids, contact us or visit us today for more information</p>
          </div>
          
          <div className='flex flex-col sm:flex-row justify-center gap-4 lg:gap-6 w-full max-w-md lg:max-w-none'>
            <Link to={'/#contact-form'} onClick={()=>handleLinkClick('contact-form')}><button className='bg-[#E74C3C] w-full sm:w-[183px] h-[50px] md:h-[60px] flex rounded-[60px] text-white p-2 tracking-[0.5px] text-base md:text-lg items-center justify-center inset-shadow-sm hover:bg-red-600 transition-colors duration-300 cursor-pointer'>Get started</button></Link>
            <Link to="/#values" onClick={() => handleLinkClick('values')}> <button className='flex text-[#04162F] w-full sm:w-[183px] h-[50px] md:h-[60px] outline-dashed outline-gray-800 rounded-[60px] p-2 tracking-[0.5px] text-base md:text-lg justify-center items-center hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-pointer'>Why us?</button></Link>
          </div>
       
      </div>
      <div className='flex-1 flex items-center justify-center px-4 md:px-8 lg:px-12 py-8 lg:py-0 min-h-[500px] lg:min-h-0'>
        <div className='w-full h-full flex items-center justify-center'>
          <HeroCard/>
        </div>
      </div>
    </div>
  )
}

export default Home