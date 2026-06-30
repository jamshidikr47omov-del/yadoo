import React, { useState, useContext } from 'react';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiMoon, FiSun } from 'react-icons/fi';
import { BiUser, BiBriefcaseAlt2, BiStar, BiLogOut } from 'react-icons/bi';
import { MdOutlineCancel } from 'react-icons/md';
import { AppContext } from '../../context/AppContext';

const Header = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { theme, toggleTheme, cartItems, wishlistItems } = useContext(AppContext);

    return (
        <header className={`w-full ${theme === 'dark' ? 'bg-[#121212] border-neutral-800' : 'bg-white border-gray-200'} border-b pt-10 pb-4 relative z-40 transition-colors duration-300`}>
            <div className="container mx-auto px-4 lg:px-0 flex justify-between items-center max-w-[1170px]">

                {/* Hamburger and Logo */}
                <div className="flex items-center gap-4 border-none">
                    <button
                        className="md:hidden text-2xl text-black dark:text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <FiMenu />
                    </button>
                    <a href="/" className="text-xl md:text-2xl font-bold tracking-wider text-black dark:text-white">
                        Exclusive
                    </a>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex gap-12 font-medium text-[16px]">
                    <a href="/" className="text-black dark:text-white border-b border-black dark:border-white pb-1">Home</a>
                    <a href="/contact" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition">Contact</a>
                    <a href="/about" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition">About</a>
                    <a href="/signup" className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition">Sign Up</a>
                </nav>

                {/* Search and Icons */}
                <div className="flex items-center gap-6">
                    {/* Search Bar */}
                    <div className="hidden lg:flex items-center bg-[#F5F5F5] dark:bg-neutral-900 rounded pl-5 pr-3 py-2 w-[243px]">
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="bg-transparent outline-none w-full text-xs placeholder:text-gray-500 dark:text-white"
                        />
                        <FiSearch className="text-xl text-black dark:text-white cursor-pointer" />
                    </div>

                    {/* Icons Group */}
                    <div className="flex items-center gap-4 relative">
                        {/* Theme Toggle - Made more clear */}
                        <div className="flex items-center gap-2 mr-2">
                            <button 
                                onClick={toggleTheme}
                                className="flex items-center gap-2 p-2 px-3 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all cursor-pointer border border-gray-200 dark:border-neutral-700"
                                title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                            >
                                {theme === 'light' ? (
                                    <>
                                        <FiMoon className="text-[18px] text-black" />
                                        <span className="text-[12px] font-medium text-black hidden sm:inline">Dark</span>
                                    </>
                                ) : (
                                    <>
                                        <FiSun className="text-[18px] text-white" />
                                        <span className="text-[12px] font-medium text-white hidden sm:inline">Light</span>
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="relative cursor-pointer">
                            <FiHeart className="text-[24px] dark:text-white cursor-pointer hover:text-brand transition-colors" />
                            {wishlistItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center pointer-events-none">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </div>

                        <div className="relative cursor-pointer group" onClick={() => handleGenericClick('Savatcha')}>
                            <FiShoppingCart className="text-[24px] dark:text-white group-hover:text-brand transition-colors" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center pointer-events-none">
                                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                                </span>
                            )}
                        </div>

                        {/* Profile Dropdown Container */}
                        <div
                            className="relative cursor-pointer"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            <div className={`p-1 rounded-full ${isDropdownOpen ? 'bg-brand text-white' : 'text-black dark:text-white'}`}>
                                <FiUser className="text-[22px]" />
                            </div>

                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute right-0 top-full mt-2 w-56 rounded-md overflow-hidden bg-white dark:bg-neutral-900 shadow-xl border border-gray-100 dark:border-neutral-800 py-2 text-gray-700 dark:text-white">
                                    <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 transition text-sm">
                                        <BiUser className="text-lg" />
                                        <span>Manage My Account</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 transition text-sm">
                                        <BiBriefcaseAlt2 className="text-lg" />
                                        <span>My Order</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 transition text-sm">
                                        <MdOutlineCancel className="text-lg" />
                                        <span>My Cancellations</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 transition text-sm">
                                        <BiStar className="text-lg" />
                                        <span>My Reviews</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800 transition text-sm">
                                        <BiLogOut className="text-lg" />
                                        <span>Logout</span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 shadow-lg py-4 px-4 flex flex-col gap-4 z-50 transition-colors duration-300">
                    {/* Mobile Search */}
                    <div className="flex items-center bg-[#F5F5F5] dark:bg-neutral-800 rounded pl-3 pr-3 py-2 w-full">
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="bg-transparent outline-none w-full text-xs placeholder:text-gray-500 dark:text-white"
                        />
                        <FiSearch className="text-xl text-black dark:text-white cursor-pointer" />
                    </div>
                    {/* Mobile Links */}
                    <nav className="flex flex-col gap-4 font-medium text-[16px]">
                        <a href="/" className="text-black dark:text-white border-b border-gray-100 dark:border-neutral-800 pb-2">Home</a>
                        <a href="/contact" className="text-black dark:text-white border-b border-gray-100 dark:border-neutral-800 pb-2">Contact</a>
                        <a href="/about" className="text-black dark:text-white border-b border-gray-100 dark:border-neutral-800 pb-2">About</a>
                        <a href="/signup" className="text-black dark:text-white border-b border-gray-100 dark:border-neutral-800 pb-2">Sign Up</a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
