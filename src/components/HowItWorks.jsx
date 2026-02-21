import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const HowItWorks = ({ onContactClick }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineLength = useTransform(scrollYProgress, [0, 0.5, 1], [0, 100, 0]);
  
  const steps = [
    { 
      number: '01',
      title: 'Choose Your Style',
      description: 'Browse our collection of handcrafted leather shoes, from classic Oxfords to modern loafers',
      icon: '👞',
      details: ['Oxford', 'Derby', 'Loafer', 'Boot'],
      duration: '2 mins'
    },
    { 
      number: '02',
      title: 'Perfect Fit',
      description: 'Use our precision sizing guide or visit our stores for a professional fitting',
      icon: '📏',
      details: ['Size Guide', 'Width Options', 'Virtual Fitting', 'Store Visit'],
      duration: '5 mins'
    },
    { 
      number: '03',
      title: 'Personalize',
      description: 'Choose your leather, sole, and add custom monogramming for a truly unique pair',
      icon: '✂️',
      details: ['Leather Type', 'Sole Color', 'Monogram', 'Edge Finish'],
      duration: '10 mins'
    },
    { 
      number: '04',
      title: 'Artisan Crafting',
      description: 'Master craftsmen handcraft your shoes using traditional techniques',
      icon: '🔨',
      details: ['Cutting', 'Stitching', 'Lasting', 'Finishing'],
      duration: '4-6 weeks'
    },
    { 
      number: '05',
      title: 'Quality Control',
      description: 'Each pair undergoes rigorous inspection by our master artisans',
      icon: '✨',
      details: ['Visual Check', 'Fit Test', 'Finish Quality', 'Packaging'],
      duration: '2 days'
    },
    { 
      number: '06',
      title: 'Delivery & Care',
      description: 'Receive your shoes in our signature box with care instructions',
      icon: '📦',
      details: ['Worldwide Shipping', 'Shoe Trees', 'Care Kit', 'Warranty'],
      duration: '3-5 days'
    }
  ];

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      ref={containerRef}
      className="relative py-32 px-6 overflow-hidden bg-[#F5F0E8]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Rich Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E8D5B5]/30 via-transparent to-[#E8D5B5]/30" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gold Corners */}
        <div className="absolute top-10 left-10 w-32 h-32 border-l-2 border-t-2 border-[#D4AF37]/20" />
        <div className="absolute top-10 right-10 w-32 h-32 border-r-2 border-t-2 border-[#D4AF37]/20" />
        <div className="absolute bottom-10 left-10 w-32 h-32 border-l-2 border-b-2 border-[#D4AF37]/20" />
        <div className="absolute bottom-10 right-10 w-32 h-32 border-r-2 border-b-2 border-[#D4AF37]/20" />
      </div>

      <div className="relative container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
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
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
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
            <span className="text-[#2C1810]">The Art of </span>
            <span className="text-[#D4AF37]">Creation</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#A67B5B] max-w-2xl mx-auto font-light"
          >
            From your first click to the final polish, experience the journey of bespoke craftsmanship
          </motion.p>

          {/* Decorative Divider */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '200px' }}
            transition={{ delay: 0.4, duration: 1 }}
            className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8"
          />
        </motion.div>

        {/* Timeline Path */}
        <div className="relative">
          {/* Curved Path Line */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.3 }}
          >
            <motion.path
              d="M100,200 C300,100 500,300 700,200 C900,100 1100,300 1300,200"
              stroke="#D4AF37"
              strokeWidth="2"
              fill="none"
              strokeDasharray="10,10"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />
            
            {/* Animated Dots */}
            <motion.circle
              cx="100"
              cy="200"
              r="6"
              fill="#D4AF37"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            />
            <motion.circle
              cx="700"
              cy="200"
              r="6"
              fill="#D4AF37"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            />
            <motion.circle
              cx="1300"
              cy="200"
              r="6"
              fill="#D4AF37"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 2 }}
            />
          </svg>

          {/* Steps Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-[#D4AF37]/20"
              >
                {/* Step Number Background */}
                <div className="absolute top-4 right-4 text-8xl font-serif text-[#D4AF37]/10 group-hover:text-[#D4AF37]/20 transition-colors duration-500">
                  {step.number}
                </div>

                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.6 }}
                  className="relative mb-6"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-[#8B4513] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative w-20 h-20 bg-gradient-to-br from-[#2C1810] to-[#4A2C1A] rounded-2xl border-2 border-[#D4AF37] flex items-center justify-center">
                    <span className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </span>
                  </div>
                </motion.div>

                {/* Step Title */}
                <h3 className="text-2xl font-serif text-[#2C1810] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {step.title}
                </h3>

                {/* Duration Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="inline-block px-3 py-1 bg-[#D4AF37]/10 rounded-full mb-3"
                >
                  <span className="text-xs text-[#D4AF37]">⏱️ {step.duration}</span>
                </motion.div>

                {/* Description */}
                <p className="text-[#A67B5B] mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Process Details */}
                <div className="space-y-2">
                  {step.details.map((detail, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 + i * 0.1 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span className="text-[#D4AF37]">✦</span>
                      <span className="text-[#8B4513]">{detail}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Step Indicator */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="h-1 bg-[#E8D5B5] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ delay: 1.5 + index * 0.2, duration: 1 }}
                      className="h-full bg-gradient-to-r from-[#D4AF37] to-[#8B4513]"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Craftsmanship Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-24 text-center"
        >
          <h3 className="text-3xl font-serif text-[#2C1810] mb-8">Traditional Techniques</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { technique: 'Hand Cutting', icon: '✂️', years: '40+ yrs' },
              { technique: 'Goodyear Welt', icon: '🔨', years: '100+ yrs' },
              { technique: 'Leather Burnishing', icon: '🔥', years: '60+ yrs' },
              { technique: 'Hand Stitching', icon: '🪡', years: '80+ yrs' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-4 border border-[#D4AF37]/30 rounded-xl"
              >
                <span className="text-3xl block mb-2">{item.icon}</span>
                <span className="text-sm text-[#2C1810] font-medium">{item.technique}</span>
                <span className="text-xs text-[#D4AF37] block">{item.years}</span>
              </motion.div>
            ))}
          </div>

          {/* Heritage Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-12 text-[#A67B5B] italic font-serif"
          >
            "Every pair carries forward six generations of shoemaking heritage"
          </motion.p>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.2 }}
            className="mt-4 font-serif text-[#2C1810]"
          >
            <span className="text-[#D4AF37]">——</span> Master Artisans <span className="text-[#D4AF37]">——</span>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
             onClick={onContactClick} 
            className="group relative px-12 py-4 bg-[#2C1810] text-[#D4AF37] rounded-full overflow-hidden"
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
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"
            />
            <span className="relative flex items-center gap-2 font-semibold">
              START YOUR JOURNEY
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Stitching */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default HowItWorks;