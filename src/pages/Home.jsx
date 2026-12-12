import React from "react";
import Layout from "../components/Layout";
import Hero from "../components/Hero";
import Category from "../sections/Category";
import BestSeller from "../sections/BestSeller";
import Features from "../components/Features";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <Category />
      <BestSeller />
      <Features />
    </Layout>
  );
};

export default Home;
