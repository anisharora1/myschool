import React from 'react'

function ContactForm() {
  return (
        <div id='contact-form' className='md:mx-auto my-12 max-w-2xl border-2 border-[#04162f] rounded-xl shadow-lg'>
            <h2 className='text-3xl font-bold text-center my-6 text-[#04162f]'>Get in Touch</h2>
            <p className='text-center text-[#04162f]'>We would love to hear from you!</p>
            <form action="" className='space-y-4 p-16 my-4'>
                <label htmlFor="name" className='text-[18px] font-semibold'>Your Name</label><br />
                <input placeholder='Full name here.' type="text" id="name" name="name" required className='p-2 text-[#04162f] border-2 border-[#04162f] rounded-md w-full' /><br />
                <label htmlFor="email" className='text-[18px] font-semibold'>Your Email</label><br />
                <input placeholder='Your email address.' type="email" id="email" name="email" required className='p-2 text-[#04162f] border-2 border-[#04162f] rounded-md w-full' /><br />
                <label htmlFor="message" className='text-[18px] font-semibold'>Your Message</label><br />
                <textarea placeholder='Type your message here.' id="message" name="message" rows="6" required className='p-2 text-[#04162f] border-2 border-[#04162f] rounded-md w-full'></textarea><br/>
                <button className='bg-[#04162f] text-[#ffff] leading-0.5 text-[18px] p-4 rounded-xl' type="submit">Send message</button>
            </form>
        </div>
  )
}

export default ContactForm