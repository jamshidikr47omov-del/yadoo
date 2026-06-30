import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ days, hours, minutes, seconds }) => {
    const [timeLeft, setTimeLeft] = useState({ days, hours, minutes, seconds });

    // Example simple countdown timer logic
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { days, hours, minutes, seconds } = prev;

                if (seconds > 0) seconds--;
                else {
                    seconds = 59;
                    if (minutes > 0) minutes--;
                    else {
                        minutes = 59;
                        if (hours > 0) hours--;
                        else {
                            hours = 23;
                            if (days > 0) days--;
                        }
                    }
                }
                return { days, hours, minutes, seconds };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatNumber = (num) => num.toString().padStart(2, '0');

    return (
        <div className="flex items-center gap-4 text-black dark:text-white ml-0 md:ml-10 transition-colors">
            {/* Days */}
            <div className="flex flex-col items-start gap-0">
                <span className="text-[12px] font-medium leading-none mb-1">Days</span>
                <span className="text-3xl font-bold tracking-widest">{formatNumber(timeLeft.days)}</span>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2 mt-4 ml-1 mr-1">
                <span className="w-1 h-1 bg-brand rounded-full"></span>
                <span className="w-1 h-1 bg-brand rounded-full"></span>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-start gap-0">
                <span className="text-[12px] font-medium leading-none mb-1">Hours</span>
                <span className="text-3xl font-bold tracking-widest">{formatNumber(timeLeft.hours)}</span>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2 mt-4 ml-1 mr-1">
                <span className="w-1 h-1 bg-brand rounded-full"></span>
                <span className="w-1 h-1 bg-brand rounded-full"></span>
            </div>

            {/* Minutes */}
            <div className="flex flex-col items-start gap-0">
                <span className="text-[12px] font-medium leading-none mb-1">Minutes</span>
                <span className="text-3xl font-bold tracking-widest">{formatNumber(timeLeft.minutes)}</span>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2 mt-4 ml-1 mr-1">
                <span className="w-1 h-1 bg-brand rounded-full"></span>
                <span className="w-1 h-1 bg-brand rounded-full"></span>
            </div>

            {/* Seconds */}
            <div className="flex flex-col items-start gap-0">
                <span className="text-[12px] font-medium leading-none mb-1">Seconds</span>
                <span className="text-3xl font-bold tracking-widest">{formatNumber(timeLeft.seconds)}</span>
            </div>
        </div>
    );
};

export default CountdownTimer;
