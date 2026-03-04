import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Search, ChevronLeft, ChevronRight, Layers, ArrowRight } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const BlogCard = ({ blog, idx }) => (
    <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, delay: idx * 0.1 }}
        whileHover={{ y: -8 }}
        className="bg-white rounded-[50px] overflow-hidden shadow-premium border border-slate-50 group transition-all"
    >
        <div className="relative h-64 overflow-hidden border-b-8 border-white">
            <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
            />
            <div className="absolute top-6 left-6 bg-secondary text-primary px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl italic">
                {blog.category}
            </div>
        </div>
        <div className="p-10 space-y-6">
            <div className="flex items-center space-x-6 text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                <span className="flex items-center italic"><Calendar className="w-3.5 h-3.5 mr-2 text-secondary" /> {blog.date}</span>
                <span className="flex items-center italic"><User className="w-3.5 h-3.5 mr-2 text-secondary" /> {blog.author}</span>
            </div>
            <h3 className="text-2xl font-black text-primary uppercase tracking-tighter group-hover:text-secondary transition-colors duration-300 leading-none italic">
                {blog.title}
            </h3>
            <p className="text-gray-500 font-light text-sm italic leading-relaxed line-clamp-2">
                {blog.summary}
            </p>
            <div className="pt-4">
                <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-white group-hover:border-primary uppercase tracking-widest text-[10px] py-4 px-10 rounded-full font-black italic">
                    Read Manuscript <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                </Button>
            </div>
        </div>
    </motion.div>
);

const Blog = () => {
    const blogs = [
        {
            title: 'The Future of AI in Supply Chain',
            category: 'Technology',
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
            date: 'Oct 15, 2026', author: 'Elena Vance',
            summary: 'Exploring the paradigm shift in global logistics as artificial intelligence optimizes route efficiency and predictive maintenance.'
        },
        {
            title: 'Sustainable Shipping Practices',
            category: 'Nature',
            image: 'https://images.unsplash.com/photo-1542601906970-3fa64a5c68b5?auto=format&fit=crop&q=80&w=800',
            date: 'Oct 2, 2026', author: 'Mark Sterling',
            summary: 'Architecting a carbon-neutral future through electric fleets and optimized vessel bridging protocols.'
        },
        {
            title: 'Holiday Season Shipping Guide',
            category: 'Boxes',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
            date: 'Sep 24, 2026', author: 'Sarah Chen',
            summary: 'Strategies to maintain supply chain velocity during the world\'s most demanding peak volume seasons.'
        },
        {
            title: 'Global Trade Policy Shift 2026',
            category: 'Policy',
            image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=800',
            date: 'Sep 10, 2026', author: 'Marcus Sterling',
            summary: 'Analyzing the latest international trade agreements and their immediate impact on trans-pacific trade lanes.'
        },
        {
            title: 'Robotic Warehouse Integration',
            category: 'Automation',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
            date: 'Aug 28, 2026', author: 'Maya Sterling',
            summary: 'Scaling fulfillment efficiency with autonomous mobile robots (AMRs) in our tier-one facilities.'
        },
        {
            title: 'Maritime Fuel Innovation',
            category: 'Maritime',
            image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=800',
            date: 'Aug 15, 2026', author: 'Aaron Chen',
            summary: 'Transitioning to bio-LNG and green hydrogen as the primary energy sources for our global vessel network.'
        }
    ];

    return (
        <div className="bg-slate-50 pb-40 space-y-32">
            {/* Hero */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=1600"
                        alt="Newspaper"
                        className="w-full h-full object-cover opacity-20 grayscale saturate-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
                </div>
                <div className="container-custom relative z-10 text-center space-y-6">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-white uppercase tracking-tight italic leading-[0.9] text-balance"
                    >
                        Industry <span className="text-secondary">Insights.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-2 w-24 bg-secondary mx-auto rounded-full"
                    />
                </div>
            </div>

            <Section className="py-0 relative z-10 -mt-20">
                {/* Search Filter Bar */}
                <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-50 mb-20 flex flex-col md:flex-row items-center gap-8 group">
                    <div className="relative flex-grow">
                        <input className="w-full bg-slate-50 px-12 py-5 rounded-[25px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 focus:outline-none focus:border-secondary focus:bg-white" placeholder="Search Industrial Archive..." />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-secondary" />
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Filter by:</span>
                        <div className="flex space-x-2">
                            <button className="bg-secondary text-primary px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-lg shadow-secondary/20">All Manuscripts</button>
                            <button className="bg-slate-50 text-gray-400 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic hover:bg-slate-100 transition-colors">Technology</button>
                            <button className="bg-slate-50 text-gray-400 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic hover:bg-slate-100 transition-colors">Logistics</button>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {blogs.map((blog, idx) => (
                        <BlogCard key={idx} blog={blog} idx={idx} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center space-x-6 pt-32">
                    <button className="p-5 rounded-full bg-white shadow-premium border border-slate-50 text-gray-400 hover:text-primary transition-all hover:shadow-xl group">
                        <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="flex space-x-4">
                        <button className="w-14 h-14 rounded-2xl bg-secondary text-primary font-black shadow-xl shadow-secondary/20 scale-110">1</button>
                        <button className="w-14 h-14 rounded-2xl bg-white text-gray-400 font-black border border-slate-50 hover:bg-slate-100 transition-all">2</button>
                        <button className="w-14 h-14 rounded-2xl bg-white text-gray-400 font-black border border-slate-50 hover:bg-slate-100 transition-all">3</button>
                    </div>
                    <button className="p-5 rounded-full bg-white shadow-premium border border-slate-50 text-gray-400 hover:text-primary transition-all hover:shadow-xl group">
                        <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </Section>

            {/* Newsletter Section */}
            <Section className="py-0">
                <div className="bg-primary rounded-[60px] p-20 text-center text-white relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1/4 h-full bg-secondary/10 skew-x-12 transform origin-top-left transition-transform group-hover:scale-110 shadow-2xl" />
                    <div className="max-w-3xl mx-auto space-y-12 relative z-10">
                        <div className="inline-block relative">
                            <div className="absolute -inset-6 bg-secondary rounded-full blur-2xl opacity-20 animate-pulse" />
                            <Layers className="relative w-16 h-16 text-secondary mb-4 mx-auto" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[0.9] italic text-balance">Sector-Leading Intelligence.</h2>
                        <p className="text-xl text-gray-400 font-light leading-relaxed italic text-balance">Join 50,000+ industry leaders who receive our weekly "Apex Ledger" report on global trade movements.</p>
                        <form className="flex flex-col sm:flex-row gap-6 max-w-xl mx-auto pt-4 group/form">
                            <input className="flex-grow bg-white/5 px-10 py-5 rounded-[25px] border-2 border-white/10 text-white focus:outline-none focus:border-secondary transition-all font-black placeholder:text-gray-500" placeholder="Business Email Terminal" />
                            <Button variant="secondary" size="lg" className="rounded-full shadow-2xl shadow-secondary/20 py-5 px-12 text-primary uppercase font-black tracking-widest italic group-hover/form:scale-105 transition-transform">Enroll Now</Button>
                        </form>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Blog;
