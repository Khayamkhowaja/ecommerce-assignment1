import React from 'react';

const EnvelopeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
);

const PhoneIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
    </svg>
);

const Contact: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you shortly. (This is a simulation).');
        (e.target as HTMLFormElement).reset();
    };

    return (
        <section id="contact" className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">Get In Touch</h2>
                    <p className="mt-4 text-lg text-secondary max-w-2xl mx-auto">
                        Have questions? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-dark">Contact Information</h3>
                            <p className="mt-2 text-secondary">Fill up the form and our Team will get back to you within 24 hours.</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <PhoneIcon className="h-6 w-6 text-primary"/>
                            <span className="text-secondary">+92 300 1234567</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <EnvelopeIcon className="h-6 w-6 text-primary"/>
                            <span className="text-secondary">help@unicommerce.pk</span>
                        </div>
                         <div>
                            <h3 className="text-xl font-bold text-dark">Visit Us</h3>
                            <p className="mt-2 text-secondary">123 University Road, Karachi, Pakistan</p>
                        </div>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="sr-only">Full Name</label>
                            <input type="text" name="name" id="name" required className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary py-3 px-4" placeholder="Full Name" />
                        </div>
                         <div>
                            <label htmlFor="email" className="sr-only">Email</label>
                            <input type="email" name="email" id="email" required className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary py-3 px-4" placeholder="Email Address" />
                        </div>
                         <div>
                            <label htmlFor="message" className="sr-only">Message</label>
                            <textarea id="message" name="message" rows={4} required className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary py-3 px-4" placeholder="Your Message"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
