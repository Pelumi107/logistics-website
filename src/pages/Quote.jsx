import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, PhoneCall, Mail, Globe, ArrowRight, Zap, Target, Box, Layers } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const InputField = ({ label, ...props }) => (
    <div className="space-y-2 group">
        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 ml-4 transition-colors group-focus-within:text-secondary group-focus-within:font-bold">{label}</label>
        <input
            className="w-full bg-slate-50 px-8 py-4 rounded-[25px] border-2 border-transparent focus:border-secondary transition-all font-black text-primary tracking-widest placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-tight focus:outline-none focus:bg-white"
            {...props}
        />
    </div>
);

const RadioGroup = ({ value, onChange }) => {
    const options = [
        { id: 'air', label: 'Air Freight', icon: Zap },
        { id: 'sea', label: 'Sea Freight', icon: Globe },
        { id: 'road', label: 'Road Transport', icon: Target },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {options.map((opt) => (
                <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange(opt.id)}
                    className={`flex items-center justify-center space-x-4 p-5 rounded-[25px] border-2 transition-all duration-300 font-bold uppercase tracking-widest text-xs ${value === opt.id ? 'border-secondary bg-secondary/5 text-primary' : 'border-slate-100 bg-white text-gray-400 hover:border-slate-200'
                        }`}
                >
                    <opt.icon className={`w-6 h-6 ${value === opt.id ? 'text-secondary' : 'text-gray-300'}`} />
                    <span>{opt.label}</span>
                </button>
            ))}
        </div>
    );
};

const Quote = () => {
    const [shippingType, setShippingType] = useState('air');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 py-20">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-16 rounded-[60px] shadow-2xl text-center max-w-2xl mx-10 border border-white"
                >
                    <div className="bg-green-100 p-8 rounded-full inline-block mb-10 ring-8 ring-green-50">
                        <ShieldCheck className="w-16 h-16 text-green-500" />
                    </div>
                    <h2 className="text-5xl font-black text-primary mb-6 uppercase tracking-tighter italic">Quote Transmitted!</h2>
                    <p className="text-xl text-gray-500 font-light leading-relaxed mb-12">
                        Your request has been received by our global operations center. A dedicated logistics expert will contact you within **15 minutes** with a customized logistics strategy.
                    </p>
                    <a href="/">
                        <Button variant="primary" size="lg" className="uppercase tracking-[0.2em] px-12 py-5 shadow-xl shadow-primary/20">Return to Dashboard</Button>
                    </a>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
            {/* Left side: Image & Info */}
            <div className="lg:w-1/2 relative min-h-[400px] lg:h-screen lg:sticky lg:top-0 bg-primary">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1600"
                        alt="Logistics team"
                        className="w-full h-full object-cover opacity-30 grayscale saturate-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                </div>
                <div className="relative z-10 flex flex-col justify-center h-full p-12 md:p-24 space-y-12">
                    <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-white uppercase tracking-tight italic leading-[0.9] text-balance">
                            Get a <span className="text-secondary">Competitive</span> Quote.
                        </h1>
                        <p className="text-lg md:text-xl xl:text-2xl text-gray-400 font-light italic leading-relaxed max-w-xl text-balance">
                            The world moves at our speed. Let us define the most efficient lane for your next operation.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10">
                        <div className="bg-white/5 backdrop-blur-md p-8 rounded-[40px] border border-white/10 space-y-4 shadow-xl">
                            <div className="bg-secondary p-3 rounded-2xl inline-block shadow-lg">
                                <PhoneCall className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Priority Support Desk</h4>
                                <p className="text-xl font-bold text-white">+1 (800) APEX-GLOBAL</p>
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-8 rounded-[40px] border border-white/10 space-y-4 shadow-xl">
                            <div className="bg-secondary p-3 rounded-2xl inline-block shadow-lg">
                                <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Direct Response Email</h4>
                                <p className="text-xl font-bold text-white">concierge@apex.com</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-10 left-10 md:left-24 right-10 flex items-center justify-between text-gray-500 font-black uppercase tracking-[0.2em] text-[10px]">
                    <span>Securing 220+ Countries</span>
                    <div className="h-0.5 w-12 bg-secondary/50 rounded-full" />
                    <span>24h Quote Turnaround Index</span>
                </div>
            </div>

            {/* Right side: Form */}
            <div className="lg:w-1/2 p-12 md:p-24 bg-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                <form onSubmit={handleSubmit} className="space-y-16">

                    {/* Header */}
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-primary uppercase tracking-tighter italic leading-none">1. Define Operation</h2>
                        <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        <p className="text-gray-400 italic pt-4">Select your primary mode of transit for this shipment.</p>
                        <RadioGroup value={shippingType} onChange={setShippingType} />
                    </div>

                    {/* Route Config */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-4xl font-black text-primary uppercase tracking-tighter italic leading-none">2. Route Configuration</h2>
                            <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                            <InputField label="Origin City" placeholder="Enter pickup location" required />
                            <InputField label="Destination City" placeholder="Enter delivery location" required />
                        </div>
                    </div>

                    {/* Specs */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-4xl font-black text-primary uppercase tracking-tighter italic leading-none">3. Operation Characteristics</h2>
                            <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                            <InputField label="Total Weight (KG)" placeholder="e.g., 500" required />
                            <InputField label="Dimensions (L x W x H)" placeholder="e.g., 120 x 80 x 100 CM" required />
                            <InputField label="Commodity Description" placeholder="e.g., Electronic Hardware" className="md:col-span-2" />
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-4xl font-black text-primary uppercase tracking-tighter italic leading-none">4. Authorized Contact</h2>
                            <div className="h-1.5 w-24 bg-secondary rounded-full" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                            <InputField label="Full Name" placeholder="Mr. / Ms. ..." required />
                            <InputField label="Business Email" type="email" placeholder="you@company.com" required />
                            <InputField label="Contact Phone" type="tel" placeholder="+1 (555) 000-0000" required />
                            <InputField label="Company Identity" placeholder="Global Corp" required />
                        </div>
                    </div>

                    <div className="pt-10">
                        <Button size="lg" className="w-full text-xl py-6 shadow-2xl shadow-primary/20 uppercase tracking-[0.2em] font-black italic rounded-[30px]" fullWidth>
                            Submit Request for Analysis <ArrowRight className="ml-4 w-6 h-6" />
                        </Button>
                        <p className="text-center text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-6 italic">
                            All quotes are generated based on current spot market index rates.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Quote;
