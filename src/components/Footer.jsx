import { motion } from 'framer-motion';
import { useState } from 'react';

const Footer = ({ onContactClick, onNavigate, cartCount, wishlistCount }) => {
  const [email, setEmail] = useState('');

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  const footerSections = [
    {
      title: 'Collections',
      links: [
        { name: 'Oxford Classics', sectionId: 'product-showcase' },
        { name: 'Monk Straps', sectionId: 'product-showcase' },
        { name: 'Chelsea Boots', sectionId: 'product-showcase' },
        { name: 'Loafers', sectionId: 'product-showcase' },
        { name: 'Bespoke Program', sectionId: 'pricing' }
      ]
    },
    {
      title: 'Information',
      links: [
        { name: 'Our Heritage', sectionId: 'features' },
        { name: 'Craftsmanship', sectionId: 'how-it-works' },
        { name: 'Size Guide', sectionId: 'faq' },
        { name: 'Shoe Care', sectionId: 'newsletter' },
        { name: 'Store Locator', sectionId: 'contact' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Contact Us', action: 'contact' },
        { name: 'FAQs', sectionId: 'faq' },
        { name: 'Shipping & Returns', sectionId: 'faq' },
        { name: 'Warranty', sectionId: 'faq' },
        { name: 'Book an Appointment', action: 'contact' }
      ]
    }
  ];

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: 'https://facebook.com', color: 'hover:text-[#1877F2]' },
    { icon: '📷', name: 'Instagram', url: 'https://instagram.com', color: 'hover:text-[#E4405F]' },
    { icon: '🐦', name: 'Twitter', url: 'https://twitter.com', color: 'hover:text-[#1DA1F2]' },
    { icon: '👔', name: 'LinkedIn', url: 'https://linkedin.com', color: 'hover:text-[#0A66C2]' },
    { icon: '📌', name: 'Pinterest', url: 'https://pinterest.com', color: 'hover:text-[#BD081C]' }
  ];

  const paymentMethods = [
    { icon: '💳', name: 'Visa' },
    { icon: '💳', name: 'Mastercard' },
    { icon: '💳', name: 'Amex' },
    { icon: '📱', name: 'Apple Pay' },
    { icon: '🅿️', name: 'PayPal' }
  ];

  const handleNavigation = (sectionId) => {
    if (onNavigate) {
      onNavigate(sectionId);
    }
  };

  const handleLinkClick = (link) => {
    if (link.action === 'contact' && onContactClick) {
      onContactClick();
    } else if (link.sectionId) {
      handleNavigation(link.sectionId);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Handle newsletter subscription
      console.log('Subscribed email:', email);
      alert(`Thank you for subscribing with ${email}!`);
      setEmail('');
      
      // Navigate to newsletter section to show success message
      handleNavigation('newsletter');
    }
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative bg-[#1A0F0A] text-[#E8D5B5] pt-20 pb-8 px-6 overflow-hidden"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Rich Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810] to-[#1A0F0A]" />

      {/* Decorative Gold Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-[#D4AF37]/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Gold Border Top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="relative container mx-auto">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            {/* Logo with click to home */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mb-6 cursor-pointer"
              onClick={() => handleNavigation('home')}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-2 border-[#D4AF37] rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[#D4AF37] text-xl">✦</span>
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-[#D4AF37]">Artisan</h2>
                  <p className="text-xs text-[#C4A77D]">Shoemakers Since 1963</p>
                </div>
              </div>
            </motion.div>

            <p className="text-[#A67B5B] mb-6 leading-relaxed">
              Handcrafting exceptional footwear in Florence, Italy, 
              combining traditional techniques with timeless elegance.
            </p>

            {/* Address with click to contact */}
            <div className="space-y-2 text-sm text-[#A67B5B]">
              <motion.p 
                whileHover={{ x: 5, color: '#D4AF37' }}
                className="cursor-pointer"
                onClick={onContactClick}
              >
                ✦ Via dei Calzolai 45
              </motion.p>
              <motion.p 
                whileHover={{ x: 5, color: '#D4AF37' }}
                className="cursor-pointer"
                onClick={onContactClick}
              >
                ✦ Florence, 50122, Italy
              </motion.p>
              <motion.p 
                whileHover={{ x: 5, color: '#D4AF37' }}
                className="cursor-pointer"
                onClick={onContactClick}
              >
                ✦ +39 055 123 4567
              </motion.p>
              <motion.p 
                whileHover={{ x: 5, color: '#D4AF37' }}
                className="cursor-pointer"
                onClick={onContactClick}
              >
                ✦ concierge@artisanshoes.com
              </motion.p>
            </div>

            {/* Certifications */}
            <div className="mt-6 flex gap-3">
              <motion.span 
                whileHover={{ scale: 1.05, backgroundColor: '#D4AF37', color: '#2C1810' }}
                className="text-xs px-3 py-1 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] cursor-default transition-colors"
              >
                Goodyear Welt
              </motion.span>
              <motion.span 
                whileHover={{ scale: 1.05, backgroundColor: '#D4AF37', color: '#2C1810' }}
                className="text-xs px-3 py-1 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] cursor-default transition-colors"
              >
                Italian Leather
              </motion.span>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 flex gap-4 text-xs">
              <div className="text-center">
                <span className="block text-[#D4AF37] text-lg font-bold">{cartCount}</span>
                <span className="text-[#A67B5B]">Cart Items</span>
              </div>
              <div className="text-center">
                <span className="block text-[#D4AF37] text-lg font-bold">{wishlistCount}</span>
                <span className="text-[#A67B5B]">Wishlist</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-serif text-[#D4AF37] mb-6 relative inline-block">
                {section.title}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="absolute bottom-0 left-0 h-px bg-[#D4AF37]"
                />
              </h3>
              
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <button
                      onClick={() => handleLinkClick(link)}
                      className="text-[#A67B5B] hover:text-[#D4AF37] transition-colors flex items-center gap-2 group w-full text-left"
                    >
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="text-[#D4AF37] text-xs"
                      >
                        ✦
                      </motion.span>
                      {link.name}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        

        {/* Bottom Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="pt-8 border-t border-[#D4AF37]/20"
        >
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {/* Copyright */}
            <div className="text-sm text-[#A67B5B] order-2 md:order-1 text-center md:text-left">
              © 2024 Artisan Shoemakers. All rights reserved.
              <br />
              <span className="text-xs">Handcrafted with pride in Italy 🇮🇹</span>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4 order-1 md:order-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className={`text-2xl text-[#C4A77D] ${social.color} transition-colors`}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="flex justify-center md:justify-end gap-3 order-3">
              {paymentMethods.map((method, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="text-xl text-[#A67B5B] hover:text-[#D4AF37] transition-colors cursor-default"
                  title={method.name}
                >
                  {method.icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 mt-6 text-xs text-[#A67B5B]">
            <button onClick={() => handleNavigation('faq')} className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </button>
            <span className="text-[#D4AF37]">✦</span>
            <button onClick={() => handleNavigation('faq')} className="hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </button>
            <span className="text-[#D4AF37]">✦</span>
            <button onClick={() => handleNavigation('faq')} className="hover:text-[#D4AF37] transition-colors">
              Cookie Policy
            </button>
            <span className="text-[#D4AF37]">✦</span>
            <button onClick={() => handleNavigation('faq')} className="hover:text-[#D4AF37] transition-colors">
              Accessibility
            </button>
            <span className="text-[#D4AF37]">✦</span>
            <button onClick={() => handleNavigation('home')} className="hover:text-[#D4AF37] transition-colors">
              Sitemap
            </button>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs">
            <button onClick={() => handleNavigation('home')} className="text-[#A67B5B] hover:text-[#D4AF37]">
              Home
            </button>
            <span className="text-[#D4AF37]">•</span>
            <button onClick={() => handleNavigation('features')} className="text-[#A67B5B] hover:text-[#D4AF37]">
              Features
            </button>
            <span className="text-[#D4AF37]">•</span>
            <button onClick={() => handleNavigation('product-showcase')} className="text-[#A67B5B] hover:text-[#D4AF37]">
              Shop
            </button>
            <span className="text-[#D4AF37]">•</span>
            <button onClick={() => handleNavigation('pricing')} className="text-[#A67B5B] hover:text-[#D4AF37]">
              Pricing
            </button>
            <span className="text-[#D4AF37]">•</span>
            <button onClick={onContactClick} className="text-[#A67B5B] hover:text-[#D4AF37]">
              Contact
            </button>
          </div>

          {/* Craftsmanship Stamp */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-8"
          >
            <span className="text-xs text-[#D4AF37] font-serif tracking-widest">
              ✦ HANDCRAFTED WITH TRADITION • QUALITY • PASSION ✦
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.footer>
  );
};

export default Footer;