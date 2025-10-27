import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import Contact from "./pages/Contact";
import ContactSuccess from "./pages/ContactSuccess";
import About from "./pages/About";
import Estore from "./pages/Estore";
import WorldMap from "./components/WorldMap";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  return (
    <CartProvider>
      {/* Set basename to match the subfolder on cPanel */}
      <Router basename="/">
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/contact-success" element={<ContactSuccess />} />
              <Route path="/estore" element={<Estore />} />
              <Route path="/worldmap" element={<WorldMap />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
