import React from 'react';
import { MdKeyboardArrowRight } from 'react-icons/md';

const HeroSidebar = () => {
    const categories = [
        { name: "Woman's' Fashion", hasSub: true },
        { name: "Men's Fashion", hasSub: true },
        { name: "Electronics", hasSub: false },
        { name: "Home & Lifestyle", hasSub: false },
        { name: "Medicine", hasSub: false },
        { name: "Sports & Outdoor", hasSub: false },
        { name: "Baby's & Toys", hasSub: false },
        { name: "Groceries & Pets", hasSub: false },
        { name: "Health & Beauty", hasSub: false },
    ];

    return (
        <aside className="w-[217px] pt-10 border-r border-gray-200 dark:border-neutral-800 hidden lg:block pr-4 h-[382px] transition-colors duration-300">
            <ul className="flex flex-col gap-4">
                {categories.map((category, index) => (
                    <li key={index} className="flex justify-between items-center group cursor-pointer text-black dark:text-gray-300 hover:text-brand transition">
                        <span className="text-[16px]">{category.name}</span>
                        {category.hasSub && (
                            <MdKeyboardArrowRight className="text-xl text-black dark:text-gray-300 group-hover:text-brand" />
                        )}
                    </li>
                ))}
            </ul>
        </aside>
    );
};

export default HeroSidebar;
