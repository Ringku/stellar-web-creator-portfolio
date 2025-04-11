
import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
}

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  
  const portfolioItems: PortfolioItem[] = [
    {
      id: "1",
      title: "Colorado Drone Solutions",
      description: "A modern and responsive website for a Colorado-based drone service company. Built with speed, SEO, and user experience in mind.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      technologies: ["React", "Tailwind CSS", "Next.js"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: "2",
      title: "HealthTech Patient Portal",
      description: "A secure patient portal for a healthcare startup, featuring appointment scheduling and medical records access.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
      technologies: ["React", "Node.js", "MongoDB"],
      liveLink: "#"
    },
    {
      id: "3",
      title: "Athena Fitness eCommerce",
      description: "An online store for a fitness apparel brand with product catalog, cart functionality, and payment processing.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      technologies: ["Shopify", "Liquid", "JavaScript"],
      liveLink: "#"
    },
    {
      id: "4",
      title: "Pacific Real Estate",
      description: "A property listing website with advanced search filters, map integration, and lead generation forms.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
      technologies: ["WordPress", "PHP", "JavaScript"],
      liveLink: "#",
      githubLink: "#"
    }
  ];
  
  const allTechnologies = Array.from(
    new Set(portfolioItems.flatMap(item => item.technologies))
  );
  
  const filteredItems = activeFilter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => 
        item.technologies.includes(activeFilter)
      );

  return (
    <section id="portfolio" className="bg-white">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Work</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto rounded-full"></div>
          <p className="mt-4 text-portfolio-gray max-w-2xl mx-auto">
            Check out some of my recent projects and see what I can do for you.
          </p>
        </div>
        
        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === "all"
                ? "bg-portfolio-purple text-white"
                : "bg-portfolio-lightGray text-portfolio-blue hover:bg-gray-200"
            }`}
          >
            All
          </button>
          
          {allTechnologies.map(tech => (
            <button
              key={tech}
              onClick={() => setActiveFilter(tech)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === tech
                  ? "bg-portfolio-purple text-white"
                  : "bg-portfolio-lightGray text-portfolio-blue hover:bg-gray-200"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
        
        {/* Portfolio grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative overflow-hidden">
                {/* Overlay */}
                <div className="absolute inset-0 bg-portfolio-blue bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {item.liveLink && (
                    <a 
                      href={item.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-white rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <ExternalLink size={20} className="text-portfolio-blue" />
                    </a>
                  )}
                  
                  {item.githubLink && (
                    <a 
                      href={item.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-white rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                    >
                      <Github size={20} className="text-portfolio-blue" />
                    </a>
                  )}
                </div>
                
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-portfolio-gray mb-4">{item.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map(tech => (
                    <span 
                      key={`${item.id}-${tech}`} 
                      className="px-3 py-1 bg-portfolio-lightGray text-portfolio-blue rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
