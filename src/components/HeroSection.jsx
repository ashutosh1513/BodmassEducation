import { useEffect, useState } from 'react';
import heroImage1 from '../assets/images/scrollbar-header/hero--1.svg';
import heroImage2 from '../assets/images/scrollbar-header/hero--2.svg';
import heroImage3 from '../assets/images/scrollbar-header/hero--3.svg';

const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: heroImage1,
        },
        {
            image: heroImage2,
        },
        {
            image: heroImage3,
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <div className="relative h-[300px] overflow-hidden bg-gray-100">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    <img
                        src={slide.image}
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${index === currentSlide ? 'bg-secondary w-6' : 'bg-white/50'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSection;
