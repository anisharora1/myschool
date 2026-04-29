import React, { useRef } from 'react'
import emailjs from '@emailjs/browser'
import { FaShapes, FaPuzzlePiece, FaRobot, FaDice, FaCalculator, FaRulerCombined, FaPencilAlt, FaCubes, FaRocket, FaPaintBrush } from 'react-icons/fa'

function ContactForm() {
  const form = useRef()

  const sendMessage = (e) => {
    e.preventDefault()
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then((result) => {
        console.log(result.text);
        alert('Message sent successfully!')
        e.target.reset()
      }, (error) => {
        console.log(error.text);
        alert('Failed to send the message, please try again.')
      });
  }

  return (
    <div id='contact-form' className='relative w-full py-16 md:py-24 bg-gradient-to-br from-indigo-50 via-white to-blue-50 overflow-hidden'>
      
      {/* --- Playful Background Icons --- */}
      {/* Top section */}
      <FaCalculator className='absolute top-10 left-10 text-6xl text-blue-400 opacity-20 -rotate-12' />
      <FaShapes className='absolute top-20 right-10 md:right-32 text-7xl text-pink-400 opacity-20 rotate-12' />
      <FaRocket className='absolute top-1/4 left-1/4 text-6xl md:text-8xl text-orange-400 opacity-10 rotate-45' />
      
      {/* Middle section */}
      <FaRobot className='absolute top-1/2 left-4 md:left-16 text-7xl text-emerald-400 opacity-20 -rotate-12' />
      <FaRulerCombined className='absolute top-1/2 right-1/4 text-6xl md:text-8xl text-purple-400 opacity-10 -rotate-45' />
      <FaPencilAlt className='absolute top-1/3 left-1/3 text-6xl text-yellow-400 opacity-20 rotate-90' />
      <FaPaintBrush className='absolute top-2/3 right-8 md:right-24 text-6xl text-red-400 opacity-20 -rotate-12' />
      
      {/* Bottom section */}
      <FaPuzzlePiece className='absolute bottom-10 left-1/4 text-7xl text-teal-400 opacity-20 rotate-12' />
      <FaCubes className='absolute bottom-20 left-10 text-8xl text-indigo-400 opacity-10 -rotate-12' />
      <FaDice className='absolute bottom-10 right-10 md:right-40 text-6xl md:text-7xl text-rose-400 opacity-20 rotate-12' />


      {/* --- Main Form Container --- */}
      <div className='relative z-10 px-4 md:px-0 mx-auto max-w-3xl'>
        <div className='bg-white/70 backdrop-blur-xl border border-gray-200 rounded-[30px] shadow-2xl p-8 md:p-12 lg:p-16'>
          
          <div className='text-center mb-10'>
            <h2 className='text-[#E74C3C] font-bold tracking-wider uppercase text-sm md:text-base mb-2'>Contact Us</h2>
            <h1 className='text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#04162f]'>
              Get in Touch
            </h1>
            <p className='text-gray-600 mt-4 text-sm md:text-base'>
              We would love to hear from you! Send us a message and we'll get back to you shortly.
            </p>
          </div>

          <form ref={form} onSubmit={sendMessage} className='space-y-6'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div className='space-y-2'>
                <label htmlFor="name" className='text-[16px] font-bold text-[#04162f]'>Your Name</label>
                <input 
                  placeholder='Enter your full name' 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  className='p-4 bg-white/50 text-[#04162f] border-2 border-gray-200 focus:border-[#21C1D7] focus:ring-4 focus:ring-[#21C1D7]/20 outline-none rounded-xl w-full transition-all' 
                />
              </div>

              <div className='space-y-2'>
                <label htmlFor="email" className='text-[16px] font-bold text-[#04162f]'>Your Email</label>
                <input 
                  placeholder='Enter your email address' 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  className='p-4 bg-white/50 text-[#04162f] border-2 border-gray-200 focus:border-[#21C1D7] focus:ring-4 focus:ring-[#21C1D7]/20 outline-none rounded-xl w-full transition-all' 
                />
              </div>
            </div>

            <div className='space-y-2'>
              <label htmlFor="message" className='text-[16px] font-bold text-[#04162f]'>Your Message</label>
              <textarea 
                placeholder='How can we help you?' 
                id="message" 
                name="message" 
                rows="5" 
                required 
                className='p-4 bg-white/50 text-[#04162f] border-2 border-gray-200 focus:border-[#21C1D7] focus:ring-4 focus:ring-[#21C1D7]/20 outline-none rounded-xl w-full transition-all resize-none'
              ></textarea>
            </div>

            <button 
              className='w-full bg-[#0E4DA4] hover:bg-[#04162f] text-white font-bold text-[18px] py-4 cursor-pointer rounded-xl shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300' 
              type="submit"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default ContactForm