import React, { useContext, useState, useEffect } from 'react';
import SectionHeader from '../ui/SectionHeader';
import CategoryCard from '../ui/CategoryCard';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import { AppContext } from '../../context/AppContext';

const Categories = () => {
    const { handleGenericClick } = useContext(AppContext);
    const [categoriesList, setCategoriesList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://ecommercev01.pythonanywhere.com/product/categories/');
                if (!response.ok) throw new Error('Failed to fetch categories');
                const data = await response.json();
                setCategoriesList(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) return (
        <div className="mt-20 flex justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div>
        </div>
    );

    if (error) return (
        <div className="mt-20 text-center text-red-500 py-10">
            Xatolik: {error}
        </div>
    );

    return (
        <section className="mt-20 w-full border-b border-gray-200 dark:border-neutral-800 pb-16 transition-colors duration-300">
            <SectionHeader subtitle="Categories" title="Browse By Category">
                {/* Carousel arrows */}
                <div className="flex gap-2 ml-auto">
                    <button 
                        onClick={() => handleGenericClick('Left Arrow')}
                        className="w-11 h-11 rounded-full bg-[#F5F5F5] dark:bg-neutral-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-neutral-700 transition"
                    >
                        <BsArrowLeft className="text-xl dark:text-white" />
                    </button>
                    <button 
                        onClick={() => handleGenericClick('Right Arrow')}
                        className="w-11 h-11 rounded-full bg-[#F5F5F5] dark:bg-neutral-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-neutral-700 transition"
                    >
                        <BsArrowRight className="text-xl dark:text-white" />
                    </button>
                </div>
            </SectionHeader>

            {/* Categories List */}
            <div className="flex gap-[30px] mt-14 overflow-x-auto pb-4 hide-scrollbar">
                {categoriesList.map((category) => (
                    <CategoryCard 
                        key={category.id} 
                        image={category.image} 
                        name={category.title} 
                    />
                ))}
            </div>
        </section>
    );
};

export default Categories;
