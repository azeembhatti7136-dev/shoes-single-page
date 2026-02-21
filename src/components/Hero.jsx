// components/Hero.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const Hero = ({ onContactClick }) => {
  const containerRef = useRef(null);
  const [activeShoe, setActiveShoe] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const shoeRotation = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const shoeScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 300]);

  const shoes = [
    {
      id: 1,
      name: 'Oxford Classic',
      price: '$299',
      color: 'Brown',
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Handcrafted Italian leather with premium calfskin',
      details: ['Full-grain leather', 'Leather sole', 'Hand-stitched']
    },
    {
      id: 2,
      name: 'Monk Strap',
      price: '$349',
      color: 'Black',
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Double buckle monk strap in premium black leather',
      details: ['Spanish leather', 'Goodyear welted', 'Replaceable sole']
    },
    {
      id: 3,
      name: 'Chelsea Boot',
      price: '$399',
      color: 'Tan',
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Elastic-sided ankle boots in burnished tan',
      details: ['Pull-up leather', 'Elastic gussets', 'Leather lining']
    }
  ];

  // Function to scroll to product showcase
  const scrollToProductShowcase = () => {
    const productShowcase = document.getElementById('product-showcase');
    if (productShowcase) {
      const offset = 80; // Navbar height offset
      const elementPosition = productShowcase.offsetTop - offset;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Leather texture SVG pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 20 L55 40 L30 55 L5 40 L5 20 Z' fill='none' stroke='%238B4513' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E";

  return (
    <motion.section
      id="hero" 
      ref={containerRef}
      className="relative min-h-screen bg-[#2C1810] overflow-hidden"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '60px 60px'
      }}
    >
      {/* Rich Leather Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4A2C1A] via-[#2C1810] to-[#1A0F0A] opacity-90" />

      {/* Animated Leather Texture */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, #8B4513 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Floating Leather Strips */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-32 bg-gradient-to-r from-[#8B4513]/20 to-transparent"
            style={{
              width: '200%',
              left: '-50%',
              top: `${i * 25}%`,
              rotate: `${i * 15}deg`,
              filter: 'blur(40px)'
            }}
            animate={{
              x: [0, 100, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-6 min-h-screen flex items-center z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
            className="text-[#E8D5B5]"
          >
            {/* Heritage Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-8 bg-[#4A2C1A]/50 backdrop-blur-sm px-6 py-3 rounded-full border border-[#8B4513]/30"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="text-[#D4AF37] text-xl"
              >
                ✦
              </motion.span>
              <span className="text-[#E8D5B5] font-light tracking-widest text-sm">
                EST. 1963 • ARTISAN CRAFTED
              </span>
              <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="text-[#D4AF37] text-xl"
              >
                ✦
              </motion.span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-7xl font-serif mb-6 leading-tight"
            >
              <span className="block text-[#E8D5B5]">Step into</span>
              <span className="block bg-gradient-to-r from-[#D4AF37] to-[#8B4513] bg-clip-text text-transparent">
                Timeless Elegance
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-[#C4A77D] mb-8 leading-relaxed max-w-md font-light"
            >
              Handcrafted by master artisans using the finest full-grain leathers. 
              Each pair tells a story of tradition, quality, and unparalleled comfort.
            </motion.p>

            {/* Shoe Selector */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <div className="flex gap-4">
                {shoes.map((shoe, index) => (
                  <motion.button
                    key={shoe.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveShoe(index)}
                    className={`relative px-6 py-3 rounded-full border transition-all ${
                      activeShoe === index
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                        : 'border-[#8B4513]/30 text-[#C4A77D] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <span className="text-sm font-medium">{shoe.name}</span>
                    {activeShoe === index && (
                      <motion.div
                        layoutId="activeShoe"
                        className="absolute inset-0 border-2 border-[#D4AF37] rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Price and CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-8"
            >
              <div>
                <span className="text-sm text-[#C4A77D] uppercase tracking-wider">Starting from</span>
                <motion.div
                  key={activeShoe}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl font-serif text-[#D4AF37]"
                >
                  {shoes[activeShoe].price}
                </motion.div>
              </div>

              {/* Updated Button with scroll functionality */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToProductShowcase} // Changed from onContactClick to scrollToProductShowcase
                className="group relative px-8 py-4 bg-[#D4AF37] text-[#2C1810] rounded-full font-semibold overflow-hidden cursor-pointer"
              >
                <motion.span
                  animate={{
                    x: [0, 200, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative flex items-center gap-2">
                  Craft Your Pair
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Craftsmanship Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-12 flex gap-8"
            >
              {shoes[activeShoe].details.map((detail, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#4A2C1A] border border-[#8B4513] flex items-center justify-center mb-2">
                    <span className="text-[#D4AF37]">✦</span>
                  </div>
                  <span className="text-xs text-[#C4A77D]">{detail}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Shoe Display */}
          <motion.div
            className="relative h-[600px] flex items-center justify-center"
            style={{ y: backgroundY }}
          >
            {/* Leather Showcase Circle */}
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full border-2 border-[#8B4513]/20"
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: {
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear"
                },
                scale: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              {/* Decorative Stitching */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-[#D4AF37]/30 rounded-full"
                  style={{
                    left: '50%',
                    top: '0%',
                    transform: `rotate(${i * 30}deg) translateY(-250px)`,
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </motion.div>

            {/* Shoe Image */}
            <motion.div
              key={activeShoe}
              initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 0.8,
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              style={{
                rotate: shoeRotation,
                scale: shoeScale
              }}
              className="relative z-10"
            >
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <img
                  src={shoes[activeShoe].image}
                  alt={shoes[activeShoe].name}
                  className="w-full max-w-md rounded-2xl shadow-2xl"
                  style={{
                    filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'
                  }}
                />
                
                {/* Leather Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-2xl"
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
            </motion.div>

            {/* Leather Quality Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute bottom-0 right-0 bg-[#4A2C1A] border border-[#8B4513] p-6 rounded-2xl backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="text-[#D4AF37] text-3xl mb-2">✦</div>
                <div className="text-[#E8D5B5] font-serif text-sm">Premium</div>
                <div className="text-[#D4AF37] font-bold">Full-Grain</div>
                <div className="text-[#C4A77D] text-xs mt-1">Italian Leather</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Click to scroll to product showcase */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer"
        onClick={scrollToProductShowcase}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-[#C4A77D]"
        >
          <span className="text-xs uppercase tracking-wider font-light">Discover Collection</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M12 4L12 20M12 20L18 14M12 20L6 14"
              stroke="#D4AF37"
              strokeWidth="1.5"
              strokeLinecap="round"
              animate={{
                pathLength: [0.3, 1, 0.3],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Leather Stitching Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default Hero;