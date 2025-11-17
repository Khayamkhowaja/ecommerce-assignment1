import React from 'react';

interface HeaderProps {
  onCartClick: () => void;
  onSettingsClick: () => void;
  cartItemCount: number;
}

const ShoppingCartIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.103-.843l1.5-6A1.125 1.125 0 0 0 18 5.25H5.25m0 9h11.218" />
  </svg>
);

const UserCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

const Cog6ToothIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-1.226a11.983 11.983 0 0 1 2.59 0c.55.219 1.02.684 1.11 1.226.09.542-.198 1.09-.59 1.47a9.004 9.004 0 0 0-2.502 2.133 9.004 9.004 0 0 0-2.502-2.133c-.392-.38-.68-.928-.59-1.47Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 4.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ onCartClick, onSettingsClick, cartItemCount }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">UniCommerce</span>
          </a>

          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-secondary hover:text-primary transition-colors">Home</a>
            <a href="#products" className="text-secondary hover:text-primary transition-colors">Products</a>
            <a href="#testimonials" className="text-secondary hover:text-primary transition-colors">Testimonials</a>
            <a href="#contact" className="text-secondary hover:text-primary transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button onClick={onSettingsClick} className="text-secondary hover:text-primary transition-colors p-2 rounded-full">
              <Cog6ToothIcon className="h-6 w-6" />
              <span className="sr-only">Payment Settings</span>
            </button>
            <button className="text-secondary hover:text-primary transition-colors p-2 rounded-full">
              <UserCircleIcon className="h-6 w-6" />
              <span className="sr-only">User Profile</span>
            </button>
            <button onClick={onCartClick} className="relative text-secondary hover:text-primary transition-colors p-2 rounded-full">
              <ShoppingCartIcon className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-accent text-white text-xs flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                  {cartItemCount}
                </span>
              )}
              <span className="sr-only">Shopping Cart</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
