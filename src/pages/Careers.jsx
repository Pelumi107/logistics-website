import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Target, Zap, Heart, Search, ChevronRight, Globe, Users, MapPin, ArrowRight } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const CultureCard = ({ icon: Icon, title, desc }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="bg-white p-12 rounded-[50px] shadow-premium border border-slate-50 text-center space-y-8 group transition-all"
    >
        <div className="bg-primary p-6 rounded-3xl inline-block shadow-2xl group-hover:bg-secondary group-hover:text-primary transition-colors">
            <Icon className="w-10 h-10 text-white group-hover:text-primary transition-colors" />
        </div>
        <h4 className="text-2xl font-black text-primary uppercase tracking-tighter italic leading-none">{title}</h4>
        <p className="text-gray-400 font-light italic text-sm leading-relaxed">{desc}</p>
    </motion.div>
);

const Careers = () => {
    const openings = [
        { title: 'Logistics Coordinator', location: 'Remote', type: 'Full-time' },
        { title: 'Warehouse Manager', location: 'Chicago, USA', type: 'Full-time' },
        { title: 'Fleet Supervisor', location: 'London, UK', type: 'Full-time' },
        { title: 'Supply Chain Analyst', location: 'New York, USA', type: 'Contract' },
    ];

    return (
        <div className="bg-white pb-40 space-y-40">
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
                        Join Our <span className="text-secondary">Team.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-2 w-24 bg-secondary mx-auto rounded-full"
                    />
                </div>
            </div>

            {/* Culture Section */}
            <Section className="py-24">
                <div className="text-center mb-24 space-y-4">
                    <span className="bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-md italic">Global Impact</span>
                    <h2 className="text-5xl font-black text-primary uppercase tracking-tighter leading-none italic">A Culture of Excellence.</h2>
                    <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto italic">Join 10,000+ logistics architects defining the future of commerce.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    <CultureCard
                        icon={Target}
                        title="Impact-Driven"
                        desc="Your work directly fuels international trade and provides essentials to every corner of the planet."
                    />
                    <CultureCard
                        icon={Zap}
                        title="High-Velocity"
                        desc="Operate at the speed of light. We reward innovative thinkers and rapid decision-makers."
                    />
                    <CultureCard
                        icon={Heart}
                        title="Human-Centric"
                        desc="We prioritize health, growth, and continuous learning for every team member in our network."
                    />
                </div>
            </Section>

            {/* Open Positions List */}
            <Section id="open-positions" bg="slate" className="py-32 overflow-hidden relative group/section">
                <div className="absolute top-0 right-0 w-1/4 h-full bg-white -skew-x-12 transform origin-top-right transition-transform group-hover/section:scale-110 pointer-events-none" />
                <div className="flex flex-col md:flex-row items-end justify-between mb-24 space-y-8 md:space-y-0">
                    <div className="space-y-4">
                        <h2 className="text-5xl font-black text-primary uppercase tracking-tighter leading-none italic">Open Roles.</h2>
                        <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        <p className="text-xl text-gray-400 font-light italic">Filter by terminal or department.</p>
                    </div>
                    <div className="flex-grow flex justify-end space-x-6 max-w-sm">
                        <div className="relative w-full group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-secondary" />
                            <input className="w-full bg-white px-12 py-5 rounded-[25px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 focus:outline-none focus:border-secondary focus:bg-white shadow-xl" placeholder="Search roles..." />
                        </div>
                    </div>
                </div>

                <div className="space-y-6 relative z-10">
                    {openings.map((pos, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true, delay: idx * 0.1 }}
                            className="bg-white p-12 rounded-[50px] shadow-premium border border-white flex flex-col md:flex-row items-center justify-between group hover:border-secondary transition-all"
                        >
                            <div className="flex flex-col md:flex-row items-center space-x-0 md:space-x-16 space-y-8 md:space-y-0 text-center md:text-left">
                                <div className="bg-slate-50 p-6 rounded-[30px] group-hover:bg-secondary/10 transition-colors">
                                    <Briefcase className="w-10 h-10 text-primary" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-3xl font-black text-primary uppercase tracking-tighter italic leading-none">{pos.title}</h4>
                                    <div className="flex items-center space-x-8 text-gray-400 font-bold uppercase tracking-widest text-[10px] justify-center md:justify-start pt-2 italic">
                                        <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-secondary" /> {pos.location}</span>
                                        <span className="flex items-center"><Users className="w-4 h-4 mr-2 text-secondary" /> {pos.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-8 md:pt-0">
                                <Button variant="outline" size="lg" className="rounded-full px-12 py-5 uppercase tracking-widest text-[10px] font-black italic bg-white hover:bg-primary hover:text-white transition-all">
                                    Initiate Application <ChevronRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-2" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Corporate Callout */}
            <Section bg="white" className="py-20">
                <div className="bg-primary p-24 rounded-[60px] text-center text-white relative overflow-hidden group shadow-2xl">
                    <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/10 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-105 pointer-events-none" />
                    <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                        <div className="inline-block relative">
                            <div className="absolute -inset-6 bg-secondary rounded-full blur-2xl opacity-20 animate-pulse" />
                            <Globe className="relative w-20 h-20 text-secondary mb-4 mx-auto" />
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none italic">Join the Elite.</h2>
                        <p className="text-2xl text-gray-400 font-light leading-relaxed italic">Become part of an elite team managing the world's most critical supply chains.</p>
                        <Button variant="secondary" size="lg" className="rounded-full shadow-2xl shadow-secondary/20 py-6 px-16 text-primary uppercase font-black tracking-widest italic group-hover:scale-105 transition-transform">
                            Define Your Next Route <ArrowRight className="ml-4 w-6 h-6" />
                        </Button>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Careers;
