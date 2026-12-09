import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaIndustry, FaChartLine, FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const CaseStudies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCase, setActiveCase] = useState(0);

  const caseStudies = [
    {
      industry: 'Aerospace Manufacturing',
      title: 'Digital Twin Implementation',
      challenge: 'Complex manufacturing process optimization with legacy systems integration',
      solution: 'Implemented digital twin technology with real-time monitoring and predictive maintenance',
      results: [
        { metric: '30%', label: 'Reduction in Downtime' },
        { metric: '45%', label: 'Improved Efficiency' },
        { metric: '2.5x', label: 'ROI in 12 Months' }
      ],
      image: '../assets/aerospace.jpg',
      icon: <FaIndustry className="w-6 h-6" />
    },
    {
      industry: 'Automotive Production',
      title: 'Smart Factory Transformation',
      challenge: 'Outdated production line with quality control issues',
      solution: 'End-to-end IoT integration with AI-powered quality inspection',
      results: [
        { metric: '60%', label: 'Quality Improvement' },
        { metric: '40%', label: 'Cost Reduction' },
        { metric: '85%', label: 'Defect Detection Rate' }
      ],
      image: '../assets/automotive.jpg',
      icon: <FaChartLine className="w-6 h-6" />
    },
    {
      industry: 'Electronics Assembly',
      title: 'Automated Quality Control',
      challenge: 'High defect rates in precision electronics assembly',
      solution: 'Computer vision and ML-based inspection system deployment',
      results: [
        { metric: '95%', label: 'Accuracy Rate' },
        { metric: '50%', label: 'Faster Production' },
        { metric: '70%', label: 'Waste Reduction' }
      ],
      image: '../assets/electronics.jpg',
      icon: <FaCheckCircle className="w-6 h-6" />
    }
  ];

  return (
    <section id="case-studies" className="py-20 relative overflow-hidden bg-gradient-to-b from-white via-[#D6EFD8]/20 to-white">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#508D4E]/5 rounded-bl-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#D6EFD8]/10 rounded-tr-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A5319] mb-6">
            Transforming Industries
          </h2>
          <p className="text-lg text-[#508D4E] max-w-3xl mx-auto">
            Real-world examples of how our solutions have revolutionized manufacturing operations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Case Study Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                className={`cursor-pointer p-6 rounded-xl transition-all duration-300 relative z-10 ${
                  activeCase === index 
                    ? 'bg-white shadow-lg scale-102 border-l-4 border-[#508D4E]' 
                    : 'hover:bg-white/50 border-l-4 border-transparent'
                }`}
                onClick={() => setActiveCase(index)}
                whileHover={{ x: activeCase === index ? 0 : 10 }}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    activeCase === index ? 'bg-[#508D4E] text-white' : 'bg-[#508D4E]/10 text-[#508D4E]'
                  }`}>
                    {study.icon}
                  </div>
                  <div>
                    <h3 className="text-[#1A5319] font-semibold text-lg">{study.industry}</h3>
                    <p className="text-[#508D4E] text-sm">{study.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Case Study Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8 border border-[#D6EFD8]"
          >
            <motion.div
              key={activeCase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#1A5319] mb-2">
                  {caseStudies[activeCase].title}
                </h3>
                <p className="text-[#508D4E]">{caseStudies[activeCase].industry}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[#1A5319] font-semibold mb-2">Challenge</h4>
                  <p className="text-[#508D4E]">{caseStudies[activeCase].challenge}</p>
                </div>
                <div>
                  <h4 className="text-[#1A5319] font-semibold mb-2">Solution</h4>
                  <p className="text-[#508D4E]">{caseStudies[activeCase].solution}</p>
                </div>

                <div>
                  <h4 className="text-[#1A5319] font-semibold mb-4">Results</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {caseStudies[activeCase].results.map((result, index) => (
                      <div 
                        key={index}
                        className="text-center p-4 rounded-lg bg-[#508D4E]/5"
                      >
                        <div className="text-2xl font-bold text-[#1A5319]">
                          {result.metric}
                        </div>
                        <div className="text-sm text-[#508D4E]">
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <a href="#contact" className="flex items-center gap-2 cursor-pointer">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-6 bg-[#508D4E] hover:bg-[#1A5319] text-white py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  View Full Case Study
                  <FaArrowRight className="w-4 h-4" />
                </motion.button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Additional Success Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { metric: '30+', label: 'Projects Completed' },
            { metric: '98%', label: 'Client Satisfaction' },
            { metric: '45%', label: 'Average Efficiency Gain' },
            { metric: '$1.0M', label: 'Average Client Savings' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="text-center p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-[#D6EFD8]"
            >
              <div className="text-3xl font-bold text-[#1A5319] mb-2">{stat.metric}</div>
              <div className="text-[#508D4E]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies; 