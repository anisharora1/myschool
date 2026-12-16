import React from 'react';

const backgroundClasses = {
  white: 'bg-white',
  surface: 'bg-surface',
  teal: 'bg-teal text-white',
  tealSoft: 'bg-teal-soft',
  goldSoft: 'bg-gold-soft',
};

const Section = ({
  id,
  bg = 'white',
  className = '',
  containerClassName = '',
  children,
}) => {
  const bgClass = backgroundClasses[bg] || backgroundClasses.white;

  return (
    <section
      id={id}
      className={`w-full py-12 sm:py-16 md:py-20 ${bgClass} ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

export default Section;
