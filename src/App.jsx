import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';
import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import HeroSidebar from './components/home/HeroSidebar';
import HeroBanner from './components/home/HeroBanner';
import FlashSales from './components/home/FlashSales';
import Categories from './components/home/Categories';
import BestSelling from './components/home/BestSelling';
import PromoBanner from './components/home/PromoBanner';
import ExploreProducts from './components/home/ExploreProducts';
import NewArrival from './components/home/NewArrival';
import Services from './components/home/Services';
import Footer from './components/layout/Footer';

function App() {
  const { theme } = useContext(AppContext);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#121212] text-white' : 'bg-white text-black'} font-sans transition-colors duration-300`}>
      <TopBar />
      <Header />

      <main className="container mx-auto px-4 lg:px-0 max-w-[1170px]">
        {/* Hero Section Container */}
        <div className="flex w-full mb-32">
          <HeroSidebar />
          <HeroBanner />
        </div>

        {/* Content sections will go here */}
        <FlashSales />
        <Categories />
        <BestSelling />
        <PromoBanner />
        <ExploreProducts />
        <NewArrival />
        <Services />
      </main>

      <Footer />
    </div>
  );
}

export default App;
