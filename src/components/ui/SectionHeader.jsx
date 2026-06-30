import React from 'react';

const SectionHeader = ({ subtitle, title, children }) => {
    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Subtitle with Red Rectangle */}
            <div className="flex items-center gap-4">
                <div className="w-5 h-10 bg-brand rounded-[4px]"></div>
                <span className="text-brand font-semibold text-base font-sans">{subtitle}</span>
            </div>

            {/* Title and custom children (like countdown or arrows) */}
            <div className="flex items-end justify-between flex-wrap gap-4">
                <h2 className="text-2xl md:text-4xl font-semibold tracking-wider font-sans text-black dark:text-white transition-colors">
                    {title}
                </h2>
                {children}
            </div>
        </div>
    );
};

export default SectionHeader;
