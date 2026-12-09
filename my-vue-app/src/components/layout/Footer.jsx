import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedin, FaXTwitter, FaInstagram, FaFacebook } from "react-icons/fa6";
import { FaMapMarkerAlt, FaTimes } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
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

  return (
    <footer className="bg-[#1A5319] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#FFFFFF"
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-1.5C87,13.3,81.4,26.7,73.6,38.4C65.8,50.1,55.7,60.2,43.2,67.8C30.7,75.4,15.3,80.5,0.7,79.4C-13.9,78.3,-27.8,71,-40.8,62.7C-53.8,54.4,-65.9,45.1,-74.1,32.8C-82.3,20.5,-86.6,5.2,-85.1,-9.2C-83.6,-23.7,-76.2,-37.3,-66.2,-47.6C-56.2,-57.9,-43.5,-64.9,-30.8,-72.8C-18.1,-80.7,-5.4,-89.4,7.2,-87.8C19.8,-86.2,39.6,-74.2,44.7,-76.4Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Company Info */}
          <div className="lg:w-[120%]"> 
            <h3 className="text-2xl font-bold mb-6">LST RGInnotech Pvt. Ltd.</h3>
            <p className="text- mb-6">
              Transforming manufacturing through the innovative Industry 4.0 solutions & cutting edge technology.
            </p>
           {/* India Address */}
<div className="text-[#D6EFD8] flex items-start gap-2 mb-4">
  <FaMapMarkerAlt className="text-xl shrink-0 mt-1" />
  <div>
    <h4 className="font-semibold text-white mb-1">
      India
    </h4>
    <p>
      AGB Layout, Near Sapthagiri College,
      <br />
      Bangalore, KA INDIA 560090
    </p>
  </div>
</div>

{/* North America Address */}
<div className="text-[#D6EFD8] flex items-start gap-2 mb-6">
  <FaMapMarkerAlt className="text-xl shrink-0 mt-1" />
  <div>
    <h4 className="font-semibold text-white mb-1">
      North America
    </h4>
    <p>
      Anilkumar Vadlamudi
      <br />
      218 Newman Dr, Cambridge,
      <br />
      Ontario, Canada - N1S 0E2
    </p>
  </div>
</div>
            <div className="flex space-x-4">
              {[
                { Icon: FaLinkedin, link: "https://www.linkedin.com/in/innotech-rg-706878303/" },
                { Icon: FaXTwitter, link: "https://x.com/lstrginnotech" },
                { Icon: FaInstagram, link: "https://www.instagram.com/lstrg.innotech/?next=%2Finnotech.pt%2F&hl=en" },
                { Icon: FaFacebook, link: "https://www.facebook.com/profile.php?id=61561076942286" },
              ].map(({ Icon, link }, index) => (
                <motion.a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-[#508D4E] rounded-lg flex items-center justify-center hover:bg-[#80AF81] transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="ml-20">
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#">Home</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#about">About</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#services">Services</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#case-studies">Case Studies</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#blog">Blog</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="hover:text-[#D6EFD8] transition-colors">
                <a href="#contact">Contact</a>
              </motion.li>
            </ul>
          </div>

          {/* Services */}
          <div className="ml-19">
            <h3 className="text-xl font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                "Smart Manufacturing",
                "IoT Integration",
                "Process Automation",
                "Quality Control",
                "Data Analytics",
                "Predictive Maintenance",
              ].map((service) => (
                <motion.li
                  key={service}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#D6EFD8] transition-colors"
                >
                  <a href="#services">{service}</a>
                </motion.li>
              ))}
            </ul>
          </div>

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
                  <h3 className="text-lg font-semibold text-green-600">Success!</h3>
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

          {/* Newsletter */}
          <div className="ml-19">
            <h3 className="text-xl font-semibold mb-6">Newsletter</h3>
            <p className="text-[#D6EFD8] mb-4">
              Subscribe to our newsletter for the latest updates and insights.
            </p>
            <form className="space-y-3" onSubmit={handleSubscribe}>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2 rounded-lg bg-[#508D4E] border border-[#80AF81] placeholder-[#D6EFD8] focus:outline-none focus:border-white"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-2 bg-white text-[#1A5319] rounded-lg font-semibold hover:bg-[#D6EFD8] transition-colors cursor-pointer"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#508D4E] py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#D6EFD8]">
              © {currentYear} Smart Manufacturing. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  whileHover={{ color: "#D6EFD8" }}
                  className="text-sm hover:text-[#D6EFD8] transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
