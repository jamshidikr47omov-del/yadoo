import React, { useContext } from 'react';
import SectionHeader from '../ui/SectionHeader';
import { AppContext } from '../../context/AppContext';

const ps5Img = "https://images.unsplash.com/photo-1606813907291-d86efa9b36cb?auto=format&fit=crop&q=80&w=800";
const womanImg = "https://images.unsplash.com/photo-1515347619362-e67c8cb191d7?auto=format&fit=crop&q=80&w=800";
import speakerImg from '../../assets/speaker.jpg';
const perfumeImg = "https://images.unsplash.com/photo-1594035987173-1ea19717ed03?auto=format&fit=crop&q=80&w=800";

const NewArrival = () => {
    const { handleGenericClick } = useContext(AppContext);

    return (
        <section className="mb-32 w-full">
            <SectionHeader subtitle="Featured" title="New Arrival" />

            <div className="flex flex-col lg:flex-row gap-[30px] mt-10 md:mt-14 h-auto lg:h-[600px]">
                {/* Left Big Item (PS5) */}
                <div 
                    onClick={() => handleGenericClick('PlayStation 5')}
                    className="w-full lg:w-1/2 bg-black rounded relative overflow-hidden group h-[300px] md:h-[400px] lg:h-full cursor-pointer"
                >
                    {/* Using object-cover to make the image fill the container nicely like the design */}
                    <img src={ps5Img} alt="PlayStation 5" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />

                    <div className="absolute bottom-0 left-0 p-8 flex flex-col items-start gap-4 z-10 w-full bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-white text-2xl font-semibold tracking-wide">PlayStation 5</h3>
                        <p className="text-gray-300 text-sm w-[242px] leading-[21px]">
                            Black and White version of the PS5 coming out on sale.
                        </p>
                        <span className="text-white border-b border-white pb-1 font-medium mt-1">
                            Shop Now
                        </span>
                    </div>
                </div>

                {/* Right Side Grid */}
                <div className="w-full lg:w-1/2 flex flex-col gap-[30px] h-auto lg:h-full">

                    {/* Top Wide Item (Women's Collection) */}
                    <div 
                        onClick={() => handleGenericClick('Women\'s Collection')}
                        className="w-full bg-[#0D0D0D] rounded relative overflow-hidden group h-[250px] md:h-[285px] cursor-pointer"
                    >
                        {/* The image should be placed on the right side */}
                        <img src={womanImg} alt="Women's Collection" className="absolute right-0 top-0 h-full w-2/3 md:w-1/2 object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />

                        <div className="absolute bottom-0 left-0 p-6 flex flex-col items-start gap-3 md:gap-4 z-10 w-full bg-gradient-to-r from-black/90 via-black/70 to-transparent h-full justify-end">
                            <h3 className="text-white text-xl md:text-2xl font-semibold tracking-wide">Women's Collections</h3>
                            <p className="text-gray-300 text-sm max-w-[80%] md:w-[255px] leading-[21px]">
                                Featured woman collections that give you another vibe.
                            </p>
                            <span className="text-white border-b border-white pb-1 font-medium mt-1">
                                Shop Now
                            </span>
                        </div>
                    </div>

                    {/* Bottom Two Items (Speakers & Perfume) */}
                    <div className="flex flex-col sm:flex-row gap-[30px] h-auto sm:h-[285px]">
                        {/* Speakers */}
                        <div 
                            onClick={() => handleGenericClick('Speakers')}
                            className="w-full sm:w-1/2 bg-[#1A1A1A] rounded relative overflow-hidden group h-[200px] sm:h-full cursor-pointer"
                        >
                            <img src={speakerImg} alt="Speakers" className="w-[60%] sm:w-full h-full object-contain sm:object-cover mx-auto opacity-70 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute bottom-0 left-0 p-6 flex flex-col items-start gap-2 z-10 w-full bg-gradient-to-t from-black/90 to-transparent">
                                <h3 className="text-white text-xl font-semibold tracking-wide">Speakers</h3>
                                <p className="text-gray-300 text-sm">Amazon wireless speakers</p>
                                <span className="text-white border-b border-white pb-1 font-medium mt-1">Shop Now</span>
                            </div>
                        </div>

                        {/* Perfume */}
                        <div 
                            onClick={() => handleGenericClick('Perfume')}
                            className="w-full sm:w-1/2 bg-[#1A1A1A] rounded relative overflow-hidden group h-[200px] sm:h-full cursor-pointer"
                        >
                            <img src={perfumeImg} alt="Perfume" className="w-[60%] sm:w-full h-full object-contain sm:object-cover mx-auto opacity-70 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute bottom-0 left-0 p-6 flex flex-col items-start gap-2 z-10 w-full bg-gradient-to-t from-black/90 to-transparent">
                                <h3 className="text-white text-xl font-semibold tracking-wide">Perfume</h3>
                                <p className="text-gray-300 text-sm">GUCCI INTENSE OUD EDP</p>
                                <span className="text-white border-b border-white pb-1 font-medium mt-1">Shop Now</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default NewArrival;
