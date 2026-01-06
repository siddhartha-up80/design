"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver to detect active section
  useEffect(() => {
    const sections = [
      { id: "overview", element: document.getElementById("overview") },
      { id: "services", element: document.getElementById("services") },
      { id: "benefits", element: document.getElementById("benefits") },
      { id: "stats", element: document.getElementById("stats") },
      { id: "reviews", element: document.getElementById("reviews") },
    ].filter((section) => section.element);

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    sections.forEach((section) => {
      if (section.element) {
        observer.observe(section.element);
      }
    });

    return () => {
      sections.forEach((section) => {
        if (section.element) {
          observer.unobserve(section.element);
        }
      });
    };
  }, []);

  const servicesDetailed = [
    {
      title: "Installation Systems",
      description:
        "We provide professional installation of all types of systems including plumbing, electrical, and HVAC. Our experienced team ensures that your home infrastructure is installed correctly and efficiently, meeting all safety standards and building codes. From water supply systems to complete electrical rewiring, we handle it all with precision and care.",
    },
    {
      title: "Complete Renovation",
      description:
        "Transform your entire interior with our comprehensive renovation services. We handle everything from initial design consultation to final finishing touches. Whether it's a single room or your entire home, we coordinate all aspects of the renovation including demolition, reconstruction, electrical, plumbing, and finishing work to deliver your dream space.",
    },
    {
      title: "Carpentry & Construction",
      description:
        "Our skilled carpentry team handles everything from simple repairs to complex construction projects including roofing. We work with precision on custom built-ins, structural repairs, deck construction, and restoration work. Quality craftsmanship and attention to detail are our hallmarks in every carpentry project.",
    },
    {
      title: "Metal Constructions",
      description:
        "Specialized in custom metal constructions and installations for both residential and commercial applications. From steel framing and metal railings to decorative metalwork and structural steel installations, we deliver durable and precisely fabricated metal solutions tailored to your specific requirements.",
    },
    {
      title: "Tile & Stoneware",
      description:
        "Expert installation of tiles and stoneware for floors, walls, bathrooms, and kitchens. We work with ceramic, porcelain, natural stone, and specialty tiles. Our meticulous installation process ensures perfect alignment, proper waterproofing, and a flawless finish that will last for years.",
    },
    {
      title: "Flooring Installation",
      description:
        "Professional installation of all types of flooring including parquet, laminate, hardwood, and engineered wood floors. We ensure proper subfloor preparation, precise installation, and beautiful finishing. Our flooring solutions combine durability with aesthetic appeal to enhance any interior space.",
    },
    {
      title: "Interior Painting",
      description:
        "High-quality interior painting services using premium paints and professional techniques. We prepare surfaces properly, protect your furniture and floors, and deliver smooth, even coverage with clean lines. From single accent walls to complete interior painting, we ensure a perfect finish every time.",
    },
    {
      title: "Underfloor Heating",
      description:
        "Expert installation of modern underfloor heating systems for optimal comfort and energy efficiency. We handle both electric and water-based systems, ensuring even heat distribution throughout your space. Our installations are compatible with various floor types and include complete system testing and warranty.",
    },
    {
      title: "Wood Painting & Finishing",
      description:
        "Specialized painting and finishing services for wooden surfaces including doors, window frames, trim, and furniture. We use high-quality wood paints, stains, and protective finishes to enhance the natural beauty of wood while providing long-lasting protection against wear and environmental factors.",
    },
  ];

  const benefits = [
    "Quality at every stage and of the final product",
    "Free consultation and guidance",
    "The best price on the market",
    "Transparent offers",
    "Purchasing materials with additional discount",
    "Warranty depending on the service provided",
    "Strict adherence to established deadlines",
    "Discounts and loyalty bonuses",
  ];

  const stats = [
    { number: "11", label: "years in the market" },
    { number: "200", label: "complex projects completed" },
    { number: "30", label: "loyal customers" },
    { number: "1000", label: "km traveled per month" },
  ];

  const reviews = [
    {
      name: "KrishnaPrakash C",
      time: "4 months ago",
      rating: 5,
      project: "Complete Renovation",
      area: "120 m²",
      title: "Very satisfied!",
      text: "This spring we did a complete renovation of our house with Allround interieur. Complete underfloor heating, flooring, painting, electrical work with new lighting system, wallpaper. The quality and price of work is amazing. Lilian completed the work in the promised time.",
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    },
    {
      name: "Virgil Cervicescu",
      time: "1 year ago",
      rating: 5,
      project: "Full Renovation",
      area: "150 m²",
      title: "Came to keep their promise",
      text: "We did a very complex project with Lilian and his team: full renovation of 1930s apartment. The project included full rework of water, electric, heating and gas installations, full walls plastering, exterior walls and ceilings insulation.",
      image:
        "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80",
    },
    {
      name: "Antonia",
      time: "1 year ago",
      rating: 5,
      project: "Interior Painting",
      area: "80 m²",
      title: "Very professional!",
      text: "Very professional and very clean work. Allround Interieur did several jobs for us and we were always very pleased with the quality, the service and the results.",
      image:
        "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80",
    },
    {
      name: "Zmaj od Bosne",
      time: "1 year ago",
      rating: 5,
      project: "Underfloor Heating",
      area: "100 m²",
      title: "Very satisfied!!",
      text: "Super bedrijf. Komt afspraken na.",
      image:
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - InFloor Style */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#0a2818] via-[#0d4d3d] to-[#0a2818]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="#home"
              whileHover={{ scale: 1.02 }}
              className="flex items-baseline gap-1 cursor-pointer"
            >
              <div className="flex flex-col leading-none">
                <span className="text-[#d4af37] font-bold text-2xl tracking-wider">
                  ALLROUND
                </span>
                <span className="text-white text-xs font-light tracking-widest -mt-0.5">
                  INTERIEUR
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <motion.a
                whileHover={{ color: "#d4af37" }}
                href="#home"
                className="text-white text-sm font-medium transition-colors"
              >
                Home
              </motion.a>
              <motion.a
                whileHover={{ color: "#d4af37" }}
                href="#services"
                className="text-white text-sm font-medium transition-colors"
              >
                Services
              </motion.a>
              <motion.a
                whileHover={{ color: "#d4af37" }}
                href="#gallery"
                className="text-white text-sm font-medium transition-colors"
              >
                Gallery
              </motion.a>
              <motion.a
                whileHover={{ color: "#d4af37" }}
                href="#blogs"
                className="text-white text-sm font-medium transition-colors"
              >
                Blogs
              </motion.a>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Webshop Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, borderColor: "#d4af37" }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block border-2 border-[#d4af37] text-[#d4af37] px-6 py-1.5 rounded-full text-sm font-semibold hover:bg-[#d4af37] hover:text-black transition-all duration-300"
              >
                Contact
              </motion.a>

              {/* Shopping Cart Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hidden md:flex items-center justify-center w-10 h-10 bg-transparent border border-white/20 rounded text-white hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
                aria-label="Contact"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5 text-white"
                aria-label="Menu"
              >
                <motion.span
                  animate={
                    mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }
                  }
                  className="w-6 h-0.5 bg-current transition-all"
                />
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-6 h-0.5 bg-current transition-all"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { rotate: -45, y: -7 }
                      : { rotate: 0, y: 0 }
                  }
                  className="w-6 h-0.5 bg-current transition-all"
                />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#0d4d3d] border-t border-[#d4af37]/20"
            >
              <div className="px-6 py-4 space-y-1">
                {[
                  "Home",
                  "Services",
                  "Gallery",
                  "Blogs",
                  "About us",
                  "Contact us",
                ].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="block py-3 text-white hover:text-[#d4af37] font-medium transition-colors border-b border-white/10"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <div className="pt-4 space-y-2">
                  <a
                    href="mailto:info@allroundinterieur.nl"
                    className="block text-white/80 hover:text-[#d4af37] transition-colors text-sm"
                  >
                    info@allroundinterieur.nl
                  </a>
                  <a
                    href="tel:+31644249037"
                    className="block text-[#d4af37] hover:text-white transition-colors font-semibold text-sm"
                  >
                    +31(0) 6 442 49037
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section - InFloor Style */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2940"
            alt="Construction & Renovation"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            {/* White Card - Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 max-w-md w-full backdrop-blur-sm"
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Construction, repair and renovation services
              </h1>

              <div className="space-y-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">
                    Complete renovation and construction services
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">
                    Rated 5 stars by our customers
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">
                    11 years of experience in the market
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">
                    Clear conditions and digitally signed contracts
                  </p>
                </motion.div>
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full bg-[#0d4d3d] hover:bg-[#0f5e4a] text-white text-center px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300 shadow-lg mb-4"
              >
                Request a quote
              </motion.a>

              <p className="text-center text-gray-700">
                Within <span className="font-bold">8 hours</span> your quote!
              </p>
            </motion.div>
          </div>
        </div>

        {/* Rating Badge - Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
        >
          <div className="bg-gradient-to-r from-gray-900/95 to-black/95 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl flex items-center gap-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-6 h-6 text-[#d4af37]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-white font-bold text-lg">
              Rated with a 9.2
            </span>
          </div>
        </motion.div>
      </section>

      {/* Sticky Tab Navigation */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-4">
            <a
              href="#overview"
              className={`flex items-center gap-2 font-semibold pb-2 border-b-4 transition-all duration-300 ${
                activeSection === "overview"
                  ? "text-[#0d4d3d] border-[#0d4d3d]"
                  : "text-gray-600 border-transparent hover:text-[#0d4d3d]"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="hidden sm:inline">Overview</span>
            </a>
            <a
              href="#services"
              className={`flex items-center gap-2 font-semibold pb-2 border-b-4 transition-all duration-300 ${
                activeSection === "services"
                  ? "text-[#0d4d3d] border-[#0d4d3d]"
                  : "text-gray-600 border-transparent hover:text-[#0d4d3d]"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="hidden sm:inline">Services</span>
            </a>
            <a
              href="#benefits"
              className={`flex items-center gap-2 font-semibold pb-2 border-b-4 transition-all duration-300 ${
                activeSection === "benefits"
                  ? "text-[#0d4d3d] border-[#0d4d3d]"
                  : "text-gray-600 border-transparent hover:text-[#0d4d3d]"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="hidden sm:inline">Advantages</span>
            </a>
            <a
              href="#stats"
              className={`flex items-center gap-2 font-semibold pb-2 border-b-4 transition-all duration-300 ${
                activeSection === "stats"
                  ? "text-[#0d4d3d] border-[#0d4d3d]"
                  : "text-gray-600 border-transparent hover:text-[#0d4d3d]"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="hidden sm:inline">About Us</span>
            </a>
            <a
              href="#reviews"
              className={`flex items-center gap-2 font-semibold pb-2 border-b-4 transition-all duration-300 ${
                activeSection === "reviews"
                  ? "text-[#0d4d3d] border-[#0d4d3d]"
                  : "text-gray-600 border-transparent hover:text-[#0d4d3d]"
              }`}
            >
              <svg
                className="w-5 h-5 text-[#d4af37]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="hidden sm:inline">Reviews</span>
            </a>
          </div>
        </div>
      </div>

      {/* About Section - InFloor Style */}
      <section id="overview" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                ALLROUND Interieur has been providing professional construction,
                repair, and renovation services since 2014. Whether you need a
                complete interior renovation, underfloor heating installation,
                or specialized carpentry work, we deliver quality craftsmanship
                with transparent pricing and clear communication.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                With over 200 successfully completed projects and 11 years of
                experience in the Amsterdam area, we offer comprehensive
                solutions from a single provider. Our team handles everything
                from initial consultation to final delivery.
              </p>

              <p className="text-gray-800 font-semibold text-xl mb-6">
                Why choose ALLROUND Interieur:
              </p>

              <div className="space-y-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg">
                    Complete service: from consultation to installation
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg">
                    Rated 5 stars based on customer reviews
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg">
                    Projects completed within agreed timelines
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5">
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg">
                    Clear conditions and professional documentation
                  </p>
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block bg-[#0d4d3d] hover:bg-[#0f5e4a] text-white text-center px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300 shadow-lg"
                >
                  Request a quote
                </motion.a>
                <motion.a
                  href="#pricing"
                  whileHover={{ scale: 1.02 }}
                  className="inline-block text-[#0d4d3d] hover:text-[#0f5e4a] text-center px-8 py-4 font-semibold text-lg underline transition-colors"
                >
                  Or view our rates first
                </motion.a>
              </div>
            </motion.div>

            {/* Right Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1974"
                  alt="ALLROUND Interieur Professional"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Knowledge Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#0d4d3d] rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-[#d4af37]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                </svg>
              </div>
              <span className="text-[#0d4d3d] font-semibold uppercase tracking-wider text-sm">
                Knowledge
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              What services does ALLROUND Interieur offer?
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Services Section - Interactive Tab Style */}
      <section
        id="services"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#0d4d3d] rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-[#d4af37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <span className="text-[#0d4d3d] font-semibold uppercase tracking-wider text-sm">
                Our Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              We deliver an ALL-IN concept
            </h2>
            <p className="text-gray-700 text-lg max-w-4xl leading-relaxed">
              Looking for comprehensive renovation and construction services?
              ALLROUND Interieur takes care of everything from start to finish.
              We handle the complete process: from initial consultation and
              planning to final installation and finishing. Our team of
              specialists work seamlessly together to deliver your project on
              time and within budget.
            </p>
          </motion.div>

          {/* Interactive Service Tabs */}
          <div className="grid lg:grid-cols-[400px_1fr] gap-8 lg:gap-12">
            {/* Left Side - Service List */}
            <div className="space-y-3">
              {servicesDetailed.map((service, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveService(index)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ x: 5 }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    activeService === index
                      ? "bg-[#0d4d3d] text-white shadow-lg"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                        activeService === index
                          ? "bg-[#d4af37] text-black"
                          : "bg-[#0d4d3d] text-white"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                          activeService === index
                            ? "text-[#d4af37]"
                            : "text-gray-500"
                        }`}
                      >
                        Service {index + 1}
                      </div>
                      <div className="font-semibold text-base leading-tight">
                        {service.title}
                      </div>
                    </div>
                    {activeService === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="shrink-0"
                      >
                        <div className="w-1 h-12 bg-[#d4af37] rounded-full"></div>
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Right Side - Service Content */}
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                    {servicesDetailed[activeService].title}
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    {servicesDetailed[activeService].description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-1">
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        Professional execution by experienced specialists
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-1">
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        High-quality materials and tools
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-1">
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        Warranty and after-service support
                      </p>
                    </div>
                  </div>

                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block bg-[#0d4d3d] hover:bg-[#0f5e4a] text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-300 shadow-lg"
                  >
                    Request a quote for this service
                  </motion.a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-black px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all duration-300"
            >
              I want a consultation
            </a>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              What do we offer you through
              <br />
              each service?
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-full flex items-center justify-center mb-4"
                  >
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                  <p className="text-gray-700 font-medium leading-relaxed">
                    {benefit}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <a
              href="#contact"
              className="inline-block bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-black px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all duration-300"
            >
              I want a consultation
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        id="stats"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              About <span className="text-[#d4af37]">ALLROUND</span> Interieur
              <br />
              in numbers:
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#d4af37] mb-4"
                >
                  {stat.number}
                </motion.div>
                <p className="text-lg sm:text-xl text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section - InFloor Style */}
      <section
        id="reviews"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What our customers say
            </h2>
            <div className="inline-flex items-center gap-3 bg-gray-50 px-6 py-3 rounded-lg">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-[#d4af37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-bold text-xl text-gray-900">
                Rated with a 9.2
              </span>
            </div>
          </motion.div>

          {/* Reviews Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 sm:h-56">
                  <Image
                    src={review.image}
                    alt={review.project}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Name */}
                  <h4 className="font-bold text-lg text-gray-900 mb-2">
                    {review.name}
                  </h4>

                  {/* Project Details */}
                  <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                    <svg
                      className="w-4 h-4 text-[#0d4d3d]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="font-semibold">{review.area}</span>
                    <span>{review.project}</span>
                  </div>

                  {/* Title */}
                  {review.title && (
                    <h5 className="font-bold text-gray-900 mb-2">
                      {review.title}
                    </h5>
                  )}

                  {/* Review Text */}
                  <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                    "{review.text}"
                  </p>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[#d4af37]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Get in touch with our construction expert
            </h2>
            <p className="text-lg text-gray-600">
              Our expert will review your requirements, suggest the right
              solutions,
              <br className="hidden sm:block" />
              and guide you on costs and timelines. We will get back to you at
              the earliest.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-50 to-white p-8 sm:p-10 rounded-2xl shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900 text-center">
              Complete the form
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="John Doe*"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="+1324 454 556*"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="john@mail.com*"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your message...*"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all resize-none"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-black px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-lg text-gray-700 mb-4">
              <span className="text-[#d4af37] font-bold">ALLROUND</span>{" "}
              Interieur offers construction, repair and renovation services from
              a single provider.
            </p>
            <p className="text-xl font-bold text-gray-900">
              Get a free consultation from an ALLROUND Interior expert
              <br />
              by filling out the form above.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#d4af37] text-black font-bold px-3 py-1 text-xl">
                  ALLROUND
                </div>
                <span className="font-light text-xl">Interieur</span>
              </div>
              <p className="text-gray-400 mb-2">Amsterdam, Nederland</p>
              <a
                href="tel:+31644249037"
                className="text-gray-400 hover:text-[#d4af37] transition-colors block mb-2"
              >
                +31(0) 6 442 49037
              </a>
              <a
                href="mailto:info@allroundinterieur.nl"
                className="text-gray-400 hover:text-[#d4af37] transition-colors block"
              >
                info@allroundinterieur.nl
              </a>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#home"
                    className="hover:text-[#d4af37] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-[#d4af37] transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-[#d4af37] transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-[#d4af37] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-lg">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/allroundinterieur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#d4af37] transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} ALLROUND Interieur. All rights
              reserved.
            </p>
            <p className="text-sm text-gray-400">
              Created by BRIDGE Business Solutions
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
