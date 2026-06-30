import React, { useContext } from 'react';
import SectionHeader from '../ui/SectionHeader';
import ProductCard from '../ui/ProductCard';
import { AppContext } from '../../context/AppContext';

const BestSelling = () => {
    const { handleGenericClick } = useContext(AppContext);
    // Mock data based on the Figma design
    const products = [
        {
            id: 1,
            name: "The north coat",
            price: 260,
            originalPrice: 360,
            discount: null,
            rating: 5,
            reviews: 65,
            image: "https://placehold.co/190x180/transparent/transparent?text=Coat"
        },
        {
            id: 2,
            name: "Gucci duffle bag",
            price: 960,
            originalPrice: 1160,
            discount: null,
            rating: 4.5,
            reviews: 65,
            image: "https://placehold.co/190x180/transparent/transparent?text=Bag"
        },
        {
            id: 3,
            name: "RGB liquid CPU Cooler",
            price: 160,
            originalPrice: 170,
            discount: null,
            rating: 4.5,
            reviews: 65,
            image: "https://placehold.co/190x180/transparent/transparent?text=Cooler"
        },
        {
            id: 4,
            name: "Small BookSelf",
            price: 360,
            originalPrice: null,
            discount: null,
            rating: 5,
            reviews: 65,
            image: "https://placehold.co/190x180/transparent/transparent?text=Bookshelf"
        }
    ];

    return (
        <section className="mt-20 w-full mb-32">
            <SectionHeader subtitle="This Month" title="Best Selling Products">
                {/* View All Button on the right */}
                <div className="ml-auto">
                    <button 
                        onClick={() => handleGenericClick('View All')}
                        className="bg-brand text-white font-medium py-3 px-10 rounded hover:bg-hover transition-colors text-sm"
                    >
                        View All
                    </button>
                </div>
            </SectionHeader>

            {/* Product List */}
            <div className="flex gap-[30px] mt-10 overflow-x-auto pb-4 hide-scrollbar">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default BestSelling;
