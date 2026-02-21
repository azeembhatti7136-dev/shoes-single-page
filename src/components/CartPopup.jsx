// components/CartPopup.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  ShoppingBagIcon,
  XMarkIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
  CreditCardIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import { ShieldCheckIcon as ShieldCheckSolid } from '@heroicons/react/24/solid';

const CartPopup = ({ isOpen, onClose, cartItems, updateQuantity, removeFromCart }) => {
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";
  
  // States
  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, checkout, payment, confirmation
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  
  // Checkout form state
  const [checkoutData, setCheckoutData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    phone: '',
    shippingMethod: 'standard',
    paymentMethod: 'card',
    saveInfo: false,
    sameAsBilling: true
  });

  // Payment form state
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    saveCard: false
  });

  // Form validation errors
  const [errors, setErrors] = useState({});
  const [paymentErrors, setPaymentErrors] = useState({});

  // Load saved data from localStorage
  useEffect(() => {
    if (isOpen) {
      const savedCheckout = localStorage.getItem('checkoutData');
      if (savedCheckout) {
        setCheckoutData(JSON.parse(savedCheckout));
      }
      
      const savedPayment = localStorage.getItem('paymentData');
      if (savedPayment) {
        setPaymentData(JSON.parse(savedPayment));
      }
    }
  }, [isOpen]);

  // Reset step when cart closes
  useEffect(() => {
    if (!isOpen) {
      setCheckoutStep('cart');
      setOrderPlaced(false);
      setCouponApplied(false);
      setCouponCode('');
      setCouponDiscount(0);
      setErrors({});
      setPaymentErrors({});
    }
  }, [isOpen]);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCosts = {
    standard: 25,
    express: 45,
    nextDay: 75
  };
  
  const shipping = checkoutData.shippingMethod ? shippingCosts[checkoutData.shippingMethod] : 25;
  const discount = couponApplied ? subtotal * 0.1 : couponDiscount; // 10% discount for demo
  const tax = (subtotal - discount) * 0.08; // 8% tax
  const total = subtotal - discount + shipping + tax;

  // Validate checkout form
  const validateCheckoutForm = () => {
    const newErrors = {};
    
    if (!checkoutData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(checkoutData.email)) newErrors.email = 'Email is invalid';
    
    if (!checkoutData.firstName) newErrors.firstName = 'First name is required';
    if (!checkoutData.lastName) newErrors.lastName = 'Last name is required';
    if (!checkoutData.address) newErrors.address = 'Address is required';
    if (!checkoutData.city) newErrors.city = 'City is required';
    if (!checkoutData.state) newErrors.state = 'State is required';
    if (!checkoutData.zipCode) newErrors.zipCode = 'ZIP code is required';
    if (!checkoutData.phone) newErrors.phone = 'Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate payment form
  const validatePaymentForm = () => {
    const newErrors = {};
    
    if (!paymentData.cardNumber) newErrors.cardNumber = 'Card number is required';
    else if (paymentData.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    
    if (!paymentData.cardName) newErrors.cardName = 'Name on card is required';
    
    if (!paymentData.expiry) newErrors.expiry = 'Expiry date is required';
    else if (!/^\d{2}\/\d{2}$/.test(paymentData.expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    }
    
    if (!paymentData.cvv) newErrors.cvv = 'CVV is required';
    else if (paymentData.cvv.length < 3) newErrors.cvv = 'CVV must be 3-4 digits';
    
    setPaymentErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle coupon application
  const handleApplyCoupon = () => {
    const validCoupons = {
      'WELCOME10': 0.1,
      'SAVE20': 0.2,
      'FREESHIP': 0
    };

    if (validCoupons[couponCode.toUpperCase()]) {
      setCouponApplied(true);
      setCouponError('');
      if (couponCode.toUpperCase() === 'FREESHIP') {
        setCouponDiscount(shipping);
      } else {
        setCouponDiscount(subtotal * validCoupons[couponCode.toUpperCase()]);
      }
    } else {
      setCouponError('Invalid coupon code');
      setCouponApplied(false);
      setCouponDiscount(0);
    }
  };

  // Handle remove coupon
  const handleRemoveCoupon = () => {
    setCouponApplied(false);
    setCouponCode('');
    setCouponDiscount(0);
    setCouponError('');
  };

  // Handle proceed to checkout
  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep('checkout');
  };

  // Handle proceed to payment
  const handleProceedToPayment = () => {
    if (validateCheckoutForm()) {
      // Save checkout data
      localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
      setCheckoutStep('payment');
      window.scrollTo(0, 0);
    }
  };

  // Handle back to cart
  const handleBackToCart = () => {
    setCheckoutStep('cart');
    setErrors({});
  };

  // Handle back to checkout
  const handleBackToCheckout = () => {
    setCheckoutStep('checkout');
    setPaymentErrors({});
  };

  // Handle place order
  const handlePlaceOrder = async () => {
    if (!validatePaymentForm()) return;

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      // Generate order number
      const newOrderNumber = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setOrderNumber(newOrderNumber);
      
      // Save payment data if requested
      if (paymentData.saveCard) {
        localStorage.setItem('paymentData', JSON.stringify(paymentData));
      }

      // Clear cart (you would call your clearCart function here)
      // clearCart();

      setIsProcessing(false);
      setOrderPlaced(true);
      setCheckoutStep('confirmation');

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push({
        orderNumber: newOrderNumber,
        date: new Date().toISOString(),
        items: cartItems,
        subtotal,
        shipping,
        tax,
        total,
        shippingAddress: checkoutData,
        paymentMethod: paymentData.cardNumber ? `**** **** **** ${paymentData.cardNumber.slice(-4)}` : 'Card'
      });
      localStorage.setItem('orders', JSON.stringify(orders));
    }, 2000);
  };

  // Format card number
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  // Format expiry date
  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  // Render Cart View
  const renderCart = () => (
    <>
      {/* Cart Items */}
      <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 300px)' }}>
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <ShoppingBagIcon className="w-20 h-20 text-[#D4AF37]/30 mx-auto mb-4" />
            <p className="text-[#8B4513] mb-2">Your collection is empty</p>
            <p className="text-sm text-[#A67B5B]">Add some masterpieces to your collection</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="mt-6 px-6 py-3 bg-[#2C1810] text-[#D4AF37] rounded-full font-semibold hover:bg-[#4A2C1A] transition-colors"
            >
              Continue Shopping
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 p-4 bg-white/50 rounded-xl border border-[#D4AF37]/20"
              >
                {/* Product Image */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#2C1810] flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-[#2C1810] font-medium">{item.name}</h3>
                      <p className="text-sm text-[#8B4513]">{item.color} • Size {item.size}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#A67B5B] hover:text-red-500 transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price and Quantity */}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#D4AF37] font-serif">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-6 h-6 rounded-full border border-[#D4AF37]/30 flex items-center justify-center hover:border-[#D4AF37]"
                      >
                        <MinusIcon className="w-3 h-3 text-[#8B4513]" />
                      </motion.button>
                      
                      <span className="w-8 text-center text-sm text-[#2C1810]">
                        {item.quantity}
                      </span>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full border border-[#D4AF37]/30 flex items-center justify-center hover:border-[#D4AF37]"
                      >
                        <PlusIcon className="w-3 h-3 text-[#8B4513]" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Footer with Summary */}
      {cartItems.length > 0 && (
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#D4AF37]/30 p-6"
        >
          {/* Coupon Code */}
          <div className="mb-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 px-3 py-2 bg-white/50 border border-[#D4AF37]/30 rounded-lg text-sm focus:outline-none focus:border-[#D4AF37]"
              />
              {couponApplied ? (
                <button
                  onClick={handleRemoveCoupon}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600"
                >
                  Remove
                </button>
              ) : (
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-[#2C1810] text-[#D4AF37] rounded-lg text-sm hover:bg-[#4A2C1A]"
                >
                  Apply
                </button>
              )}
            </div>
            {couponError && (
              <p className="text-xs text-red-500 mt-1">{couponError}</p>
            )}
            {couponApplied && (
              <p className="text-xs text-green-600 mt-1">Coupon applied successfully!</p>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-[#8B4513]">Subtotal</span>
              <span className="text-[#2C1810]">${subtotal.toFixed(2)}</span>
            </div>
            
            {couponApplied && couponDiscount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#8B4513]">Discount</span>
                <span className="text-green-600">-${couponDiscount.toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between text-sm">
              <span className="text-[#8B4513]">Shipping</span>
              <span className="text-[#2C1810]">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-[#8B4513]">Estimated Tax</span>
              <span className="text-[#2C1810]">${tax.toFixed(2)}</span>
            </div>
            
            {shipping === 0 && (
              <div className="text-xs text-[#D4AF37]">✨ Free shipping applied</div>
            )}
            
            <div className="border-t border-[#D4AF37]/20 my-2 pt-2">
              <div className="flex justify-between">
                <span className="text-[#2C1810] font-medium">Total</span>
                <span className="text-xl font-serif text-[#D4AF37]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleProceedToCheckout}
              className="w-full bg-[#2C1810] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#4A2C1A] transition-colors"
            >
              Proceed to Checkout
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full border border-[#D4AF37] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#D4AF37]/10 transition-colors"
            >
              Continue Shopping
            </motion.button>
          </div>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-[#8B4513]">
            <ShieldCheckIcon className="w-4 h-4" />
            <span>Secure checkout • 100% protected</span>
          </div>
        </motion.div>
      )}
    </>
  );

  // Render Checkout Form
  const renderCheckout = () => (
    <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
      <button
        onClick={handleBackToCart}
        className="flex items-center gap-2 text-[#D4AF37] hover:underline mb-4"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Back to Cart
      </button>

      <h3 className="text-xl font-serif text-[#2C1810] mb-6">Shipping Information</h3>

      <form onSubmit={(e) => { e.preventDefault(); handleProceedToPayment(); }} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm text-[#8B4513] mb-1">Email Address</label>
          <div className="relative">
            <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
            <input
              type="email"
              value={checkoutData.email}
              onChange={(e) => setCheckoutData({ ...checkoutData, email: e.target.value })}
              className={`w-full pl-10 pr-4 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.email ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="your@email.com"
            />
          </div>
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* Name */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">First Name</label>
            <input
              type="text"
              value={checkoutData.firstName}
              onChange={(e) => setCheckoutData({ ...checkoutData, firstName: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.firstName ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="John"
            />
            {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
          </div>
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">Last Name</label>
            <input
              type="text"
              value={checkoutData.lastName}
              onChange={(e) => setCheckoutData({ ...checkoutData, lastName: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.lastName ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="Doe"
            />
            {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm text-[#8B4513] mb-1">Street Address</label>
          <div className="relative">
            <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
            <input
              type="text"
              value={checkoutData.address}
              onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
              className={`w-full pl-10 pr-4 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.address ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="123 Main St"
            />
          </div>
          {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
        </div>

        <div>
          <input
            type="text"
            value={checkoutData.apartment}
            onChange={(e) => setCheckoutData({ ...checkoutData, apartment: e.target.value })}
            className="w-full px-3 py-2 bg-white/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37]"
            placeholder="Apartment, suite, etc. (optional)"
          />
        </div>

        {/* City, State, ZIP */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">City</label>
            <input
              type="text"
              value={checkoutData.city}
              onChange={(e) => setCheckoutData({ ...checkoutData, city: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.city ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="New York"
            />
            {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
          </div>
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">State</label>
            <input
              type="text"
              value={checkoutData.state}
              onChange={(e) => setCheckoutData({ ...checkoutData, state: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.state ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="NY"
            />
            {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">ZIP Code</label>
            <input
              type="text"
              value={checkoutData.zipCode}
              onChange={(e) => setCheckoutData({ ...checkoutData, zipCode: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.zipCode ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="10001"
            />
            {errors.zipCode && <p className="text-xs text-red-500 mt-1">{errors.zipCode}</p>}
          </div>
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">Country</label>
            <select
              value={checkoutData.country}
              onChange={(e) => setCheckoutData({ ...checkoutData, country: e.target.value })}
              className="w-full px-3 py-2 bg-white/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="USA">United States</option>
              <option value="CAN">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AUS">Australia</option>
            </select>
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm text-[#8B4513] mb-1">Phone Number</label>
          <div className="relative">
            <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
            <input
              type="tel"
              value={checkoutData.phone}
              onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
              className={`w-full pl-10 pr-4 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                errors.phone ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="+1 (234) 567-8900"
            />
          </div>
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
        </div>

        {/* Shipping Method */}
        <div className="border-t border-[#D4AF37]/20 pt-4">
          <h4 className="text-[#2C1810] font-medium mb-3 flex items-center gap-2">
            <TruckIcon className="w-5 h-5 text-[#D4AF37]" />
            Shipping Method
          </h4>
          
          <div className="space-y-2">
            <label className="flex items-center justify-between p-3 bg-white/50 border border-[#D4AF37]/20 rounded-lg cursor-pointer hover:border-[#D4AF37]">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value="standard"
                  checked={checkoutData.shippingMethod === 'standard'}
                  onChange={(e) => setCheckoutData({ ...checkoutData, shippingMethod: e.target.value })}
                  className="text-[#D4AF37]"
                />
                <div>
                  <span className="text-[#2C1810] font-medium">Standard Shipping</span>
                  <p className="text-xs text-[#8B4513]">5-7 business days</p>
                </div>
              </div>
              <span className="text-[#D4AF37]">$25.00</span>
            </label>

            <label className="flex items-center justify-between p-3 bg-white/50 border border-[#D4AF37]/20 rounded-lg cursor-pointer hover:border-[#D4AF37]">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value="express"
                  checked={checkoutData.shippingMethod === 'express'}
                  onChange={(e) => setCheckoutData({ ...checkoutData, shippingMethod: e.target.value })}
                  className="text-[#D4AF37]"
                />
                <div>
                  <span className="text-[#2C1810] font-medium">Express Shipping</span>
                  <p className="text-xs text-[#8B4513]">2-3 business days</p>
                </div>
              </div>
              <span className="text-[#D4AF37]">$45.00</span>
            </label>

            <label className="flex items-center justify-between p-3 bg-white/50 border border-[#D4AF37]/20 rounded-lg cursor-pointer hover:border-[#D4AF37]">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value="nextDay"
                  checked={checkoutData.shippingMethod === 'nextDay'}
                  onChange={(e) => setCheckoutData({ ...checkoutData, shippingMethod: e.target.value })}
                  className="text-[#D4AF37]"
                />
                <div>
                  <span className="text-[#2C1810] font-medium">Next Day Delivery</span>
                  <p className="text-xs text-[#8B4513]">Next business day</p>
                </div>
              </div>
              <span className="text-[#D4AF37]">$75.00</span>
            </label>
          </div>
        </div>

        {/* Save Info Checkbox */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={checkoutData.saveInfo}
            onChange={(e) => setCheckoutData({ ...checkoutData, saveInfo: e.target.checked })}
            className="rounded border-[#D4AF37]/30 text-[#D4AF37]"
          />
          <span className="text-sm text-[#8B4513]">Save this information for next time</span>
        </label>

        {/* Order Summary */}
        <div className="bg-[#2C1810]/5 rounded-lg p-4 mt-4">
          <h4 className="text-[#2C1810] font-medium mb-3">Order Summary</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#8B4513]">Subtotal</span>
              <span className="text-[#2C1810]">${subtotal.toFixed(2)}</span>
            </div>
            {couponApplied && couponDiscount > 0 && (
              <div className="flex justify-between">
                <span className="text-[#8B4513]">Discount</span>
                <span className="text-green-600">-${couponDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#8B4513]">Shipping</span>
              <span className="text-[#2C1810]">${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B4513]">Tax</span>
              <span className="text-[#2C1810]">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-[#D4AF37]/20 pt-2 mt-2">
              <div className="flex justify-between font-medium">
                <span className="text-[#2C1810]">Total</span>
                <span className="text-[#D4AF37]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#2C1810] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#4A2C1A] transition-colors mt-6"
        >
          Continue to Payment
        </motion.button>
      </form>
    </div>
  );

  // Render Payment Form
  const renderPayment = () => (
    <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
      <button
        onClick={handleBackToCheckout}
        className="flex items-center gap-2 text-[#D4AF37] hover:underline mb-4"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Back to Shipping
      </button>

      <h3 className="text-xl font-serif text-[#2C1810] mb-6">Payment Method</h3>

      {/* Payment Method Selection */}
      <div className="mb-6">
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'card' })}
            className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 transition-colors ${
              checkoutData.paymentMethod === 'card'
                ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                : 'border-[#D4AF37]/30 hover:border-[#D4AF37]'
            }`}
          >
            <CreditCardIcon className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-[#2C1810]">Credit Card</span>
          </button>
          
          <button
            onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'paypal' })}
            className={`flex-1 p-3 border rounded-lg flex items-center justify-center gap-2 transition-colors ${
              checkoutData.paymentMethod === 'paypal'
                ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                : 'border-[#D4AF37]/30 hover:border-[#D4AF37]'
            }`}
          >
            <span className="text-[#D4AF37] font-bold">P</span>
            <span className="text-[#2C1810]">PayPal</span>
          </button>
        </div>
      </div>

      {checkoutData.paymentMethod === 'card' ? (
        <form onSubmit={(e) => { e.preventDefault(); handlePlaceOrder(); }} className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">Card Number</label>
            <div className="relative">
              <CreditCardIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
              <input
                type="text"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData({ 
                  ...paymentData, 
                  cardNumber: formatCardNumber(e.target.value)
                })}
                maxLength="19"
                className={`w-full pl-10 pr-4 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                  paymentErrors.cardNumber ? 'border-red-500' : 'border-[#D4AF37]/30'
                }`}
                placeholder="1234 5678 9012 3456"
              />
            </div>
            {paymentErrors.cardNumber && <p className="text-xs text-red-500 mt-1">{paymentErrors.cardNumber}</p>}
          </div>

          {/* Name on Card */}
          <div>
            <label className="block text-sm text-[#8B4513] mb-1">Name on Card</label>
            <input
              type="text"
              value={paymentData.cardName}
              onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
              className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                paymentErrors.cardName ? 'border-red-500' : 'border-[#D4AF37]/30'
              }`}
              placeholder="JOHN DOE"
            />
            {paymentErrors.cardName && <p className="text-xs text-red-500 mt-1">{paymentErrors.cardName}</p>}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-[#8B4513] mb-1">Expiry Date</label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                <input
                  type="text"
                  value={paymentData.expiry}
                  onChange={(e) => setPaymentData({ 
                    ...paymentData, 
                    expiry: formatExpiry(e.target.value)
                  })}
                  maxLength="5"
                  className={`w-full pl-10 pr-4 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                    paymentErrors.expiry ? 'border-red-500' : 'border-[#D4AF37]/30'
                  }`}
                  placeholder="MM/YY"
                />
              </div>
              {paymentErrors.expiry && <p className="text-xs text-red-500 mt-1">{paymentErrors.expiry}</p>}
            </div>
            
            <div>
              <label className="block text-sm text-[#8B4513] mb-1">CVV</label>
              <input
                type="password"
                value={paymentData.cvv}
                onChange={(e) => setPaymentData({ 
                  ...paymentData, 
                  cvv: e.target.value.replace(/\D/g, '').slice(0, 4)
                })}
                maxLength="4"
                className={`w-full px-3 py-2 bg-white/50 border rounded-lg focus:outline-none focus:border-[#D4AF37] ${
                  paymentErrors.cvv ? 'border-red-500' : 'border-[#D4AF37]/30'
                }`}
                placeholder="123"
              />
              {paymentErrors.cvv && <p className="text-xs text-red-500 mt-1">{paymentErrors.cvv}</p>}
            </div>
          </div>

          {/* Save Card Checkbox */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={paymentData.saveCard}
              onChange={(e) => setPaymentData({ ...paymentData, saveCard: e.target.checked })}
              className="rounded border-[#D4AF37]/30 text-[#D4AF37]"
            />
            <span className="text-sm text-[#8B4513]">Save card for future purchases</span>
          </label>

          {/* Billing Address */}
          <div className="border-t border-[#D4AF37]/20 pt-4">
            <h4 className="text-[#2C1810] font-medium mb-3">Billing Address</h4>
            <label className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                checked={checkoutData.sameAsBilling}
                onChange={(e) => setCheckoutData({ ...checkoutData, sameAsBilling: e.target.checked })}
                className="rounded border-[#D4AF37]/30 text-[#D4AF37]"
              />
              <span className="text-sm text-[#8B4513]">Same as shipping address</span>
            </label>

            {!checkoutData.sameAsBilling && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Billing Address"
                  className="w-full px-3 py-2 bg-white/50 border border-[#D4AF37]/30 rounded-lg"
                />
                {/* Add more billing address fields as needed */}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-[#2C1810]/5 rounded-lg p-4 mt-4">
            <h4 className="text-[#2C1810] font-medium mb-3">Order Total</h4>
            <div className="flex justify-between items-center">
              <span className="text-[#2C1810]">Amount to be charged:</span>
              <span className="text-xl font-serif text-[#D4AF37]">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Place Order Button */}
          <motion.button
            type="submit"
            disabled={isProcessing}
            whileHover={{ scale: isProcessing ? 1 : 1.02 }}
            whileTap={{ scale: isProcessing ? 1 : 0.98 }}
            className={`w-full py-3 rounded-full font-semibold transition-colors ${
              isProcessing
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-[#2C1810] text-[#D4AF37] hover:bg-[#4A2C1A]'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              `Place Order • $${total.toFixed(2)}`
            )}
          </motion.button>

          {/* Security Note */}
          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-[#8B4513]">
            <ShieldCheckSolid className="w-4 h-4 text-green-600" />
            <span>Your payment information is encrypted and secure</span>
          </div>
        </form>
      ) : (
        // PayPal Payment
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-[#2C1810] rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl text-[#D4AF37]">P</span>
          </div>
          <h4 className="text-[#2C1810] font-medium mb-2">Pay with PayPal</h4>
          <p className="text-sm text-[#8B4513] mb-6">You'll be redirected to PayPal to complete your purchase</p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePlaceOrder}
            className="w-full bg-[#0070ba] text-white py-3 rounded-full font-semibold hover:bg-[#005ea6] transition-colors"
          >
            Continue to PayPal
          </motion.button>
        </div>
      )}
    </div>
  );

  // Render Order Confirmation
  const renderConfirmation = () => (
    <div className="p-6 overflow-y-auto text-center" style={{ maxHeight: 'calc(100vh - 180px)' }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 10 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircleIcon className="w-12 h-12 text-green-600" />
      </motion.div>

      <h3 className="text-2xl font-serif text-[#2C1810] mb-2">Order Placed Successfully!</h3>
      <p className="text-[#8B4513] mb-4">Thank you for your purchase</p>

      <div className="bg-[#2C1810]/5 rounded-lg p-6 mb-6">
        <p className="text-sm text-[#8B4513] mb-2">Order Number</p>
        <p className="text-xl font-mono text-[#D4AF37] mb-4">{orderNumber}</p>
        
        <div className="border-t border-[#D4AF37]/20 pt-4">
          <p className="text-sm text-[#8B4513] mb-2">We've sent a confirmation email to:</p>
          <p className="text-[#2C1810] font-medium">{checkoutData.email}</p>
        </div>
      </div>

      <div className="space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setCheckoutStep('cart');
            setOrderPlaced(false);
            onClose();
          }}
          className="w-full bg-[#2C1810] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#4A2C1A] transition-colors"
        >
          Continue Shopping
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            // View order details
            onClose();
          }}
          className="w-full border border-[#D4AF37] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#D4AF37]/10 transition-colors"
        >
          View Order Details
        </motion.button>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F5F0E8] z-50 shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url(${leatherPattern})`,
              backgroundSize: '40px 40px'
            }}
          >
            {/* Header */}
            <div className="relative bg-[#2C1810] p-6 border-b border-[#D4AF37]/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <ShoppingBagIcon className="w-6 h-6 text-[#D4AF37]" />
                    {checkoutStep === 'cart' && (
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4AF37] text-[#2C1810] text-xs rounded-full flex items-center justify-center font-bold">
                        {cartItems.length}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-serif text-[#E8D5B5]">
                    {checkoutStep === 'cart' && 'Your Collection'}
                    {checkoutStep === 'checkout' && 'Checkout'}
                    {checkoutStep === 'payment' && 'Payment'}
                    {checkoutStep === 'confirmation' && 'Order Confirmed'}
                  </h2>
                </div>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-[#D4AF37]/10 rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-[#D4AF37]" />
                </motion.button>
              </div>
              
              {/* Progress Indicator */}
              {checkoutStep !== 'cart' && checkoutStep !== 'confirmation' && (
                <div className="flex items-center justify-between mt-4">
                  {['checkout', 'payment'].map((step, index) => (
                    <div key={step} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        checkoutStep === step || (checkoutStep === 'payment' && step === 'checkout')
                          ? 'bg-[#D4AF37] text-[#2C1810]'
                          : 'bg-[#D4AF37]/20 text-[#E8D5B5]'
                      }`}>
                        {index + 1}
                      </div>
                      {index === 0 && (
                        <div className={`w-12 h-0.5 mx-2 ${
                          checkoutStep === 'payment' ? 'bg-[#D4AF37]' : 'bg-[#D4AF37]/20'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              {/* Gold Border */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            </div>

            {/* Dynamic Content */}
            {checkoutStep === 'cart' && renderCart()}
            {checkoutStep === 'checkout' && renderCheckout()}
            {checkoutStep === 'payment' && renderPayment()}
            {checkoutStep === 'confirmation' && renderConfirmation()}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartPopup;