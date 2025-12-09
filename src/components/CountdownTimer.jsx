import { useEffect, useState } from 'react';

const CountdownTimer = ({ targetDate = '2025-12-13T00:00:00' }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        } else {
            timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const timeUnits = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.minutes },
        { label: 'Seconds', value: timeLeft.seconds }
    ];

    return (
        <div className="bg-secondary py-6">
            <div className="container mx-auto px-4">
                <div className="text-center mb-4">
                    <h2 className="text-white text-2xl md:text-3xl font-bold">
                        🔥 Law & Management Admissions Starting Soon!
                    </h2>
                    <p className="text-white/90 text-lg">13th December 2025</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {timeUnits.map((unit, index) => (
                        <div key={index} className="bg-white rounded-lg p-4 shadow-lg">
                            <div className="text-4xl md:text-5xl font-bold text-primary text-center">
                                {String(unit.value).padStart(2, '0')}
                            </div>
                            <div className="text-gray-600 text-center mt-2 font-semibold uppercase text-sm">
                                {unit.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CountdownTimer;
