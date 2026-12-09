import React from "react";
import Hero from "../components/Home/Hero";
import FeaturedProperties from "../components/Home/FeaturedProperties";
import AboutSection from "../components/Home/AboutSection";
import Testimonials from "../components/Home/Testimonials";
function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <AboutSection />
      <Testimonials />
    </>
  );
}

export default Home;
