import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaIndustry, FaUsers, FaChartLine, FaCog, FaCheckCircle } from 'react-icons/fa'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    {
      icon: <FaIndustry className="w-6 h-6" />,
      number: '10+',
      label: 'Factories Transformed',
      description: 'Successfully modernized manufacturing facilities'
    },
    {
      icon: <FaUsers className="w-6 h-6" />,
      number: '20+',
      label: 'Expert Team Members',
      description: 'Skilled professionals at your service'
    },
    {
      icon: <FaChartLine className="w-6 h-6" />,
      number: '40%',
      label: 'Average Efficiency Increase',
      description: 'Proven track record of improvement'
    },
    {
      icon: <FaCog className="w-6 h-6" />,
      number: '24/7',
      label: 'Support & Maintenance',
      description: 'Round-the-clock technical assistance'
    }
  ]

  const features = [
    "Industry 4.0 Implementation Expertise",
    "Custom Manufacturing Solutions",
    "Data-Driven Process Optimization",
    "Advanced Quality Control Systems",
    "IoT Integration Specialists",
    "Predictive Maintenance Solutions"
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#D6EFD8]/30 to-white -z-10"></div>
      <div className="absolute top-40 -left-40 w-96 h-96 bg-[#508D4E]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 -right-40 w-96 h-96 bg-[#D6EFD8]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A5319] mb-6">
              Transforming Manufacturing Through Innovation
            </h2>
            <p className="text-lg text-[#508D4E] mb-8">
              We're dedicated to revolutionizing manufacturing processes through cutting-edge technology and data-driven solutions. Our expertise in Industry 4.0 implementation helps businesses achieve unprecedented levels of efficiency and innovation.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-[#508D4E] w-5 h-5 flex-shrink-0" />
                  <span className="text-[#1A5319]">{feature}</span>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="flex items-center gap-2 cursor-pointer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#508D4E] hover:bg-[#1A5319] text-white px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                Learn More About Us
              </motion.button>
            </a>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#D6EFD8]"
              >
                <div className="w-12 h-12 bg-[#508D4E]/10 rounded-lg flex items-center justify-center text-[#508D4E] mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-[#1A5319] mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-[#508D4E] mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-[#508D4E]/80">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-[#1A5319] mb-8 text-center">
            Our Journey
          </h3>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#508D4E]/20"></div>

            {[
              { year: '2024', title: 'Company Founded', description: 'Started with a vision to transform manufacturing.' },
              { year: '2024', title: 'Company Recognition', description: 'Expanded to MSME status and recognized under Startup India.' },
              { year: '2024', title: 'Innovations', description: 'Innovative solutions that set new industry standards.' },
              { year: '2024-Ongoing', title: 'Product Development', description: 'Established a leading team for Industry 4.0 solutions.' }
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'} mb-8`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white rounded-xl p-4 md:p-6 shadow-lg border border-[#D6EFD8]">
                    <div className="text-base font-medium text-[#508D4E] mb-1">
                      {milestone.year}
                    </div>
                    <h4 className="text-lg md:text-xl font-bold text-[#1A5319] mb-2">
                      {milestone.title}
                    </h4>
                    <p className="text-sm md:text-base text-[#508D4E]">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#508D4E] rounded-full border-4 border-white"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 