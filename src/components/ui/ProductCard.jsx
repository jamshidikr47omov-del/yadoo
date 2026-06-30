import React, { useState, useContext } from 'react';
import { FiHeart, FiEye } from 'react-icons/fi';
import { BsStarFill, BsStarHalf, BsStar } from 'react-icons/bs';
import { AppContext } from '../../context/AppContext';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const { addToCart, addToWishlist, wishlistItems, handleGenericClick } = useContext(AppContext);

    const isInWishlist = wishlistItems.some(item => item.id === product.id);

    // Helper to render stars based on rating
    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(<BsStarFill key={i} className="text-[#FFAD33] text-sm" />);
            } else if (i === fullStars && hasHalfStar) {
                stars.push(<BsStarHalf key={i} className="text-[#FFAD33] text-sm" />);
            } else {
                stars.push(<BsStar key={i} className="text-gray-300 dark:text-neutral-600 text-sm" />);
            }
        }
        return stars;
    };

    return (
        <div
            className="group flex flex-col w-[240px] min-w-[240px] md:w-[270px] md:min-w-[270px] cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative bg-[#F5F5F5] dark:bg-neutral-900 rounded pl-3 pt-3 pr-3 h-[250px] flex items-center justify-center overflow-hidden transition-colors duration-300">

                {/* Discount Badge */}
                {product.discount && (
                    <div className="absolute top-3 left-3 bg-brand text-white text-xs px-3 py-1 rounded">
                        -{product.discount}%
                    </div>
                )}

                {/* New Badge */}
                {product.isNew && !product.discount && (
                    <div className="absolute top-3 left-3 bg-[#00FF66] text-white text-xs px-3 py-1 rounded">
                        NEW
                    </div>
                )}

                {/* Action Icons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <button 
                        onClick={(e) => { e.stopPropagation(); addToWishlist(product); }}
                        className={`w-[34px] h-[34px] rounded-full flex items-center justify-center shadow transition-colors ${isInWishlist ? 'bg-brand text-white' : 'bg-white dark:bg-neutral-800 text-black dark:text-white hover:bg-brand hover:text-white'}`}
                    >
                        <FiHeart className="text-lg" />
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); handleGenericClick('Mahsulotni ko\'rish'); }}
                        className="w-[34px] h-[34px] bg-white dark:bg-neutral-800 text-black dark:text-white rounded-full flex items-center justify-center shadow hover:bg-brand hover:text-white transition-colors"
                    >
                        <FiEye className="text-lg" />
                    </button>
                </div>

                {/* Product Image */}
                <img
                    src={product.image || "https://placehold.co/190x180/transparent/transparent"}
                    alt={product.name}
                    className="object-contain max-h-[180px] hover:scale-110 transition-transform duration-300"
                />

                {/* Add to Cart Button (Shows on hover) */}
                <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className={`absolute bottom-0 left-0 w-full bg-black dark:bg-neutral-800 text-white text-center py-2 font-medium transition-all duration-300 cursor-pointer hover:bg-neutral-800 dark:hover:bg-neutral-700 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                >
                    Add To Cart
                </button>
            </div>

            {/* Product Info */}
            <div className="mt-4 flex flex-col gap-2">
                <h3 className="font-medium text-base text-black dark:text-white truncate">{product.name}</h3>

                <div className="flex items-center gap-3">
                    <span className="text-brand font-medium">${product.price}</span>
                    {product.originalPrice && (
                        <span className="text-gray-400 dark:text-neutral-500 line-through font-medium">${product.originalPrice}</span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex">
                        {renderStars(product.rating)}
                    </div>
                    <span className="text-gray-400 dark:text-neutral-500 text-sm font-semibold">({product.reviews})</span>
                </div>

                {/* Color Variants (if any) */}
                {product.colors && product.colors.length > 0 && (
                    <div className="flex items-center gap-2 mt-1">
                        {product.colors.map((color, idx) => (
                            <div
                                key={idx}
                                className="w-[20px] h-[20px] rounded-full border-2 border-transparent hover:border-black dark:hover:border-white cursor-pointer flex items-center justify-center transition-colors"
                            >
                                <div className="w-[14px] h-[14px] rounded-full" style={{ backgroundColor: color }}></div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
