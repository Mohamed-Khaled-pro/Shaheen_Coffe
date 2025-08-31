
// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import CartPage from "./pages/CartPage";
import { useState } from "react";
import ContactSection from "./pages/Contact";
import About from "./pages/About";
import OurLocations from "./pages/OurLocations";
import Faq from "./pages/Faq";
import Register from "./pages/Register";

export default function App() {
const [Cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem('cart');
  return savedCart ? JSON.parse(savedCart) : [];
});
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage setCart={setCart} Cart={Cart} />} />
        <Route path="/cart" element={<CartPage Cart={Cart} setCart={setCart} />} />
\        <Route path="/about" element={<About  />} />
\        <Route path="/contact" element={<ContactSection  />} />
        <Route path="/locations" element={<OurLocations   />} />
        <Route path="/faq" element={<Faq   />} />
        <Route path="/profile" element={<Register   />} />
      </Routes>
    </Router>
  );
}
