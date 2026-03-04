import React from 'react';
import { motion } from 'framer-motion';
import { Package, Plane, Ship, Truck, Warehouse, FileCheck, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const ServiceRow = ({ service, index }) => {
    const isEven = index % 2 === 0;

    return (
        <Section bg={isEven ? 'white' : 'slate'} className="py-24 overflow-hidden">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                {/* Text Area */}
                <motion.div
                    initial={{ x: isEven ? -50 : 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`space-y-8 ${!isEven ? 'lg:order-2' : ''}`}
                >
                    <div className="flex items-center space-x-6">
                        <div className="bg-secondary p-4 rounded-[20px] shadow-2xl shadow-secondary/20">
                            <service.icon className="w-10 h-10 text-primary" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter leading-none italic">{service.title}</h2>
                    </div>
                    <p className="text-2xl text-gray-500 font-light italic leading-relaxed max-w-xl">
                        {service.description}
                    </p>
                    <div className="prose prose-lg text-gray-400 font-light space-y-4">
                        <p>{service.details}</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-primary font-black uppercase tracking-widest text-[10px]">
                            <li className="flex items-center space-x-3"><ShieldCheck className="w-4 h-4 text-secondary" /> <span>24/7 Global Surveillance</span></li>
                            <li className="flex items-center space-x-3"><ShieldCheck className="w-4 h-4 text-secondary" /> <span>Custom-Lane Optimization</span></li>
                            <li className="flex items-center space-x-3"><ShieldCheck className="w-4 h-4 text-secondary" /> <span>Real-Time ETA Engine</span></li>
                            <li className="flex items-center space-x-3"><ShieldCheck className="w-4 h-4 text-secondary" /> <span>Full Liability Shield</span></li>
                        </ul>
                    </div>
                    <div className="pt-8">
                        <Link to="/quote">
                            <Button variant="primary" size="lg" className="px-10 py-5 rounded-full shadow-2xl shadow-primary/20 uppercase tracking-widest">Architect This Solution</Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Image Area */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className={`relative group ${!isEven ? 'lg:order-1' : ''}`}
                >
                    <div className="absolute -inset-4 bg-secondary/10 rounded-[60px] transform rotate-3" />
                    <div className="absolute -inset-4 bg-primary/5 rounded-[60px] transform -rotate-2" />
                    <img
                        src={service.image}
                        alt={service.title}
                        className="relative rounded-[50px] shadow-premium object-cover aspect-video lg:aspect-square w-full border-8 border-white group-hover:-translate-y-4 group-hover:translate-x-4 transition-transform duration-700"
                    />
                </motion.div>
            </div>
        </Section>
    );
};

const Services = () => {
    const serviceList = [
        {
            title: 'Air Freight',
            description: 'Expedited shipping for time-sensitive cargo.',
            details: 'Apex Priority Air provides time-defined delivery windows across over 2,000 global terminals. From dedicated charters to express consolidation, we optimize every altitude.',
            image: '/images/air-freight.png',
            icon: Plane
        },
        {
            title: 'Ocean Freight',
            description: 'Cost-effective global shipping.',
            details: 'Managing 500,000+ containers annually. Our ocean desk coordinates LCL, FCL, and oversized project cargo with precision vessel-bridging technology.',
            image: '/images/ocean-freight.png',
            icon: Ship
        },
        {
            title: 'Road Transport',
            description: 'Door-to-door trucking solutions.',
            details: 'A fleet of 5,000+ GPS-tracked trailers. Whether it is domestic last-mile or cross-border heavy hauling, we define the route through intelligence.',
            image: '/images/road-transport.png',
            icon: Truck
        },
        {
            title: 'Warehousing',
            description: 'State-of-the-art storage facilities.',
            details: '3.5 Million sq.ft of automated storage. Our climate-controlled networks integrated with AI inventory management provide full stock visibility 24/7.',
            image: '/images/warehousing.png',
            icon: Warehouse
        },
        {
            title: 'Customs Clearance',
            description: 'Hassle-free documentation handling.',
            details: 'Navigating the intricate landscape of international trade. Our certified brokers manage duty optimization, EORI, and FTA documentation at every border.',
            image: '/images/customs-clearance.png',
            icon: FileCheck
        }
    ];

    return (
        <div className="pb-40">
            {/* Hero */}
            <div className="relative h-[60vh] min-h-[500px] flex items-center bg-primary overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600"
                        alt="Cargo plane"
                        className="w-full h-full object-cover opacity-30 grayscale saturate-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary" />
                </div>
                <div className="container-custom relative z-10 text-center space-y-6">
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-secondary font-black uppercase tracking-[0.3em] text-sm"
                    >
                        Strategic Delivery Network
                    </motion.p>
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter italic leading-none"
                    >
                        Our Logistics Services.
                    </motion.h1>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="inline-block"
                    >
                        <div className="h-2 w-24 bg-secondary mx-auto rounded-full" />
                    </motion.div>
                </div>
            </div>

            <div className="pt-20">
                {serviceList.map((service, idx) => (
                    <ServiceRow key={idx} service={service} index={idx} />
                ))}
            </div>

            {/* Global Reach Callout */}
            <Section className="py-0">
                <div className="bg-primary rounded-[60px] p-20 text-center text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/10 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-105 pointer-events-none" />
                    <div className="max-w-2xl mx-auto space-y-10 relative z-10">
                        <div className="inline-block relative">
                            <div className="absolute -inset-4 bg-secondary rounded-full blur-2xl opacity-30 animate-pulse" />
                            <Globe className="relative w-16 h-16 text-secondary mb-4 mx-auto" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none italic">Unrivaled Infrastructure.</h2>
                        <p className="text-xl text-gray-400 font-light leading-relaxed italic">Managing cargo to over 220 countries with a physical presence at every major trade gate.</p>
                        <Link to="/contact">
                            <Button variant="secondary" size="lg" className="rounded-full shadow-xl shadow-secondary/20 py-5 px-12 text-primary uppercase font-bold tracking-widest">Connect With a Specialist</Button>
                        </Link>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Services;
