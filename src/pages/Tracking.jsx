import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Search, CheckCircle, Clock, MapPin, ArrowRight, ShieldCheck, Plane } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const TrackingStep = ({ title, completed, active, last }) => (
    <div className={`relative flex items-start space-x-10 pl-12 ${!last ? 'pb-16' : ''}`}>
        {!last && <div className={`absolute top-0 left-[18px] w-1 h-full bg-slate-100 transition-colors duration-500 overflow-hidden`}>
            {completed && <div className="absolute top-0 left-0 w-full h-full bg-green-500 scale-y-100 origin-top transition-transform duration-700 delay-300" />}
        </div>}

        <div className={`absolute top-0 left-0 w-10 h-10 rounded-full flex items-center justify-center transform transition-all duration-500 ring-4 ${completed ? 'bg-green-500 text-white ring-green-100 scale-110 shadow-lg' :
            (active ? 'bg-secondary text-primary ring-secondary/20 animate-pulse-slow scale-125 shadow-xl' : 'bg-slate-100 text-gray-300 ring-slate-50')
            }`}>
            {completed ? <CheckCircle className="w-5 h-5" /> : (active ? <Clock className="w-6 h-6" /> : <Package className="w-5 h-5" />)}
        </div>

        <div className="space-y-2">
            <h4 className={`text-2xl font-black uppercase tracking-tighter italic ${active || completed ? 'text-primary' : 'text-gray-300'}`}>
                {title}
            </h4>
            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">
                {completed ? 'Status Confirmed' : (active ? 'Currently Active' : 'Pending Milestone')}
            </p>
        </div>
    </div>
);

const Tracking = () => {
    const [trackingId, setTrackingId] = useState('');
    const [showStatus, setShowStatus] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleTrack = (e) => {
        e.preventDefault();
        if (!trackingId) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setShowStatus(true);
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center bg-gradient-to-br from-primary via-primary-dark to-primary overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(242,169,0,0.2),transparent)] opacity-50" />
                <div className="container-custom relative z-10 text-center space-y-6">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-white uppercase tracking-tight italic leading-[0.9]"
                    >
                        Track Your <span className="text-secondary">Shipment.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        className="h-1 w-48 bg-secondary mx-auto origin-center rounded-full"
                    />
                </div>
            </div>

            <Section className="py-24 max-w-4xl mx-auto">
                {/* Search Input */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-50 mb-20 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                    <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-6">
                        <div className="relative flex-grow group">
                            <input
                                type="text"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                placeholder="Enter Tracking ID (e.g., APEX-8859)"
                                className="w-full bg-slate-50 px-10 py-5 rounded-[25px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-tight focus:outline-none focus:border-secondary focus:bg-white"
                            />
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-secondary group-focus-within:scale-110 transition-all duration-300" />
                        </div>
                        <Button
                            type="submit"
                            variant="secondary"
                            size="lg"
                            className="md:w-60 shadow-xl shadow-secondary/30 uppercase tracking-[0.2em] font-black text-primary"
                            disabled={loading}
                        >
                            {loading ? 'Accessing Hub...' : 'Track Now'}
                        </Button>
                    </form>
                    {loading && <div className="absolute bottom-0 left-0 h-1 bg-secondary w-0 animate-[loading_1.5s_linear_infinite]" />}
                </motion.div>

                {/* Status Display Area */}
                <AnimatePresence mode="wait">
                    {showStatus && !loading && (
                        <motion.div
                            key="result"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-12"
                        >
                            {/* Detailed Card */}
                            <div className="bg-primary p-12 rounded-[50px] shadow-2xl text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 text-center md:text-left">
                                <div className="absolute top-0 left-12 w-1 h-full bg-secondary/10 skew-x-12 transform origin-top pointer-events-none" />
                                <div className="relative z-10 space-y-4">
                                    <span className="text-secondary font-black uppercase tracking-widest text-[10px] bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20 italic">Live Tracking Active</span>
                                    <h2 className="text-3xl font-black uppercase tracking-tighter">{trackingId}</h2>
                                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 pt-2">
                                        <div className="flex items-center space-x-2 text-gray-400">
                                            <MapPin className="w-4 h-4 text-secondary" />
                                            <span className="font-bold uppercase tracking-widest text-[10px]">Guangzhou HUB</span>
                                        </div>
                                        <div className="flex items-center space-x-2 text-gray-400">
                                            <ShieldCheck className="w-4 h-4 text-secondary" />
                                            <span className="font-bold uppercase tracking-widest text-[10px]">Vault Secured</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative z-10 text-center">
                                    <span className="block text-secondary font-black text-xs uppercase tracking-widest mb-2">Estimated Arrival</span>
                                    <p className="text-4xl font-black italic uppercase leading-none tracking-tighter">Oct 24, 2026</p>
                                </div>
                            </div>

                            {/* Status Timeline */}
                            <div className="bg-white p-16 rounded-[60px] shadow-premium border border-slate-50">
                                <div className="mb-16">
                                    <h3 className="text-4xl font-black text-primary uppercase tracking-tighter italic">Shipment Progress</h3>
                                    <div className="h-1.5 w-24 bg-secondary mt-4 rounded-full" />
                                </div>
                                <div className="space-y-0">
                                    <TrackingStep title="Order Placed" completed={true} />
                                    <TrackingStep title="Dispatched" completed={true} />
                                    <TrackingStep title="In Transit" active={true} />
                                    <TrackingStep title="Delivered" last={true} />
                                </div>
                            </div>

                            {/* Map Placeholder Area */}
                            <div className="h-96 bg-slate-50 rounded-[60px] relative overflow-hidden group shadow-inner border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600"
                                    alt="Route map"
                                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60"
                                />
                                <div className="absolute inset-0 bg-primary/20 pointer-events-none" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="relative">
                                        <div className="absolute -inset-8 bg-secondary rounded-full animate-ping opacity-30" />
                                        <div className="absolute -inset-4 bg-secondary rounded-full blur-xl opacity-60" />
                                        <div className="relative w-12 h-12 bg-primary p-3 rounded-full shadow-2xl border-4 border-secondary text-secondary">
                                            <Plane className="w-full h-full" />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-10 py-3 rounded-full shadow-xl border border-white flex items-center space-x-4">
                                    <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">Live Location: Trans-Pacific Terminal D-8</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Section>

            <style>{`
        @keyframes loading {
          from { width: 0%; left: 0%; }
          to { width: 100%; left: 0%; }
        }
      `}</style>
        </div>
    );
};

export default Tracking;
