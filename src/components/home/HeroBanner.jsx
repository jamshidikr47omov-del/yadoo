import React, { useContext } from 'react';
import { FaApple } from 'react-icons/fa';
import { BsArrowRight } from 'react-icons/bs';
import { AppContext } from '../../context/AppContext';

const HeroBanner = () => {
    const { handleGenericClick } = useContext(AppContext);
    return (
        <div className="flex-1 pt-6 md:pt-10 pl-0 lg:pl-10 transition-colors duration-300">
            <div className="bg-[#F5F5F5] dark:bg-[#050505] border border-gray-200 dark:border-neutral-900 w-full h-auto md:h-[344px] py-10 md:py-0 text-black dark:text-white flex flex-col md:flex-row justify-between items-center px-6 md:px-16 relative overflow-hidden gap-10 md:gap-0 transition-colors duration-300">

                <div className="z-10 flex flex-col items-center md:items-start text-center md:text-left gap-5 w-full md:w-auto">
                    <div className="flex items-center gap-4">
                        <FaApple className="text-4xl" />
                        <span className="text-base font-normal">iPhone 14 Series</span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-[0.04em] font-sans">
                        Up to 10%<br />off Voucher
                    </h1>

                    <a 
                        href="#" 
                        onClick={(e) => { e.preventDefault(); handleGenericClick('Shop Now'); }}
                        className="flex items-center gap-2 mt-2 group border-b border-black dark:border-white pb-1 w-max cursor-pointer"
                    >
                        <span className="text-base font-medium">Shop Now</span>
                        <BsArrowRight className="text-xl transition-transform group-hover:translate-x-1" />
                    </a>
                </div>

                {/* iPhone image */}
                <div className="md:flex relative z-10 w-[200px] md:w-[350px] h-full items-center justify-center mb-8 md:mb-0">
                    <img
                        src="https://images.unsplash.com/photo-1678122606822-db0e7375ce13?auto=format&fit=crop&q=80&w=800"
                        alt="iPhone 14 Series"
                        className="object-contain w-full drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Pagination Dots */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
                    <div className="w-3 h-3 rounded-full bg-white/50 cursor-pointer"></div>
                    <div className="w-3 h-3 rounded-full bg-white/50 cursor-pointer"></div>
                    <div className="w-3 h-3 rounded-full bg-brand cursor-pointer border-2 border-white"></div>
                    <div className="w-3 h-3 rounded-full bg-white/50 cursor-pointer"></div>
                    <div className="w-3 h-3 rounded-full bg-white/50 cursor-pointer"></div>
                </div>

            </div>
        </div>
    );
};

export default HeroBanner;
