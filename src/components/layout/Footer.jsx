import React from 'react';
import { Link } from 'react-router-dom';
import { Package2, Twitter, Facebook, Linkedin, Instagram, ArrowRight, Mail } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
    const serviceLinks = [
        { name: 'Air Freight', path: '/services#air-freight' },
        { name: 'Ocean Freight', path: '/services#ocean-freight' },
        { name: 'Road Transport', path: '/services#road-transport' },
        { name: 'Warehousing', path: '/services#warehousing' },
    ];

    const quickLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Privacy Policy', path: '#' },
        { name: 'Terms of Service', path: '#' },
    ];

    const socials = [
        { name: 'Twitter', icon: Twitter, href: '#' },
        { name: 'Facebook', icon: Facebook, href: '#' },
        { name: 'Linkedin', icon: Linkedin, href: '#' },
        { name: 'Instagram', icon: Instagram, href: '#' },
    ];

    return (
        <footer className="bg-primary pt-20 pb-10 text-white overflow-hidden relative">
            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Logo & Tagline */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <Package2 className="w-8 h-8 text-secondary" />
                            <span className="text-2xl font-black tracking-tighter text-white uppercase">APEX LOGISTICS</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Delivering Excellence Globally. Apex Logistics is the global benchmark for secure, sustainable freight forwarding and supply chain optimization.
                        </p>
                        <div className="flex space-x-4">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="bg-white/5 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all duration-300"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold border-l-4 border-secondary pl-3 uppercase tracking-widest text-secondary">Services</h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-secondary transition-colors duration-200 flex items-center group/link"
                                    >
                                        <ArrowRight className="w-3 h-3 mr-2 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold border-l-4 border-secondary pl-3 uppercase tracking-widest text-secondary">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-secondary transition-colors duration-200 flex items-center group/link"
                                    >
                                        <ArrowRight className="w-3 h-3 mr-2 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold border-l-4 border-secondary pl-3 uppercase tracking-widest text-secondary">Newsletter</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Stay ahead with the latest global logistics trends.
                        </p>
                        <form className="space-y-3">
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Business Email"
                                    className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-12 text-white focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
                                />
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                            </div>
                            <Button variant="secondary" size="md" className="w-full px-4 text-primary font-black uppercase text-xs" fullWidth>
                                Signup Now
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Copyright Bar */}
                <div className="border-t border-white/10 pt-10 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Apex Logistics. Delivering quality across the world.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
