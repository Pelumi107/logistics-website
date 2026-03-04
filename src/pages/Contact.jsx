import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const ContactCard = ({ icon: Icon, title, value, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-10 rounded-[40px] shadow-premium border border-slate-50 flex items-start space-x-8 group hover:border-secondary transition-all"
    >
        <div className="bg-slate-50 p-4 rounded-2xl group-hover:bg-secondary group-hover:text-primary transition-colors">
            <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
        </div>
        <div className="space-y-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">{title}</h4>
            <p className="text-xl font-black text-primary leading-tight">{value}</p>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{desc}</p>
        </div>
    </motion.div>
);

const Contact = () => {
    return (
        <div className="min-h-screen bg-slate-50 py-24">
            <Section className="py-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">

                    {/* Form Side */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="space-y-12"
                    >
                        <div className="space-y-4">
                            <span className="bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-md">Support Desk</span>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-primary uppercase tracking-tight italic leading-[0.9] text-balance">Connect With <br /> <span className="text-secondary">Apex.</span></h1>
                            <p className="text-2xl text-gray-400 font-light italic leading-relaxed max-w-xl">
                                Our global operations bridge continents. Architect your next logistical operation with our experts.
                            </p>
                        </div>

                        <form className="bg-white p-12 md:p-16 rounded-[60px] shadow-2xl border-b-8 border-secondary relative overflow-hidden space-y-10 group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 ml-4 font-bold">Authorized Name</label>
                                    <input className="w-full bg-slate-50 px-8 py-4 rounded-[25px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-tight focus:outline-none focus:border-secondary focus:bg-white" placeholder="Mr. / Ms. ..." />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 ml-4 font-bold">Secure Email</label>
                                    <input className="w-full bg-slate-50 px-8 py-4 rounded-[25px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-tight focus:outline-none focus:border-secondary focus:bg-white" placeholder="you@company.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 ml-4 font-bold">Message Manifest</label>
                                <textarea rows="6" className="w-full bg-slate-50 px-8 py-4 rounded-[30px] border-2 border-transparent transition-all font-black text-primary tracking-widest placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-tight focus:outline-none focus:border-secondary focus:bg-white" placeholder="Describe the logistical challenge we are solving..."></textarea>
                            </div>
                            <Button size="lg" className="w-full py-6 rounded-[30px] group shadow-2xl shadow-primary/20 uppercase tracking-[0.2em] font-black italic">
                                Transmit Message <Send className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </Button>
                        </form>
                    </motion.div>

                    {/* Info Side */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="space-y-12 px-6 md:px-0"
                    >
                        <div className="grid grid-cols-1 gap-8">
                            <ContactCard
                                icon={MapPin}
                                title="Global Headquarters"
                                value="123 Logistics Blvd, New York, NY."
                                desc="A-Grade Operations Tower"
                            />
                            <ContactCard
                                icon={Phone}
                                title="Direct Priority Line"
                                value="+1 (800) 555-0199"
                                desc="Standard International Rates"
                            />
                            <ContactCard
                                icon={Mail}
                                title="Secure Correspondence"
                                value="support@apexlogistics.com"
                                desc="Encrypted Support Channel"
                            />
                            <ContactCard
                                icon={Clock}
                                title="Response Time Index"
                                value="Mon-Fri, 09:00 - 18:00 EST"
                                desc="Human-Managed Customer Care"
                            />
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-96 bg-primary rounded-[60px] overflow-hidden relative shadow-2xl border-8 border-white group">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
                                alt="Headquarters building"
                                className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/30" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative">
                                    <div className="absolute -inset-8 bg-secondary rounded-full animate-ping opacity-30" />
                                    <div className="bg-white p-6 rounded-full shadow-2xl relative">
                                        <MapPin className="w-10 h-10 text-secondary" />
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-md p-6 rounded-[30px] border border-white/20 text-white text-xs font-black uppercase tracking-widest text-center shadow-2xl">
                                Real-Time Satellite Feed of HQ Operation Center
                            </div>
                        </div>

                        {/* Instant Support Callout */}
                        <div className="bg-primary p-12 rounded-[60px] shadow-2xl text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 text-center md:text-left group">
                            <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 -skew-x-12 transform origin-top-right transition-transform group-hover:scale-110 pointer-events-none" />
                            <div className="relative z-10 space-y-4">
                                <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">Instant Support?</h3>
                                <p className="text-gray-400 font-light italic text-sm">Chat with a live logistics architect now.</p>
                            </div>
                            <Button variant="secondary" size="lg" className="rounded-full shadow-2xl shadow-secondary/20 px-10 py-5 text-primary group-hover:scale-110 transition-transform">
                                <MessageSquare className="mr-3 w-6 h-6" /> Live Command
                            </Button>
                        </div>
                    </motion.div>

                </div>
            </Section>
        </div>
    );
};

export default Contact;
