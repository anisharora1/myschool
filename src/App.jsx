import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import OurValues from './pages/OurValues'
import OurProgram from './pages/OurProgram'
import About from './pages/About'
import Footer from './components/Footer'
import Gallery from './pages/Gallery'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Testimonials } from './components/Testimonials'
import ContactForm from './pages/ContactForm'

const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Home />
            <OurValues />
            <OurProgram />
            <About />
            <Testimonials />
            <Gallery />
            <ContactForm />
          </main>
          <Footer />
        </div>
      )
    },
    {
      path:"/gallery",
      element: <Gallery />
    }
  ])

function App() {
  const handleWhatsappClick = () => {
    const message = "Hello, I want to know more about your school";
    const url = `https://wa.me/917079606060?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }
  return (
    <div className="App">
      <RouterProvider router={router} />
      <img src="./whatsapp.png" alt="Whatsapp" onClick={handleWhatsappClick} className='fixed bottom-4 right-4 w-16 h-16 rounded-full shadow-lg animate-bounce hover:shadow-xl transition-shadow duration-300 cursor-pointer' />
    </div>
  )
}

export default App
