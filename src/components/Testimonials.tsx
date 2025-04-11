
import React from 'react';
import { Star, User } from 'lucide-react';

interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  location: string;
  rating: number;
}

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      id: "1",
      text: "Fantastic work! Alex understood our needs and delivered a website that exceeded expectations. His communication was excellent throughout the project, and he was very responsive to feedback.",
      author: "John Davis",
      role: "CEO",
      location: "USA",
      rating: 5
    },
    {
      id: "2",
      text: "We hired Alex to redesign our outdated website, and we couldn't be happier with the results. He created a modern, user-friendly site that has significantly increased our conversion rate.",
      author: "Sarah Williams",
      role: "Marketing Director",
      location: "Canada",
      rating: 5
    },
    {
      id: "3",
      text: "Working with Alex was a pleasure. He's professional, communicative, and very talented. Our e-commerce store has seen a 40% increase in sales since the redesign.",
      author: "Michael Chen",
      role: "Business Owner",
      location: "Australia",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="bg-portfolio-lightGray">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Clients Say</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto rounded-full"></div>
          <p className="mt-4 text-portfolio-gray max-w-2xl mx-auto">
            Don't just take my word for it - hear what my clients have to say about working with me.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id} 
              className="bg-white p-8 rounded-lg shadow-lg relative"
            >
              {/* Quotation mark */}
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-portfolio-purple rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-serif">"</span>
              </div>
              
              {/* Rating */}
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star 
                    key={index}
                    className={`w-5 h-5 ${
                      index < testimonial.rating 
                        ? "text-yellow-400 fill-yellow-400" 
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              
              {/* Testimonial text */}
              <p className="text-portfolio-gray mb-6">"{testimonial.text}"</p>
              
              {/* Author info */}
              <div className="flex items-center">
                <div className="bg-portfolio-lightGray p-2 rounded-full mr-3">
                  <User className="w-5 h-5 text-portfolio-purple" />
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.author}</h4>
                  <p className="text-sm text-portfolio-gray">{testimonial.role}, {testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
