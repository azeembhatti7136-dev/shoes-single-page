// components/Navbar.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Bars3Icon, 
  XMarkIcon,
  ShoppingBagIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import CartPopup from './CartPopup';      // 👈 Import CartPopup
import AccountPopup from './AccountPopup'; // 👈 Import AccountPopup

// Main Navbar Component
const Navbar = ({ 
  onContactClick, 
  cartItems = [],           
  updateQuantity,
  removeFromCart,
  clearCart,
  wishlistItems = [],       
  removeFromWishlist,
  clearWishlist,
  onNavigate 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        'home',
        
        'features',
        'product-showcase',
        'how-it-works',
        'testimonials',
        'pricing',
        'faq',
        'newsletter'
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.offsetTop - offset;
        
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    }
    
    setActiveSection(sectionId);
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const menuItems = [
    { 
      name: 'Home', 
      sectionId: 'home',
      icon: '🏠'
    },
  
    { 
      name: 'Features', 
      sectionId: 'features',
      icon: '✨'
    },
    { 
      name: 'Product Showcase', 
      sectionId: 'product-showcase',
      icon: '🛍️'
    },
    { 
      name: 'How It Works', 
      sectionId: 'how-it-works',
      icon: '🔨'
    },
    { 
      name: 'Testimonials', 
      sectionId: 'testimonials',
      icon: '⭐'
    },
    { 
      name: 'Pricing', 
      sectionId: 'pricing',
      icon: '💰'
    },
    { 
      name: 'FAQ', 
      sectionId: 'faq',
      icon: '❓'
    }
  ];

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  // Calculate total items in cart
  const totalCartItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#2C1810]/95 backdrop-blur-md py-3 shadow-2xl' 
            : 'bg-transparent py-6'
        }`}
        style={{
          backgroundImage: scrolled ? `url(${leatherPattern})` : 'none',
          backgroundSize: '40px 40px'
        }}
      >
        {/* Gold Border Bottom */}
        <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-opacity duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`} />

        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.button
              onClick={() => scrollToSection('home')}
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="w-10 h-10 border-2 border-[#D4AF37] rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[#D4AF37] text-lg">✦</span>
                  </div>
                </div>
                <div className={`transition-colors duration-300 ${
                  scrolled ? 'text-[#E8D5B5]' : 'text-white'
                }`}>
                  <span className="text-xl font-serif">Artisan</span>
                  <span className="text-xs block text-[#D4AF37]">Shoemakers</span>
                </div>
              </div>
            </motion.button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.dropdown ? (
                    <motion.button
                      whileHover={{ y: -2 }}
                      className={`px-4 py-2 text-sm font-medium transition-colors relative flex items-center gap-1 ${
                        scrolled ? 'text-[#E8D5B5] hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'
                      } ${activeSection === item.sectionId ? 'text-[#D4AF37]' : ''}`}
                    >
                      <span>{item.name}</span>
                      <motion.span
                        animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                        className="inline-block text-xs"
                      >
                        ▼
                      </motion.span>
                      
                      {activeSection === item.sectionId && (
                        <motion.div
                          layoutId="activeDesktop"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#D4AF37]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={() => scrollToSection(item.sectionId)}
                      whileHover={{ y: -2 }}
                      className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                        scrolled ? 'text-[#E8D5B5] hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'
                      } ${activeSection === item.sectionId ? 'text-[#D4AF37]' : ''}`}
                    >
                      {item.name}
                      
                      {activeSection === item.sectionId && (
                        <motion.div
                          layoutId="activeDesktop"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#D4AF37]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </motion.button>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && (
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-[#2C1810] border border-[#D4AF37]/30 rounded-xl shadow-2xl overflow-hidden backdrop-blur-md"
                          style={{
                            backgroundImage: `url(${leatherPattern})`,
                            backgroundSize: '20px 20px'
                          }}
                        >
                          {item.dropdown.map((subItem, index) => (
                            <motion.button
                              key={index}
                              onClick={() => {
                                scrollToSection(subItem.sectionId);
                                setActiveDropdown(null);
                              }}
                              whileHover={{ x: 5 }}
                              className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm text-[#E8D5B5] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors border-b border-[#D4AF37]/10 last:border-0"
                            >
                              <span className="text-lg">{subItem.icon}</span>
                              <span>{subItem.name}</span>
                              
                              {activeSection === subItem.sectionId && (
                                <span className="ml-auto text-[#D4AF37]">✓</span>
                              )}
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right Icons */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Account Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAccountOpen(true)}
                className={`p-2 rounded-full transition-colors group relative ${
                  scrolled ? 'text-[#E8D5B5] hover:text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'
                }`}
              >
                <UserIcon className="w-5 h-5" />
                
                {isLoggedIn && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#2C1810] rounded-full"></span>
                )}
                
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-[#2C1810] text-[#E8D5B5] text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {isLoggedIn ? 'My Account' : 'Sign In'}
                </span>
              </motion.button>

              {/* Cart Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 group"
                data-cart-icon="true"
              >
                <ShoppingBagIcon className={`w-5 h-5 transition-colors ${
                  scrolled ? 'text-[#E8D5B5]' : 'text-white'
                } group-hover:text-[#D4AF37]`} />
                
                {/* Cart count badge */}
                {totalCartItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] text-[#2C1810] text-xs rounded-full flex items-center justify-center font-bold"
                  >
                    {totalCartItems}
                  </motion.span>
                )}

                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-[#2C1810] text-[#E8D5B5] text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  View Cart
                </span>
              </motion.button>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onContactClick();
                  setIsOpen(false);
                }}
                className="ml-4 px-6 py-2 bg-[#D4AF37] text-[#2C1810] rounded-full text-sm font-semibold hover:bg-[#E8D5B5] transition-colors"
              >
                Book Appointment
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <XMarkIcon className={`w-6 h-6 ${scrolled ? 'text-[#E8D5B5]' : 'text-white'}`} />
              ) : (
                <Bars3Icon className={`w-6 h-6 ${scrolled ? 'text-[#E8D5B5]' : 'text-white'}`} />
              )}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="py-6 space-y-4">
                  {menuItems.map((item) => (
                    <div key={item.name}>
                      {item.dropdown ? (
                        <div>
                          <motion.button
                            onClick={() => {
                              if (activeDropdown === item.name) {
                                setActiveDropdown(null);
                              } else {
                                setActiveDropdown(item.name);
                              }
                            }}
                            className="w-full text-left flex items-center justify-between py-2 text-[#E8D5B5] hover:text-[#D4AF37] transition-colors font-medium"
                          >
                            <div className="flex items-center gap-2">
                              <span>{item.icon}</span>
                              <span>{item.name}</span>
                            </div>
                            <motion.span
                              animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                              className="text-[#D4AF37] text-xs"
                            >
                              ▼
                            </motion.span>
                          </motion.button>
                          
                          <AnimatePresence>
                            {activeDropdown === item.name && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="pl-8 mt-2 space-y-2 border-l-2 border-[#D4AF37]/30 overflow-hidden"
                              >
                                {item.dropdown.map((subItem, index) => (
                                  <motion.button
                                    key={index}
                                    onClick={() => scrollToSection(subItem.sectionId)}
                                    whileHover={{ x: 5 }}
                                    className="w-full text-left flex items-center gap-2 py-2 text-sm text-[#C4A77D] hover:text-[#D4AF37] transition-colors"
                                  >
                                    <span>{subItem.icon}</span>
                                    <span>{subItem.name}</span>
                                    {activeSection === subItem.sectionId && (
                                      <span className="ml-auto text-[#D4AF37] text-xs">✓</span>
                                    )}
                                  </motion.button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <motion.button
                          onClick={() => scrollToSection(item.sectionId)}
                          whileHover={{ x: 5 }}
                          className={`w-full text-left flex items-center gap-2 py-2 transition-colors font-medium ${
                            activeSection === item.sectionId 
                              ? 'text-[#D4AF37]' 
                              : 'text-[#E8D5B5] hover:text-[#D4AF37]'
                          }`}
                        >
                          <span>{item.icon}</span>
                          <span>{item.name}</span>
                          {activeSection === item.sectionId && (
                            <span className="ml-auto text-[#D4AF37]">✓</span>
                          )}
                        </motion.button>
                      )}
                    </div>
                  ))}

                  {/* Mobile Icons */}
                  <div className="flex items-center justify-around pt-4 border-t border-[#D4AF37]/30">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => {
                        setIsAccountOpen(true);
                        setIsOpen(false);
                      }}
                      className="p-2 relative"
                    >
                      <UserIcon className="w-5 h-5 text-[#E8D5B5]" />
                      {isLoggedIn && (
                        <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full"></span>
                      )}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => {
                        setIsCartOpen(true);
                        setIsOpen(false);
                      }}
                      className="relative p-2"
                    >
                      <ShoppingBagIcon className="w-5 h-5 text-[#E8D5B5]" />
                      {totalCartItems > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-[#2C1810] text-xs rounded-full flex items-center justify-center">
                          {totalCartItems}
                        </span>
                      )}
                    </motion.button>
                  </div>

                  {/* Mobile CTA */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      onContactClick();
                      setIsOpen(false);
                    }}
                    className="w-full py-3 bg-[#D4AF37] text-[#2C1810] rounded-full font-semibold hover:bg-[#E8D5B5] transition-colors"
                  >
                    Book Appointment
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Cart Popup */}
      <CartPopup 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      {/* Account Popup */}
      <AccountPopup 
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onLogout={handleLogout}
        wishlistItems={wishlistItems}
      />
    </>
  );
};

export default Navbar;