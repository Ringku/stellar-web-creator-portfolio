
import React from 'react';
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const AnimatedButton = ({ 
  children, 
  href, 
  onClick, 
  variant = 'primary',
  className 
}: AnimatedButtonProps) => {
  const buttonStyles = cn(
    "inline-flex items-center justify-center px-6 py-3 rounded-md font-medium transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2",
    variant === 'primary' 
      ? "bg-portfolio-purple text-white hover:bg-portfolio-lightPurple focus:ring-portfolio-purple" 
      : "bg-white text-portfolio-blue border border-portfolio-blue hover:bg-portfolio-lightGray focus:ring-portfolio-blue",
    className
  );

  if (href) {
    return (
      <a href={href} className={buttonStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonStyles}>
      {children}
    </button>
  );
};

export default AnimatedButton;
