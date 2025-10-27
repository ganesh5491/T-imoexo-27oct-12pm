import { motion } from "framer-motion";

const Footer = () => {
  const footerLinks = {
    Solutions: ["Global Sourcing", "Logistics", "Analytics", "Compliance"],
    Company: ["About Us", "Careers", "Partners", "News"],
    Resources: ["Blog", "Case Studies", "Documentation", "Support"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  const colorCycle = ["#1E3A8A", "#0D9488", "#15803D", "#1E3A8A"];

  const socialIcons = [
    { icon: "linkedin-in", gradient: "from-[#0A66C2] to-[#004182]" },
    { icon: "twitter", gradient: "from-[#1DA1F2] to-[#0D8ED9]" },
    { icon: "facebook-f", gradient: "from-[#1877F2] to-[#0D4D9D]" },
    {
      icon: "instagram",
      gradient: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Background Gradient / Blobs */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(30,58,138,0.2) 0%, transparent 60%)",
            "radial-gradient(circle at 80% 70%, rgba(13,148,136,0.2) 0%, transparent 60%)",
            "radial-gradient(circle at 50% 50%, rgba(220,38,38,0.2) 0%, transparent 60%)",
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#E0F2FE]/50 via-white/30 to-[#D1FAE5]/50 backdrop-blur-[2px] -z-20" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Top Footer Content */}
        <div className="flex flex-col lg:flex-row gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:flex-1 flex flex-col items-center lg:items-start">
            <div className="flex items-center space-x-3 mb-4">
              <motion.div
                animate={{ color: colorCycle }}
                transition={{ duration: 5, repeat: Infinity }}
                whileHover={{ scale: 1.05, fontWeight: 700 }}
                className="w-15 h-15 bg-gradient-to-br from-accent-400 to-accent-500 rounded-lg flex items-center justify-center font-bold text-4xl shadow-lg text-gray-900"
              >
                T
              </motion.div>
              <div className="text-center lg:text-left">
                <motion.div
                  animate={{ color: colorCycle }}
                  transition={{ duration: 5, repeat: Infinity }}
                  whileHover={{ scale: 1.05, fontWeight: 700 }}
                  className="font-display font-bold text-2xl md:text-3xl"
                >
                  IMOEXO
                </motion.div>
                <motion.div
                  animate={{ color: colorCycle }}
                  transition={{ duration: 5, repeat: Infinity }}
                  whileHover={{ scale: 1.05, fontWeight: 600 }}
                  className="tracking-widest text-lg md:text-xl"
                >
                  INTERNATIONAL
                </motion.div>
              </div>
            </div>
            <p className="text-gray-700 mb-4 text-base max-w-md text-center lg:text-left">
              Empowering global trade with innovative solutions, data-driven
              insights, and seamless logistics since 2010.
            </p>

            <motion.div
              className="flex items-center gap-2 mb-6 text-center lg:text-left"
              whileHover={{ scale: 1.02 }}
            >
              <i className="fas fa-phone text-accent-600"></i>
              <a
                href="tel:+918237439036"
                className="text-gray-800 font-semibold hover:text-accent-600 transition-colors"
              >
                +91 82374 39036
              </a>
            </motion.div>

            <div className="flex space-x-4 justify-center lg:justify-start mt-4">
              {socialIcons.map((item) => (
                <motion.a
                  key={item.icon}
                  href={`https://${item.icon}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                  whileHover={{
                    scale: [1, 1.15, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <i className={`fab fa-${item.icon} text-white text-2xl`} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="lg:flex-[2] grid grid-cols-2 md:grid-cols-4 gap-6 text-center lg:text-left">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <motion.h3
                  animate={{ color: colorCycle }}
                  transition={{ duration: 5, repeat: Infinity }}
                  whileHover={{ scale: 1.05, fontWeight: 700 }}
                  className="font-display font-semibold mb-2 text-lg md:text-xl"
                >
                  {category}
                </motion.h3>
                <ul className="space-y-1">
                  {links.map((link) => (
                    <li key={link}>
                      <motion.a
                        whileHover={{ x: 3, scale: 1.05, fontWeight: 600 }}
                        href="#"
                        className="text-base text-gray-700 transition-all"
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col justify-center items-center space-y-2 text-center">
            <motion.p
              animate={{ color: colorCycle }}
              transition={{ duration: 5, repeat: Infinity }}
              whileHover={{ scale: 1.05, fontWeight: 600 }}
              className="text-base md:text-lg"
            >
              © 2025 Imoexo International. All rights reserved.
            </motion.p>
            <div className="text-base md:text-lg text-gray-400">
              <span>
                Designed by{" "}
                <a
                target="_blank"
                  href="https://cybaemtech.com/"
                  className="text-accent-400 hover:underline"
                >
                  Cybaem Tech
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
