import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import OurValues from './pages/OurValues'
import OurProgram from './pages/OurProgram'
import About from './pages/About'
import Footer from './components/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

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
          </main>
          <Footer />
        </div>
      )
    },
    {
      path: "/footer",
      element: <Footer />
    }
  ])

function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
