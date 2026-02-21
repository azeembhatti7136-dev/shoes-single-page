import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

const Testimonials = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const testimonials = [
    {
      name: 'Alexander Hamilton',
      role: 'CEO, Hamilton & Co.',
      content: 'These shoes are extraordinary. The craftsmanship rivals that of the finest London shoemakers. Every step feels like walking on clouds.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      location: 'New York',
      purchase: 'Oxford Classic Brown',
      date: 'March 2024'
    },
    {
      name: 'Victoria Sterling',
      role: 'Fashion Director, Vogue',
      content: 'Finally, shoes that combine timeless elegance with modern comfort. The attention to detail is impeccable. My new favorite pair.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108777-847ef61b3eb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      location: 'London',
      purchase: 'Chelsea Boot Tan',
      date: 'February 2024'
    },
    {
      name: 'James Wellington',
      role: 'Investment Banker',
      content: 'I own over 20 pairs of luxury shoes, but these are by far the most comfortable right out of the box. Worth every penny.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      location: 'Singapore',
      purchase: 'Monk Strap Black',
      date: 'January 2024'
    },
    {
      name: 'Isabella Rossi',
      role: 'Art Collector',
      content: 'The leather quality is absolutely stunning. You can tell these shoes were made with passion and expertise. A true work of art.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      location: 'Milan',
      purchase: 'Oxford Classic Burgundy',
      date: 'December 2023'
    }
  ];

  const stats = [
    { label: 'Happy Customers', value: '10,000+', icon: '👞' },
    { label: '5-Star Reviews', value: '98%', icon: '⭐' },
    { label: 'Countries', value: '45+', icon: '🌍' },
    { label: 'Years Heritage', value: '60+', icon: '✨' }
  ];

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  return (
    <motion.section
      ref={containerRef}
      className="relative py-32 px-6 overflow-hidden bg-[#2C1810]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Rich Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4A2C1A] via-[#2C1810] to-[#1A0F0A]" />

      {/* Animated Gold Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
            }}
            animate={{
              y: [null, '-20%', '20%', '-20%'],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Decorative Leather Strips */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y: backgroundY }}
      >
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-32 bg-gradient-to-r from-[#D4AF37] to-transparent"
            style={{
              width: '200%',
              left: '-50%',
              top: `${i * 20}%`,
              rotate: `${i * 10}deg`,
              filter: 'blur(50px)'
            }}
            animate={{
              x: [0, 100, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="relative container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Gold Emblem */}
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
            <span className="text-[#E8D5B5]">Voices of </span>
            <span className="text-[#D4AF37]">Satisfaction</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#C4A77D] max-w-2xl mx-auto font-light"
          >
            Join thousands of discerning gentlemen who trust our craftsmanship
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="text-center bg-[#4A2C1A]/50 backdrop-blur-sm rounded-xl p-6 border border-[#D4AF37]/20"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                className="text-3xl mb-2"
              >
                {stat.icon}
              </motion.div>
              <div className="text-2xl font-serif text-[#D4AF37]">{stat.value}</div>
              <div className="text-sm text-[#C4A77D]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              onHoverStart={() => setActiveIndex(index)}
              className="group relative bg-[#4A2C1A]/80 backdrop-blur-sm rounded-2xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500"
            >
              {/* Gold Accent Line */}
              <motion.div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent group-hover:w-full transition-all duration-500"
              />

              {/* Quote Mark */}
              <div className="absolute top-6 right-6 text-6xl font-serif text-[#D4AF37]/20">
                "
              </div>

              {/* Customer Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-[#D4AF37] rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="relative w-16 h-16 rounded-full border-2 border-[#D4AF37] object-cover"
                  />
                </motion.div>
                
                <div>
                  <h3 className="text-xl font-serif text-[#E8D5B5] group-hover:text-[#D4AF37] transition-colors duration-300">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-[#C4A77D]">{testimonial.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-[#A67B5B]">{testimonial.location}</span>
                    <span className="text-[#D4AF37]">•</span>
                    <span className="text-xs text-[#A67B5B]">{testimonial.date}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <StarIcon className={`w-5 h-5 ${
                      i < testimonial.rating ? 'text-[#D4AF37]' : 'text-gray-600'
                    }`} />
                  </motion.div>
                ))}
              </div>

              {/* Testimonial Content */}
              <motion.p 
                className="text-[#E8D5B5] mb-6 leading-relaxed italic relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                "{testimonial.content}"
              </motion.p>

              {/* Purchase Info */}
              <div className="flex items-center justify-between text-sm">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-[#D4AF37]">👞</span>
                  <span className="text-[#C4A77D]">{testimonial.purchase}</span>
                </motion.div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-[#D4AF37] hover:text-[#E8D5B5] transition-colors"
                >
                  Read More →
                </motion.button>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-[#4A2C1A]/50 backdrop-blur-sm px-8 py-4 rounded-full border border-[#D4AF37]/30">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-[#D4AF37]"
            >
              ✦
            </motion.div>
            
            {['Handcrafted', 'Premium Leather', 'Since 1963', 'Goodyear Welt'].map((badge, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.1 }}
                className="text-sm text-[#E8D5B5] hover:text-[#D4AF37] transition-colors cursor-default"
              >
                {badge}
              </motion.span>
            ))}
            
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-[#D4AF37]"
            >
              ✦
            </motion.div>
          </div>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-8 font-serif text-[#C4A77D]"
        >
          <span className="text-[#D4AF37]">——</span> Trusted by Gentlemen Worldwide <span className="text-[#D4AF37]">——</span>
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default Testimonials;