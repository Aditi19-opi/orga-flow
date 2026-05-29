import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Category from "../sections/category";
import BestSeller from "../sections/BestSeller";
import Features from "../components/Features";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Category/>
      <BestSeller/>
      <Features/>
      <Footer/>
    </>
  );
};

export default Home;
