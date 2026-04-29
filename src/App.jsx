import { useState, useEffect } from 'react'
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
import DirectorMesg from './components/DirectorMesg'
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
            <DirectorMesg />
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsappClick = () => {
    const message = "Hello, I want to know more about your school";
    const url = `https://wa.me/917079606060?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#036370] transition-opacity duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20"></div>
          <img src="/schoollogo.jpg" alt="Loading..." className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-2xl relative z-10 animate-bounce" />
        </div>
        <h2 className="text-white mt-8 text-xl md:text-2xl font-bold tracking-widest animate-pulse">LOADING...</h2>
      </div>
    );
  }

  return (
    <div className="App">
      <RouterProvider router={router} />
      <img src="./whatsapp.png" alt="Whatsapp" loading="lazy" onClick={handleWhatsappClick} className='fixed bottom-4 right-4 z-40 w-16 h-16 rounded-full shadow-lg animate-bounce hover:shadow-xl transition-shadow duration-300 cursor-pointer' />
    </div>
  )
}

export default App
