import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDownIcon, PhoneIcon, EnvelopeIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

const FAQ = ({ onContactClick }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Questions', icon: '📋' },
    { id: 'ordering', name: 'Ordering', icon: '🛒' },
    { id: 'crafting', name: 'Crafting Process', icon: '🔨' },
    { id: 'sizing', name: 'Sizing & Fit', icon: '📏' },
    { id: 'care', name: 'Care & Maintenance', icon: '✨' }
  ];

  const faqs = [
    {
      category: 'ordering',
      question: 'How do I place an order?',
      answer: 'Simply browse our collections, select your preferred style, choose your size and color, and proceed to checkout. For bespoke orders, our concierge team will guide you through the customization process.',
      icon: '🛒'
    },
    {
      category: 'ordering',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. For bespoke orders, we offer a 50% deposit option with the balance due upon completion.',
      icon: '💳'
    },
    {
      category: 'crafting',
      question: 'How long does it take to craft my shoes?',
      answer: 'Heritage Collection shoes take 4-6 weeks, Signature Series take 6-8 weeks, and Bespoke Program shoes take 8-12 weeks. Each pair is meticulously handcrafted by our master artisans in Florence.',
      icon: '⏱️'
    },
    {
      category: 'crafting',
      question: 'Where are the shoes made?',
      answer: 'All our shoes are handcrafted in our Florence, Italy atelier using traditional techniques passed down through generations of master shoemakers.',
      icon: '🇮🇹'
    },
    {
      category: 'sizing',
      question: 'How do I find my correct size?',
      answer: 'We provide a detailed size guide and measuring instructions. For first-time customers, we recommend visiting one of our boutiques for a professional fitting, or ordering our free sizing kit.',
      icon: '📏'
    },
    {
      category: 'sizing',
      question: 'What if the shoes don\'t fit?',
      answer: 'We offer one complimentary resizing for Heritage and Signature collections. For bespoke shoes, we ensure perfect fit through multiple fittings during the crafting process.',
      icon: '🔄'
    },
    {
      category: 'care',
      question: 'How do I care for my leather shoes?',
      answer: 'Each pair comes with our comprehensive care guide and premium shoe care kit. Regular polishing, using shoe trees, and proper rotation will ensure your shoes last generations.',
      icon: '✨'
    },
    {
      category: 'care',
      question: 'Can the soles be replaced?',
      answer: 'Yes! All our Goodyear welted shoes can be resoled multiple times. We offer a recrafting service to restore your shoes to their original glory.',
      icon: '🔧'
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  const contactMethods = [
    { icon: PhoneIcon, label: 'Call Concierge', value: '+39 055 123 4567', action: 'Call Now' },
    { icon: EnvelopeIcon, label: 'Email Us', value: 'concierge@artisanshoes.com', action: 'Send Message' },
    { icon: ChatBubbleLeftIcon, label: 'Live Chat', value: 'Available 24/7', action: 'Start Chat' }
  ];

  return (
    <motion.section
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-[#F5F0E8] to-[#E8D5B5]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Rich Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#8B4513]/5" />

      {/* Decorative Corners */}
      <div className="absolute top-20 left-20 w-32 h-32 border-l-2 border-t-2 border-[#D4AF37]/20" />
      <div className="absolute bottom-20 right-20 w-32 h-32 border-r-2 border-b-2 border-[#D4AF37]/20" />

      <div className="relative container mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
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
            <span className="text-[#2C1810]">Questions </span>
            <span className="text-[#D4AF37]">Answered</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#000] max-w-2xl mx-auto font-light"
          >
            Everything you need to know about our craftsmanship and service
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveCategory(category.id);
                setOpenIndex(null);
              }}
              className={`px-5 py-2 rounded-full border transition-all ${
                activeCategory === category.id
                  ? 'bg-[#2C1810] border-[#D4AF37] text-[#fff]'
                  : 'border-[#8B4513]/30 text-[#A67B5B] hover:border-[#D4AF37]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{category.icon}</span>
                <span className="text-sm whitespace-nowrap">{category.name}</span>
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={`w-full text-left p-6 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border transition-all ${
                  openIndex === index 
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]' 
                    : 'border-transparent hover:border-[#D4AF37]/30'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-4">
                  {/* Category Icon */}
                  <div className="w-10 h-10 bg-[#4A2C1A] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">{faq.icon}</span>
                  </div>

                  {/* Question */}
                  <span className="flex-1 font-serif text-lg text-[#2C1810]">
                    {faq.question}
                  </span>

                  {/* Arrow */}
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center"
                  >
                    <ChevronDownIcon className="w-5 h-5 text-[#D4AF37]" />
                  </motion.div>
                </div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-[#4A2C1A]/30 backdrop-blur-sm mt-2 rounded-xl border border-[#D4AF37]/20">
                      {/* Answer */}
                      <p className="text-[#E8D5B5] leading-relaxed mb-4">
                        {faq.answer}
                      </p>

                      {/* Additional Info */}
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-[#D4AF37]">✦</span>
                        <span className="text-[#C4A77D]">
                          Related to: {categories.find(c => c.id === faq.category)?.name}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-8 bg-[#2C1810] rounded-2xl border border-[#D4AF37]/30"
        >
          <h3 className="text-2xl font-serif text-[#D4AF37] mb-6 text-center">
            Still Have Questions?
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <method.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <p className="text-sm text-[#E8D5B5] mb-1">{method.label}</p>
                <p className="text-xs text-[#C4A77D] mb-2">{method.value}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-[#D4AF37] text-sm hover:text-[#E8D5B5] transition-colors"
                >
                  {method.action} →
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Quick Response Guarantee */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-center"
          >
            <p className="text-xs text-[#A67B5B]">
              ✦ Average response time: 2 hours ✦
            </p>
          </motion.div>
        </motion.div>

        {/* Trust Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8 text-sm text-[#8B4513] italic"
        >
          "Decades of experience, thousands of satisfied customers"
        </motion.p>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default FAQ;