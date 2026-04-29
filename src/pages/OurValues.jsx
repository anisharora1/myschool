import React from 'react'

const OurValues = () => {
  const values = [
    {
      title: "Art & Craft",
      description: "Fostering creativity and imagination through hands-on artistic expression.",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Cultural Activities",
      description: "Celebrating diversity and building awareness through varied cultural programs.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Sports Activities",
      description: "Promoting physical fitness, teamwork, and sportsmanship on the field.",
      image: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Child's Development",
      description: "Focusing on holistic growth—cognitive, emotional, and social well-being.",
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Co-curricular Activities",
      description: "Enhancing academic learning with diverse extracurricular engagements.",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Eco-friendly Environment",
      description: "Instilling a sense of responsibility towards nature and sustainability.",
      image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Super Talented Teachers",
      description: "Guided by experienced, passionate, and highly skilled educators.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "High Quality Learning",
      description: "Delivering an enriching curriculum that ensures academic excellence.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <div id="values" className='w-full px-4 md:px-8 py-16 md:py-24 bg-white flex flex-col items-center'>
      {/* Header Section */}
      <div className='text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4'>
        <h2 className='text-[#E74C3C] font-bold tracking-wider uppercase text-sm md:text-base'>Why Choose Us</h2>
        <h1 className='font-extrabold text-[#0E4DA4] text-3xl md:text-4xl lg:text-5xl'>
          Our Core Values
        </h1>
        <p className='text-gray-600 md:text-lg leading-relaxed'>
          We provide a nurturing, high-quality educational environment designed to help your child excel academically, socially, and personally.
        </p>
      </div>

      {/* Values Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8 w-full max-w-7xl'>
        {values.map((item, index) => (
          <div
            key={index}
            className='group relative h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200'
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${item.image})` }}
            />

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#04162F] via-[#04162F]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 text-left">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-[#FFBB12] transition-colors duration-300 drop-shadow-md">
                {item.title}
              </h3>
              <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OurValues