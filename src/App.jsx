import React from "react";
import Navbar from "./layouts/Navbar";
import Cursor from "./cursor/Cursor";
import ProgressCursor from "./cursor/ProgressCursor";
import Home from "./home/Home";
import Footer from "./layouts/Footer";
import { Route, Routes } from "react-router-dom";
import AboutMain from "./About/AboutMain";
import WorksMain from "./works/WorksMain";
import BlogMain from "./blog/BlogMain";
import Contact from "./contact/Contact";

const App = () => {
  return (
    <>
      {/* Persistent components outside Routes */}
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMain />} />
          <Route path="/works" element={<WorksMain />} />
          <Route path="/blog" element={<BlogMain />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
      <Cursor />
      <ProgressCursor />
    </>
  );
};

export default App;
