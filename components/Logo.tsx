import React from 'react';

interface LogoProps {
  variant?: 'white' | 'color';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ variant = 'color', className = '' }) => {
  return (
    <div className={`font-sans font-extrabold tracking-tighter leading-none select-none flex flex-col ${className}`}>
      <span className={`text-3xl md:text-4xl ${variant === 'white' ? 'text-white' : 'text-transparent bg-clip-text bg-gradient-to-r from-damasko-orange to-damasko-red'}`}>
        Damaskô
      </span>
    </div>
  );
};

export default Logo;