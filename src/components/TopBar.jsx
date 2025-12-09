import { Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="bg-primary-dark text-white py-2 text-sm">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                    {/* Left Side - Contact Info */}
                    <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                        <a href="tel:+919899222022" className="flex items-center gap-1 hover:text-secondary transition-colors">
                            <Phone className="w-4 h-4" />
                            <span>+91 9899222022</span>
                        </a>
                        <a href="mailto:educationbodmas@gmail.com" className="flex items-center gap-1 hover:text-secondary transition-colors">
                            <Mail className="w-4 h-4" />
                            <span>educationbodmas@gmail.com</span>
                        </a>
                    </div>

                    {/* Right Side - CTA and Social Links */}
                    <div className="flex items-center gap-4">
                        <button className="bg-secondary hover:bg-secondary-dark text-white px-4 py-1 rounded font-medium transition-all hover:scale-105 cursor-pointer">
                            Unlock Online Test
                        </button>
                        <div className="flex items-center gap-2">
                            <a href="#" className="hover:text-secondary transition-colors cursor-pointer">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-secondary transition-colors cursor-pointer">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-secondary transition-colors cursor-pointer">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-secondary transition-colors cursor-pointer">
                                <Youtube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
