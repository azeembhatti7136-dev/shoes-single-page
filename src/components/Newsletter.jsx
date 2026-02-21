import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  EnvelopeIcon, 
  CheckCircleIcon,
  PhoneIcon,
  UserIcon,
  ChatBubbleLeftIcon,
  MapPinIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Newsletter = ({ onContactClick }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.includes('@') && email.includes('.')) {
      setSubscribed(true);
      setError('');
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    } else {
      setError('Please enter a valid email address');
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError('Please fill in all required fields');
      return;
    }
    if (!contactForm.email.includes('@')) {
      setContactError('Please enter a valid email');
      return;
    }
    
    setContactSubmitted(true);
    setContactError('');
    setContactForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setContactSubmitted(false), 3000);
  };

  // Leather texture pattern
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";

  const benefits = [
    { icon: '👞', text: 'Early access to new collections' },
    { icon: '🎁', text: 'Exclusive offers & previews' },
    { icon: '📖', text: 'Shoecare guides & tips' },
    { icon: '✨', text: 'Stories from our artisans' }
  ];

  const contactInfo = [
    { icon: PhoneIcon, text: '+39 055 123 4567', subtext: 'Mon-Fri, 9am-6pm' },
    { icon: EnvelopeIcon, text: 'concierge@artisanshoes.com', subtext: '24/7 support' },
    { icon: MapPinIcon, text: 'Via dei Calzolai 45, Florence', subtext: 'Visit our atelier' },
    { icon: ClockIcon, text: 'Response within 2 hours', subtext: 'Quick reply guaranteed' }
  ];

  return (
    <motion.section
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-br from-[#2C1810] via-[#4A2C1A] to-[#2C1810]"
      style={{
        backgroundImage: `url(${leatherPattern})`,
        backgroundSize: '40px 40px'
      }}
    >
      {/* Animated Gold Overlay */}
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
          backgroundImage: `radial-gradient(circle at 30% 50%, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Floating Gold Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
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
      <div className="absolute inset-0 opacity-5">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-32 bg-gradient-to-r from-[#D4AF37] to-transparent"
            style={{
              width: '200%',
              left: '-50%',
              top: `${i * 30}%`,
              rotate: `${i * 15}deg`,
              filter: 'blur(40px)'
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
      </div>

      <div className="relative container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          {/* Gold Emblem */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-2 border-[#D4AF37] rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[#D4AF37] text-3xl">✉️</span>
              </div>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif mb-6"
          >
            <span className="text-[#E8D5B5]">Get in </span>
            <span className="text-[#D4AF37]">Touch</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-[#C4A77D] max-w-2xl mx-auto font-light"
          >
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#4A2C1A]/80 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/30 shadow-2xl"
          >
            <h3 className="text-2xl font-serif text-[#D4AF37] mb-6">Send us a Message</h3>

            <form onSubmit={handleContactSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="block text-sm text-[#E8D5B5] mb-2">Full Name *</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    placeholder="John Smith"
                    className="w-full bg-[#2C1810] text-[#E8D5B5] placeholder-[#A67B5B] pl-12 pr-4 py-3 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm text-[#E8D5B5] mb-2">Email Address *</label>
                <div className="relative">
                  <EnvelopeIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full bg-[#2C1810] text-[#E8D5B5] placeholder-[#A67B5B] pl-12 pr-4 py-3 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject Input */}
              <div>
                <label className="block text-sm text-[#E8D5B5] mb-2">Subject</label>
                <div className="relative">
                  <ChatBubbleLeftIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    placeholder="General Inquiry"
                    className="w-full bg-[#2C1810] text-[#E8D5B5] placeholder-[#A67B5B] pl-12 pr-4 py-3 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div>
                <label className="block text-sm text-[#E8D5B5] mb-2">Message *</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  placeholder="Tell us about your inquiry..."
                  rows="4"
                  className="w-full bg-[#2C1810] text-[#E8D5B5] placeholder-[#A67B5B] px-4 py-3 rounded-xl border border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Contact Error Message */}
              <AnimatePresence>
                {contactError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-sm bg-red-900/50 px-4 py-2 rounded-xl"
                  >
                    {contactError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contact Success Message */}
              <AnimatePresence>
                {contactSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 bg-green-900/50 text-green-400 px-4 py-3 rounded-xl"
                  >
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>Message sent successfully! We'll reply within 2 hours.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#D4AF37] text-[#2C1810] py-4 rounded-xl font-semibold hover:bg-[#E8D5B5] transition-colors flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <span>→</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Newsletter and Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-8"
          >
            {/* Newsletter Card */}
            <div className="bg-[#4A2C1A]/80 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/30 shadow-2xl">
              <h3 className="text-2xl font-serif text-[#D4AF37] mb-4">Join the Artisan Circle</h3>
              
              {/* Benefits Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -3 }}
                    className="text-center"
                  >
                    <div className="w-10 h-10 mx-auto mb-2 bg-[#D4AF37]/10 rounded-full flex items-center justify-center border border-[#D4AF37]/30">
                      <span className="text-xl">{benefit.icon}</span>
                    </div>
                    <p className="text-xs text-[#E8D5B5]">{benefit.text}</p>
                  </motion.div>
                ))}
              </div>

              {/* Newsletter Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center bg-[#2C1810] rounded-full border border-[#D4AF37]/30 overflow-hidden focus-within:border-[#D4AF37] transition-colors">
                  <div className="pl-4">
                    <EnvelopeIcon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="flex-1 bg-transparent text-[#E8D5B5] placeholder-[#A67B5B] px-3 py-3 focus:outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-[#D4AF37] text-[#2C1810] px-6 py-3 rounded-full font-semibold hover:bg-[#E8D5B5] transition-colors mr-1"
                  >
                    Subscribe
                  </motion.button>
                </div>

                {/* Newsletter Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-red-400 text-sm text-center"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Newsletter Success */}
                <AnimatePresence>
                  {subscribed && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 bg-green-900/50 text-green-400 px-4 py-2 rounded-full"
                    >
                      <CheckCircleIcon className="w-4 h-4" />
                      <span className="text-sm">Welcome to the circle! Check your inbox.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="text-xs text-[#A67B5B] text-center">
                  ✦ No spam, unsubscribe anytime ✦
                </p>
              </form>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-[#4A2C1A]/60 backdrop-blur-sm rounded-xl p-4 border border-[#D4AF37]/20"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                      <info.icon className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <span className="text-xs text-[#D4AF37] font-medium">{info.subtext}</span>
                  </div>
                  <p className="text-sm text-[#E8D5B5]">{info.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Quick Response Guarantee */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-[#D4AF37]/20 to-transparent p-4 rounded-xl border border-[#D4AF37]/30"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <p className="text-[#D4AF37] font-medium">Quick Response Guarantee</p>
                  <p className="text-xs text-[#C4A77D]">We reply to all messages within 2 hours</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-[#4A2C1A]/60 backdrop-blur-sm rounded-3xl p-8 border border-[#D4AF37]/30"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1">
              <h4 className="text-xl font-serif text-[#D4AF37] mb-2">Visit Our Atelier</h4>
              <p className="text-sm text-[#C4A77D] mb-4">
                Experience our shoes in person at our Florence workshop
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-[#E8D5B5]">📍 Via dei Calzolai 45, Florence</p>
                <p className="text-[#E8D5B5]">🕐 Mon-Sat: 10am - 7pm</p>
                <p className="text-[#E8D5B5]">📅 Sunday: By appointment</p>
              </div>
              <motion.button
                whileHover={{ x: 5 }}
                className="mt-4 text-[#D4AF37] flex items-center gap-2 text-sm"
              >
                <span>Book an appointment</span>
                <span>→</span>
              </motion.button>
            </div>
            
            <div className="md:col-span-2 h-48 bg-[#2C1810] rounded-xl border border-[#D4AF37]/30 flex items-center justify-center">
              {/* Placeholder for Google Maps */}
              <p className="text-[#C4A77D] text-sm">📍 Google Maps Integration</p>
            </div>
          </div>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ delay: 0.9, duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mt-12"
        />
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
    </motion.section>
  );
};

export default Newsletter;