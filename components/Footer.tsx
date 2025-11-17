import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
                 <a href="#" className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-white">UniCommerce</span>
                </a>
                <p className="mt-4 text-sm text-gray-400">Quality apparel for modern life.</p>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Shop</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">T-Shirts</a></li>
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">Hoodies</a></li>
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">New Arrivals</a></li>
                </ul>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">About</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Our Story</a></li>
                    <li><a href="#testimonials" className="text-base text-gray-400 hover:text-white">Testimonials</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Blog</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Support</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#contact" className="text-base text-gray-400 hover:text-white">Contact Us</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">FAQs</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Shipping & Returns</a></li>
                </ul>
            </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center">
          <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} UniCommerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
