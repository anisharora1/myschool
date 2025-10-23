import React, { useState } from 'react'

const Gallery = () => {
    const [showAll, setShowAll] = useState(false)

    const images = [
        { id: 1, src: '/galleryimg (1).jpeg', alt: 'Image 1' },
        { id: 2, src: '/galleryimg (2).jpeg', alt: 'Image 2' },
        { id: 3, src: '/galleryimg (3).jpeg', alt: 'Image 3' },
        { id: 4, src: '/galleryimg (4).jpeg', alt: 'Image 4' },
        { id: 6, src: '/galleryimg (6).jpeg', alt: 'Image 6' },
        { id: 7, src: '/galleryimg (7).jpeg', alt: 'Image 7' },
        { id: 8, src: '/galleryimg (8).jpeg', alt: 'Image 8' },
        { id: 9, src: '/galleryimg (9).jpeg', alt: 'Image 9' },
        { id: 10, src: '/galleryimg (10).jpeg', alt: 'Image 10' },
        { id: 11, src: '/galleryimg (11).jpeg', alt: 'Image 11' },
        { id: 12, src: '/galleryimg (12).jpeg', alt: 'Image 12' },
        { id: 13, src: '/galleryimg (13).jpeg', alt: 'Image 13' },
    ]

    const displayedImages = showAll ? images : images.slice(0, 5)
    return (
        <div className='w-full px-4 md:px-8 py-12 md:py-16 space-y-8 md:space-y-12'>
            <div className='w-full text-center'>
                <h1 className='font-bold text-3xl md:text-4xl lg:text-5xl drop-shadow-xl/50'>Gallery</h1>
            </div>
            <div id="gallery" className="p-4 bg-gray-50">
                <div className={`grid gap-4 max-w-4xl mx-auto grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5`}>
                    {displayedImages.map((image) => {
                        return (
                            <div
                                key={image.id}
                                className="overflow-hidden rounded-lg aspect-square"
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    loading="lazy"
                                    className="w-full h-full object-cover shadow-md hover:shadow-lg transition-shadow duration-300"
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
