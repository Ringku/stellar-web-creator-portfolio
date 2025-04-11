
import React from 'react';
import { Code, Smartphone, ShoppingCart, RefreshCw, Target, Wrench } from 'lucide-react';

const ServiceCard = ({ 
  title, 
  description, 
  icon: Icon 
}: { 
  title: string; 
  description: string; 
  icon: React.ElementType; 
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 group">
      <div className="p-4 bg-portfolio-lightGray rounded-full inline-block mb-4 group-hover:bg-portfolio-purple transition-colors duration-300">
        <Icon className="w-6 h-6 text-portfolio-purple group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-portfolio-gray">{description}</p>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Custom Website Design",
      description: "Clean, modern, and unique designs tailored for your brand.",
      icon: Code
    },
    {
      title: "Responsive Development",
      description: "Websites that look perfect on desktop, tablet, and mobile.",
      icon: Smartphone
    },
    {
      title: "eCommerce Solutions",
      description: "Shopify, WooCommerce, and custom online stores that sell.",
      icon: ShoppingCart
    },
    {
      title: "Website Redesign & Optimization",
      description: "Transform your outdated website into a powerful digital tool.",
      icon: RefreshCw
    },
    {
      title: "Landing Pages",
      description: "High-converting pages for marketing, products, or services.",
      icon: Target
    },
    {
      title: "Website Maintenance & Support",
      description: "Reliable, ongoing support to keep your site updated and secure.",
      icon: Wrench
    }
  ];

  return (
    <section id="services" className="bg-portfolio-lightGray">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Offer</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto rounded-full"></div>
          <p className="mt-4 text-portfolio-gray max-w-2xl mx-auto">
            Comprehensive web development services to help your business succeed online.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
