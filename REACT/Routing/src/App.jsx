import React from "react";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import User from "./User";
import ProductDetail from "./ProductDetail";  // Import new component
import NotFound from "./NotFound";
import NavBar from "./NavBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user" element={<User />} />
        <Route path="/user/:userName" element={<User />} />
        <Route path="/product/:id" element={<ProductDetail />} />  {/* Product detail route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
