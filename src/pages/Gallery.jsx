import React, { useState } from 'react'

const Gallery = ()=>{
    const [showAll, setShowAll] = useState(false)
    
    const images = [
        {id: 1, src: '/image1.png', alt: 'Image 1'},
        {id: 2, src: '/image2.png', alt: 'Image 2'},
        {id: 3, src: '/image3.png', alt: 'Image 3'},
        {id: 4, src: '/image4.png', alt: 'Image 4'},
        {id: 6, src: '/image6.png', alt: 'Image 6'},
        {id: 7, src: '/image7.png', alt: 'Image 7'},
        {id: 8, src: '/image8.png', alt: 'Image 8'},
        {id: 9, src: '/image9.png', alt: 'Image 9'},
        {id: 10, src: '/image10.png', alt: 'Image 10'},
    ]
    
    const displayedImages = showAll ? images : images.slice(0, 4)
    return (
        <div className='w-full px-4 md:px-8 py-12 md:py-16 space-y-8 md:space-y-12'>
           <div className='w-full text-center'>
                <h1 className='font-bold text-3xl md:text-4xl lg:text-5xl drop-shadow-xl/50'>Gallery</h1>
            </div>
         <div id="gallery" className="p-4 bg-gray-50">
             <div className={`grid gap-4 max-w-4xl mx-auto ${showAll ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' : 'grid-cols-2'}`}>
                 {displayedImages.map((image) => {
                     return (
                         <div 
                             key={image.id} 
                             className="aspect-square"
                         >
                             <img 
                                 src={image.src} 
                                 alt={image.alt}
                                 className="w-full h-full object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                             />
                         </div>
                     );
                 })}
             </div>
             
             <div className="text-center mt-8">
                 <button 
                     onClick={() => setShowAll(!showAll)}
                     className="bg-[#E74C3C] hover:bg-red-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-300 shadow-lg hover:shadow-xl"
                 >
                     {showAll ? 'View Less' : 'View More'}
                 </button>
             </div>
         </div>
        </div>
    )
}
export default Gallery;