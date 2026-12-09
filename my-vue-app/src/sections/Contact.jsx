import { motion,AnimatePresence, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaInstagram, FaFacebook, FaTimes } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix marker icon issues
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';


const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [modal, setModal] = useState(null);


  const canadaAddress = "218 Newman Dr, Cambridge, ON N1S 0E2, Canada";
  const canadaMapQuery = encodeURIComponent(canadaAddress);

  const contactInfo = [
    {
      icon: <FaPhone className="w-6 h-6" />,
      title: "Call Us",
      groups: [
        {
          region: "India",
          details: [
            <a href="tel:+916301889311" className="hover:underline">+91 6301889311</a>
          ]
        },
        {
          region: "North America",
          details: [
            <a href="tel:+15483337551" className="hover:underline">+1 5483337551</a>
          ]
        }
      ],
      color: "#508D4E"
    },
    {
      icon: <FaEnvelope className="w-6 h-6" />,
      title: "Email Us",
      groups: [
        {
          region: "India",
          details: [
            <a href="mailto:innotechrg2024@gmail.com" className="hover:underline">innotechrg2024@gmail.com</a>,
            <a href="mailto:technical@lstrginnotech.org" className="hover:underline">technical@lstrginnotech.org</a>
          ]
        },
        {
          region: "North America",
          details: [
            <a href="mailto:daniel.a@lstrginnotech.org" className="hover:underline">daniel.a@lstrginnotech.org</a>,
            <a href="mailto:Anilkumar_Vadlamudi.lst@gmail.com" className="hover:underline">Anilkumar_Vadlamudi.lst@gmail.com</a>
          ]
        }
      ],
      color: "#80AF81"
    },
    {
      icon: <FaMapMarkerAlt className="w-6 h-6" />,
      title: "Visit Us",
      groups: [
        {
          region: "India",
          details: ["AGB Layout, Near Sapthagiri College,", "Bangalore, KA INDIA 560090"]
        },
        {
          region: "North America",
          details: ["Anilkumar Vadlamudi", "218 Newman Dr, Cambridge,", "Ontario, N1S 0E2, Canada"]
        }
      ],
      color: "#1A5319"
    }
  ];


  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
  
    // Show success message immediately
    setModal({ message: "Your message has been sent successfully!" });
  
    // Process the form submission in the background
    fetch("https://formsubmit.co/innotechrg2024@gmail.com", {
      method: "POST",
      body: new FormData(e.target),
    });
  
    e.target.reset(); // Reset the form immediately
  };  
   

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#D6EFD8]/30 to-white -z-10"></div>
      <div className="absolute top-40 right-0 w-72 h-72 bg-[#508D4E]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#D6EFD8]/10 rounded-full blur-3xl"></div>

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
            <p className="text-gray-700 mt-2">Your message has been sent successfully!</p>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="bg-[#508D4E]/10 text-[#1A5319] px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A5319] mb-6">
            Let's Start a Conversation
          </h2>
          <p className="text-lg text-[#508D4E] max-w-3xl mx-auto">
            Ready to transform your manufacturing operations? Contact us to discuss your needs and discover how we can help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 border border-[#D6EFD8]"
          >
          <form onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://yourwebsite.com/thank-you" />
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#1A5319] font-semibold mb-2">First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    className="w-full px-4 py-3 rounded-lg bg-[#D6EFD8]/20 border border-[#508D4E]/20 focus:outline-none focus:border-[#508D4E] transition-colors"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#1A5319] font-semibold mb-2">Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    className="w-full px-4 py-3 rounded-lg bg-[#D6EFD8]/20 border border-[#508D4E]/20 focus:outline-none focus:border-[#508D4E] transition-colors"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1A5319] font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-lg bg-[#D6EFD8]/20 border border-[#508D4E]/20 focus:outline-none focus:border-[#508D4E] transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-[#1A5319] font-semibold mb-2">Subject</label>
                <select
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg bg-[#D6EFD8]/20 border border-[#508D4E]/20 focus:outline-none focus:border-[#508D4E] transition-colors"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="consultation">Request Consultation</option>
                  <option value="demo">Request Demo</option>
                  <option value="support">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[#1A5319] font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  className="w-full px-4 py-3 rounded-lg bg-[#D6EFD8]/20 border border-[#508D4E]/20 focus:outline-none focus:border-[#508D4E] transition-colors h-32"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-lg font-semibold bg-[#508D4E] hover:bg-[#1A5319] text-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-8 min-w-0"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-[#D6EFD8]"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-lg text-white shrink-0"
                    style={{ backgroundColor: info.color }}
                  >
                    {info.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-[#1A5319] mb-3">{info.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {info.groups.map((group) => (
                        <div key={group.region} className="min-w-0">
                          <h4 className="font-semibold text-[#1A5319] mb-2">{group.region}</h4>
                          <div className="space-y-1">
                            {group.details.map((detail, idx) => (
                              <p key={idx} className="text-[#508D4E] text-sm break-words">{detail}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-[#D6EFD8]">
              <h3 className="text-xl font-semibold text-[#1A5319] mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: <FaLinkedin />, label: 'LinkedIn', link: "https://www.linkedin.com/in/innotech-rg-706878303/" },
                  { icon: <FaXTwitter />, label: 'X', link: "https://x.com/lstrginnotech" },
                  { icon: <FaInstagram />, label: 'Instagram', link: "https://www.instagram.com/lstrg.innotech/?next=%2Finnotech.pt%2F&hl=en" },
                  { icon: <FaFacebook />, label: 'Facebook', link: "https://www.facebook.com/profile.php?id=61561076942286" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-[#508D4E]/10 rounded-lg flex items-center justify-center text-[#508D4E] hover:bg-[#508D4E] hover:text-white transition-colors"
                    >
                      {social.icon}
                    </motion.div>
                  </a>
                ))}
              </div>
            </div>


          </motion.div>
        </div>

        {/* Maps: India and North America */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-[#D6EFD8] min-w-0">
            <div className="p-4">
              <h3 className="text-xl font-semibold text-[#1A5319]">India - Bangalore</h3>
              <p className="text-sm text-[#508D4E] mt-1">AGB Layout, Near Sapthagiri College, Bangalore, KA INDIA 560090</p>
            </div>
            <div className="h-72 relative z-0">
              <MapContainer center={[13.0619486, 77.5057789]} zoom={15} className="w-full h-full">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={[13.0619486, 77.5057789]} icon={L.icon({
                  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
                  iconSize: [25, 41],
                  iconAnchor: [12, 41],
                  popupAnchor: [1, -34],
                })}>
                  <Popup>LST RGInnotech Pvt. Ltd.</Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-[#D6EFD8] min-w-0">
            <div className="p-4">
              <h3 className="text-xl font-semibold text-[#1A5319]">North America - Cambridge</h3>
              <p className="text-sm text-[#508D4E] mt-1">{canadaAddress}</p>
            </div>
            <iframe
              title="LST RGInnotech - Cambridge, Canada map"
              src={`https://maps.google.com/maps?q=${canadaMapQuery}&z=15&output=embed`}
              className="w-full h-72 border-0 block"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="px-4 py-3">
              <a href={`https://www.google.com/maps/search/?api=1&query=${canadaMapQuery}`}
                target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-[#508D4E] hover:underline">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact 