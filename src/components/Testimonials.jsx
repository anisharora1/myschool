import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "मैं MY SCHOOL BENIPATTI का बहुत आभारी हूँ। 6 महीने में ही मेरे बच्चे में बहुत बदलाव आया है। अब वो फल, रंग, शेप सब पहचानता है और बहुत कॉन्फिडेंट हो गया है। फीस भी ठीक है और क्वालिटी बेस्ट है। पेरेंट्स मीटिंग में हर बात क्लियर बताते हैं। Thank you MY SCHOOL Team 🙏",
      name: "Pintu Jha",
      designation: "Parent of Harshit Jha (LKG)",
    },
    {
      quote:
        "Best School in Benipatti! पढ़ाई का तरीका मॉडर्न है , टीचर्स बहुत केयरिंग हैं, साफ-सफाई और सिक्योरिटी पूरी, बच्चा रोज कुछ नया सीख कर आता है",
      name: "Amit Jha - Baliya",
      designation: "Parent of Ayansh (UKG)",
    },
    {
      quote:
        "MY SCHOOL BENIPATTI सिर्फ एक स्कूल नहीं, मेरे बच्चे का दूसरा घर है। यहाँ टीचर बहुत ध्यान देते हैं और खेल-खेल में पढ़ाई कराते हैं। मेरा बच्चा रोज खुशी-खुशी स्कूल जाता है। पज़ल, एक्टिविटी से सीखना उसे बहुत पसंद है। स्टाफ का व्यवहार भी बहुत अच्छा है। अपने बच्चे के उज्जवल भविष्य के लिए इससे बेहतर स्कूल नहीं हो सकता।",
      name: "Rahul Yadav",
      designation: "Parent of Unknown (Class 7th)",
    },
  ];

  // We duplicate the testimonials multiple times to create a seamless infinite loop effect
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <div id="testimonials" className="w-full py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      <style>
        {`
          @keyframes infinite-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: infinite-scroll 40s linear infinite;
          }
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Header Section */}
      <div className="text-center mb-12 md:mb-16 px-4">
        <h2 className="text-[#E74C3C] font-bold tracking-wider uppercase text-sm md:text-base mb-2">Testimonials</h2>
        <h1 className="font-extrabold text-[#0E4DA4] text-3xl md:text-4xl lg:text-5xl mb-4 drop-shadow-sm">
          What Parents Say
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Hear from our satisfied parents about their experience with our school and how we've helped their children thrive.
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full max-w-[1600px] mx-auto">

        {/* Gradient fades on the edges to smooth the scroll visually */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-blue-50 to-transparent z-10 pointer-events-none"></div>

        <div className="overflow-hidden w-full flex">
          <div className="flex w-max animate-infinite-scroll gap-2 md:gap-4 px-2">
            {extendedTestimonials.map((item, index) => (
              <div
                key={index}
                className="w-[300px] md:w-[400px] lg:w-[450px] bg-white rounded-2xl p-6 md:p-8 flex flex-col shadow-lg border-b-4 border-[#FFBB12] flex-shrink-0 cursor-pointer hover:shadow-2xl transition-shadow duration-300"
              >
                <FaQuoteLeft className="text-3xl text-[#21C1D7] mb-4 opacity-70" />
                <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 flex-grow italic">
                  "{item.quote}"
                </p>
                <div className="mt-auto flex flex-col border-t border-gray-100 pt-4">
                  <h4 className="font-bold text-[#04162F] text-lg">{item.name}</h4>
                  <span className="text-gray-500 text-sm font-medium">{item.designation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
