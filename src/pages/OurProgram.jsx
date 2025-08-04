import React from 'react'
import image6 from "../assets/image6.png"
import image7 from "../assets/image7.png"
import image8 from "../assets/image8.png"

const About = () => {
    return (
        <div id="program" className='w-full px-4 md:px-8 py-12 md:py-16 space-y-8 md:space-y-12'>
            <div className='text-center w-full'>
                <h1 className='text-[#21C1D7] text-3xl md:text-4xl lg:text-5xl stroke-[#0E4DA4] stroke-2'>Our Smarty Program</h1>
            </div>
            <div className='w-full flex justify-center'>
                <button className='bg-[#E74C3C] w-full max-w-[183px] h-[50px] md:h-[60px] flex rounded-[60px] text-white p-2 tracking-[0.5px] text-base md:text-lg items-center justify-center drop-shadow-xl/20 hover:bg-red-600 transition-colors duration-300 cursor-pointer'>
                    Get started
                </button>
            </div>
            <div className='flex flex-col md:flex-row w-full gap-6 md:gap-8 lg:gap-10 justify-center items-center'>
                <div className="flex flex-col bg-white shadow-lg border border-slate-200 rounded-lg w-full max-w-sm md:max-w-md lg:max-w-96">
                    <div className="m-2 md:m-3 overflow-hidden rounded-md h-48 md:h-64 lg:h-80 flex justify-center items-center">
                        <img className="w-full h-full object-cover" src={image6} alt="Preschool program" />
                    </div>
                    <div className="p-4 md:p-6 text-center">
                        <h4 className="mb-2 text-lg md:text-xl font-semibold text-slate-800">
                            Preschool (2- 3 Years)
                        </h4>
                    </div>
                </div>
                <div className="flex flex-col bg-white shadow-lg border border-slate-200 rounded-lg w-full max-w-sm md:max-w-md lg:max-w-96">
                    <div className="m-2 md:m-3 overflow-hidden rounded-md h-48 md:h-64 lg:h-80 flex justify-center items-center">
                        <img className="w-full h-full object-cover" src={image7} alt="Preschool program" />
                    </div>
                    <div className="p-4 md:p-6 text-center">
                        <h4 className="mb-2 text-lg md:text-xl font-semibold text-slate-800">
                            Preschool (2- 3 Years)
                        </h4>
                    </div>
                </div>
                <div className="flex flex-col bg-white shadow-lg border border-slate-200 rounded-lg w-full max-w-sm md:max-w-md lg:max-w-96">
                    <div className="m-2 md:m-3 overflow-hidden rounded-md h-48 md:h-64 lg:h-80 flex justify-center items-center">
                        <img className="w-full h-full object-cover" src={image8} alt="Preschool program" />
                    </div>
                    <div className="p-4 md:p-6 text-center">
                        <h4 className="mb-2 text-lg md:text-xl font-semibold text-slate-800">
                            Preschool (2- 3 Years)
                        </h4>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default About