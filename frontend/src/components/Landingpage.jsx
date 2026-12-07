import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config/api";
import bg from "../assets/bg.png"
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ShieldCheck,
  Thermometer,
  Ship,
  BrainCircuit,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Fish,
  Warehouse,
  Truck,
  Store
} from 'lucide-react';

const FeaturesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.6
      }
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 bg-white/50 backdrop-blur-sm border border-blue-300/30 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Why Choose OceanFresh Chain?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revolutionizing seafood logistics with cutting-edge technology and sustainable supply chain solutions
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Real-time Tracking */}
          <motion.div
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -8,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <div className="text-3xl mb-4 text-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Real-time Tracking</h3>
            <p className="text-gray-600">
              Monitor your seafood shipments with live GPS tracking and temperature control monitoring
            </p>
          </motion.div>

          {/* Sustainable Supply Chain */}
          <motion.div
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -8,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <div className="text-3xl mb-4 text-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Sustainable Supply Chain</h3>
            <p className="text-gray-600">
              End-to-end traceability with certified sustainable sourcing and eco-friendly packaging
            </p>
          </motion.div>

          {/* Fast Delivery */}
          <motion.div
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              y: -8,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <div className="text-3xl mb-4 text-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Fast Delivery</h3>
            <p className="text-gray-600">
              Express cold chain delivery with guaranteed freshness and optimal timeframes
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// About Us Section
const AboutSection = () => {
  const roles = [
    {
      icon: Fish,
      title: "Suppliers",
      description: "Log catch batches, monitor freshness sensors, and manage wholesale orders with full traceability.",
      accent: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      icon: Warehouse,
      title: "Wholesalers",
      description: "Source verified inventory from coastal suppliers, track cold storage, and fulfill distributor demand.",
      accent: "bg-teal-50 text-teal-600 border-teal-200"
    },
    {
      icon: Truck,
      title: "Distributors",
      description: "Coordinate maritime and land logistics with live AIS vessel tracking and automated dispatch updates.",
      accent: "bg-indigo-50 text-indigo-600 border-indigo-200"
    },
    {
      icon: Store,
      title: "Retailers",
      description: "Receive quality-verified stock with shelf-life alerts and AI-powered demand forecasting.",
      accent: "bg-emerald-50 text-emerald-600 border-emerald-200"
    }
  ];

  const pillars = [
    {
      icon: Thermometer,
      title: "Cold-Chain IoT Monitoring",
      text: "Continuous tracking of temperature, humidity, and ammonia levels to guarantee 99.7% freshness across transit."
    },
    {
      icon: Ship,
      title: "Live AIS Maritime Tracking",
      text: "Monitor vessel coordinates, speed, heading, and estimated arrival times across major shipping lanes."
    },
    {
      icon: BrainCircuit,
      title: "AI Demand Forecasting",
      text: "Linear regression models analyze historical orders and seasonality so partners prevent overstock and spoilage."
    },
    {
      icon: ShieldCheck,
      title: "Verified B2B Ecosystem",
      text: "Every business undergoes CIN/GSTIN document review and email OTP verification before trading."
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-gradient-to-b from-white to-blue-50/70 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            About OceanFresh Chain
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Connecting Every Link of the Global Seafood Supply Chain
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            OceanFresh Chain is an end-to-end B2B seafood supply chain management platform built to eliminate spoilage,
            improve transparency, and keep ocean harvests fresh from harbor to retail shelf.
          </p>
        </div>

        {/* 4 Ecosystem Roles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${role.accent}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{role.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{role.description}</p>
              </div>
            );
          })}
        </div>

        {/* Platform Capabilities */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                Built for Freshness, Traceability, and Speed
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Seafood loses value within hours when cold-chain conditions slip. OceanFresh Chain unifies real-time
                IoT sensor telemetry, Socket.IO order notifications, AIS vessel tracking, and Linear Regression forecasting
                in one role-based workspace.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-700">4 Roles</div>
                  <div className="text-xs sm:text-sm text-gray-600 mt-1">Unified B2B Workflow</div>
                </div>
                <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
                  <div className="text-2xl sm:text-3xl font-bold text-teal-700">Real-Time</div>
                  <div className="text-xs sm:text-sm text-gray-600 mt-1">Alerts & Live Tracking</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <Icon className="w-6 h-6 text-blue-600 mb-3" />
                    <h4 className="font-semibold text-gray-800 mb-1.5">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Us Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Supplier",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      role: "Supplier",
      subject: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-100 text-teal-700 text-sm font-semibold mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Get in Touch with Our Team
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Have questions about onboarding your fleet, cold-chain integration, or B2B partnerships? Reach out and our
            supply chain specialists will respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-gradient-to-br from-blue-600 to-teal-600 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-2">OceanFresh Support</h3>
              <p className="text-blue-100 text-sm mb-8">
                Dedicated assistance for suppliers, wholesalers, distributors, and retail partners.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blue-100">Email</div>
                    <a href="mailto:info@oceanfresh.com" className="font-semibold hover:underline">
                      info@oceanfresh.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blue-100">Phone</div>
                    <a href="tel:+15551234567" className="font-semibold hover:underline">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blue-100">Operations Hub</div>
                    <p className="font-semibold">Harbor Logistics Center, Coastal Port District</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-blue-100">Support Hours</div>
                    <p className="font-semibold">24/7 Cold-Chain Monitoring &amp; Dispatch Desk</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Received</h3>
                <p className="text-gray-600 max-w-md mb-6">
                  Thank you for contacting OceanFresh Chain. Our team will review your inquiry and follow up via email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Send Us a Message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Role</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Supplier">Supplier</option>
                      <option value="Wholesaler">Wholesaler</option>
                      <option value="Distributor">Distributor</option>
                      <option value="Retailer">Retailer</option>
                      <option value="Partner">Logistics / Technology Partner</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your supply chain needs..."
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Navbar Component
const Navbar = ({ toggleModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-md border-b border-white/30 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3">
         <img src={logo} alt="Company Logo" className="h-12 w-12 sm:h-16 sm:w-16" />
         <span className="text-xl sm:text-2xl font-bold text-gray-800">OceanFresh</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-4 lg:space-x-6">
          <li>
            <a href="#home" className="text-gray-900 hover:text-blue-700 transition-colors font-medium text-sm lg:text-base">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-gray-900 hover:text-blue-700 transition-colors font-medium text-sm lg:text-base">
              About Us
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-900 hover:text-blue-700 transition-colors font-medium text-sm lg:text-base">
              Contact
            </a>
          </li>
          <li>
            <button 
              onClick={toggleModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 lg:px-6 lg:py-2 rounded-lg transition-all font-medium text-sm lg:text-base shadow-md hover:shadow-lg"
            >
              Login
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          <button 
            onClick={toggleModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-all font-medium text-sm shadow-md hover:shadow-lg mr-2"
          >
            Login
          </button>
          <button
            onClick={toggleMobileMenu}
            className="text-gray-900 hover:text-blue-700 transition-colors p-2 rounded-lg"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg">
          <div className="px-4 py-3 space-y-3">
            <a
              href="#home"
              className="block text-gray-900 hover:text-blue-700 transition-colors font-medium py-2 px-3 rounded-lg hover:bg-blue-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="block text-gray-900 hover:text-blue-700 transition-colors font-medium py-2 px-3 rounded-lg hover:bg-blue-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </a>
            <a
              href="#contact"
              className="block text-gray-900 hover:text-blue-700 transition-colors font-medium py-2 px-3 rounded-lg hover:bg-blue-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const LandingPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const navigate = useNavigate();
  
  const toggleModal = () => {
    setShowModal(!showModal);
    if (!showModal) {
      setStep("login");
      setMessage({ text: "", type: "" });
    }
  };

  const showAlert = (text, type = "error") => {
    setMessage({ text, type });
  };

  // Form Handlers
  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ text: "", type: "" });
    
    const formData = new FormData(e.target);
    const fullName = formData.get("fullName").trim();
    const email = formData.get("email").trim();
    const role = formData.get("role").toLowerCase();
    const phoneNumber = formData.get("phoneNumber").trim();
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    // Validation
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(fullName)) {
      showAlert("Full Name should contain only letters and spaces.");
      setIsLoading(false);
      return;
    }

    if (!email.endsWith("@gmail.com")) {
      showAlert("Email must be a Gmail address.");
      setIsLoading(false);
      return;
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      showAlert("Phone number must be 10 digits.");
      setIsLoading(false);
      return;
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
      showAlert("Password must be at least 8 characters long and include both letters and numbers.");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      showAlert("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/register`, {
        fullName,
        email,
        phoneNumber,
        role,
        password,
      });
      
      if (response.data.success) {
        showAlert(response.data.message, "success");
        setTimeout(() => {
          setStep("login");
          setMessage({ text: "", type: "" });
        }, 2000);
      } else {
        showAlert(response.data.message);
      }
    } catch (err) {
      showAlert(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };const handleLogin = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setMessage({ text: "", type: "" });

  const formData = new FormData(e.target);
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const response = await axios.post(`${API_BASE_URL}/login`, { email, password });
    
    if (response.data.success) {
     const userData = response.data.user; 
     localStorage.setItem("user_id", userData.id);
      localStorage.setItem("userData", JSON.stringify(response.data.user));
      localStorage.setItem("userRole", response.data.user.role.toLowerCase());

      // Only TWO cases now:
      if (response.data.nextStep === "company-verification") {
        // Flow 1: First time user needs company verification + OTP
        setStep("verify");
        showAlert("Please complete company verification", "info");
      } else {
        // Flow 2: Verified user goes directly to dashboard
        navigate(`/${response.data.user.role.toLowerCase()}/dashboard`);
      }
    }
  } catch (err) {
    showAlert(err.response?.data?.message || "Login failed");
  } finally {
    setIsLoading(false);
  }
};const handleVerify = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setMessage({ text: "", type: "" });

  const userData = JSON.parse(localStorage.getItem("userData"));
  const email = userData?.email;

  if (!email) {
    showAlert("No user email found. Please log in again.");
    setIsLoading(false);
    return;
  }

  const formData = new FormData(e.target);
  formData.append("email", email);

  try {
    const response = await axios.post(
      `${API_BASE_URL}/verify-company`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    if (response.data.success) {
      showAlert(response.data.message, "success");
      // Automatically move to OTP step after company verification
      setTimeout(() => {
        setStep("otp");
      }, 2000);
    } else {
      showAlert(response.data.message);
    }
  } catch (err) {
    console.error("Verification error:", err);
    showAlert(err.response?.data?.message || "Verification failed");
  } finally {
    setIsLoading(false);
  }
};const handleOtpVerify = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setMessage({ text: "", type: "" });

  const userData = JSON.parse(localStorage.getItem("userData"));
  const email = userData?.email;

  if (!email) {
    showAlert("No email found. Please start the process again.");
    setIsLoading(false);
    return;
  }

  const formData = new FormData(e.target);
  const otp = formData.get("otp");

  try {
    const response = await axios.post(`${API_BASE_URL}/verify-otp`, { email, otp });

    if (response.data.success) {
      showAlert("✅ Verification Successful! Redirecting to dashboard...", "success");
      
      // Update user data with verification status
      const updatedUserData = { ...userData, is_verified: 1 };
      localStorage.setItem("userData", JSON.stringify(updatedUserData));
      
      // Redirect to role-based dashboard
      setTimeout(() => {
        const role = localStorage.getItem("userRole");
        navigate(`/${role}/dashboard`);
      }, 2000);
    } else {
      showAlert(response.data.message);
    }
  } catch (err) {
    showAlert(err.response?.data?.message || "OTP verification failed");
  } finally {
    setIsLoading(false);
  }
};
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-blue-50 to-teal-100 text-gray-800">
      {/* Use the Navbar component and pass toggleModal as prop */}
      <Navbar toggleModal={toggleModal} />

      {/* Hero Section with Ocean Background */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `linear-gradient(rgba(100,100,100,0.1), rgba(255,255,255,0.2)), url(${bg})` }}
      >
        <div className="text-center max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 text-gray-800">
            <span className="text-teal-600">Ocean to Table, Perfection Preserved</span>
          </h1>
          <p className="text-base sm:text-xl md:text-2xl text-gray-700 mb-6 sm:mb-8 leading-relaxed">
            From pristine waters to your doorstep, maintaining nature's freshness<br className="hidden sm:inline" />{" "}
            Experience seafood as nature intended
          </p>
          <button 
            onClick={toggleModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Started
          </button>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm">
              <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-700 font-medium">Fishing Partners</div>
            </div>
            <div className="text-center bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm">
              <div className="text-4xl font-bold text-green-600 mb-2">99.7%</div>
              <div className="text-gray-700 font-medium">Freshness Guarantee</div>
            </div>
            <div className="text-center bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm">
              <div className="text-4xl font-bold text-teal-600 mb-2">24/7</div>
              <div className="text-gray-700 font-medium">Cold Chain Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Features Section */}
      <FeaturesSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Contact Us Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">OceanFresh Chain</h3>
              <p className="text-gray-300">
                Your trusted partner in sustainable seafood supply chain management and logistics solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Seafood Supply Chain</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">B2B Solutions</a></li>
                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Quality Control</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <p className="text-gray-300">Email: info@oceanfresh.com</p>
              <p className="text-gray-300">Phone: +1 (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 OceanFresh Chain. All rights reserved. <span className="text-blue-400">Developed by MarqWon</span></p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className={`bg-white rounded-xl border border-gray-200 max-w-md w-full max-h-[90vh] overflow-y-auto ${step === "verify" ? "max-w-4xl" : ""} shadow-2xl`}>
            <div className="p-4 sm:p-6">
              <button 
                onClick={toggleModal}
                className="ml-auto bg-gray-100 hover:bg-gray-200 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-colors float-right"
              >
                ✕
              </button>

              {/* Message Display */}
              {message.text && (
                <div className={`clear-both p-3 rounded-lg mb-4 ${
                  message.type === "success" ? "bg-green-100 text-green-800 border border-green-200" :
                  message.type === "info" ? "bg-blue-100 text-blue-800 border border-blue-200" :
                  "bg-red-100 text-red-800 border border-red-200"
                }`}>
                  {message.text}
                </div>
              )}

              {/* Login Step */}
              {step === "login" && (
                <div className="clear-both">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Login to Your Account</h2>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="Email Address" 
                        required 
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <input 
                        type="password" 
                        name="password" 
                        placeholder="Password" 
                        autoComplete="current-password" 
                        required 
                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 shadow-md"
                    >
                      {isLoading ? "Logging in..." : "Login"}
                    </button>
                  </form>
                  <p className="text-gray-600 text-center mt-4">
                    Don't have an account?{" "}
                    <button 
                      onClick={() => setStep("register")}
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Register here
                    </button>
                  </p>
                </div>
              )}

              {/* Register Step */}
              {step === "register" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Your Account</h2>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <input 
                      type="text" 
                      name="fullName" 
                      placeholder="Full Name" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Email Address" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input 
                      type="tel" 
                      name="phoneNumber" 
                      placeholder="Phone Number" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <select 
                      name="role" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Role</option>
                      <option value="supplier">Supplier</option>
                      <option value="wholesaler">Wholesaler</option>
                      <option value="distributor">Distributor</option>
                      <option value="retailer">Retailer</option>
                    </select>
                    <input 
                      type="password" 
                      name="password" 
                      placeholder="Password" 
                      autoComplete="new-password" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input 
                      type="password" 
                      name="confirmPassword" 
                      placeholder="Confirm Password" 
                      autoComplete="new-password" 
                      required 
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 shadow-md"
                    >
                      {isLoading ? "Registering..." : "Register"}
                    </button>
                  </form>
                  <p className="text-gray-600 text-center mt-4">
                    Already have an account?{" "}
                    <button 
                      onClick={() => setStep("login")}
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Login here
                    </button>
                  </p>
                </div>
              )}

              {/* Verification Step */}
              {step === "verify" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Company Verification</h2>
                  <form onSubmit={handleVerify} className="space-y-6">
                    {/* Business Information */}
                    <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-300">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Business Information</h3>
                      <div className="space-y-4">
                        <input type="text" name="businessname" placeholder="Business Name" required className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                        <input type="text" name="cinGstin" placeholder="Registration No (CIN / GSTIN)" className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                        <input type="text" name="panGstNumber" placeholder="PAN / GST Number" required className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                    </div>

                    {/* Business Address */}
                    <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-300">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Business Address</h3>
                      <div className="space-y-4">
                        <textarea name="businessAddress" placeholder="Business Address" rows="3" required className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" name="state" placeholder="State" className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                          <input type="text" name="country" placeholder="Country" className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" name="zipCode" placeholder="Zip Code" className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                          <input type="url" name="website" placeholder="Website (optional)" className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                        </div>
                      </div>
                    </div>

                    {/* Document Upload */}
                    <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-300">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Document Upload</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Business Registration Certificate</label>
                          <input type="file" name="registrationCertificate" accept=".pdf,.jpg,.png,.jpeg" required className="w-full text-gray-700" />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Business ID Proof</label>
                          <input type="file" name="businessIdProof" accept=".pdf,.jpg,.png,.jpeg" required className="w-full text-gray-700" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <input type="checkbox" name="agreeTerms" required className="mr-2" />
                      <label className="text-gray-700">I agree to the Terms & Conditions</label>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 shadow-md"
                    >
                      {isLoading ? "Submitting..." : "Submit Verification"}
                    </button>
                  </form>
                </div>
              )}

              {/* OTP Step */}
              {step === "otp" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Email OTP Verification</h2>
                  <form onSubmit={handleOtpVerify} className="space-y-4">
                    <input 
                      type="text" 
                      name="otp" 
                      placeholder="Enter OTP" 
                      required 
                      maxLength="6"
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-center text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 shadow-md"
                    >
                      {isLoading ? "Verifying..." : "Verify OTP"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;