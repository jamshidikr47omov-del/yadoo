import React, { useContext } from 'react';
import { TbTruckDelivery } from 'react-icons/tb';
import { TfiHeadphoneAlt } from 'react-icons/tfi';
import { VscWorkspaceTrusted } from 'react-icons/vsc';
import { AppContext } from '../../context/AppContext';

const Services = () => {
    const { handleGenericClick } = useContext(AppContext);

    return (
        <section className="mt-20 mb-32 w-full flex flex-col md:flex-row justify-center items-center gap-20 transition-colors duration-300">
            {/* Delivery */}
            <div 
                onClick={() => handleGenericClick('Delivery Service')}
                className="flex flex-col items-center text-center gap-4 cursor-pointer group"
            >
                <div className="w-[80px] h-[80px] rounded-full bg-gray-300 dark:bg-neutral-800 flex items-center justify-center transition-colors group-hover:bg-brand/20">
                    <div className="w-[58px] h-[58px] rounded-full bg-black dark:bg-neutral-700 text-white flex items-center justify-center transition-colors group-hover:bg-brand">
                        <TbTruckDelivery className="text-3xl" />
                    </div>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                    <h4 className="font-semibold text-xl tracking-wide text-black dark:text-white group-hover:text-brand transition-colors">FREE AND FAST DELIVERY</h4>
                    <p className="text-sm font-normal text-black dark:text-gray-400">Free delivery for all orders over $140</p>
                </div>
            </div>

            {/* Customer Service */}
            <div 
                onClick={() => handleGenericClick('Customer Service')}
                className="flex flex-col items-center text-center gap-4 cursor-pointer group"
            >
                <div className="w-[80px] h-[80px] rounded-full bg-gray-300 dark:bg-neutral-800 flex items-center justify-center transition-colors group-hover:bg-brand/20">
                    <div className="w-[58px] h-[58px] rounded-full bg-black dark:bg-neutral-700 text-white flex items-center justify-center transition-colors group-hover:bg-brand">
                        <TfiHeadphoneAlt className="text-3xl" />
                    </div>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                    <h4 className="font-semibold text-xl tracking-wide text-black dark:text-white group-hover:text-brand transition-colors">24/7 CUSTOMER SERVICE</h4>
                    <p className="text-sm font-normal text-black dark:text-gray-400">Friendly 24/7 customer support</p>
                </div>
            </div>

            {/* Money Back */}
            <div 
                onClick={() => handleGenericClick('Money Back Guarantee')}
                className="flex flex-col items-center text-center gap-4 cursor-pointer group"
            >
                <div className="w-[80px] h-[80px] rounded-full bg-gray-300 dark:bg-neutral-800 flex items-center justify-center transition-colors group-hover:bg-brand/20">
                    <div className="w-[58px] h-[58px] rounded-full bg-black dark:bg-neutral-700 text-white flex items-center justify-center transition-colors group-hover:bg-brand">
                        <VscWorkspaceTrusted className="text-3xl" />
                    </div>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                    <h4 className="font-semibold text-xl tracking-wide text-black dark:text-white group-hover:text-brand transition-colors">MONEY BACK GUARANTEE</h4>
                    <p className="text-sm font-normal text-black dark:text-gray-400">We reurn money within 30 days</p>
                </div>
            </div>
        </section>
    );
};

export default Services;
