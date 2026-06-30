import React, { useContext } from 'react';
import { FiSend } from 'react-icons/fi';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { AppContext } from '../../context/AppContext';

const Footer = () => {
    const { handleGenericClick } = useContext(AppContext);

    return (
        <footer className="bg-black dark:bg-[#050505] border-t border-neutral-800 text-white pt-20 pb-6 mt-10 w-full relative z-40 transition-colors duration-300">
            <div className="container mx-auto px-4 lg:px-0 max-w-[1170px]">
                {/* Footer Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-2">

                    {/* Column 1: Subscribe */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-2xl font-bold tracking-widest text-[#FAFAFA]">Exclusive</h3>
                        <h4 className="text-xl font-medium">Subscribe</h4>
                        <p className="text-sm">Get 10% off your first order</p>
                        <div className="relative w-[217px]">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-transparent border border-white rounded-[4px] py-3 pl-4 pr-10 w-full text-sm outline-none placeholder:text-gray-400"
                            />
                            <FiSend 
                                onClick={() => handleGenericClick('Obuna bo\'lish')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-xl cursor-pointer hover:text-brand transition-colors" 
                            />
                        </div>
                    </div>

                    {/* Column 2: Support */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-xl font-medium">Support</h4>
                        <p className="text-sm w-[175px] leading-6">
                            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                        </p>
                        <p className="text-sm">exclusive@gmail.com</p>
                        <p className="text-sm">+88015-88888-9999</p>
                    </div>

                    {/* Column 3: Account */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-xl font-medium">Account</h4>
                        <ul className="flex flex-col gap-4 text-sm">
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('My Account'); }} className="hover:text-brand transition-colors cursor-pointer">My Account</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Login'); }} className="hover:text-brand transition-colors cursor-pointer">Login / Register</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Cart'); }} className="hover:text-brand transition-colors cursor-pointer">Cart</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Wishlist'); }} className="hover:text-brand transition-colors cursor-pointer">Wishlist</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Shop'); }} className="hover:text-brand transition-colors cursor-pointer">Shop</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Quick Link */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-xl font-medium">Quick Link</h4>
                        <ul className="flex flex-col gap-4 text-sm">
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Privacy Policy'); }} className="hover:text-brand transition-colors cursor-pointer">Privacy Policy</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Terms'); }} className="hover:text-brand transition-colors cursor-pointer">Terms Of Use</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('FAQ'); }} className="hover:text-brand transition-colors cursor-pointer">FAQ</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Contact'); }} className="hover:text-brand transition-colors cursor-pointer">Contact</a></li>
                        </ul>
                    </div>

                    {/* Column 5: Download App */}
                    <div className="flex flex-col gap-6">
                        <h4 className="text-xl font-medium">Download App</h4>
                        <div className="flex flex-col gap-2">
                            <p className="text-[12px] opacity-70 font-medium">Save $3 with App New User Only</p>
                            <div className="flex items-center gap-2 mt-2">
                                {/* QR Code Placeholder Box */}
                                <div className="w-20 h-20 bg-white p-1 rounded-sm cursor-pointer hover:scale-105 transition-transform" onClick={() => handleGenericClick('QR Code')}>
                                    <div className="w-full h-full border-4 border-black border-dashed flex items-center justify-center text-black text-[8px] font-bold text-center">
                                        QR CODE
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    {/* App Store / Google Play Placeholder Boxes */}
                                    <div 
                                        onClick={() => handleGenericClick('Google Play')}
                                        className="w-28 h-10 border border-white rounded-[4px] flex items-center justify-center text-xs cursor-pointer hover:bg-white/10 transition-colors"
                                    >
                                        Google Play
                                    </div>
                                    <div 
                                        onClick={() => handleGenericClick('App Store')}
                                        className="w-28 h-10 border border-white rounded-[4px] flex items-center justify-center text-xs cursor-pointer hover:bg-white/10 transition-colors"
                                    >
                                        App Store
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-6 mt-2 text-xl">
                            <a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Facebook'); }} className="hover:text-brand transition-colors cursor-pointer"><FaFacebookF /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Twitter'); }} className="hover:text-brand transition-colors cursor-pointer"><FaTwitter /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Instagram'); }} className="hover:text-brand transition-colors cursor-pointer"><FaInstagram /></a>
                            <a href="#" onClick={(e) => { e.preventDefault(); handleGenericClick('Linkedin'); }} className="hover:text-brand transition-colors cursor-pointer"><FaLinkedinIn /></a>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom / Copyright */}
                <div className="border-t border-[rgba(255,255,255,0.1)] mt-16 pt-6 text-center text-[rgba(255,255,255,0.4)] text-base">
                    <p>&copy; Copyright Rimel 2022. All right reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
