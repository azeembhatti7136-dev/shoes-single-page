// App.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ShoppingBagIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductShowcase from './components/ProductShowcase';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const contactRef = useRef(null);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }

        const savedWishlist = localStorage.getItem('wishlist');
        if (savedWishlist) {
          setWishlistItems(JSON.parse(savedWishlist));
        }
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    } catch (error) {
      console.error('Error saving wishlist to localStorage:', error);
    }
  }, [wishlistItems]);

  // Show/hide scroll button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Cart functions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setCartItems([]);
    }
  };

  // Wishlist functions
  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (!existing) {
        return [...prev, { ...product, addedAt: new Date().toISOString() }];
      }
      return prev;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const clearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      setWishlistItems([]);
    }
  };

  // Calculate totals
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#2C1810] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Hide scrollbar globally */}
      <style jsx global>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        ::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        * {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        
        
        
        
        
        /* Remove any margin/padding from last elements */
        section:last-of-type,
        div:last-of-type {
          margin-bottom: 0;
        }
        
        footer {
          margin-top: auto;
        }
      `}</style>
      {/* Navbar with all props */}
      <Navbar 
        onContactClick={scrollToContact}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        wishlistItems={wishlistItems}
        removeFromWishlist={removeFromWishlist}
        clearWishlist={clearWishlist}
        onNavigate={scrollToSection}
      />
      
      {/* Hero Section */}
      <section id="home">
        <Hero 
          onContactClick={scrollToContact}
          addToCart={addToCart}
        />
      </section>
      
      {/* Features Section */}
      <section id="features">
        <Features 
          onContactClick={scrollToContact}
          onLearnMore={() => scrollToSection('how-it-works')}
        />
      </section>
      
      {/* Product Showcase */}
      <section id="product-showcase">
        <ProductShowcase 
          onContactClick={scrollToContact}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          isInWishlist={isInWishlist}
        />
      </section>
      
      {/* How It Works */}
      <section id="how-it-works">
        <HowItWorks 
          onContactClick={scrollToContact}
          onViewProcess={() => scrollToSection('features')}
        />
      </section>
      
      {/* Testimonials */}
      <section id="testimonials">
        <Testimonials 
          onContactClick={scrollToContact}
          onWriteReview={() => scrollToSection('newsletter')}
        />
      </section>
      
      {/* Pricing */}
      <section id="pricing">
        <Pricing 
          onContactClick={scrollToContact}
          addToCart={addToCart}
          onSelectPlan={(plan) => {
            // Handle plan selection
            console.log('Selected plan:', plan);
            scrollToSection('newsletter');
          }}
        />
      </section>
      
      {/* FAQ */}
      <section id="faq">
        <FAQ 
          onContactClick={scrollToContact}
          onQuestionClick={(question) => {
            // Handle FAQ question click
            console.log('Question clicked:', question);
          }}
        />
      </section>
      
      {/* Newsletter with Ref for Contact */}
      <div ref={contactRef} id="newsletter">
        <Newsletter 
          onSubscribe={(email) => {
            // Handle newsletter subscription
            console.log('Subscribed email:', email);
            // You can add API call here
            alert(`Thank you for subscribing with ${email}!`);
          }}
        />
      </div>
      
      {/* Footer */}
      <Footer 
        onContactClick={scrollToContact}
        onNavigate={scrollToSection}
        cartCount={cartItemCount}
        wishlistCount={wishlistItems.length}
      />

      {/* Floating Action Buttons */}
      <AnimatePresence>
        {showScrollButton && (
          <>
            {/* Cart Summary Button - Only shows when cart has items */}
            {cartItems.length > 0 && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => scrollToSection('product-showcase')}
                className="fixed bottom-24 right-6 z-40 bg-[#2C1810] text-[#D4AF37] p-3 rounded-full shadow-2xl border border-[#D4AF37]/30 relative group"
              >
                <ShoppingBagIcon className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4AF37] text-[#2C1810] text-xs rounded-full flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
                <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#2C1810] text-[#E8D5B5] text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Cart • ${cartTotal.toFixed(2)}
                </span>
              </motion.button>
            )}

            {/* Wishlist Summary Button - Only shows when wishlist has items */}
            {wishlistItems.length > 0 && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => scrollToSection('product-showcase')}
                className="fixed bottom-40 right-6 z-40 bg-[#2C1810] text-[#D4AF37] p-3 rounded-full shadow-2xl border border-[#D4AF37]/30 relative group"
              >
                <HeartSolidIcon className="w-6 h-6 text-red-500" />
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishlistItems.length}
                </span>
                <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#2C1810] text-[#E8D5B5] text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Wishlist
                </span>
              </motion.button>
            )}

            {/* Back to Top Button */}
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              onClick={() => scrollToSection('home')}
              className="fixed bottom-6 right-6 z-40 bg-[#D4AF37] text-[#2C1810] p-3 rounded-full shadow-2xl group"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#2C1810] text-[#E8D5B5] text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Back to Top
              </span>
            </motion.button>
          </>
        )}
      </AnimatePresence>

      {/* Loading State for Cart Operations - Optional */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50">
        <motion.div
          className="h-full bg-[#D4AF37]"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 7, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}

export default App;