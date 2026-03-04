import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Warehouse, ArrowRight, Quote } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const Home = () => {
    const stats = [
        { value: '20M+', label: 'Parcels Delivered' },
        { value: '220+', label: 'Countries Covered' },
        { value: '24/7', label: 'Priority Support' },
        { value: '99%', label: 'On-Time Accuracy' }
    ];

    const valueProps = [
        { title: 'Speed & Reliability', desc: 'Precision-engineered routes for express deliveries.', icon: Zap },
        { title: 'Real-Time Tracking', desc: 'Global GPS visibility from pickup to fulfillment.', icon: ShieldCheck },
        { title: 'Secure Warehousing', desc: 'Environmentally-controlled facility networks.', icon: Warehouse }
    ];

    const testimonials = [
        { name: 'Marcus Chen', company: 'GlobalCorp Logistics', quote: 'Apex Logistics has revolutionized our supply chain efficiency. Their transparency is unmatched.' },
        { name: 'Sarah Miller', company: 'Elite Dynamics', quote: 'From air freight to customs, the team at Apex handled our high-value cargo with ultimate care.' }
    ];

    const partners = ['GlobalCorp', 'TechInd', 'Oceania Systems', 'Atlas Partners', 'Horizon Logistics'];

    return (
        <div className="overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative h-screen min-h-[700px] flex items-center bg-primary">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=1600"
                        alt="Container ship"
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
                </div>

                <div className="container-custom relative z-10 text-white">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl space-y-8"
                    >
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tight leading-[0.9] italic">
                            Global Logistics. <br />
                            <span className="text-secondary">Simplified.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl">
                            Reliable shipping solutions to over 220 countries. Connect your business to the world with the power of Apex.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/tracking">
                                <Button variant="secondary" size="lg" className="px-12 py-5 shadow-2xl shadow-secondary/20 text-primary">Track Shipment</Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline-white" size="lg" className="px-12 py-5">Our Services</Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="bg-secondary p-8 -mt-20 relative z-20 container-custom rounded-[40px] shadow-2xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-1/4 h-full bg-white/10 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="text-center group-hover:scale-105 transition-transform">
                            <p className="text-4xl md:text-5xl font-black text-primary">{stat.value}</p>
                            <p className="text-primary/70 font-black uppercase tracking-widest text-[10px] sm:text-xs mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Value Prop */}
            <Section bg="white" className="pt-40">
                <div className="text-center mb-24 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black text-primary uppercase tracking-tighter">Why Choose Apex</h2>
                    <p className="text-xl text-gray-400 font-light">Industry-leading infrastructure for a fast-moving world.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {valueProps.map((prop, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="bg-slate-50 p-12 rounded-[40px] text-center space-y-8 border border-slate-100 hover:border-secondary transition-all"
                        >
                            <div className="bg-primary p-6 rounded-3xl inline-block shadow-2xl">
                                <prop.icon className="w-10 h-10 text-secondary" />
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tight text-primary leading-tight">{prop.title}</h3>
                            <p className="text-gray-500 italic font-light">{prop.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Testimonials */}
            <Section bg="slate" className="relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-white -skew-x-12 transform origin-top-right opacity-50" />
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter">Global Trust</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-12 rounded-[50px] shadow-premium border border-white space-y-8 group hover:shadow-2xl transition-all">
                            <Quote className="w-12 h-12 text-secondary opacity-30 group-hover:opacity-100 transition-opacity" />
                            <p className="text-2xl font-light text-gray-500 italic leading-relaxed">"{t.quote}"</p>
                            <div>
                                <p className="text-xl font-black uppercase tracking-tighter text-primary">{t.name}</p>
                                <p className="text-secondary font-bold text-xs uppercase tracking-widest">{t.company}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Partners */}
            <Section bg="white" className="border-t border-slate-100">
                <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-30 grayscale saturate-0 hover:grayscale-0 hover:saturate-100 transition-all duration-700">
                    {partners.map((partner) => (
                        <span key={partner} className="text-2xl md:text-3xl font-black tracking-tighter uppercase whitespace-nowrap cursor-default hover:text-primary">
                            {partner}
                        </span>
                    ))}
                </div>
            </Section>

            {/* Final CTA */}
            <Section bg="primary" className="relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-secondary/5 skew-y-6 transform origin-top-left group-hover:scale-110 transition-transform duration-700" />
                <div className="relative z-10 text-center space-y-10 max-w-4xl mx-auto py-12">
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white italic leading-[0.9] text-balance">Ready to start shipping?</h2>
                    <p className="text-lg md:text-xl text-gray-300 font-light italic text-balance">Access the global network elite businesses rely on. Get your instant quote now.</p>
                    <Link to="/quote" className="block">
                        <Button variant="secondary" size="lg" className="px-16 py-6 group text-primary shadow-2xl">
                            Request Your Analysis <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </Section>
        </div>
    );
};

export default Home;
