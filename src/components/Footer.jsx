import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/schoollogo.jpg'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-gray-800 text-gray-200 py-8 md:py-12'>
      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12'>
          {/* School Info */}
          <div className='md:col-span-2 lg:col-span-1'>
            <Link to='/' className='flex gap-3 items-center mb-4'>
              <img src={Logo} alt="School Logo" className='invert w-10 h-10 md:w-12 md:h-12 rounded-2xl'/>
              <h1 className='text-xl md:text-2xl lg:text-3xl font-bold'>MY School Benipatti</h1>
            </Link>
            <p className='mt-2 text-sm md:text-base leading-relaxed'>We offer high quality Daycare Services for your kids, contact us or visit us today for more information</p>
            <div className='mt-4 space-y-1'>
              <p className='text-sm'>Sansar Pokhar, Benipatti, Madhubani</p>
              <p className='text-sm'>Email: support@blog.com</p>
              <p className='text-sm'>Phone: (+91) 7079606060</p>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className='text-lg md:text-xl font-semibold mb-4'>Quick Links</h3>
            <ul className='space-y-2 text-sm md:text-base'>
              <li className='hover:text-white cursor-pointer transition-colors'>Home</li>
              <li className='hover:text-white cursor-pointer transition-colors'>Programs</li>
              <li className='hover:text-white cursor-pointer transition-colors'>About Us</li>
              <li className='hover:text-white cursor-pointer transition-colors'>FAQs</li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className='text-lg md:text-xl font-semibold mb-4'>Follow Us</h3>
            <div className='flex space-x-4'>
              <FaFacebook className='text-xl md:text-2xl hover:text-blue-400 cursor-pointer transition-colors'/>
              <FaInstagram className='text-xl md:text-2xl hover:text-pink-400 cursor-pointer transition-colors'/>
              <FaTwitterSquare className='text-xl md:text-2xl hover:text-blue-400 cursor-pointer transition-colors'/>
            </div>
          </div>
          
          {/* Newsletter */}
          <div className='md:col-span-2 lg:col-span-1'>
            <h3 className='text-lg md:text-xl font-semibold mb-4'>Stay in the Loop</h3>
            <p className='text-sm md:text-base mb-4 leading-relaxed'>Subscribe to get special offers, important updates, and more...</p>
            <form action="" className='flex flex-col sm:flex-row gap-2'>
              <input 
                type="email" 
                placeholder='Your email address'
                className='flex-1 p-2 md:p-3 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm md:text-base'
              />
              <button type='submit' className='bg-red-600 text-white px-4 py-2 md:py-3 rounded-md hover:bg-red-700 transition-colors duration-300 text-sm md:text-base whitespace-nowrap'>Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className='mt-8 md:mt-12 border-t border-gray-700 pt-6 text-center'>
        <p className='text-sm md:text-base'>&copy; {new Date().getFullYear()} <span className='text-red-500'>My School</span>. All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer