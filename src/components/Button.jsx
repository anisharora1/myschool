import React from 'react';
import { Link } from 'react-router-dom';

const variantClasses = {
  primary:
    'bg-cta text-white hover:bg-cta-hover shadow-md hover:shadow-lg',
  secondary:
    'bg-teal text-white hover:bg-teal-dark shadow-md hover:shadow-lg',
  accent:
    'bg-gold text-teal-deep hover:bg-gold-dark shadow-md hover:shadow-lg',
  outline:
    'border-2 border-teal text-teal bg-white hover:bg-teal hover:text-white',
  outlineLight:
    'border-2 border-white text-white bg-transparent hover:bg-white hover:text-teal',
};

const sizeClasses = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[48px] px-6 py-3 text-base',
  lg: 'min-h-[54px] px-8 py-3.5 text-base sm:text-lg',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  target,
  rel,
  type = 'button',
  className = '',
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-heading font-bold tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-3 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    const safeRel =
      target === '_blank' ? rel || 'noopener noreferrer' : rel;
    return (
      <a href={href} target={target} rel={safeRel} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
