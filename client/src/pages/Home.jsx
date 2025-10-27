
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import StatsCounter from "../components/StatsCounter";
import Testimonial from "../components/Testimonial";
import BackgroundEffects from "../components/BackgroundEffects";
import GlitchText from "../components/GlitchText";
import WorldMap from "../components/WorldMap";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

  const services = [
    {
      icon: "fa-search",
      title: "Sourcing & Procurement",
      description:
        "Connect with verified suppliers globally. Quality inspection, sampling, and order management.",
      // features: ["Supplier verification", "Quality audit", "Price negotiation"],
    },
    {
      icon: "fa-shipping-fast",
      title: "Logistics & Shipping",
      description:
        "Comprehensive freight management by air, sea, or land with real-time tracking.",
      // features: ["Freight forwarding", "Warehousing", "Shipment tracking"],
    },
    {
      icon: "fa-file-contract",
      title: "Customs & Compliance",
      description:
        "Expert guidance on import/export formalities and international regulations.",
      // features: ["IEC registration", "Customs clearance", "Documentation"],
    },
    {
      icon: "fa-chart-line",
      title: "Consultation & Strategy",
      description:
        "Empowering your business with insights and strategy for global market entry.",
      // features: [
      //   "Market research",
      //   "Risk management",
      //   "Supply chain optimization",
      // ],
    },
  ];

  const stats = [
    { value: 10, suffix: "+", label: "Global Businesses" },
    { value:2, suffix: "+", label: "Continent " },
    { value: 50, suffix: "+", label: "Shipments Completed" },
    { value: 99, suffix: "%", label: "Satisfaction Rate" },
  ];

  const values = [
    {
      icon: "fa-handshake",
      title: "Integrity",
      description: "Honesty, fairness, and accountability",
    },
    {
      icon: "fa-lightbulb",
      title: "Innovation",
      description: "Leveraging technology for smarter trade",
    },
    {
      icon: "fa-users",
      title: "Customer Focus",
      description: "Tailored solutions for your goals",
    },
    {
      icon: "fa-leaf",
      title: "Sustainability",
      description: "Responsible global trade practices",
    },
  ];
 const vehicals = [
   {
     title: "Truck Freight",
     description: "Reliable inland transport for smooth domestic delivery.",
     icon: "fas fa-truck-moving",
     image: "/img/services/ser-1.jpg",
   },
   {
     title: "Air Freight",
     description: "Fast and secure international air cargo.",
     icon: "fas fa-plane-departure",
     image: "/img/services/ser-2.jpg",
   },
   {
     title: "Ship Freight",
     description: "Cost-effective ocean shipping worldwide.",
     icon: "fas fa-ship",
     image: "/img/services/ser-3.jpg",
   },
   {
     title: "Train Freight",
     description: "Eco-friendly rail transport for bulk goods.",
     icon: "fas fa-train",
     image: "/img/services/ser-4.jpg",
   },
 ];

  const faqs = [
    {
      question: "What is T-ImoExo and what services do you provide?",
      answer: "T-ImoExo is an India-based Import-Export and Trade Solutions company headquartered in Pune. We help businesses with global sourcing, export documentation, logistics, compliance, and market expansion through trusted international networks."
    },
    {
      question: "Which countries does T-ImoExo operate with?",
      answer: "We operate across major trade corridors — India, the Middle East, Europe, and Southeast Asia — ensuring smooth exports from ports like Nhava Sheva, Mumbai, and Chennai."
    },
    {
      question: "Why choose a Pune-based import-export partner like T-ImoExo?",
      answer: "Choosing a local Pune-based partner helps with faster communication, document handling, and customs coordination at major ports while giving you reliable on-ground support in India."
    },
    {
      question: "What products can T-ImoExo help export or import?",
      answer: "We specialize in agri products (onions, grains, spices), industrial materials, and FMCG goods — handling sourcing, packaging, and global shipping documentation."
    },
    {
      question: "How can I start an export business with T-ImoExo?",
      answer: "You can begin by filling our online enquiry form or WhatsApp us. Our trade consultants guide you through documentation, product selection, port handling, and compliance within 3 business days."
    }
  ];

  return (
    <>
      <SEO 
        title="T-ImoExo International"
        description="T-ImoExo is a trusted Import-Export and Trade Solutions company in Pune, India, offering sourcing, logistics, documentation, and global business support."
        keywords="Import Export Company Pune, Export Services India, Global Trade Solutions, Export from India, International Logistics, Sourcing Company Pune"
        canonical="https://t-imoexo.com/"
      />
      <div className="bg-white">
        <BackgroundEffects />

        <section
          ref={heroRef}
          className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6"
        >
          {/* Background */}
          <motion.div
            style={{ y }}
            className="absolute inset-0 bg-[url('/img/bg/bg2.jpg')] bg-cover bg-center opacity-30 sm:opacity-40"
          />

          {/* Floating Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ y: [0, -20, 0], rotateZ: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-5 w-40 h-40 sm:w-72 sm:h-72 bg-gradient-to-br from-accent-200/30 to-accent-200/30 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ y: [0, 30, 0], rotateZ: [0, -5, 0] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-10 right-5 w-60 h-60 sm:w-96 sm:h-96 bg-gradient-to-br from-accent-200/30 to-accent-200/30 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              className="absolute top-1/2 right-1/4 w-40 h-40 sm:w-64 sm:h-64 bg-gradient-to-br from-accent-200/20 to-accent-200/20 rounded-full blur-xl"
            />
          </div>

          {/* Content */}
          <motion.div
            style={{ opacity, scale }}
            className="relative z-10 text-center max-w-xl pb-2 mt-20 sm:max-w-3xl mx-auto"
          >
            <GlitchText>
              <h1 className="font-display text-5xl md:text-5xl mb-5 font-bold leading-snug md:leading-tight">
                Connecting Businesses to <br />
                <motion.span
                  className="mb-15 text-accent-600 font-bold bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] bg-clip-text text-transparent"
                  animate={{ color: ["#172f6e", "#1e3a8a", "#172f6e"] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  the Global Market
                </motion.span>
              </h1>
            </GlitchText>

            <motion.p
              className="text-base font-bold sm:text-xl  text-gray-700 mb-6 sm:mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              End-to-End Import & Export Solutions. Start Your Export Journey
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    boxShadow: "0 15px 30px rgba(15,23,42,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] text-white text-lg font-bold rounded-xl shadow-lg"
                >
                  Get a Free Consultation{" "}
                  <i className="fas fa-arrow-right ml-2"></i>
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* ------------------ STATS SECTION ------------------ */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-b from-white to-[#E0F2FE]/60">
        {/* Animated World Map Gradient Background */}
        <motion.div
          className="absolute inset-0 opacity-30 bg-[url('/world-map-pattern.svg')] bg-cover bg-center"
          animate={{ opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Animated Light Wave Gradient */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 20% 40%, rgba(13,148,136,0.1) 0%, transparent 60%)",
              "radial-gradient(circle at 80% 60%, rgba(30,58,138,0.1) 0%, transparent 60%)",
              "radial-gradient(circle at 20% 40%, rgba(13,148,136,0.1) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#0f172a]">
            Our <span className="text-[#0D9488]">Global Impact</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  scale: 1.07,
                  y: -6,
                  boxShadow: "0 20px 40px rgba(13,148,136,0.3)",
                }}
                className="p-8 bg-white/80 rounded-2xl backdrop-blur-md border border-gray-100 shadow-lg transition-all duration-300"
              >
                <motion.div
                  className="text-5xl font-extrabold mb-2 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#16A34A] bg-clip-text text-transparent"
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 1, -1, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                  <StatsCounter end={stat.value} suffix={stat.suffix} />
                </motion.div>

                <motion.p
                  className="text-gray-700 font-semibold tracking-wide"
                  animate={{
                    color: ["#1E3A8A", "#0D9488", "#15803D", "#1E3A8A"],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
            {/* <WorldMap /> */}
        {/* Bottom Overlay for Depth */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0D9488]/10 to-transparent" />
      </section>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-24 mt-20"
      >
        {/* Section Heading */}
        <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] bg-clip-text text-transparent">
            Our Freight
          </span>{" "}
          <span className="text-accent-600">Services</span>
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicals.map((vehicals, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              {/* Image */}
              <img
                src={vehicals.image}
                alt={vehicals.title}
                className="w-full h-40 object-cover"
              />

              {/* Content */}
              <div className="p-8 text-center">
                {/* Icon */}
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] rounded-xl flex items-center justify-center mb-4 shadow-lg mx-auto"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`${vehicals.icon} text-white text-xl`}></i>
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                  {vehicals.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700">{vehicals.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ------------------ WHY CHOOSE T-IMOEXO ------------------ */}
      <section className="py-32 relative overflow-hidden">
        {/* Animated background gradients */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(30,58,138,0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 80% 50%, rgba(13,148,136,0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 20% 50%, rgba(30,58,138,0.15) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0F2FE]/70 via-white/60 to-[#D1FAE5]/70 backdrop-blur-[2px]" />

        <div className="relative z-10 container mx-auto px-4">
          <motion.h2
            className="font-display text-5xl font-bold text-center mb-16"
            animate={{
              color: ["#1E3A8A", "#0D9488", "#1E3A8A"],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Why Choose <span className="text-accent-600">T-Imoexo</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 15px 35px rgba(13,148,136,0.2)",
                }}
                className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              >
                <motion.div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg bg-gradient-to-br from-[#1E3A8A] to-[#0D9488]"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <i className={`fas ${value.icon} text-white text-3xl`}></i>
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------ OUR CORE SERVICES ------------------ */}
      <section className="py-32 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 25% 40%, rgba(13,148,136,0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 75% 60%, rgba(30,58,138,0.15) 0%, transparent 60%)",
              "radial-gradient(circle at 25% 40%, rgba(13,148,136,0.15) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0F2FE]/70 via-white/60 to-[#D1FAE5]/70 backdrop-blur-[2px]" />

        <div className="relative z-10 container mx-auto px-4">
          <motion.h2
            className="font-display text-5xl font-bold text-center mb-16"
            animate={{
              color: ["#1E3A8A", "#0D9488", "#1E3A8A"],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Our Core <span className="text-accent-600">Services</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(30,58,138,0.25)",
                }}
                transition={{ duration: 0.4 }}
                className="bg-white/80 backdrop-blur-md border border-gray-100 p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <motion.div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] mx-auto"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <i className={`fas ${s.icon} text-white text-3xl`}></i>
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                  {s.title}
                </h3>
                <p className="text-gray-700 mb-4 text-center">
                  {s.description}
                </p>
                {/* <ul className="text-sm text-gray-600 space-y-1 text-left max-w-[90%] mx-auto">
                  {s.features.map((f, index) => (
                    <li key={index}>• {f}</li>
                  ))}
                </ul> */}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------ TESTIMONIALS ------------------ */}
      <section className="py-32 relative overflow-hidden">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              // Subtle, multi-layered gradients that flow softly
              "radial-gradient(circle at 20% 45%, rgba(13,148,136,0.10) 0%, transparent 55%), radial-gradient(circle at 85% 55%, rgba(30,58,138,0.10) 0%, transparent 65%)",
              "radial-gradient(circle at 15% 40%, rgba(13,148,136,0.08) 0%, transparent 50%), radial-gradient(circle at 90% 60%, rgba(30,58,138,0.12) 0%, transparent 70%)",
              "radial-gradient(circle at 20% 45%, rgba(13,148,136,0.10) 0%, transparent 55%), radial-gradient(circle at 85% 55%, rgba(30,58,138,0.10) 0%, transparent 65%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Soft overlay for color balance */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0F2FE]/80 via-white/70 to-[#D1FAE5]/80 backdrop-blur-sm" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h2
            className="font-display text-5xl font-bold mb-16"
            animate={{
              color: ["#1E3A8A", "#0D9488", "#1E3A8A"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            What Our <span className="text-teal-600">Clients Say</span>
          </motion.h2>

          <Testimonial />
        </div>
      </section>

      {/* ------------------ FAQ Section ------------------ */}
      <section className="py-20 relative bg-gradient-to-b from-white via-blue-50/30 to-white">
        <FAQ faqs={faqs} />
      </section>

      {/* ------------------ CTA (UNCHANGED) ------------------ */}
      <section className="py-32 relative overflow-hidden">
        {/* Elegant moving gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E0F2FE] via-white to-[#D1FAE5]" />

        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(15, 23, 42, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(30, 58, 138, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(15, 23, 42, 0.3) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="font-display text-4xl md:text-6xl font-bold text-gray-900 mb-8"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ready to{" "}
              <motion.span
                animate={{
                  color: ["#1E3A8A", "#0D9488", "#15803D", "#1E3A8A"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                Transform Your Global Trade?
              </motion.span>
            </motion.h2>

            <p className="text-xl text-gray-700 mb-12">
              Join hundreds of businesses already succeeding with{" "}
              <motion.span
                animate={{
                  color: ["#0D9488", "#1E3A8A", "#0D9488"],
                }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                T-Imoexo International
              </motion.span>
            </p>

            <Link to="/contact">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(15, 23, 42, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] text-white text-lg font-bold rounded-xl shadow-2xl shadow-blue-900/30 hover:from-[#0D9488] hover:to-[#1E3A8A] transition-all duration-300"
              >
                Get Started Today
                <i className="fas fa-arrow-right ml-3"></i>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
};
export default Home;