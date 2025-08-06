import React from 'react';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';
import { Header } from '../components/Header';
import Hero from '../components/Hero';
import { LogoTicker } from '../components/LogoTicker';
import Pricing from '../components/Pricing';
import { ProductShowcase } from '../components/ProductShowcase';
import Testimonials from '../components/Testimonials';
import CategorySection from '../components/CategorySection';
import FeaturedProviders from '../components/FeaturedProviders';
import HowItWorks from '../components/HowItWorks';

const Home = () => {
  return (
    <div className="app">
      {/* <Header /> */}
      <Hero />
      <LogoTicker />
      <CategorySection />
      <FeaturedProviders />
      <HowItWorks />
      <ProductShowcase />
      <Pricing />
      <Testimonials />
      <CallToAction />
      {/* <Footer /> */}
    </div>
  );
};

export default Home;