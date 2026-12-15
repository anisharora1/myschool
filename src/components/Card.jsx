import React from 'react';

const Card = ({
  children,
  hover = true,
  accentTop = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white rounded-[var(--radius-card)] border border-border shadow-[var(--shadow-card)] ${
        hover ? 'transition-all duration-200 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1' : ''
      } ${accentTop ? 'border-t-4 border-t-gold' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
