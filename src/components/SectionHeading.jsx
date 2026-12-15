import React from 'react';

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  align = 'center',
  light = false,
  className = '',
}) => {
  const alignClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';
  const headingClasses = `font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight ${
    light ? 'text-white' : 'text-teal-deep'
  }`;

  return (
    <div className={`flex flex-col max-w-3xl mb-10 md:mb-14 space-y-3 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-block rounded-full px-3.5 py-1 text-xs sm:text-sm font-bold tracking-wider uppercase ${
            light
              ? 'bg-white/15 text-gold'
              : 'bg-gold-soft text-teal-dark border border-gold/40'
          }`}
        >
          {eyebrow}
        </span>
      )}
      {as === 'h1' ? (
        <h1 className={headingClasses}>{title}</h1>
      ) : (
        <h2 className={headingClasses}>{title}</h2>
      )}
      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed max-w-2xl ${
            light ? 'text-white/90' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
