import React from "react";
import Slider from "./Slider";
import About from "./About";
import Features from "./Features";
import Carousel from "./Carousel";
import FunFact from "./FunFact";
import TestimonialsSection from "./TestimonialsSection";
import SkillsSection from "./Progress";
import Clients from "./Clients";
import BlogSection from "./Blog";
import LetsTalk from "./LetsTalk";

const Home = () => {
  return (
    <>
      <Slider />
      <About />
      <Features />
      <Carousel />
      <FunFact />
      <TestimonialsSection />
      <SkillsSection />
      <Clients />
      <BlogSection />
      <LetsTalk />
    </>
  );
};

export default Home;
