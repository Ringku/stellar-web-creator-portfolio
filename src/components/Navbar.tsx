
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="section-container">
        <div className="flex items-center justify-between">
          <a href="#" className="text-2xl font-bold text-portfolio-blue">
            Dev<span className="text-portfolio-purple">Folio</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-portfolio-blue hover:text-portfolio-purple transition-colors">About</a>
            <a href="#services" className="text-portfolio-blue hover:text-portfolio-purple transition-colors">Services</a>
            <a href="#portfolio" className="text-portfolio-blue hover:text-portfolio-purple transition-colors">Portfolio</a>
            <a href="#testimonials" className="text-portfolio-blue hover:text-portfolio-purple transition-colors">Testimonials</a>
            <a href="#contact" className="text-portfolio-blue hover:text-portfolio-purple transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu}
              className="text-portfolio-blue hover:text-portfolio-purple focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={cn(
            "md:hidden absolute left-0 right-0 bg-white shadow-md transition-all duration-300 overflow-hidden",
            isOpen ? "max-h-[300px] py-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col space-y-4 px-4">
            <a href="#about" className="text-portfolio-blue hover:text-portfolio-purple transition-colors" onClick={() => setIsOpen(false)}>About</a>
            <a href="#services" className="text-portfolio-blue hover:text-portfolio-purple transition-colors" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#portfolio" className="text-portfolio-blue hover:text-portfolio-purple transition-colors" onClick={() => setIsOpen(false)}>Portfolio</a>
            <a href="#testimonials" className="text-portfolio-blue hover:text-portfolio-purple transition-colors" onClick={() => setIsOpen(false)}>Testimonials</a>
            <a href="#contact" className="text-portfolio-blue hover:text-portfolio-purple transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
