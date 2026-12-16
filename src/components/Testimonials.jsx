import React, { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaQuoteLeft } from 'react-icons/fa';
import { TODO_CONFIRM } from '../data/site';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Card from './Card';

const testimonials = [
  {
    quote:
      'मैं MY SCHOOL BENIPATTI का बहुत आभारी हूँ। 6 महीने में ही मेरे बच्चे में बहुत बदलाव आया है। अब वो फल, रंग, शेप सब पहचानता है और बहुत कॉन्फिडेंट हो गया है। फीस भी ठीक है और क्वालिटी बेस्ट है। पेरेंट्स मीटिंग में हर बात क्लियर बताते हैं। Thank you MY SCHOOL Team 🙏',
    name: 'Pintu Jha',
    designation: 'Parent of Harshit Jha (LKG)',
  },
  {
    quote:
      'Best School in Benipatti! पढ़ाई का तरीका मॉडर्न है , टीचर्स बहुत केयरिंग हैं, साफ-सफाई और सिक्योरिटी पूरी, बच्चा रोज कुछ नया सीख कर आता है',
    name: 'Amit Jha - Baliya',
    designation: 'Parent of Ayansh (UKG)',
  },
  {
    quote:
      'MY SCHOOL BENIPATTI सिर्फ एक स्कूल नहीं, मेरे बच्चे का दूसरा घर है। यहाँ टीचर बहुत ध्यान देते हैं और खेल-खेल में पढ़ाई कराते हैं। मेरा बच्चा रोज खुशी-खुशी स्कूल जाता है। पज़ल, एक्टिविटी से सीखना उसे बहुत पसंद है। स्टाफ का व्यवहार भी बहुत अच्छा है। अपने बच्चे के उज्जवल भविष्य के लिए इससे बेहतर स्कूल नहीं हो सकता।',
    name: 'Rahul Yadav',
    designation: `Parent of ${TODO_CONFIRM} (Class 7th)`,
  },
];

export function Testimonials({ isPage = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const touchStartX = useRef(null);

  const total = testimonials.length;

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) {
      goToPrev();
    } else {
      goToNext();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      goToPrev();
    } else if (event.key === 'ArrowRight') {
      goToNext();
    }
  };

  return (
    <Section id="testimonials" bg="surface">
      <SectionHeading
        as={isPage ? 'h1' : 'h2'}
        eyebrow="Testimonials"
        title="What Parents Say"
        subtitle="Hear from our parents about their experience with our school and how we help their children thrive."
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Parent testimonials"
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="max-w-3xl mx-auto"
      >
        <div className="overflow-hidden rounded-[var(--radius-card)]">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            aria-live={isPaused ? 'polite' : 'off'}
          >
            {testimonials.map((item) => (
              <div key={item.name} className="w-full shrink-0 px-1 py-1">
                <Card hover={false} className="p-6 sm:p-8 md:p-10 border-b-4 border-b-gold">
                  <FaQuoteLeft className="text-2xl sm:text-3xl text-teal/70 mb-4" aria-hidden="true" />
                  <p className="text-ink text-base sm:text-lg leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div>
                      <p className="font-heading font-bold text-teal-deep text-lg">{item.name}</p>
                      <p className="text-muted text-sm font-medium">{item.designation}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-teal-deep hover:bg-teal hover:text-white transition-colors cursor-pointer"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-teal-deep hover:bg-teal hover:text-white transition-colors cursor-pointer"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'Play testimonial auto-slide' : 'Pause testimonial auto-slide'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-heading font-bold text-teal-deep hover:bg-teal-soft transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <FaPlay className="text-xs" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <FaPause className="text-xs" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a testimonial">
            {testimonials.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Show testimonial ${idx + 1} of ${total}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-3 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-8 bg-teal' : 'w-3 bg-border hover:bg-teal/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Testimonials;
