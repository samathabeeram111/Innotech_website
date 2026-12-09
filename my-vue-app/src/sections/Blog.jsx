import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaClock, FaUser, FaTag, FaArrowRight, FaTimes } from 'react-icons/fa';
import blog1 from '../assets/blog1.png';
import blog2 from '../assets/blog2.jpg';
import blog3 from '../assets/blog3.jpg';

const Blog = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredBlog, setHoveredBlog] = useState(null);

  const [modal, setModal] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (!email) {
      setModal({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setModal({ type: "success", message: "You have successfully subscribed to our newsletter!" });
    e.target.reset();
  };

  const blogPosts = [
    {
      title: 'The Rise of Smart Manufacturing in India',
      excerpt: 'Discover how AI, IoT, and automation are transforming India’s manufacturing sector and enhancing efficiency.',
      author: 'Rajesh Sharma',
      readTime: '6 min read',
      category: 'Industry Trends',
      image: blog2,
      date: 'Mar 18, 2024'
    },
    {
      title: 'Digital Twins: Revolutionizing Indian Factories',
      excerpt: 'An in-depth look at how Indian companies are leveraging digital twin technology for predictive maintenance.',
      author: 'Neha Agarwal',
      readTime: '7 min read',
      category: 'Technology',
      image: blog1,
      date: 'Mar 15, 2024'
    },
    {
      title: 'Quality Control Innovations in Indian Manufacturing',
      excerpt: 'How Indian manufacturers are integrating AI-driven quality control systems to reduce defects and enhance productivity.',
      author: 'Amit Verma',
      readTime: '5 min read',
      category: 'Quality Management',
      image: blog3,
      date: 'Mar 12, 2024'
    }
  ];

  const categories = ['All', 'Industry Trends', 'Technology', 'Quality Management', 'Case Studies'];

  return (
    <section id="blog" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#D6EFD8]/30 to-white -z-10"></div>
      <div className="absolute top-40 left-0 w-72 h-72 bg-[#508D4E]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#D6EFD8]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Latest Insights
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A5319] mb-6">
            Manufacturing Intelligence
          </h2>
          <p className="text-lg text-[#508D4E] max-w-3xl mx-auto">
            Stay updated with the latest trends and insights in manufacturing technology
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-full text-[#508D4E] hover:text-white bg-[#508D4E]/10 hover:bg-[#508D4E] transition-all duration-300"
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group relative"
              onHoverStart={() => setHoveredBlog(index)}
              onHoverEnd={() => setHoveredBlog(null)}
              whileHover={{ y: -10 }}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-[#1A5319] mix-blend-multiply"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredBlog === index ? 0.4 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-[#1A5319] px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-[#508D4E] mb-4">
                  <div className="flex items-center gap-2">
                    <FaUser className="w-4 h-4" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaClock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#1A5319] mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-[#508D4E] mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <motion.button
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-2 text-[#508D4E] font-semibold group/btn cursor-pointer"
                >
                  <a href="#contact" className="flex items-center gap-2">
                  Read More 
                  <FaArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-2 transition-transform" />
                  </a>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 bg-gradient-to-r from-[#508D4E] to-[#1A5319] rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Stay Updated with Industry Insights
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive the latest manufacturing technology updates directly in your inbox.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3 rounded-lg bg-amber-50 text-[#1A5319] placeholder-[#508D4E] focus:outline-none focus:ring-2 focus:ring-[#D6EFD8]"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-white text-[#1A5319] px-8 py-3 rounded-lg font-semibold hover:bg-[#D6EFD8] transition-colors duration-300 cursor-pointer"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>

        {/* Modal Dialog */}
        <AnimatePresence>
          {modal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm z-50">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: -50 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-6 rounded-2xl shadow-xl text-center w-96 relative"
              >
                <button 
                  onClick={() => setModal(null)} 
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition cursor-pointer"
                >
                  <FaTimes size={18} />
                </button>
                <h3 className={`text-lg font-semibold ${modal.type === "success" ? "text-green-600" : "text-red-600"}`}>
                  {modal.type === "success" ? "Success!" : "Error!"}
                </h3>
                <p className="text-gray-700 mt-2">{modal.message}</p>
                <button
                  onClick={() => setModal(null)}
                  className="mt-4 px-4 py-2 bg-[#508D4E] hover:bg-[#1A5319] text-white rounded-lg transition-all cursor-pointer"
                >
                  Close
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Blog; 