
import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-portfolio-blue text-white py-12">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="md:col-span-2">
            <a href="#" className="text-2xl font-bold text-white mb-4 inline-block">
              Dev<span className="text-portfolio-lightPurple">Folio</span>
            </a>
            <p className="text-gray-300 mt-4 max-w-md">
              Professional website development services focused on creating responsive, 
              user-friendly, and high-converting websites.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">About</a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">Services</a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">Portfolio</a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-portfolio-lightPurple" />
                <a href="mailto:alex@example.com" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">
                  alex@example.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-portfolio-lightPurple" />
                <a href="tel:+15551234567" className="text-gray-300 hover:text-portfolio-lightPurple transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-portfolio-lightPurple hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-portfolio-lightPurple hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:alex@example.com" 
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-portfolio-lightPurple hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Alex Johnson. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
