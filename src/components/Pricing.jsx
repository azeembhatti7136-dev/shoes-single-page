// components/Pricing.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  CheckIcon, 
  ShieldCheckIcon, 
  TruckIcon, 
  ArrowPathIcon,
  ShoppingBagIcon,
  XMarkIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline';
import { CheckIcon as CheckSolidIcon } from '@heroicons/react/24/solid';

const Pricing = ({ onContactClick, addToCart }) => {
  const [billingCycle, setBillingCycle] = useState('oneTime');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedColors, setSelectedColors] = useState({});
  const [quantities, setQuantities] = useState({});
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const [addedItemName, setAddedItemName] = useState('');
  const [activePlan, setActivePlan] = useState(null);
  const [showSizeAlert, setShowSizeAlert] = useState(false);
  const [alertPlanName, setAlertPlanName] = useState('');

  const plans = [
    { 
      id: 'oxford-classic-pricing',
      name: 'Oxford Classic',
      collection: 'Heritage Collection',
      price: { oneTime: 299, deposit: 150 },
      description: 'The epitome of timeless elegance',
      features: [
        'Full-grain calfskin leather',
        'Goodyear welt construction',
        'Leather sole with rubber heel',
        'Hand-burnished finish',
        'Shoe trees included',
        '2-year craftsmanship warranty'
      ],
      colors: ['Brown', 'Black', 'Burgundy'],
      colorCodes: ['#8B4513', '#2C1810', '#800020'],
      sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
      delivery: '4-6 weeks',
      popular: false,
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '👞',
      inStock: true
    },
    { 
      id: 'monk-strap-pricing',
      name: 'Monk Strap',
      collection: 'Signature Series',
      price: { oneTime: 399, deposit: 200 },
      description: 'Double buckle sophistication',
      features: [
        'Premium Italian leather',
        'Single or double buckle option',
        'Leather lining and insole',
        'Replaceable sole system',
        'Custom monogramming',
        'Lifetime welt guarantee'
      ],
      colors: ['Black', 'Tan', 'Dark Brown'],
      colorCodes: ['#2C1810', '#D2B48C', '#4A2C1A'],
      sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
      delivery: '6-8 weeks',
      popular: true,
      image: 'https://images.unsplash.com/photo-1622043178709-768624af18ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '👞',
      inStock: true
    },
    { 
      id: 'chelsea-boot-pricing',
      name: 'Chelsea Boot',
      collection: 'Heritage Collection',
      price: { oneTime: 349, deposit: 175 },
      description: 'Modern elegance meets traditional craftsmanship',
      features: [
        'Pull-up leather',
        'Elastic gussets',
        'Pull tabs',
        'Leather stacked heel',
        'Goodyear welted',
        'Water-resistant finish'
      ],
      colors: ['Tan', 'Dark Brown', 'Black'],
      colorCodes: ['#D2B48C', '#4A2C1A', '#2C1810'],
      sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
      delivery: '5-7 weeks',
      popular: false,
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '👟',
      inStock: true
    }
  ];

  // Initialize selections for each plan when component mounts
  useEffect(() => {
    const initialSizes = {};
    const initialColors = {};
    const initialQuantities = {};
    
    plans.forEach(plan => {
      initialSizes[plan.id] = null;
      initialColors[plan.id] = 0;
      initialQuantities[plan.id] = 1;
    });
    
    setSelectedSizes(initialSizes);
    setSelectedColors(initialColors);
    setQuantities(initialQuantities);
  }, []);

  const handleAddToCart = (plan) => {
    // Check if size is selected
    if (!selectedSizes[plan.id]) {
      setAlertPlanName(plan.name);
      setShowSizeAlert(true);
      setTimeout(() => setShowSizeAlert(false), 3000);
      return;
    }

    // Check if addToCart function exists
    if (typeof addToCart !== 'function') {
      console.error('addToCart function is not provided');
      alert('Cart functionality is not available');
      return;
    }

    const selectedColorIndex = selectedColors[plan.id] || 0;
    const quantity = quantities[plan.id] || 1;

    const cartItem = {
      id: `${plan.id}-${selectedSizes[plan.id]}-${selectedColorIndex}-${Date.now()}`,
      productId: plan.id,
      name: plan.name,
      price: plan.price.oneTime,
      image: plan.image,
      color: plan.colors[selectedColorIndex],
      colorCode: plan.colorCodes[selectedColorIndex],
      size: selectedSizes[plan.id],
      quantity: quantity,
      collection: plan.collection
    };

    // Call addToCart function
    addToCart(cartItem);
    
    // Show success message
    setAddedItemName(plan.name);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 3000);
  };

  const handleBuyNow = (plan) => {
    // Check if size is selected
    if (!selectedSizes[plan.id]) {
      setAlertPlanName(plan.name);
      setShowSizeAlert(true);
      setTimeout(() => setShowSizeAlert(false), 3000);
      return;
    }

    handleAddToCart(plan);
    // Open cart popup after adding
    setTimeout(() => {
      const cartIcon = document.querySelector('[data-cart-icon]');
      if (cartIcon) {
        cartIcon.click();
      }
    }, 500);
  };

  const handleSizeSelect = (planId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [planId]: size
    }));
    setActivePlan(planId);
  };

  const handleColorSelect = (planId, colorIndex) => {
    setSelectedColors(prev => ({
      ...prev,
      [planId]: colorIndex
    }));
  };

  const handleQuantityChange = (planId, newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantities(prev => ({
        ...prev,
        [planId]: newQuantity
      }));
    }
  };

  const collections = [
    {
      name: 'Heritage Collection',
      description: 'Timeless classics crafted for the discerning gentleman',
      badge: 'Best Seller',
      icon: '👞'
    },
    {
      name: 'Signature Series',
      description: 'Premium leathers and exclusive designs',
      badge: 'Luxury',
      icon: '👑'
    },
    {
      name: 'Bespoke Program',
      description: 'Fully customized shoes made to your specifications',
      badge: 'By Appointment',
      icon: '✂️'
    }
  ];

  const guarantees = [
    { icon: ShieldCheckIcon, text: '2-Year Warranty' },
    { icon: TruckIcon, text: 'Free Shipping' },
    { icon: ArrowPathIcon, text: '30-Day Returns' }
  ];

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  return (
    <motion.section
      id="pricing"
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-[#F5F0E8] to-[#E8D5B5]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Size Alert Popup */}
      <AnimatePresence>
        {showSizeAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-6 z-50 bg-red-600 border border-red-400 rounded-lg shadow-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">⚠️</span>
            </div>
            <div>
              <p className="text-white font-medium">Size Required</p>
              <p className="text-sm text-white/80">Please select a size for {alertPlanName}</p>
            </div>
            <button 
              onClick={() => setShowSizeAlert(false)}
              className="ml-4 p-1 hover:bg-white/10 rounded"
            >
              <XMarkIcon className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message Popup */}
       <AnimatePresence>
        {showAddedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-6 z-[9999] bg-[#2C1810] border border-[#D4AF37] rounded-lg shadow-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckSolidIcon className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-[#E8D5B5] font-medium">Added to Collection!</p>
              <p className="text-sm text-[#A67B5B]">{addedItemName}</p>
            </div>
            <button 
              onClick={() => setShowAddedMessage(false)}
              className="ml-4 p-1 hover:bg-[#D4AF37]/10 rounded"
            >
              <XMarkIcon className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rich Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#8B4513]/5 pointer-events-none" />

      {/* Decorative Gold Lines */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-40 h-40 border-l-2 border-t-2 border-[#D4AF37]/20 rounded-tl-3xl" />
          <div className="absolute bottom-20 right-20 w-40 h-40 border-r-2 border-b-2 border-[#D4AF37]/20 rounded-br-3xl" />
        </div>

      <div className="relative container mx-auto z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Emblem */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-2 border-[#D4AF37] rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[#D4AF37] text-3xl">✦</span>
              </div>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif mb-6"
          >
            <span className="text-[#2C1810]">Investment in </span>
            <span className="text-[#D4AF37]">Excellence</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#A67B5B] max-w-2xl mx-auto font-light"
          >
            Choose your perfect pair, crafted to last a lifetime
          </motion.p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            // Get current selections for this plan
            const selectedSize = selectedSizes[plan.id];
            const selectedColor = selectedColors[plan.id] !== undefined ? selectedColors[plan.id] : 0;
            const quantity = quantities[plan.id] !== undefined ? quantities[plan.id] : 1;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`group relative bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden ${
                  plan.popular ? 'ring-2 ring-[#D4AF37] shadow-2xl' : 'shadow-xl'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ x: 100 }}
                    animate={{ x: 0 }}
                    className="absolute top-6 right-6 bg-[#D4AF37] text-[#2C1810] px-3 py-1 rounded-full text-xs font-semibold z-10"
                  >
                    Most Popular
                  </motion.div>
                )}

                {/* Leather Texture Overlay */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" 
                  style={{
                    backgroundImage: `url(${leatherPattern})`,
                    backgroundSize: '20px 20px'
                  }}
                />

                {/* Card Header */}
                <div className="relative p-8 border-b border-[#D4AF37]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{plan.icon}</span>
                    <div>
                      <h3 className="text-2xl font-serif text-[#2C1810]">{plan.name}</h3>
                      <p className="text-sm text-[#A67B5B]">{plan.collection}</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-[#8B4513] mb-4">{plan.description}</p>
                  
                  {/* Price */}
                  <motion.div
                    key={billingCycle}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mb-2"
                  >
                    <span className="text-4xl font-serif text-[#D4AF37]">
                      ${plan.price.oneTime}
                    </span>
                    <span className="text-[#A67B5B] ml-2">one-time</span>
                  </motion.div>
                  
                  {/* Deposit Option */}
                  <p className="text-xs text-[#8B4513]">
                    or ${plan.price.deposit} deposit to reserve
                  </p>
                </div>

                {/* Features and Selection */}
                <div className="p-8">
                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {plan.features.slice(0, 4).map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start gap-3 text-sm"
                      >
                        <CheckIcon className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-[#4A2C1A]">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Size Selection */}
                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-wider text-[#8B4513] mb-2">
                      Select Size (US) <span className="text-red-500">*</span>
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {plan.sizes.slice(0, 8).map((size) => (
                        <motion.button
                          key={size}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleSizeSelect(plan.id, size)}
                          className={`py-2 border rounded-lg text-xs transition-all ${
                            selectedSize === size
                              ? 'bg-[#2C1810] border-[#D4AF37] text-[#D4AF37] font-medium'
                              : 'border-[#8B4513]/30 text-[#4A2C1A] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                          }`}
                        >
                          {size}
                        </motion.button>
                      ))}
                    </div>
                    {plan.sizes.length > 8 && (
                      <p className="text-xs text-[#A67B5B] mt-1">+{plan.sizes.length - 8} more sizes</p>
                    )}
                    {!selectedSize && activePlan === plan.id && (
                      <p className="text-xs text-red-500 mt-1">Please select a size</p>
                    )}
                  </div>

                  {/* Color Selection */}
                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-wider text-[#8B4513] mb-2">
                      Color: <span className="text-[#D4AF37]">{plan.colors[selectedColor]}</span>
                    </p>
                    <div className="flex gap-2">
                      {plan.colors.map((color, i) => (
                        <motion.button
                          key={i}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleColorSelect(plan.id, i)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            selectedColor === i
                              ? 'border-[#D4AF37] scale-110 ring-2 ring-[#D4AF37]/30'
                              : 'border-transparent hover:border-[#D4AF37]/50'
                          }`}
                          style={{ backgroundColor: plan.colorCodes[i] }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selection */}
                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-wider text-[#8B4513] mb-2">Quantity</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-[#D4AF37]/30 rounded-lg">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(plan.id, quantity - 1)}
                          className="px-3 py-1 hover:bg-[#D4AF37]/10 rounded-l-lg transition-colors"
                        >
                          <MinusIcon className="w-4 h-4 text-[#8B4513]" />
                        </motion.button>
                        <span className="px-4 py-1 border-x border-[#D4AF37]/30 text-[#2C1810] font-medium min-w-[40px] text-center">
                          {quantity}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(plan.id, quantity + 1)}
                          className="px-3 py-1 hover:bg-[#D4AF37]/10 rounded-r-lg transition-colors"
                        >
                          <PlusIcon className="w-4 h-4 text-[#8B4513]" />
                        </motion.button>
                      </div>
                      <span className="text-xs text-[#A67B5B]">
                        {quantity > 1 ? `${quantity} pairs` : '1 pair'}
                      </span>
                    </div>
                  </div>

                  {/* Delivery Time */}
                  <div className="flex items-center gap-2 text-sm text-[#A67B5B] mb-4">
                    <span className="text-[#D4AF37]">⏱️</span>
                    <span>Delivery: {plan.delivery}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {/* Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(plan)}
                      className="flex-1 bg-[#2C1810] text-[#D4AF37] py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#4A2C1A] transition-colors cursor-pointer"
                    >
                      <ShoppingBagIcon className="w-4 h-4" />
                      Add to Cart
                    </motion.button>

                    {/* Buy Now Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBuyNow(plan)}
                      className="flex-1 border-2 border-[#D4AF37] text-[#D4AF37] py-3 rounded-full font-semibold text-sm hover:bg-[#D4AF37] hover:text-[#2C1810] transition-colors cursor-pointer"
                    >
                      Buy Now
                    </motion.button>
                  </div>

                  {/* View Full Details Link */}
                  <button 
                    onClick={() => onContactClick && onContactClick()}
                    className="w-full text-center text-xs text-[#D4AF37] hover:underline mt-3 cursor-pointer"
                  >
                    View full details & customization →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {guarantees.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 bg-[#4A2C1A]/30 backdrop-blur-sm p-6 rounded-xl border border-[#D4AF37]/20"
            >
              <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                <item.icon className="w-6 h-6 text-[#fff]" />
              </div>
              <div>
                <p className="text-[#fff] font-medium">{item.text}</p>
                <p className="text-xs text-[#fff]">Terms apply</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-sm text-[#8B4513]"
        >
          ✦ All prices include custom fitting and worldwide shipping ✦
        </motion.p>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default Pricing;