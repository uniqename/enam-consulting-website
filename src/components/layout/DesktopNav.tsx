import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import { ChevronDown } from 'lucide-react';
import type { NavItem } from './Navbar';

interface DesktopNavProps {
    isHomePage: boolean;
    dropdownLinks: NavItem[];
    directLinks: NavItem[];
    onNavigate: (item: NavItem) => void;
}

const DesktopNav = ({ dropdownLinks, directLinks, onNavigate }: DesktopNavProps) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="flex items-center gap-4 xl:gap-6">

            {(
                <div
                    className="relative"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsHovered(false); }}
                >
                    <button type="button" aria-expanded={isHovered} onClick={() => setIsHovered(true)} onKeyDown={(event) => { if (event.key === "Escape") setIsHovered(false); }}
                        className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 ${isHovered ? 'text-emerald-600' : 'text-stone-600'
                            }`}
                    >
                        Company <ChevronDown size={14} className={`transition-transform ${isHovered ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                        {isHovered && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-40"
                            >
                                <div className="bg-white shadow-lg border border-stone-100 overflow-hidden flex flex-col p-1"><Link to="/" className="px-4 py-2 text-left text-sm text-stone-600 hover:bg-emerald-50" onClick={() => setIsHovered(false)}>Home</Link>
                                    {dropdownLinks.map((link) => (
                                        <button type="button"
                                            key={link.name}
                                            onClick={() => { onNavigate(link); setIsHovered(false); }}
                                            className="px-4 py-2 text-left text-sm text-stone-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                                        >
                                            {link.name}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}


            <div className="flex items-center gap-4 xl:gap-6">
                {directLinks.map((link) => (
                    <button
                        key={link.name}
                        onClick={() => onNavigate(link)}
                        className="cursor-pointer text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors"
                    >
                        {link.name}
                    </button>
                ))}
            </div>

            <Link
                to="/booking"
                className="ml-2 px-6 py-2.5 bg-stone-900 text-white text-sm font-semibold hover:bg-emerald-600 transition-colors duration-200"
            >
                Book Consultation
            </Link>
        </div>
    );
};

export default DesktopNav;