// // import { motion, AnimatePresence } from "framer-motion";
// // import { useState } from "react";
// // import { useCart } from "../contexts/CartContext";
// // import BackgroundEffects from "../components/BackgroundEffects";
// // import GlitchText from "../components/GlitchText";

// // const Solutions = () => {
// //   const { addToCart } = useCart();
// //   const [selectedProduct, setSelectedProduct] = useState(null);
// //   const [showAll, setShowAll] = useState(false);

// //   const products = [
// //     {
// //       id: 1,
// //       name: "Industrial Machinery",
// //       category: "Machinery & Tools",
// //       price: 25000,
// //       image: "/img/products/Media (1).jpg",
// //       description:
// //         "High-performance industrial machinery for manufacturing and production facilities.",
// //       features: [
// //         "Heavy-duty construction",
// //         "Energy efficient",
// //         "Low maintenance",
// //         "5-year warranty",
// //       ],
// //     },
// //     {
// //       id: 2,
// //       name: "Electronic Components",
// //       category: "Electronics & Electrical",
// //       price: 150,
// //       image: "/img/products/Media (2).jpg",
// //       description:
// //         "Premium quality electronic components for various applications.",
// //       features: [
// //         "ISO certified",
// //         "Global standards",
// //         "Bulk quantities",
// //         "Fast delivery",
// //       ],
// //     },
// //     {
// //       id: 3,
// //       name: "Consumer Electronics",
// //       category: "Consumer Products",
// //       price: 450,
// //       image: "/img/products/Media (3).jpg",
// //       description:
// //         "Latest consumer electronics with international quality standards.",
// //       features: [
// //         "Latest technology",
// //         "Warranty included",
// //         "After-sales support",
// //         "Competitive pricing",
// //       ],
// //     },
// //     {
// //       id: 4,
// //       name: "Food & Agro Products",
// //       category: "Food & Commodities",
// //       price: 80,
// //       image: "/img/products/Media (4).jpg",
// //       description:
// //         "Fresh and processed food products with global certifications.",
// //       features: [
// //         "Quality certified",
// //         "Fresh supply",
// //         "Competitive rates",
// //         "Bulk orders",
// //       ],
// //     },
// //     {
// //       id: 5,
// //       name: "Spare Parts",
// //       category: "Machinery & Tools",
// //       price: 200,
// //       image: "/img/products/Media (5).jpg",
// //       description: "Genuine spare parts for various machinery and equipment.",
// //       features: [
// //         "OEM quality",
// //         "Wide compatibility",
// //         "Fast shipping",
// //         "Bulk discounts",
// //       ],
// //     },
// //     {
// //       id: 6,
// //       name: "Industrial Raw Materials",
// //       category: "Industrial Components",
// //       price: 500,
// //       image: "/img/products/Media (7).jpg",
// //       description: "High-grade industrial raw materials for manufacturing.",
// //       features: [
// //         "Premium quality",
// //         "Certified suppliers",
// //         "Bulk availability",
// //         "Custom grades",
// //       ],
// //     },
// //   ];

// //   const displayedProducts = showAll ? products : products.slice(0, 6);

// //   const handleAddToCart = (product) => addToCart(product);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white pt-32 pb-20 relative overflow-hidden">
// //       <BackgroundEffects />

// //       <div className="container mx-auto px-4 relative z-10">
// //         {/* Header Section */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-center mb-20"
// //         >
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.2 }}
// //             className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-cyan-100 to-blue-100 border border-cyan-300 rounded-full text-cyan-800 font-medium shadow-md"
// //           >
// //             Explore Our Offerings
// //           </motion.div>

// //           <GlitchText className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
// //             Product{" "}
// //             <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
// //               Catalog
// //             </span>
// //           </GlitchText>

// //           <motion.p
// //             className="text-lg text-gray-700 max-w-3xl mx-auto"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ delay: 0.4 }}
// //           >
// //             "High-quality, globally compliant, and competitively priced — that’s
// //             the T-Imoexo promise."
// //           </motion.p>
// //         </motion.div>

// //         {/* Product Grid */}
// //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
// //           {displayedProducts.map((product, index) => (
// //             <motion.div
// //               key={product.id}
// //               initial={{ opacity: 0, y: 50 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: index * 0.1 }}
// //               whileHover={{
// //                 y: -8,
// //                 scale: 1.02,
// //                 boxShadow:
// //                   "0 10px 25px rgba(0,0,0,0.08), 0 0 15px rgba(0,0,0,0.04)",
// //               }}
// //               className="bg-white rounded-2xl border border-gray-100 shadow-[0_6px_20px_rgba(0,0,0,0.05)] overflow-hidden cursor-pointer transition-all"
// //               onClick={() => setSelectedProduct(product)}
// //             >
// //               <div className="relative h-64 overflow-hidden">
// //                 <img
// //                   src={product.image}
// //                   alt={product.name}
// //                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
// //                 />
// //                 <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-sm font-semibold rounded-full shadow-md">
// //                   ${product.price}
// //                 </div>
// //               </div>

// //               <div className="p-6">
// //                 <div className="text-sm text-cyan-600 font-medium mb-1">
// //                   {product.category}
// //                 </div>
// //                 <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
// //                   {product.name}
// //                 </h3>
// //                 <p className="text-gray-700 text-sm mb-4 line-clamp-2">
// //                   {product.description}
// //                 </p>

// //                 <div className="flex gap-3">
// //                   <motion.button
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.95 }}
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       handleAddToCart(product);
// //                     }}
// //                     className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all text-sm"
// //                   >
// //                     <i className="fas fa-cart-plus mr-2"></i>Add to Cart
// //                   </motion.button>

// //                   <motion.button
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.95 }}
// //                     className="px-4 py-2 bg-white border-2 border-cyan-500 text-gray-800 font-semibold rounded-lg hover:bg-cyan-50 transition-all text-sm"
// //                   >
// //                     Buy Now
// //                   </motion.button>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </div>

// //         {/* View All Button */}
// //         {!showAll && products.length > 6 && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             whileInView={{ opacity: 1 }}
// //             viewport={{ once: true }}
// //             className="text-center"
// //           >
// //             <motion.button
// //               whileHover={{ scale: 1.05, y: -3 }}
// //               whileTap={{ scale: 0.95 }}
// //               onClick={() => setShowAll(true)}
// //               className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
// //             >
// //               View All Products <i className="fas fa-arrow-down ml-2"></i>
// //             </motion.button>
// //           </motion.div>
// //         )}

// //         {/* Why Buy Section */}
// //         {/* Why Buy Section */}
// //         <motion.div
// //           initial={{ opacity: 0 }}
// //           whileInView={{ opacity: 1 }}
// //           viewport={{ once: true }}
// //           className="mb-24 mt-24"
// //         >
// //           <motion.h2
// //             className="font-display text-4xl md:text-5xl font-bold text-center mb-16"
// //             whileInView={{ scale: [0.9, 1] }}
// //             viewport={{ once: true }}
// //           >
// //             <span className="bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] bg-clip-text text-transparent">
// //               Why Buy
// //             </span>{" "}
// //             <span className="text-accent-600">From Us</span>
// //           </motion.h2>

// //           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
// //             {[
// //               {
// //                 icon: "fa-check-circle",
// //                 title: "Verified Suppliers",
// //                 desc: "International suppliers with proven track records",
// //                 color: "from-cyan-500 to-blue-600",
// //               },
// //               {
// //                 icon: "fa-shield-alt",
// //                 title: "Quality Control",
// //                 desc: "Strict quality control and packaging standards",
// //                 color: "from-blue-500 to-indigo-600",
// //               },
// //               {
// //                 icon: "fa-tags",
// //                 title: "Competitive Pricing",
// //                 desc: "Best pricing and flexible payment terms",
// //                 color: "from-teal-500 to-cyan-600",
// //               },
// //               {
// //                 icon: "fa-truck",
// //                 title: "Delivery Support",
// //                 desc: "Complete delivery and customs support",
// //                 color: "from-sky-500 to-blue-700",
// //               },
// //             ].map((item, index) => (
// //               <motion.div
// //                 key={index}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ delay: index * 0.1 }}
// //                 whileHover={{ y: -15, scale: 1.05 }}
// //                 className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
// //               >
// //                 <motion.div
// //                   className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-6 shadow-lg mx-auto`}
// //                   whileHover={{ rotate: 360, scale: 1.1 }}
// //                   transition={{ duration: 0.6 }}
// //                 >
// //                   <i className={`fas ${item.icon} text-white text-2xl`}></i>
// //                 </motion.div>
// //                 <h3 className="font-display text-xl font-bold text-gray-900 mb-3 text-center">
// //                   {item.title}
// //                 </h3>
// //                 <p className="text-gray-700 text-center">{item.desc}</p>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </motion.div>
// //       </div>

// //       {/* Product Detail Modal */}
// //       <AnimatePresence>
// //         {selectedProduct && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
// //             onClick={() => setSelectedProduct(null)}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.9, y: 20 }}
// //               animate={{ scale: 1, y: 0 }}
// //               exit={{ scale: 0.9, y: 20 }}
// //               className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100"
// //               onClick={(e) => e.stopPropagation()}
// //             >
// //               <div className="relative">
// //                 <button
// //                   onClick={() => setSelectedProduct(null)}
// //                   className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-all"
// //                 >
// //                   <i className="fas fa-times text-gray-700"></i>
// //                 </button>

// //                 <div className="grid md:grid-cols-2 gap-8 p-8">
// //                   <div className="relative h-96 rounded-2xl overflow-hidden bg-gray-100 shadow-inner">
// //                     <img
// //                       src={selectedProduct.image}
// //                       alt={selectedProduct.name}
// //                       className="w-full h-full object-cover"
// //                     />
// //                   </div>

// //                   <div>
// //                     <div className="text-sm text-cyan-600 font-medium mb-2">
// //                       {selectedProduct.category}
// //                     </div>
// //                     <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">
// //                       {selectedProduct.name}
// //                     </h2>
// //                     <div className="text-4xl font-bold text-cyan-600 mb-6">
// //                       ${selectedProduct.price}
// //                     </div>

// //                     <p className="text-gray-700 mb-6">
// //                       {selectedProduct.description}
// //                     </p>

// //                     <div className="mb-6">
// //                       <h3 className="font-bold text-gray-900 mb-3">
// //                         Key Features:
// //                       </h3>
// //                       <ul className="space-y-2">
// //                         {selectedProduct.features.map((feature, idx) => (
// //                           <li
// //                             key={idx}
// //                             className="flex items-center text-gray-700"
// //                           >
// //                             <div className="w-2 h-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full mr-3" />
// //                             {feature}
// //                           </li>
// //                         ))}
// //                       </ul>
// //                     </div>

// //                     <div className="flex gap-4">
// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={() => {
// //                           handleAddToCart(selectedProduct);
// //                           setSelectedProduct(null);
// //                         }}
// //                         className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
// //                       >
// //                         <i className="fas fa-cart-plus mr-2"></i>Add to Cart
// //                       </motion.button>

// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         className="flex-1 px-6 py-3 bg-white border-2 border-cyan-500 text-gray-800 font-semibold rounded-xl hover:bg-cyan-50 transition-all"
// //                       >
// //                         Buy Now
// //                       </motion.button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </div>
// //   );
// // };

// // export default Solutions;
// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect } from "react";
// import { useCart } from "../contexts/CartContext";
// import BackgroundEffects from "../components/BackgroundEffects";
// import GlitchText from "../components/GlitchText";
// import { Link } from "react-router-dom";

// const Solutions = () => {
//   const { addToCart } = useCart();
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [showAll, setShowAll] = useState(false);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const products = [
//     {
//       id: 1,
//       name: "Industrial Machinery",
//       category: "Machinery & Tools",
//       price: 25000,
//       image: "/img/products/Media (1).jpg",
//       description:
//         "High-performance industrial machinery for manufacturing and production facilities.",
//       features: [
//         "Heavy-duty construction",
//         "Energy efficient",
//         "Low maintenance",
//         "5-year warranty",
//       ],
//     },
//     {
//       id: 2,
//       name: "Electronic Components",
//       category: "Electronics & Electrical",
//       price: 150,
//       image: "/img/products/Media (2).jpg",
//       description:
//         "Premium quality electronic components for various applications.",
//       features: [
//         "ISO certified",
//         "Global standards",
//         "Bulk quantities",
//         "Fast delivery",
//       ],
//     },
//     {
//       id: 3,
//       name: "Consumer Electronics",
//       category: "Consumer Products",
//       price: 450,
//       image: "/img/products/Media (3).jpg",
//       description:
//         "Latest consumer electronics with international quality standards.",
//       features: [
//         "Latest technology",
//         "Warranty included",
//         "After-sales support",
//         "Competitive pricing",
//       ],
//     },
//     {
//       id: 4,
//       name: "Food & Agro Products",
//       category: "Food & Commodities",
//       price: 80,
//       image: "/img/products/Media (4).jpg",
//       description:
//         "Fresh and processed food products with global certifications.",
//       features: [
//         "Quality certified",
//         "Fresh supply",
//         "Competitive rates",
//         "Bulk orders",
//       ],
//     },
//     {
//       id: 5,
//       name: "Spare Parts",
//       category: "Machinery & Tools",
//       price: 200,
//       image: "/img/products/Media (5).jpg",
//       description: "Genuine spare parts for various machinery and equipment.",
//       features: [
//         "OEM quality",
//         "Wide compatibility",
//         "Fast shipping",
//         "Bulk discounts",
//       ],
//     },
//     {
//       id: 6,
//       name: "Industrial Raw Materials",
//       category: "Industrial Components",
//       price: 500,
//       image: "/img/products/Media (7).jpg",
//       description: "High-grade industrial raw materials for manufacturing.",
//       features: [
//         "Premium quality",
//         "Certified suppliers",
//         "Bulk availability",
//         "Custom grades",
//       ],
//     },
//     // extra sample products (if view all requested)
//     {
//       id: 7,
//       name: "Packaging Solutions",
//       category: "Packaging",
//       price: 120,
//       image: "/img/products/Media (6).jpg",
//       description:
//         "Sustainable and protective packaging tailored to your product.",
//       features: [
//         "Eco-friendly",
//         "Custom sizes",
//         "Shock-resistant",
//         "Bulk rates",
//       ],
//     },
//     {
//       id: 8,
//       name: "Automation Systems",
//       category: "Industrial Automation",
//       price: 8000,
//       image: "/img/products/Media (8).jpg",
//       description: "End-to-end automation solutions for increased throughput.",
//       features: ["PLC & SCADA", "Custom integrations", "Remote monitoring"],
//     },
//   ];

//   const displayedProducts = showAll ? products : products.slice(0, 6);

//   const handleAddToCart = (product) => {
//     addToCart(product);
//     // Optionally give feedback here (toast) — integrate with your notification system
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white via-[#F8FAFF] to-[#F1F5FF] relative overflow-hidden pt-28 pb-20">
//       {/* animated background effects (same component used on About) */}
//       <BackgroundEffects />

//       {/* subtle overlay to soften background */}
//       <div className="absolute inset-0 pointer-events-none">
//         <motion.div
//           animate={{
//             background: [
//               "radial-gradient(circle at 20% 30%, rgba(13,148,136,0.08) 0%, transparent 40%)",
//               "radial-gradient(circle at 80% 70%, rgba(30,58,138,0.06) 0%, transparent 45%)",
//             ],
//           }}
//           transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//           className="w-full h-full"
//         />
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.15 }}
//             className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-[#E6F6F3] to-[#EAF1FF] border border-[#D6EDF0] rounded-full text-[#0D9488] font-medium shadow-sm"
//           >
//             Explore Our Offerings
//           </motion.div>

//           <GlitchText className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-4">
//             Product{" "}
//             <span className="bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] bg-clip-text text-transparent">
//               Catalog
//             </span>
//           </GlitchText>

//           <motion.p
//             className="text-gray-700 max-w-3xl mx-auto text-lg"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             High-quality, globally compliant, and competitively priced — that’s
//             the <span className="font-semibold text-[#0D9488]">T-Imoexo</span>{" "}
//             promise.
//           </motion.p>
//         </motion.div>

//         {/* Product Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
//           {displayedProducts.map((product, index) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.06 }}
//               whileHover={{ y: -8, scale: 1.02 }}
//               className="bg-white rounded-2xl border border-gray-100 shadow-[0_10px_30px_rgba(16,24,40,0.06)] overflow-hidden cursor-pointer transition-all"
//               onClick={() => setSelectedProduct(product)}
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
//                 />
//                 <div className="absolute top-4 left-4 px-3 py-1 bg-white/70 backdrop-blur rounded-full text-sm font-medium text-gray-800 shadow">
//                   {product.category}
//                 </div>
//                 <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white text-sm font-semibold rounded-full shadow-md">
//                   ${product.price}
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
//                   {product.name}
//                 </h3>
//                 <p className="text-gray-700 text-sm mb-4 line-clamp-2">
//                   {product.description}
//                 </p>

//                 <div className="flex gap-3">
//                   <motion.button
//                     whileHover={{ scale: 1.03 }}
//                     whileTap={{ scale: 0.97 }}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleAddToCart(product);
//                     }}
//                     className="flex-1 px-4 py-2 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white font-semibold rounded-lg hover:shadow-lg transition-all text-sm"
//                     title="Add to cart"
//                   >
//                     <i className="fas fa-cart-plus mr-2" /> Add to Cart
//                   </motion.button>

//                   <motion.button
//                     whileHover={{ scale: 1.03 }}
//                     whileTap={{ scale: 0.97 }}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       // Example action for Buy Now — route to checkout or prefill cart
//                       handleAddToCart(product);
//                       // You can route user to checkout page here if available
//                     }}
//                     className="px-4 py-2 bg-white border-2 border-[#0D9488] text-[#0D9488] font-semibold rounded-lg hover:bg-[#F0FEFB] transition-all text-sm"
//                     title="Buy now"
//                   >
//                     Buy Now
//                   </motion.button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* View All Button */}
//         {!showAll && products.length > 6 && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="text-center mb-10"
//           >
//             <motion.button
//               whileHover={{ scale: 1.05, y: -3 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowAll(true)}
//               className="px-8 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
//             >
//               View All Products <i className="fas fa-arrow-down ml-2" />
//             </motion.button>
//           </motion.div>
//         )}

//         {/* Why Buy Section */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="mb-20 mt-12"
//         >
//           <motion.h2
//             className="font-display text-4xl md:text-5xl font-bold text-center mb-12"
//             whileInView={{ scale: [0.96, 1] }}
//             viewport={{ once: true }}
//           >
//             <span className="bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] bg-clip-text text-transparent">
//               Why Buy
//             </span>{" "}
//             <span className="text-[#0D9488]">From Us</span>
//           </motion.h2>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               {
//                 icon: "fa-check-circle",
//                 title: "Verified Suppliers",
//                 desc: "International suppliers with proven track records",
//                 color: "from-[#0D9488] to-[#1E3A8A]",
//               },
//               {
//                 icon: "fa-shield-alt",
//                 title: "Quality Control",
//                 desc: "Strict quality control and packaging standards",
//                 color: "from-[#1E3A8A] to-[#0D9488]",
//               },
//               {
//                 icon: "fa-tags",
//                 title: "Competitive Pricing",
//                 desc: "Best pricing and flexible payment terms",
//                 color: "from-[#06B6D4] to-[#0D9488]",
//               },
//               {
//                 icon: "fa-truck",
//                 title: "Delivery Support",
//                 desc: "Complete delivery and customs support",
//                 color: "from-[#38BDF8] to-[#1E3A8A]",
//               },
//             ].map((item, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: idx * 0.08 }}
//                 whileHover={{ y: -10, scale: 1.03 }}
//                 className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-100 text-center"
//               >
//                 <motion.div
//                   className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto bg-gradient-to-br ${item.color} shadow-md`}
//                   whileHover={{ rotate: 360, scale: 1.08 }}
//                   transition={{ duration: 0.6 }}
//                 >
//                   <i className={`fas ${item.icon} text-white text-xl`} />
//                 </motion.div>
//                 <h4 className="font-display font-semibold text-gray-900 mb-2">
//                   {item.title}
//                 </h4>
//                 <p className="text-gray-700 text-sm">{item.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* CTA */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.98 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center bg-gradient-to-br from-[#EAF6F3] via-white to-[#F5F7FF] shadow-2xl"
//         >
//           <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/6 via-transparent to-[#0D9488]/6 pointer-events-none" />
//           <div className="relative z-10">
//             <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
//               <motion.span
//                 animate={{ color: ["#1E3A8A", "#0D9488", "#1E3A8A"] }}
//                 transition={{ duration: 3, repeat: Infinity }}
//                 className="bg-clip-text text-transparent"
//               >
//                 Ready to Partner with Us?
//               </motion.span>
//             </h3>
//             <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
//               Let's build your global trade success together. Reliable sourcing,
//               trusted logistics and actionable intelligence.
//             </p>
//             <Link to="/contact">
//               <motion.button
//                 whileHover={{
//                   scale: 1.04,
//                   y: -4,
//                   boxShadow: "0 20px 40px rgba(13,148,136,0.18)",
//                 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="px-8 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white font-semibold rounded-xl shadow-lg"
//               >
//                 Contact Us Today <i className="fas fa-arrow-right ml-2" />
//               </motion.button>
//             </Link>
//           </div>
//         </motion.div>
//       </div>

//       {/* Product Detail Modal */}
//       <AnimatePresence>
//         {selectedProduct && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
//             onClick={() => setSelectedProduct(null)}
//           >
//             <motion.div
//               initial={{ scale: 0.98, y: 12 }}
//               animate={{ scale: 1, y: 0 }}
//               exit={{ scale: 0.98, y: 12 }}
//               transition={{ duration: 0.25 }}
//               className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 relative"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelectedProduct(null)}
//                 className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors z-20"
//                 aria-label="Close"
//               >
//                 <i className="fas fa-times text-gray-700"></i>
//               </button>

//               <div className="grid md:grid-cols-2 gap-8 p-8">
//                 <div className="relative h-96 rounded-2xl overflow-hidden bg-gray-100 shadow-inner">
//                   <img
//                     src={selectedProduct.image}
//                     alt={selectedProduct.name}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/80 rounded-full text-sm font-medium text-gray-800 shadow">
//                     {selectedProduct.category}
//                   </div>
//                 </div>

//                 <div>
//                   <div className="text-sm text-[#0D9488] font-medium mb-2">
//                     {selectedProduct.category}
//                   </div>
//                   <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">
//                     {selectedProduct.name}
//                   </h2>
//                   <div className="text-4xl font-bold text-[#1E3A8A] mb-6">
//                     ${selectedProduct.price}
//                   </div>

//                   <p className="text-gray-700 mb-6">
//                     {selectedProduct.description}
//                   </p>

//                   <div className="mb-6">
//                     <h3 className="font-bold text-gray-900 mb-3">
//                       Key Features:
//                     </h3>
//                     <ul className="space-y-2">
//                       {selectedProduct.features?.map((feature, idx) => (
//                         <li
//                           key={idx}
//                           className="flex items-center text-gray-700"
//                         >
//                           <div className="w-2 h-2 bg-gradient-to-r from-[#0D9488] to-[#1E3A8A] rounded-full mr-3" />
//                           {feature}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div className="flex gap-4">
//                     <motion.button
//                       whileHover={{ scale: 1.03 }}
//                       whileTap={{ scale: 0.97 }}
//                       onClick={() => {
//                         handleAddToCart(selectedProduct);
//                         setSelectedProduct(null);
//                       }}
//                       className="flex-1 px-6 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white font-semibold rounded-xl hover:shadow-lg transition-all"
//                     >
//                       <i className="fas fa-cart-plus mr-2"></i>Add to Cart
//                     </motion.button>

//                     <motion.button
//                       whileHover={{ scale: 1.03 }}
//                       whileTap={{ scale: 0.97 }}
//                       className="flex-1 px-6 py-3 bg-white border-2 border-[#0D9488] text-[#0D9488] font-semibold rounded-xl hover:bg-[#F0FEFB] transition-all"
//                     >
//                       Buy Now
//                     </motion.button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Solutions;
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import BackgroundEffects from "../components/BackgroundEffects";
import GlitchText from "../components/GlitchText";
import { Link } from "react-router-dom";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";

const Solutions = () => {
  const faqs = [
    {
      question: "What type of trade solutions does T-ImoExo offer?",
      answer: "We offer business-specific trade solutions — from sourcing and supplier verification to logistics optimization, cost analysis, and compliance automation."
    },
    {
      question: "Do you assist startups entering export markets?",
      answer: "Yes. We provide step-by-step guidance for startups — IEC registration, product feasibility, export market targeting, and connecting with verified overseas buyers."
    },
    {
      question: "How do your logistics solutions improve export efficiency?",
      answer: "Our team uses port-level coordination, container tracking, and partner freight forwarders in Mumbai and Pune to reduce delays and cost overruns."
    },
    {
      question: "Can I get country-specific export insights from T-ImoExo?",
      answer: "Yes. We deliver data-driven market insights and trade reports tailored for destinations such as UAE, UK, and Singapore."
    },
    {
      question: "Do you offer digital trade documentation solutions?",
      answer: "We help you digitize invoices, packing lists, BL/AWB, and export documents with secure cloud storage to simplify trade audits and compliance."
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const industries = [
    {
      id: 1,
      name: "Agriculture & Processed Products",
      image: "/img/agriculture.jpg",
      description:
        "Delivering farm-to-market excellence through quality agricultural produce, processed foods, and sustainable sourcing solutions.",
      features: [
        "Fresh & certified supply chain",
        "Processed and packaged goods",
        "Global export compliance",
        "Bulk order availability",
      ],
    },
    {
      id: 2,
      name: "Medical Devices",
      image: "/img/medical.jpg",
      description:
        "Supplying advanced and regulatory-compliant medical devices, equipment, and healthcare technologies worldwide.",
      features: [
        "CE & ISO certified devices",
        "Modern diagnostic tools",
        "Sterile packaging",
        "Trusted global suppliers",
      ],
    },
    {
      id: 3,
      name: "IT Hardware",
      image: "/img/it-hardware.jpg",
      description:
        "Reliable IT infrastructure solutions from servers to networking hardware and computing devices that power global enterprises.",
      features: [
        "Top-tier brands",
        "Enterprise-grade quality",
        "Scalable hardware solutions",
        "Warranty and support",
      ],
    },
    {
      id: 4,
      name: "Consumer Electronics",
      image: "/img/consumer-electronics.jpg",
      description:
        "Latest consumer electronics designed for innovation and everyday efficiency, sourced from trusted global manufacturers.",
      features: [
        "Smart home devices",
        "Wearables & appliances",
        "Energy-efficient tech",
        "International warranty",
      ],
    },
    {
      id: 5,
      name: "Nutraceuticals",
      image: "/img/nutraceutical.jpg",
      description:
        "Premium nutraceutical products supporting health, wellness, and preventive care — sourced with purity and compliance in mind.",
      features: [
        "GMP certified facilities",
        "Nutrient-rich formulations",
        "Custom private labeling",
        "Export-ready packaging",
      ],
    },
  ];

  const [selectedIndustry, setSelectedIndustry] = useState(null);

  return (
    <>
      <SEO 
        title="Trade Solutions & Export Strategy | T-ImoExo Pune"
        description="Get tailored trade solutions with T-ImoExo Pune — export strategy, supplier verification, logistics planning, and compliance support across India."
        keywords="Export Solutions India, Trade Consultancy Pune, Market Research Export, Supplier Verification, Export Planning, Business Expansion India"
        canonical="https://t-imoexo.com/solutions"
      />
      <div className="min-h-screen bg-gradient-to-br from-white via-[#F8FAFF] to-[#F1F5FF] relative overflow-hidden pt-28 pb-20">
        <BackgroundEffects />

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 30%, rgba(13,148,136,0.08) 0%, transparent 40%)",
              "radial-gradient(circle at 80% 70%, rgba(30,58,138,0.06) 0%, transparent 45%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-[#E6F6F3] to-[#EAF1FF] border border-[#D6EDF0] rounded-full text-[#0D9488] font-medium shadow-sm"
          >
            Explore Our Industries
          </motion.div>

          <GlitchText className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-4">
            Industry{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] bg-clip-text text-transparent">
              Segments
            </span>
          </GlitchText>

          <motion.p
            className="text-gray-700 max-w-3xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Empowering global growth through innovation, compliance, and trust —
            the <span className="font-semibold text-[#0D9488]">T-Imoexo</span>{" "}
            commitment.
          </motion.p>
        </motion.div>

        {/* Industry Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0_10px_30px_rgba(16,24,40,0.06)] overflow-hidden cursor-pointer transition-all"
              onClick={() => setSelectedIndustry(industry)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
                  {industry.name}
                </h3>
                <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Buy From Us */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 mt-12"
        >
          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold text-center mb-12"
            whileInView={{ scale: [0.96, 1] }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#1E3A8A] bg-clip-text text-transparent">
              Why Choose
            </span>{" "}
            <span className="text-[#0D9488]"> Us</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "fa-check-circle",
                title: "Verified Suppliers",
                desc: "International suppliers with proven track records",
                color: "from-[#0D9488] to-[#1E3A8A]",
              },
              {
                icon: "fa-shield-alt",
                title: "Quality Control",
                desc: "Strict quality control and packaging standards",
                color: "from-[#1E3A8A] to-[#0D9488]",
              },
              {
                icon: "fa-tags",
                title: "Competitive Pricing",
                desc: "Best pricing and flexible payment terms",
                color: "from-[#06B6D4] to-[#0D9488]",
              },
              {
                icon: "fa-truck",
                title: "Delivery Support",
                desc: "Complete delivery and customs support",
                color: "from-[#38BDF8] to-[#1E3A8A]",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-gray-100 text-center"
              >
                <motion.div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 mx-auto bg-gradient-to-br ${item.color} shadow-md`}
                  whileHover={{ rotate: 360, scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`fas ${item.icon} text-white text-xl`} />
                </motion.div>
                <h4 className="font-display font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-700 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center bg-gradient-to-br from-[#EAF6F3] via-white to-[#F5F7FF] shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/6 via-transparent to-[#0D9488]/6 pointer-events-none" />
          <div className="relative z-10">
            <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
              <motion.span
                animate={{ color: ["#1E3A8A", "#0D9488", "#1E3A8A"] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="bg-clip-text text-transparent"
              >
                Ready to Partner with Us?
              </motion.span>
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Let's build your global trade success together. Reliable sourcing,
              trusted logistics and actionable intelligence.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{
                  scale: 1.04,
                  y: -4,
                  boxShadow: "0 20px 40px rgba(13,148,136,0.18)",
                }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] text-white font-semibold rounded-xl shadow-lg"
              >
                Contact Us Today <i className="fas fa-arrow-right ml-2" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <FAQ faqs={faqs} />
      </div>
    </div>
    </>
  );
};

export default Solutions;
