import React from 'react';

const PromoBanner = () => {
    return (
        <section className="w-full bg-[#f8f8f8] dark:bg-[#181818] border border-gray-100 dark:border-neutral-900 text-black dark:text-white p-10 md:p-14 mb-20 flex flex-col md:flex-row items-center justify-between relative overflow-hidden transition-colors duration-300">
            {/* Glow Effect behind speaker */}
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-white opacity-20 blur-[100px] rounded-full z-0 pointer-events-none"></div>

            <div className="flex flex-col items-start gap-8 z-10 w-full md:w-1/2">
                <span className="text-[#00FF66] font-semibold text-base">Categories</span>

                <h2 className="text-3xl md:text-5xl font-semibold leading-tight tracking-[0.04em] font-sans">
                    Enhance Your<br />Music Experience
                </h2>

                {/* Circular Countdown Timer */}
                <div className="flex gap-2 md:gap-4">
                    <div className="w-[50px] h-[50px] md:w-[62px] md:h-[62px] bg-black dark:bg-white text-white dark:text-black rounded-full flex flex-col items-center justify-center transition-colors">
                        <span className="font-semibold text-sm md:text-base leading-none">23</span>
                        <span className="text-[8px] md:text-[10px]">Hours</span>
                    </div>
                    <div className="w-[50px] h-[50px] md:w-[62px] md:h-[62px] bg-black dark:bg-white text-white dark:text-black rounded-full flex flex-col items-center justify-center transition-colors">
                        <span className="font-semibold text-sm md:text-base leading-none">05</span>
                        <span className="text-[8px] md:text-[10px]">Days</span>
                    </div>
                    <div className="w-[50px] h-[50px] md:w-[62px] md:h-[62px] bg-black dark:bg-white text-white dark:text-black rounded-full flex flex-col items-center justify-center transition-colors">
                        <span className="font-semibold text-sm md:text-base leading-none">59</span>
                        <span className="text-[8px] md:text-[10px]">Minutes</span>
                    </div>
                    <div className="w-[50px] h-[50px] md:w-[62px] md:h-[62px] bg-black dark:bg-white text-white dark:text-black rounded-full flex flex-col items-center justify-center transition-colors">
                        <span className="font-semibold text-sm md:text-base leading-none">35</span>
                        <span className="text-[8px] md:text-[10px]">Seconds</span>
                    </div>
                </div>

                <button className="bg-[#00FF66] hover:bg-green-500 text-white font-medium py-4 px-10 rounded transition-colors text-sm mt-2">
                    Buy Now!
                </button>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0 z-10 box-border p-4 relative h-[330px]">
                {/* JBL Boombox Speaker Image */}
                <div className="w-full h-full flex items-center justify-center relative">
                    {/* Faint background shadow to give depth */}
                    <div className="absolute w-[80%] h-[20%] bg-black/60 blur-xl bottom-0 rounded-full"></div>
                    <img
                        src="https://images.unsplash.com/photo-1608043152269-41e739268f80?auto=format&fit=crop&q=80&w=800"
                        alt="JBL Boombox"
                        className="object-contain max-h-full drop-shadow-2xl z-10 hover:scale-105 transition-transform duration-500"
                    />
                </div>
            </div>
        </section>
    );
};

export default PromoBanner;
