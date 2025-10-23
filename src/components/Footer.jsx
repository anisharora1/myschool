import React from 'react'
import { Link } from 'react-router-dom'

import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-[#0295A9] text-gray-200 pt-6 pb-4 w-full items-center'>
        <div className='flex md:flex-row flex-col justify-center md:justify-between p-4 md:p-8 items-center w-full '>
          {/* School Info */}
          <div className='w-full max-w-lg lg:max-w-none'>
            <Link to='/' className='flex gap-3 items-center mb-4'>
              <img src="/schoollogo.jpg" alt="School Logo" className='invert w-10 h-10 md:w-12 md:h-12 rounded-2xl'/>
              <h1 className='text-xl md:text-2xl lg:text-3xl font-bold'>MY School Benipatti</h1>
            </Link>
            <p className='mt-2 text-sm md:text-base leading-relaxed'>We offer high quality Daycare Services for your kids, contact us or visit us today for more information</p>
            <div className='mt-4 space-y-1'>
              <p className='text-sm'>Sansari Pokhar, Benipatti, Bihar 847223</p>
              <p className='text-sm'>Email: support@blog.com</p>
              <p className='text-sm'>Phone: (+91) 7079606060</p>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className='w-full max-w-lg lg:max-w-none'>
            <h3 className='text-lg md:text-xl font-semibold mb-2 mt-2'>Quick Links</h3>
            <ul className='space-y-2 text-sm md:text-base'>
              <li className='hover:text-white cursor-pointer transition-colors'>Home</li>
              <li className='hover:text-white cursor-pointer transition-colors'>Programs</li>
              <li className='hover:text-white cursor-pointer transition-colors'>About Us</li>
              <li className='hover:text-white cursor-pointer transition-colors'>FAQs</li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div className='w-full max-w-lg lg:max-w-none'>
            <h3 className='text-lg md:text-xl font-semibold mb-2 mt-2'>Follow Us</h3>
            <div className='flex space-x-4'>
              <FaFacebook className='text-xl md:text-2xl hover:text-blue-400 cursor-pointer transition-colors'/>
              <FaInstagram className='text-xl md:text-2xl hover:text-pink-400 cursor-pointer transition-colors'/>
              <FaTwitterSquare className='text-xl md:text-2xl hover:text-blue-400 cursor-pointer transition-colors'/>
            </div>
          </div>
      </div>
      
      {/* Bottom Section */}
      <div className='mt-8 md:mt-12 border-t border-gray-700 pt-4 text-center w-full'>
        <p className='text-sm md:text-base'>&copy; {new Date().getFullYear()} <span className='text-red-500'>My School</span>. All rights reserved</p>
        <p className='text-sm md:text-base flex mt-2 justify-center gap-2'>Made by Anish<a href='https://www.instagram.com/anish_arora91/' target='_blank' rel='noopener noreferrer'><FaInstagram className='text-xl md:text-2xl hover:text-pink-400 cursor-pointer transition-colors'/></a></p>
      </div>
    </footer>
  )
}

export default Footer