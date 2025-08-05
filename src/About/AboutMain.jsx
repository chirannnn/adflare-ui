import React from "react";
import AboutPage from "./AboutPage";
import IntroSection from "./IntroSection";
import Product from "./Product";
import TestimonialsSection from "../home/TestimonialsSection";
import SkillsSection from "../home/Progress";
import TeamSection from "./TeamSection";
import AboutSection from "./AboutSection";
import Clients from "../home/Clients";
import LetsTalk from "../home/LetsTalk";

const AboutMain = () => {
  return (
    <>
      <AboutPage />
      <IntroSection />
      <Product />
      {/* <TestimonialsSection />
      <SkillsSection /> */}
      <TeamSection />
      <AboutSection />
      <Clients />
      <LetsTalk />
    </>
  );
};

export default AboutMain;
