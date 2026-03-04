import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Globe, ShieldCheck, Zap, Users, ArrowRight } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const TeamCard = ({ name, title, image }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="bg-white rounded-[50px] overflow-hidden shadow-premium border border-slate-50 group transition-all"
    >
        <div className="relative aspect-[4/5] overflow-hidden border-b-8 border-white">
            <img
                src={image}
                alt={name}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-primary/20 pointer-events-none group-hover:bg-transparent transition-all" />
            <div className="absolute top-6 right-6 bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                Executive
            </div>
        </div>
        <div className="p-10 space-y-4">
            <h4 className="text-2xl font-black text-primary uppercase tracking-tighter leading-none italic">{name}</h4>
            <p className="text-secondary font-bold text-xs uppercase tracking-widest">{title}</p>
            <div className="h-1 w-12 bg-slate-100 mt-6 rounded-full group-hover:bg-secondary group-hover:w-full transition-all duration-500" />
        </div>
    </motion.div>
);

const About = () => {
    const team = [
        { name: 'Marcus Sterling', title: 'Chief Executive Officer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
        { name: 'Sienna Vance', title: 'Chief Operating Officer', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
        { name: 'Dr. Aaron Chen', title: 'Chief Technology Officer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
        { name: 'Maya Sterling', title: 'Head of Global Operations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
    ];

    return (
        <div className="pb-40 space-y-40">
            {/* Hero */}
            <div className="relative h-[60vh] min-h-[500px] flex items-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1600"
                        alt="Corporate team"
                        className="w-full h-full object-cover opacity-30 grayscale saturate-0"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary to-transparent" />
                </div>
                <div className="container-custom relative z-10 text-center space-y-6">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter italic leading-none"
                    >
                        Who We <span className="text-secondary">Are.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-2 w-24 bg-secondary mx-auto rounded-full"
                    />
                </div>
            </div>

            {/* Story Section */}
            <Section bg="white" className="py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div className="space-y-4">
                            <span className="bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-md">Our Legacy</span>
                            <h2 className="text-5xl font-black text-primary uppercase tracking-tighter leading-none italic">Founded in 2005.</h2>
                            <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        </div>
                        <p className="text-2xl text-gray-500 font-light italic leading-relaxed">
                            Apex Logistics has grown from a local courier to a global supply chain leader. We architect the most complex routes with unparalleled precision.
                        </p>
                        <p className="text-lg text-gray-400 font-light leading-relaxed">
                            For over two decades, we've invested in technology and infrastructure to ensure that every package is more than just cargo—it's a commitment delivered. Our network spans 220 countries, managing millions of metric tons annually.
                        </p>
                        <div className="pt-6">
                            <Link to="/contact">
                                <Button variant="outline" size="lg" className="px-12 py-5 uppercase tracking-widest text-[10px] font-black italic">Connect with Architecture</Button>
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] rounded-[60px] overflow-hidden shadow-2xl border-8 border-white group"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1522071823991-b9671f903f75?auto=format&fit=crop&q=80&w=800"
                            alt="Office"
                            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-primary/20 pointer-events-none group-hover:bg-transparent transition-all" />
                        <div className="absolute bottom-10 left-10 bg-white p-12 rounded-[40px] shadow-2xl space-y-4 max-w-sm">
                            <h4 className="text-2xl font-black text-primary uppercase tracking-tighter">Global Hubs</h4>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-relaxed italic">Managing 50,000+ daily operations across all 7 continents.</p>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Mission & Vision */}
            <Section bg="primary" className="py-40 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1/4 h-full bg-secondary/10 -skew-x-12 transform origin-top-left transition-transform group-hover:scale-110 pointer-events-none shadow-2xl" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-md p-16 rounded-[60px] border border-white/10 space-y-10 group hover:border-secondary transition-all"
                    >
                        <div className="bg-secondary p-4 rounded-3xl inline-block shadow-2xl shadow-secondary/20">
                            <Target className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">Our Mission</h3>
                        <p className="text-xl text-gray-400 font-light italic leading-relaxed">
                            To connect businesses globally through a seamless, technology-driven logistics ecosystem that prioritizes speed, security, and sustainability.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true, delay: 0.2 }}
                        className="bg-white/5 backdrop-blur-md p-16 rounded-[60px] border border-white/10 space-y-10 group hover:border-secondary transition-all"
                    >
                        <div className="bg-secondary p-4 rounded-3xl inline-block shadow-2xl shadow-secondary/20">
                            <Eye className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">Our Vision</h3>
                        <p className="text-xl text-gray-400 font-light italic leading-relaxed">
                            To become the operating system of global commerce, setting the standard for carbon-neutral freight forwarding and AI-optimized supply chain intelligence.
                        </p>
                    </motion.div>
                </div>
            </Section>

            {/* Team Grid */}
            <Section bg="white">
                <div className="text-center mb-24 space-y-4">
                    <span className="bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-md">Leadership</span>
                    <h2 className="text-5xl font-black text-primary uppercase tracking-tighter italic items-center flex justify-center space-x-4">
                        <Users className="w-12 h-12 text-secondary" />
                        <span>The Team Behind Apex.</span>
                    </h2>
                    <div className="h-1.5 w-24 bg-secondary mx-auto rounded-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {team.map((leader, idx) => (
                        <TeamCard key={idx} {...leader} />
                    ))}
                </div>
            </Section>

            {/* Final Values Callout */}
            <Section className="py-20 text-center border-t border-slate-50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    <div className="space-y-4 group">
                        <Globe className="w-12 h-12 text-secondary mx-auto group-hover:scale-110 transition-transform" />
                        <h4 className="text-xl font-black text-primary uppercase tracking-tight italic">Global Presence</h4>
                        <p className="text-gray-400 text-sm font-light uppercase tracking-widest">Office Locations Across 220+ Countries</p>
                    </div>
                    <div className="space-y-4 group">
                        <ShieldCheck className="w-12 h-12 text-secondary mx-auto group-hover:scale-110 transition-transform" />
                        <h4 className="text-xl font-black text-primary uppercase tracking-tight italic">Secure Systems</h4>
                        <p className="text-gray-400 text-sm font-light uppercase tracking-widest">Military-Grade Cargo Encryption</p>
                    </div>
                    <div className="space-y-4 group">
                        <Zap className="w-12 h-12 text-secondary mx-auto group-hover:scale-110 transition-transform" />
                        <h4 className="text-xl font-black text-primary uppercase tracking-tight italic">Rapid Response</h4>
                        <p className="text-gray-400 text-sm font-light uppercase tracking-widest">24/7 Global Operations Center</p>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default About;
