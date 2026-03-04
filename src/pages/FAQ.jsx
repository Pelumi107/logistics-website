import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Package, CreditCard, Shield, Globe, MessageCircle, AlertTriangle } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const AccordionItem = ({ faq, isOpen, onClick }) => {
    const iconMap = {
        'Shipping': Package,
        'Pricing': CreditCard,
        'Insurance': Shield,
        'Special Cargo': AlertTriangle,
        'Services': Globe
    };
    const Icon = iconMap[faq.category] || HelpCircle;

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className={`bg-white rounded-[50px] shadow-premium border border-slate-50 overflow-hidden transition-all duration-500 group ${isOpen ? 'ring-8 ring-secondary/5 border-secondary' : 'hover:border-slate-200'}`}
        >
            <button
                onClick={onClick}
                className="w-full flex items-start justify-between p-12 text-left group/btn"
            >
                <div className="flex items-start space-x-10 pr-12">
                    <div className={`p-5 rounded-3xl transition-all duration-500 scale-110 shadow-lg ${isOpen ? 'bg-secondary text-primary rotate-12' : 'bg-slate-50 text-gray-400 group-hover/btn:bg-primary group-hover/btn:text-white group-hover/btn:rotate-12'}`}>
                        <Icon className="w-8 h-8 group-hover/btn:scale-110" />
                    </div>
                    <div className="space-y-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 font-bold italic">{faq.category} Index</span>
                        <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter transition-colors italic leading-none ${isOpen ? 'text-primary' : 'text-primary/70'}`}>
                            {faq.question}
                        </h3>
                    </div>
                </div>
                <div className={`mt-4 p-4 rounded-full transition-all duration-500 shadow-xl ${isOpen ? 'rotate-180 bg-secondary text-primary' : 'bg-slate-50 text-gray-400 group-hover/btn:bg-primary group-hover/btn:text-white'}`}>
                    <ChevronDown className="w-6 h-6" />
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        className="px-12 pb-16 pl-[116px] overflow-hidden"
                    >
                        <div className="max-w-2xl">
                            <p className="text-2xl text-gray-500 font-light leading-relaxed italic border-l-8 border-secondary/10 pl-10">
                                {faq.answer}
                            </p>
                            <div className="mt-12 flex space-x-6">
                                <Link to="/contact">
                                    <Button variant="outline" size="sm" className="rounded-full px-8 py-4 uppercase tracking-widest text-[10px] font-black italic">Learn More</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            category: 'Shipping',
            question: 'How do I track my shipment?',
            answer: 'Access the global tracking command center on our "Tracking" page. Enter your unique APEX-ID for real-time data sync with our satellite-guided fleet. Status updates occur at every major geopolitical cross-point.'
        },
        {
            category: 'Pricing',
            question: 'What defines the pricing index?',
            answer: 'Our rates are architected using live spot-market data, fuel index adjustments, and volume optimization algorithms. This ensures you receive the most competitive lane pricing available globally in real-time.'
        },
        {
            category: 'Insurance',
            question: 'Are my goods fully secured?',
            answer: 'Every operation in the Apex network is backed by our "Platinum Shield" liability protocol. We offer comprehensive value protection for high-utility cargo world-wide, ensuring total peace of mind for our partners.'
        },
        {
            category: 'Special Cargo',
            question: 'Do you handle hazardous materials?',
            answer: 'Apex specializes in specialized cargo. OurHazMat architecture complies with all ADR, IMDG, and IATA-DGR regulations. We utilize specialized containers and certified handlers for sensitive chemical and lithium-based assets.'
        },
        {
            category: 'Services',
            question: 'Is cold-chain shipping available?',
            answer: 'Yes. Our "Cryo-Apex" network provides environment-controlled transit for pharmaceuticals and perishables, maintaining precise temperature-defined lanes throughout the entire global supply chain.'
        }
    ];

    return (
        <div className="bg-slate-50 pb-40 space-y-40">
            {/* Hero */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1600"
                        alt="FAQ"
                        className="w-full h-full object-cover opacity-20 grayscale saturate-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
                </div>
                <div className="container-custom relative z-10 text-center space-y-6">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-white uppercase tracking-tight italic leading-[0.9] text-balance"
                    >
                        F.A.Q. <span className="text-secondary">Archive.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-2 w-24 bg-secondary mx-auto rounded-full"
                    />
                </div>
            </div>

            <Section className="py-0 relative z-10 -mt-20">
                <div className="max-w-4xl mx-auto grid grid-cols-1 gap-12">
                    {faqs.map((faq, idx) => (
                        <AccordionItem
                            key={idx}
                            faq={faq}
                            isOpen={openIndex === idx}
                            onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                        />
                    ))}
                </div>

                {/* Live Contact Callout */}
                <div className="bg-primary p-24 rounded-[60px] text-center text-white relative overflow-hidden mt-40 group shadow-2xl">
                    <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/10 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                    <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                        <div className="inline-block relative">
                            <div className="absolute -inset-6 bg-secondary rounded-full blur-2xl opacity-20 animate-pulse" />
                            <MessageCircle className="relative w-20 h-20 text-secondary mb-4 mx-auto" />
                        </div>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[0.9] italic text-balance">Still Have Questions?</h2>
                        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed italic text-balance">Our direct response team managed by the world's leading logistics architects is available 24/7 for technical consultation.</p>
                        <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-8 pt-6">
                            <Link to="/contact">
                                <Button variant="secondary" size="lg" className="rounded-full shadow-2xl shadow-secondary/20 py-6 px-16 text-primary uppercase font-black tracking-widest italic group-hover:scale-105 transition-transform">Initiate Direct Channel</Button>
                            </Link>
                            <div className="flex items-center space-x-6 bg-white/5 backdrop-blur-md px-10 py-4 rounded-[30px] border border-white/10 group-hover:border-secondary transition-colors">
                                <div className="bg-secondary p-3 rounded-2xl shadow-lg">
                                    <HelpCircle className="w-6 h-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest font-black italic">Live Priority Desk</p>
                                    <p className="text-2xl font-black text-white">+1 (800) APEX-HELP</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default FAQ;
