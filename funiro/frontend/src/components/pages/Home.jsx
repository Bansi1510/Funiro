import React from "react";
import Navbar from "../shared/Navbar";
import FeatureBoxes from "../Home/FeatureBoxes";
import ProductContainer from "../Home/Products/ProductConatiner";
import Footer from "../shared/Footer";
import Hero from "../Home/Hero";
import TipsCarousel from "../Home/TipsCarousel";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <FeatureBoxes />
      <ProductContainer />
      <TipsCarousel />
      <Footer />
    </div>
  );
};

export default Home;
