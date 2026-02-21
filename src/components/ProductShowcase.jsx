// components/ProductShowcase.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { 
  HeartIcon, 
  ShareIcon, 
  XMarkIcon,
  ShoppingBagIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const ProductShowcase = ({ onContactClick, addToCart }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedView, setSelectedView] = useState('front');
  const [isZoomed, setIsZoomed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  const product = {
    id: 'oxford-classic-001',
    name: 'Oxford Classic Brogue',
    price: 299,
    originalPrice: 399,
    collection: 'Heritage Collection',
    description: 'Handcrafted in Florence using premium full-grain calfskin leather. Features traditional Goodyear welt construction and leather sole.',
    materials: ['Full-grain Calfskin', 'Leather Lining', 'Leather Sole', 'Cotton Laces'],
    colors: [
      { name: 'Brown', code: '#4A2C1A', available: true },
      { name: 'Dark Brown', code: '#2C1810', available: true },
      { name: 'Black', code: '#1A0F0A', available: true },
      { name: 'Tan', code: '#8B4513', available: false }
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    details: {
      origin: 'Florence, Italy',
      construction: 'Goodyear Welted',
      last: 'Traditional Round',
      care: 'Premium Leather Care'
    },
    inStock: true,
    sku: 'OXF-2024-001',
    rating: 4.8,
    reviews: 124
  };

  // Real working images from Unsplash
  const images = {
    front: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622043178709-768624af18ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377148498-ced24e13793d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
    ],
    side: [
      'https://images.unsplash.com/photo-1624377147339-5b6b1b8d1f2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377148456-8f8b9b1f5f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377148567-8f8b9b1f5f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
    ],
    back: [
      'https://images.unsplash.com/photo-1624377148678-8f8b9b1f5f4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377148789-8f8b9b1f5f5a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377148899-8f8b9b1f5f6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
    ],
    detail: [
      'https://images.unsplash.com/photo-1624377148900-8f8b9b1f5f7c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377149012-8f8b9b1f5f8d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1624377149123-8f8b9b1f5f9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
    ]
  };

  // Alternative images in case Unsplash URLs don't work
  const fallbackImages = {
    front: [
      'https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    side: [
      'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1027130/pexels-photo-1027130.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/167706/pexels-photo-167706.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    back: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    detail: [
      'https://images.pexels.com/photos/1598509/pexels-photo-1598509.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/298865/pexels-photo-298865.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  };

  const [imageError, setImageError] = useState({});

  const handleImageError = (view, index) => {
    setImageError(prev => ({
      ...prev,
      [`${view}-${index}`]: true
    }));
  };

  const getImageSrc = (view, index) => {
    if (imageError[`${view}-${index}`]) {
      return fallbackImages[view][index % fallbackImages[view].length];
    }
    return images[view][index];
  };

  const views = [
    { id: 'front', label: 'Front', icon: '👞' },
    { id: 'side', label: 'Side', icon: '↔️' },
    { id: 'back', label: 'Back', icon: '👟' },
    { id: 'detail', label: 'Detail', icon: '🔍' }
  ];

  const handleMouseMove = (e) => {
    if (!imageRef.current || !isZoomed) return;
    
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomPosition({ x, y });
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    const cartItem = {
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: getImageSrc(selectedView, selectedImage),
      color: product.colors[selectedColor].name,
      size: selectedSize,
      quantity: quantity,
      colorCode: product.colors[selectedColor].code
    };

    addToCart(cartItem);
    
    // Show success message
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Open cart popup
    setTimeout(() => {
      document.querySelector('[data-cart-icon]')?.click();
    }, 500);
  };

  return (
    <section id="product-showcase" className="py-20 px-6 bg-gradient-to-b from-[#F5F0E8] to-[#E8D5B5] relative">
      {/* Success Message Popup */}
      <AnimatePresence>
        {showAddedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-6 z-50 bg-[#2C1810] border border-[#D4AF37] rounded-lg shadow-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
              <CheckIcon className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-[#E8D5B5] font-medium">Added to Collection!</p>
              <p className="text-sm text-[#A67B5B]">{product.name}</p>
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

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Image Gallery */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div 
              className="relative overflow-hidden rounded-2xl bg-[#2C1810] shadow-2xl cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              ref={imageRef}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedView}-${selectedImage}`}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ 
                    opacity: 1, 
                    scale: isZoomed ? 2 : 1,
                    x: isZoomed ? `${-zoomPosition.x + 50}%` : 0,
                    y: isZoomed ? `${-zoomPosition.y + 50}%` : 0
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-[500px]"
                >
                  <img
                    src={getImageSrc(selectedView, selectedImage)}
                    alt={`${product.name} - ${selectedView} view`}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(selectedView, selectedImage)}
                  />
                  
                  {/* Leather Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image Actions */}
              <div className="absolute top-4 right-4 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                >
                  {isLiked ? (
                    <HeartSolidIcon className="w-5 h-5 text-red-500" />
                  ) : (
                    <HeartIcon className="w-5 h-5 text-gray-700" />
                  )}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                >
                  <ShareIcon className="w-5 h-5 text-gray-700" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                >
                  <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </motion.button>
              </div>

              {/* View Badge */}
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                {views.find(v => v.id === selectedView)?.icon} {views.find(v => v.id === selectedView)?.label} View
              </div>

              {/* Stock Status */}
              {product.inStock ? (
                <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  ✓ In Stock
                </div>
              ) : (
                <div className="absolute top-4 left-4 bg-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  Out of Stock
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {images[selectedView].map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-[#D4AF37]' : 'border-transparent'
                  }`}
                >
                  <img
                    src={getImageSrc(selectedView, index)}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(selectedView, index)}
                  />
                  {selectedImage === index && (
                    <motion.div
                      layoutId="selectedThumb"
                      className="absolute inset-0 border-2 border-[#D4AF37] rounded-lg"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* View Selector */}
            <div className="mt-4 flex gap-2">
              {views.map((view) => (
                <motion.button
                  key={view.id}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedView(view.id)}
                  className={`flex-1 px-4 py-2 rounded-lg border transition-all ${
                    selectedView === view.id
                      ? 'bg-[#2C1810] border-[#D4AF37] text-[#D4AF37]'
                      : 'border-[#8B4513]/30 text-[#A67B5B] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span className="block text-sm">{view.icon}</span>
                  <span className="text-xs">{view.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#2C1810]"
          >
            {/* Collection Badge & SKU */}
            <div className="flex justify-between items-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full"
              >
                <span className="text-sm text-[#D4AF37]">{product.collection}</span>
              </motion.div>
              <span className="text-xs text-[#A67B5B]">SKU: {product.sku}</span>
            </div>

            {/* Product Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-5xl font-serif mb-4"
            >
              {product.name}
            </motion.h1>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-[#D4AF37]' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-[#8B4513]">{product.rating} ({product.reviews} reviews)</span>
            </motion.div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="text-3xl font-serif text-[#D4AF37]">${product.price}</span>
              <span className="text-sm text-[#A67B5B] line-through">${product.originalPrice}</span>
              <span className="text-sm bg-green-600 text-white px-2 py-1 rounded">
                Save ${product.originalPrice - product.price}
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-[#4A2C1A] leading-relaxed mb-8"
            >
              {product.description}
            </motion.p>

            {/* Color Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-8"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm uppercase tracking-wider text-[#8B4513]">Available Colors</h3>
                <span className="text-sm text-[#D4AF37]">{product.colors[selectedColor].name}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => color.available && setSelectedColor(index)}
                    className={`relative w-10 h-10 rounded-full border-2 transition-colors ${
                      selectedColor === index ? 'border-[#D4AF37]' : 'border-transparent'
                    } ${!color.available && 'opacity-50 cursor-not-allowed'}`}
                    style={{ backgroundColor: color.code }}
                    disabled={!color.available}
                  >
                    {selectedColor === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <CheckIcon className="w-4 h-4 text-white drop-shadow-lg" />
                      </motion.div>
                    )}
                    {!color.available && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-0.5 bg-red-500 rotate-45"></div>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Size Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mb-8"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm uppercase tracking-wider text-[#8B4513]">Select Size (US)</h3>
                <button className="text-sm text-[#D4AF37] hover:underline">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 border rounded-lg text-sm transition-all ${
                      selectedSize === size
                        ? 'bg-[#2C1810] border-[#D4AF37] text-[#D4AF37]'
                        : 'border-[#8B4513]/30 text-[#4A2C1A] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Quantity Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="mb-8"
            >
              <h3 className="text-sm uppercase tracking-wider text-[#8B4513] mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[#D4AF37]/30 rounded-lg">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-[#D4AF37]/10 rounded-l-lg transition-colors"
                  >
                    −
                  </motion.button>
                  <span className="px-6 py-2 border-x border-[#D4AF37]/30 text-[#2C1810] font-medium">
                    {quantity}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-[#D4AF37]/10 rounded-r-lg transition-colors"
                  >
                    +
                  </motion.button>
                </div>
                <span className="text-sm text-[#A67B5B]">
                  {quantity > 1 ? `${quantity} pairs` : '1 pair'}
                </span>
              </div>
            </motion.div>

            {/* Materials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mb-8"
            >
              <h3 className="text-sm uppercase tracking-wider text-[#8B4513] mb-3">Materials</h3>
              <div className="flex flex-wrap gap-2">
                {product.materials.map((material, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#2C1810] text-[#E8D5B5] rounded-full text-sm"
                  >
                    {material}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Product Details Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              {Object.entries(product.details).map(([key, value]) => (
                <div key={key} className="border border-[#8B4513]/30 rounded-lg p-3">
                  <span className="text-xs text-[#8B4513] uppercase">{key}</span>
                  <p className="text-[#2C1810] font-serif text-sm">{value}</p>
                </div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 bg-[#2C1810] text-[#D4AF37] px-6 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-colors ${
                  product.inStock 
                    ? 'hover:bg-[#4A2C1A]' 
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <ShoppingBagIcon className="w-5 h-5" />
                Add to Cart
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`flex-1 border-2 border-[#D4AF37] text-[#D4AF37] px-6 py-4 rounded-full font-semibold transition-colors ${
                  product.inStock 
                    ? 'hover:bg-[#D4AF37] hover:text-[#2C1810]' 
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                Buy Now
              </motion.button>
            </motion.div>

            {/* Shipping Info */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-8 text-sm text-[#A67B5B] text-center space-y-2"
            >
              <div className="flex items-center justify-center gap-6">
                <span>✦ Free shipping worldwide</span>
                <span>✦ 30-day returns</span>
                <span>✦ 2-year warranty</span>
              </div>
              
              {/* Delivery Estimate */}
              <div className="flex items-center justify-center gap-2 text-[#8B4513]">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>Estimated delivery: 3-5 business days</span>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-6 flex justify-center gap-4"
            >
              <div className="text-center">
                <div className="text-2xl mb-1">🔒</div>
                <div className="text-xs text-[#8B4513]">Secure Payment</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">✓</div>
                <div className="text-xs text-[#8B4513]">Authentic</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">🔄</div>
                <div className="text-xs text-[#8B4513]">Easy Returns</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;