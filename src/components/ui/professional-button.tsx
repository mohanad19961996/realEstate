import React from 'react';
import { motion } from 'motion/react';

interface ProfessionalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const ProfessionalButton: React.FC<ProfessionalButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  disabled,
  ...props
}) => {
  const baseClasses = 'relative overflow-hidden rounded-lg transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';
  
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2 text-base',
    lg: 'px-8 py-2.5 text-lg'
  };

  const variantClasses = {
    primary: `
      bg-primary text-primary-foreground
      hover:shadow-lg hover:shadow-primary/25
      hover:scale-105 hover:brightness-110
      active:scale-95
    `,
    secondary: `
      bg-secondary text-secondary-foreground
      hover:shadow-lg hover:shadow-secondary/25
      hover:scale-105 hover:brightness-110
      active:scale-95
    `,
    outline: `
      border-2 border-primary text-primary bg-transparent
      hover:bg-primary hover:text-primary-foreground
      hover:shadow-lg hover:shadow-primary/25
      hover:scale-105
      active:scale-95
    `
  };

  return (
    <motion.button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      whileHover={{ 
        y: -2,
        transition: { duration: 0.2 }
      }}
      whileTap={{ 
        scale: 0.95,
        transition: { duration: 0.1 }
      }}
      disabled={disabled}
      {...props}
    >
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
        whileHover={{
          translateX: '200%',
          transition: { duration: 0.6, ease: 'easeInOut' }
        }}
      />
      
      {/* Content */}
      <span className="relative z-10">{children}</span>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0"
        style={{
          background: variant === 'primary' 
            ? 'radial-gradient(circle, var(--primary) 0%, transparent 70%)'
            : variant === 'secondary'
            ? 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)'
            : 'radial-gradient(circle, var(--primary) 0%, transparent 70%)'
        }}
        whileHover={{
          opacity: 0.3,
          scale: 1.1,
          transition: { duration: 0.3 }
        }}
      />
    </motion.button>
  );
};