import { MessageCircle, Bot, Phone } from 'lucide-react';

const FloatingWidgets = () => {
    return (
        <>
            {/* WhatsApp Icon - Bottom Left */}
            <a
                href="https://wa.me/919899222022"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 left-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50 cursor-pointer animate-bounce"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-6 h-6" />
            </a>

            {/* AI Bot Icon - Bottom Right */}
            <button
                className="fixed bottom-6 right-6 bg-primary hover:bg-primary-dark text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50 cursor-pointer"
                aria-label="AI Assistant"
            >
                <Bot className="w-6 h-6" />
            </button>

            {/* Call Now - Mobile Sticky Button */}
            <a
                href="tel:+919899222022"
                className="md:hidden fixed bottom-24 right-6 bg-secondary hover:bg-secondary-dark text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold transition-all hover:scale-105 z-50 cursor-pointer"
            >
                <Phone className="w-5 h-5" />
                Call Now
            </a>
        </>
    );
};

export default FloatingWidgets;
