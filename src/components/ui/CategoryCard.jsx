import React from 'react';

const CategoryCard = ({ icon, name, image }) => {
    return (
        <div className="w-[170px] h-[145px] border border-gray-300 dark:border-neutral-800 rounded flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-brand hover:text-white hover:border-brand dark:hover:border-brand transition-all group transition-colors duration-300">
            <div className="text-4xl text-black dark:text-white group-hover:text-white transition-colors flex items-center justify-center h-14 w-14">
                {image ? (
                    <img src={image} alt={name} className="w-full h-full object-contain filter dark:invert dark:brightness-200 transition-all group-hover:invert-0 group-hover:brightness-100" />
                ) : (
                    icon
                )}
            </div>
            <span className="font-medium text-base text-black dark:text-white group-hover:text-white transition-colors">
                {name}
            </span>
        </div>
    );
};

export default CategoryCard;
