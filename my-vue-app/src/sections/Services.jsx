import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaIndustry, FaRobot, FaChartLine, FaCloud, FaShieldAlt, FaCogs } from 'react-icons/fa';
import { IoInformation,  } from 'react-icons/io5';
import { MdEngineering } from 'react-icons/md';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <FaRobot className="w-8 h-8" />,
      title: "Automation Solutions",
      description: "Implement smart automation systems to streamline your manufacturing processes and increase operational efficiency.",
      features: ["Robot Integration", "Process Automation", "Quality Control"],
      color: "#508D4E"
    },
    {
      icon: <IoInformation className="w-8 h-8" />,
      title: "IoT Integration",
      description: "Connect your factory floor with IoT sensors and real-time monitoring systems for enhanced control.",
      features: ["Real-time Monitoring", "Predictive Maintenance", "Asset Tracking"],
      color: "#80AF81"
    },
    {
      icon: <FaChartLine className="w-8 h-8" />,
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with our advanced analytics solutions.",
      features: ["Performance Analytics", "Predictive Analysis", "Custom Reports"],
      color: "#1A5319"
    },
    {
      icon: <FaCloud className="w-8 h-8" />,
      title: "Cloud Solutions",
      description: "Secure cloud infrastructure for seamless data management and accessibility.",
      features: ["Cloud Storage", "Remote Access", "Data Backup"],
      color: "#508D4E"
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "Security Systems",
      description: "Protect your manufacturing data with state-of-the-art security protocols.",
      features: ["Cybersecurity", "Access Control", "Threat Detection"],
      color: "#80AF81"
    },
    {
      icon: <MdEngineering className="w-8 h-8" />,
      title: "Digital Twin",
      description: "Create virtual replicas of your manufacturing processes for optimization.",
      features: ["Process Simulation", "Virtual Testing", "Performance Optimization"],
      color: "#1A5319"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#D6EFD8]/30 to-white -z-10"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#508D4E]/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#D6EFD8]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A5319] mb-6">
            Comprehensive Industry 4.0 Solutions
          </h2>
          <p className="text-lg text-[#508D4E] max-w-3xl mx-auto">
            Transform your manufacturing processes with our cutting-edge solutions designed to boost efficiency and drive innovation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#D6EFD8]"
            >
              <div className="relative mb-6">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-white mb-4"
                  style={{ backgroundColor: service.color }}
                >
                  {service.icon}
                </div>
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-[#508D4E]/20 to-transparent rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                  animate={{ scale: [0.9, 1.1, 0.9] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                />
              </div>

              <h3 className="text-xl font-bold text-[#1A5319] mb-3">{service.title}</h3>
              <p className="text-[#508D4E] mb-4">{service.description}</p>

              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#80AF81]"></div>
                    <span className="text-sm text-[#508D4E]">{feature}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="flex items-center gap-2 cursor-pointer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 w-full bg-[#508D4E]/10 hover:bg-[#508D4E] text-[#1A5319] hover:text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                Learn More
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-4 w-4" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#1A5319] hover:bg-[#508D4E] text-white px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Started with Our Services
            <motion.svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </motion.svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 