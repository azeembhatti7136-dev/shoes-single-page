import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';

const Features = ({ onContactClick }) => {
  const containerRef = useRef(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  const features = [
    {
      icon: '👞',
      title: 'Handcrafted Excellence',
      description: 'Each pair is meticulously crafted by master artisans with over 40 years of experience',
      details: ['Goodyear Welted', 'Hand-stitched', '40+ hrs per pair'],
      gradient: 'from-amber-700 to-amber-900',
      image: 'https://images.unsplash.com/photo-1608234802881-852f0b4f6e7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: '👜',
      title: 'Premium Leather',
      description: 'Sourced from the finest tanneries in Italy using traditional vegetable-tanning methods',
      details: ['Full-grain', 'Vegetable-tanned', 'Italian leather'],
      gradient: 'from-stone-600 to-stone-800',
      image: 'https://images.unsplash.com/photo-1473188588951-666fce8e7c68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: '✨',
      title: 'Timeless Design',
      description: 'Classic silhouettes that transcend trends, designed to be cherished for generations',
      details: ['Classic lasts', 'Timeless style', 'Versatile wear'],
      gradient: 'from-yellow-700 to-yellow-900',
      image: 'https://images.unsplash.com/photo-1449505272094-d57c987e78ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: '👑',
      title: 'Royal Comfort',
      description: 'Anatomically designed lasts with cushioned insoles for all-day comfort',
      details: ['Leather lined', 'Cork filling', 'Shock absorbing'],
      gradient: 'from-brown-600 to-brown-800',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: '🔨',
      title: 'Replaceable Soles',
      description: 'Goodyear welt construction allows for multiple sole replacements, ensuring lifetime wear',
      details: ['Replaceable', 'Resoleable', 'Heel taps'],
      gradient: 'from-orange-700 to-orange-900',
      image: 'https://images.unsplash.com/photo-1489278357035-1aacfbb2b6aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      icon: '🎨',
      title: 'Bespoke Options',
      description: 'Personalize every detail - from leather type to sole color and monogramming',
      details: ['Custom lasts', 'Monogramming', 'Choice of leather'],
      gradient: 'from-red-700 to-red-900',
      image: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%238B4513' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <motion.section
     id="features" 
      ref={containerRef}
      className="relative py-32 px-6 overflow-hidden bg-[#1A0F0A]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Rich Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810] via-[#1A0F0A] to-[#0F0906]" />

      {/* Animated Leather Texture */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, #D4AF37 2px, transparent 2px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating Gold Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
            }}
            animate={{
              y: [null, '-30%', '30%', '-30%'],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Decorative Leather Strips */}
      <motion.div 
        className="absolute left-0 top-0 bottom-0 w-32 opacity-20"
        style={{ y: backgroundY }}
      >
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-20 bg-gradient-to-r from-[#D4AF37] to-transparent"
            style={{
              top: `${i * 15}%`,
              filter: 'blur(20px)',
              rotate: `${i * 5}deg`
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              x: [-20, 0, -20]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="relative container mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Gold Emblem */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={inView ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="inline-flex items-center justify-center mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-2 border-[#D4AF37] rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[#D4AF37] text-2xl">✦</span>
              </div>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif mb-6"
          >
            <span className="text-[#E8D5B5]">Artistry in </span>
            <span className="text-[#D4AF37]">Every Stitch</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#C4A77D] max-w-2xl mx-auto font-light"
          >
            Discover the meticulous craftsmanship that transforms fine leather into wearable art
          </motion.p>

          {/* Decorative Divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '200px' } : {}}
            transition={{ delay: 0.4, duration: 1 }}
            className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"
          />
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative"
            >
              {/* Card Background with Leather Texture */}
              <div className="absolute inset-0 bg-[#2C1810] rounded-2xl border border-[#8B4513]/30 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
              
              {/* Card Content */}
              <div className="relative p-8">
                {/* Icon with Gold Accent */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative mb-6"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-[#8B4513] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative w-20 h-20 bg-gradient-to-br from-[#4A2C1A] to-[#2C1810] rounded-2xl border border-[#D4AF37]/30 flex items-center justify-center">
                    <span className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </span>
                  </div>
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-serif text-[#E8D5B5] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#C4A77D] mb-6 leading-relaxed font-light">
                  {feature.description}
                </p>

                {/* Feature Details */}
                <div className="space-y-3">
                  {feature.details.map((detail, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-[#D4AF37] text-sm">✦</span>
                      <span className="text-sm text-[#A67B5B]">{detail}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative Stitching */}
                <div className="absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
                
                {/* Hover Overlay Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                >
                  <img 
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover opacity-10"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A] via-transparent to-transparent" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Craftsmanship Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-24 relative"
        >
          {/* Background Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

          {/* Timeline Items */}
          <div className="relative grid grid-cols-4 gap-4">
            {[
              { year: '1963', event: 'Founded in Florence', icon: '🇮🇹' },
              { year: '1985', event: 'Royal Warrant', icon: '👑' },
              { year: '2005', event: 'Global Expansion', icon: '🌍' },
              { year: '2024', event: 'Bespoke Studio', icon: '✂️' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-12 h-12 mx-auto mb-3 bg-[#2C1810] border-2 border-[#D4AF37] rounded-full flex items-center justify-center"
                >
                  <span className="text-[#D4AF37]">{item.icon}</span>
                </motion.div>
                <div className="text-[#D4AF37] font-serif text-xl mb-1">{item.year}</div>
                <div className="text-[#A67B5B] text-sm">{item.event}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
             onClick={onContactClick} 
            className="group relative px-12 py-4 bg-transparent border-2 border-[#D4AF37] rounded-full overflow-hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"
            />
            <span className="relative text-[#D4AF37] font-semibold tracking-wider flex items-center gap-2">
              VIEW CRAFTSMANSHIP
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>

          {/* Signature */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.8 }}
            className="mt-8 text-[#A67B5B] font-serif text-sm italic"
          >
            "Handcrafted with pride since 1963"
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Leather Border */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      
      {/* Corner Accents */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-[#D4AF37]/30" />
      <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-[#D4AF37]/30" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-[#D4AF37]/30" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-[#D4AF37]/30" />
    </motion.section>
  );
};

export default Features;