
import React from 'react';
import AnimatedButton from './AnimatedButton';
import { cn } from '@/lib/utils';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background with gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-portfolio-lightGray to-white opacity-80"></div>
      
      {/* Abstract shapes (optional) */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-portfolio-purple opacity-5 -z-10"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-portfolio-purple opacity-5 -z-10"></div>
      
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 animate-fade-in">
            <h1 className={cn(
              "text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight",
              "bg-gradient-to-r from-portfolio-blue via-portfolio-purple to-portfolio-lightPurple bg-clip-text text-transparent"
            )}>
              Crafting Modern, Fast & Stunning Websites That Drive Results
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-portfolio-gray max-w-2xl">
              I'm a professional website developer with a passion for building responsive, user-friendly, and high-converting websites. Let's bring your ideas to life.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <AnimatedButton href="#contact" variant="primary">
                Let's Work Together
              </AnimatedButton>
              <AnimatedButton href="#portfolio" variant="secondary">
                View My Work
              </AnimatedButton>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0 animate-slide-up">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-portfolio-purple to-portfolio-lightPurple rounded-lg blur opacity-20"></div>
              <div className="relative bg-white rounded-lg shadow-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" 
                  alt="Web Development" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
