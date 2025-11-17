
import React from 'react';

const TruckIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 0 0 3.375-3.375h1.5a1.125 1.125 0 0 1 1.125 1.125v-1.5a3.375 3.375 0 0 0 3.375-3.375H9.75" />
    </svg>
);

const ShieldCheckIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Z" />
    </svg>
);

const ChatBubbleLeftRightIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72-3.72a1.5 1.5 0 0 1 0-2.122l3.72-3.72ZM3.75 8.511c-.884.284-1.5 1.128-1.5 2.097v4.286c0 1.136.847 2.1 1.98 2.193l3.72-3.72a1.5 1.5 0 0 0 0-2.122l-3.72-3.72Z" />
    </svg>
);


const ValueProps: React.FC = () => {
  const features = [
    {
      name: 'Free Shipping',
      description: 'Enjoy free shipping on all orders over $50. We deliver right to your doorstep, hassle-free.',
      icon: <TruckIcon className="h-10 w-10 text-primary" />,
    },
    {
      name: 'Quality Guaranteed',
      description: 'We stand by our products. If you\'re not 100% satisfied, we offer a 30-day money-back guarantee.',
      icon: <ShieldCheckIcon className="h-10 w-10 text-primary" />,
    },
    {
      name: '24/7 Support',
      description: 'Our dedicated support team is here to help you around the clock. Contact us anytime.',
      icon: <ChatBubbleLeftRightIcon className="h-10 w-10 text-primary" />,
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col items-center">
              <div className="flex-shrink-0 bg-blue-100 p-4 rounded-full">
                {feature.icon}
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-bold text-dark">{feature.name}</h3>
                <p className="mt-2 text-base text-secondary">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
