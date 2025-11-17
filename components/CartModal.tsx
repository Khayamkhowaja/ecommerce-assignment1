import React, { useState } from 'react';
import type { CartItem, MerchantInfo } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (productId: number) => void;
  merchantInfo: MerchantInfo | null;
  onOpenPaymentSettings: () => void;
}

const XMarkIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const TrashIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09.921-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);


const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cartItems, onRemoveItem, merchantInfo, onOpenPaymentSettings }) => {
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!merchantInfo || !merchantInfo.accountName) {
      alert('Payment method not configured. Please set up your merchant information first.');
      onOpenPaymentSettings();
      return;
    }
    setCheckoutMessage(`Processing payment with merchant: ${merchantInfo.accountName}... (This is a simulation)`);
    setTimeout(() => {
        setCheckoutMessage('Payment successful! Your order has been placed.');
    }, 2000);
    setTimeout(() => {
        onClose();
        setCheckoutMessage('');
    }, 4000);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" onClick={onClose}>
      <div className="w-full max-w-md h-full bg-white shadow-xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Shopping Cart</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <XMarkIcon className="h-6 w-6 text-secondary"/>
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartItems.map(item => (
                <li key={item.id} className="flex items-center space-x-4">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                  <div className="flex-grow">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.quantity} x PKR {item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">PKR {(item.quantity * item.price).toFixed(2)}</p>
                    <button onClick={() => onRemoveItem(item.id)} className="text-red-500 hover:text-red-700 text-sm">
                      <TrashIcon className="w-4 h-4 inline-block mr-1"/> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Subtotal</span>
              <span className="text-xl font-bold">PKR {total.toFixed(2)}</span>
            </div>
            {checkoutMessage ? (
              <div className="p-3 bg-green-100 text-green-800 rounded-md text-center">
                {checkoutMessage}
              </div>
            ) : (
              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
              >
                Checkout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
