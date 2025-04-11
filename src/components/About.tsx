
import React from 'react';
import { User, Code, Zap, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="bg-white">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto rounded-full"></div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-2/5">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-portfolio-purple to-portfolio-lightPurple rounded-lg blur opacity-20"></div>
              <div className="relative rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d" 
                  alt="Developer Profile" 
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
          
          <div className="md:w-3/5">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4">Hi, I'm <span className="text-portfolio-purple">Alex Johnson</span></h3>
              <p className="text-portfolio-gray mb-4">
                A professional website developer with 5+ years of experience in creating custom websites for businesses, startups, and entrepreneurs. I specialize in modern, mobile-responsive, SEO-friendly designs that not only look great but also perform exceptionally.
              </p>
              <p className="text-portfolio-gray mb-6">
                Whether you need a personal blog, an eCommerce platform, or a dynamic business website, I deliver clean code, beautiful UI/UX, and scalable solutions tailored to your needs.
              </p>
            </div>
            
            <div className="mb-8">
              <h4 className="text-xl font-bold mb-4">Skills & Tools I Work With:</h4>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'JavaScript', 'React', 'WordPress', 'Shopify', 'Tailwind CSS', 'Bootstrap', 'PHP', 'MySQL', 'Git', 'Figma'].map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 bg-portfolio-lightGray text-portfolio-blue rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-portfolio-lightGray p-3 rounded-full">
                  <Code className="w-5 h-5 text-portfolio-purple" />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Clean Code</h5>
                  <p className="text-sm text-portfolio-gray">Well-structured, maintainable code that scales with your business</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-portfolio-lightGray p-3 rounded-full">
                  <Zap className="w-5 h-5 text-portfolio-purple" />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Fast Performance</h5>
                  <p className="text-sm text-portfolio-gray">Optimized websites that load quickly and run smoothly</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-portfolio-lightGray p-3 rounded-full">
                  <User className="w-5 h-5 text-portfolio-purple" />
                </div>
                <div>
                  <h5 className="font-bold mb-1">User-Centric</h5>
                  <p className="text-sm text-portfolio-gray">Intuitive designs focused on user experience and conversion</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-portfolio-lightGray p-3 rounded-full">
                  <Award className="w-5 h-5 text-portfolio-purple" />
                </div>
                <div>
                  <h5 className="font-bold mb-1">Quality Focused</h5>
                  <p className="text-sm text-portfolio-gray">Attention to detail and commitment to excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
