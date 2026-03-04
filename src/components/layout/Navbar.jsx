import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Package2 } from 'lucide-react';
import Button from '../common/Button';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Tracking', path: '/tracking' },
        { name: 'News', path: '/news' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <nav className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                scrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-5 shadow-sm'
            )}>
                <div className="container-custom flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Package2 className="w-8 h-8 text-primary" />
                        <span className="text-xl md:text-2xl font-black tracking-tighter text-primary font-display">
                            APEX LOGISTICS
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => clsx(
                                    'text-sm font-bold uppercase tracking-wider transition-colors duration-200',
                                    isActive ? 'text-secondary' : 'text-primary/70 hover:text-primary'
                                )}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <Link to="/quote">
                            <Button variant="secondary" size="sm" className="px-6 text-primary">
                                Get a Quote
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-md text-primary hover:bg-slate-50 transition-colors"
                    >
                        {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-white lg:hidden"
                    >
                        <div className="flex flex-col h-full pt-20 px-6 space-y-8">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-6 right-6 p-2 rounded-md hover:bg-slate-50 transition-colors"
                            >
                                <X className="w-8 h-8 text-primary" />
                            </button>

                            <div className="flex flex-col space-y-6">
                                {navLinks.map((link) => (
                                    <NavLink
                                        key={link.name}
                                        to={link.path}
                                        className={({ isActive }) => clsx(
                                            'text-3xl font-black uppercase tracking-tighter transition-colors',
                                            isActive ? 'text-secondary' : 'text-primary'
                                        )}
                                    >
                                        {link.name}
                                    </NavLink>
                                ))}
                                <Link to="/quote" className="pt-10">
                                    <Button variant="secondary" size="lg" className="w-full text-primary" fullWidth>
                                        Get a Quote
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
