import React, { useContext } from 'react';
import SectionHeader from '../ui/SectionHeader';
import CountdownTimer from '../ui/CountdownTimer';
import ProductCard from '../ui/ProductCard';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import { AppContext } from '../../context/AppContext';

const FlashSales = () => {
    const { handleGenericClick } = useContext(AppContext);
    // Mock data based on the Figma design
    const products = [
        {
            id: 1,
            name: "HAVIT HV-G92 Gamepad",
            price: 120,
            originalPrice: 160,
            discount: 40,
            rating: 5,
            reviews: 88,
            image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&q=80&w=800" // Gamepad
        },
        {
            id: 2,
            name: "AK-900 Wired Keyboard",
            price: 960,
            originalPrice: 1160,
            discount: 35,
            rating: 4,
            reviews: 75,
            image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800" // Keyboard
        },
        {
            id: 3,
            name: "IPS LCD Gaming Monitor",
            price: 370,
            originalPrice: 400,
            discount: 30,
            rating: 5,
            reviews: 99,
            image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800" // Monitor
        },
        {
            id: 4,
            name: "S-Series Comfort Chair",
            price: 375,
            originalPrice: 400,
            discount: 25,
            rating: 4.5,
            reviews: 99,
            image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800" // Chair
        }
    ];

    return (
        <section className="mt-32 w-full border-b border-gray-200 dark:border-neutral-800 pb-16 transition-colors duration-300">
            <SectionHeader subtitle="Today's" title="Flash Sales">

                {/* The countdown is placed next to the title on larger screens */}
                <div className="flex-1 flex justify-start items-center">
                    <CountdownTimer days={3} hours={23} minutes={19} seconds={56} />
                </div>

                {/* Carousel arrows */}
                <div className="flex gap-2 ml-auto">
                    <button 
                        onClick={() => handleGenericClick('Left Arrow')}
                        className="w-11 h-11 rounded-full bg-[#F5F5F5] dark:bg-neutral-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-neutral-700 transition cursor-pointer"
                    >
                        <BsArrowLeft className="text-xl dark:text-white" />
                    </button>
                    <button 
                        onClick={() => handleGenericClick('Right Arrow')}
                        className="w-11 h-11 rounded-full bg-[#F5F5F5] dark:bg-neutral-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-neutral-700 transition cursor-pointer"
                    >
                        <BsArrowRight className="text-xl dark:text-white" />
                    </button>
                </div>
            </SectionHeader>

            {/* Product List */}
            <div className="flex gap-[30px] mt-10 overflow-x-auto pb-4 hide-scrollbar">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* View All Button */}
            <div className="flex justify-center mt-12 w-full">
                <button 
                    onClick={() => handleGenericClick('View All Products')}
                    className="bg-brand text-white font-medium py-4 px-12 rounded hover:bg-hover transition-colors cursor-pointer"
                >
                    View All Products
                </button>
            </div>

            {/* Adding custom CSS class for hide-scrollbar in index.css is recommended, but we can rely on standard tailwind or custom classes later */}
            <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </section>
    );
};

export default FlashSales;
