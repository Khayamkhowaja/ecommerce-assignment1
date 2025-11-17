import React, { useState } from 'react';
import type { Product, CartItem, MerchantInfo } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import ValueProps from './components/ValueProps';
import CTA from './components/CTA';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import PaymentSettingsModal from './components/PaymentSettingsModal';
import { PRODUCTS } from './constants';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentSettingsOpen, setIsPaymentSettingsOpen] = useState(false);
  const [merchantInfo, setMerchantInfo] = useState<MerchantInfo | null>(null);

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const itemInCart = prevItems.find((item) => item.id === product.id);
      if (itemInCart) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const handleSaveMerchantInfo = (info: MerchantInfo) => {
    setMerchantInfo(info);
    setIsPaymentSettingsOpen(false);
    alert('Merchant information saved successfully!');
  };
  
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="bg-light font-sans text-dark">
      <Header 
        onCartClick={() => setIsCartOpen(true)} 
        onSettingsClick={() => setIsPaymentSettingsOpen(true)}
        cartItemCount={cartItemCount}
      />
      <main>
        <Hero />
        <FeaturedProducts products={PRODUCTS} onAddToCart={handleAddToCart} />
        <ValueProps />
        <CTA />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        merchantInfo={merchantInfo}
        onOpenPaymentSettings={() => {
          setIsCartOpen(false);
          setIsPaymentSettingsOpen(true);
        }}
      />

      <PaymentSettingsModal
        isOpen={isPaymentSettingsOpen}
        onClose={() => setIsPaymentSettingsOpen(false)}
        onSave={handleSaveMerchantInfo}
        currentMerchantInfo={merchantInfo}
      />
    </div>
  );
}

export default App;
