import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ShoppingCartIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.103-.843l1.5-6A1.125 1.125 0 0 0 18 5.25H5.25m0 9h11.218" />
    </svg>
);

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:opacity-80 transition-opacity"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-dark">
            {product.name}
        </h3>
        <p className="mt-2 text-secondary text-sm flex-grow">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
            <p className="text-2xl font-extrabold text-dark">PKR {product.price.toFixed(2)}</p>
            <button
                onClick={() => onAddToCart(product)}
                className="flex items-center justify-center gap-2 rounded-md bg-primary py-2 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
                <ShoppingCartIcon className="h-5 w-5" />
                <span>Add to Cart</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
