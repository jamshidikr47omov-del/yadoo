import React, { useContext } from 'react';
import SectionHeader from '../ui/SectionHeader';
import ProductCard from '../ui/ProductCard';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';

import dogFoodImg from '../../assets/dog-food.jpg';
import cameraImg from '../../assets/camera.jpg';
import laptopImg from '../../assets/laptop.jpg';
import cosmeticsImg from '../../assets/cosmetics.jpg';
import carImg from '../../assets/car.jpg';
import shoesImg from '../../assets/shoes.jpg';
import gamepadImg from '../../assets/gamepad.jpg';
import jacketImg from '../../assets/jacket.jpg';

import { AppContext } from '../../context/AppContext';

const ExploreProducts = () => {
    const { handleGenericClick } = useContext(AppContext);
    // Mock data for 8 products
    const products = [
        {
            id: 1,
            name: "Breed Dry Dog Food",
            price: 100,
            originalPrice: null,
            rating: 3,
            reviews: 35,
            image: dogFoodImg
        },
        {
            id: 2,
            name: "CANON EOS DSLR Camera",
            price: 360,
            originalPrice: null,
            rating: 4,
            reviews: 95,
            image: cameraImg
        },
        {
            id: 3,
            name: "ASUS FHD Gaming Laptop",
            price: 700,
            originalPrice: null,
            rating: 5,
            reviews: 325,
            image: laptopImg
        },
        {
            id: 4,
            name: "Curology Product Set",
            price: 500,
            originalPrice: null,
            rating: 4,
            reviews: 145,
            image: cosmeticsImg
        },
        {
            id: 5,
            name: "Kids Electric Car",
            price: 960,
            originalPrice: null,
            isNew: true,
            rating: 5,
            reviews: 65,
            colors: ['#EF4444', '#3B82F6'], // Red, Blue as an example
            image: carImg
        },
        {
            id: 6,
            name: "Jr. Zoom Soccer Cleats",
            price: 1160,
            originalPrice: null,
            rating: 5,
            reviews: 35,
            colors: ['#EAB308', '#EF4444'], // Yellow, Red
            image: shoesImg
        },
        {
            id: 7,
            name: "GP11 Shooter USB Gamepad",
            price: 660,
            originalPrice: null,
            isNew: true,
            rating: 4.5,
            reviews: 55,
            colors: ['#000000', '#EF4444'], // Black, Red
            image: gamepadImg
        },
        {
            id: 8,
            name: "Quilted Satin Jacket",
            price: 660,
            originalPrice: null,
            rating: 4.5,
            reviews: 55,
            colors: ['#14532D', '#EF4444'], // Dark Green, Red
            image: jacketImg
        }
    ];

    return (
        <section className="mb-20 w-full">
            <SectionHeader subtitle="Our Products" title="Explore Our Products">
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

            {/* Grid of 8 items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] mt-14">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* View All Button */}
            <div className="flex justify-center mt-14 w-full">
                <button 
                    onClick={() => handleGenericClick('View All Products')}
                    className="bg-brand text-white font-medium py-4 px-12 rounded hover:bg-hover transition-colors cursor-pointer"
                >
                    View All Products
                </button>
            </div>
        </section>
    );
};

export default ExploreProducts;
