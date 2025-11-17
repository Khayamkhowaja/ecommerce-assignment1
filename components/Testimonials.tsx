import React from 'react';

const StarIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006Z" clipRule="evenodd" />
    </svg>
);


const testimonials = [
    {
        quote: "The quality of the hoodie I bought is amazing! So comfortable and the print is top-notch. I'll definitely be shopping here again.",
        name: 'Ali Khan',
        location: 'Lahore',
    },
    {
        quote: "I'm in love with my new t-shirt. The fabric is so soft and it fits perfectly. The delivery was surprisingly fast too.",
        name: 'Fatima Ahmed',
        location: 'Karachi',
    },
    {
        quote: "Great designs and excellent customer service. They helped me with a size exchange without any hassle. Highly recommended!",
        name: 'Usman Butt',
        location: 'Islamabad',
    },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="bg-light py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-secondary max-w-2xl mx-auto">
            We take pride in our products and the happiness of our customers.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <StarIcon key={i} className="h-5 w-5" />)}
              </div>
              <blockquote className="text-secondary italic">"{testimonial.quote}"</blockquote>
              <div className="mt-4">
                <p className="font-bold text-dark">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
