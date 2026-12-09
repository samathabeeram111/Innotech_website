import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const [isHovered, setIsHovered] = useState(false);

  // Parallax effect for background elements
  const y = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#D6EFD8] pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D6EFD8]/90 via-white/50 to-white/90 backdrop-blur-xs"></div>
        <img 
          src= "/image.png"
          alt="Manufacturing Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated Background Elements */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#508D4E]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D6EFD8]/10 rounded-full blur-3xl"></div>
      </motion.div>

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
                Industry 4.0 Solutions
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-nunito font-bold text-5xl lg:text-6xl text-[#1A5319] leading-tight mb-6"
            >
              Smart Manufacturing Solutions for{' '}
              <span className="relative inline-block">
                Tomorrow
                <motion.div
                  className="absolute -bottom-2 left-0 w-full h-1 bg-[#2F4F4F]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg text-[#2F4F4F] font-semibold mb-8 font-nunito"
            >
              Transform your manufacturing process with cutting-edge Industry 4.0 solutions. 
              Enhance efficiency, reduce costs, and drive innovation.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a href="#contact" className="flex items-center gap-2 cursor-pointer">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#1A5319' }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#508D4E] text-white font-nunito px-8 py-3 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 backdrop-blur-sm cursor-pointer"
              >
                Get Started
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2} 
                  stroke="currentColor" 
                  className="w-5 h-5"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </motion.svg>
              </motion.button>
            </a>

            <a href="#contact" className="flex items-center gap-2 cursor-pointer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#508D4E] text-[#508D4E] hover:bg-[#508D4E] hover:text-white font-nunito px-8 py-3 rounded-lg text-lg transition-all duration-300 backdrop-blur-sm cursor-pointer"
              >
                Learn More
              </motion.button>
            </a>
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 grid grid-cols-3 gap-4"
            >
              {[
                { number: '98%', label: 'Success Rate' },
                { number: '10+', label: 'Global Clients' },
                { number: '24/7', label: 'Support' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="text-center p-4 rounded-lg bg-white/50 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-2xl font-bold text-[#1A5319]">{stat.number}</div>
                  <div className="text-sm text-[#508D4E]">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image/Animation */}
          <motion.div
            variants={itemVariants}
            className="relative"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            <motion.div
              animate={{
                rotate: isHovered ? [0, -5, 5, 0] : 0,
              }}
              transition={{ duration: 0.5 }}
              className="aspect-square rounded-2xl bg-gradient-to-br from-[#80AF81] to-[#508D4E] shadow-xl overflow-hidden relative group"
            >
              {/* Modern Manufacturing Image */}
              <img 
                src="/home.png"
                alt="Smart Manufacturing"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1A5319]/40 to-transparent group-hover:opacity-0 transition-opacity duration-300"></div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 w-24 h-24 bg-[#D6EFD8]/80 backdrop-blur-sm rounded-lg shadow-lg flex items-center justify-center"
            >
              <span className="text-[#1A5319] text-4xl">🏭</span>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero; 