import React from 'react';

const TopBar = () => {
    return (
        <div className="bg-[#121212] dark:bg-[#050505] text-[#FAFAFA] text-sm py-3 w-full flex justify-center items-center relative z-50 transition-colors duration-300 border-b border-neutral-800">
            <div className="container mx-auto px-4 lg:px-0 flex flex-col sm:flex-row justify-between items-center max-w-[1170px]">
                {/* Empty space for centering the middle text effectively on wide screens */}
                <div className="hidden sm:block w-32"></div>

                <div className="flex items-center gap-2 mb-2 sm:mb-0">
                    <p className="font-light text-center">
                        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
                    </p>
                    <a href="#" className="font-semibold underline whitespace-nowrap">
                        ShopNow
                    </a>
                </div>

                <div className="flex items-center gap-1 cursor-pointer w-32 justify-end">
                    <span className="font-normal">English</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 15L7.75732 10.7574L9.17154 9.34315L12 12.1716L14.8284 9.34315L16.2426 10.7574L12 15Z" fill="currentColor" className="text-white" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
