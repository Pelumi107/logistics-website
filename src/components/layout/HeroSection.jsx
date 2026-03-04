import React from 'react';
import { motion } from 'framer-motion';
import Container from '../common/Container';
import Button from '../common/Button';

const HeroSection = ({
    title,
    subtitle,
    image,
    ctaText,
    ctaLink,
    secondaryCtaText,
    secondaryCtaLink,
    children
}) => {
    return (
        <div className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-primary">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={image}
                    alt="Hero background"
                    className="w-full h-full object-cover opacity-40 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
            </div>

            <Container className="relative z-10 text-white">
                <div className="max-w-3xl">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-7xl font-black mb-6 leading-[1.1]"
                    >
                        {title}
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed font-light"
                    >
                        {subtitle}
                    </motion.p>
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12"
                    >
                        {ctaText && (
                            <a href={ctaLink || '#'}>
                                <Button variant="primary" size="lg" className="w-full sm:w-auto uppercase tracking-widest">{ctaText}</Button>
                            </a>
                        )}
                        {secondaryCtaText && (
                            <a href={secondaryCtaLink || '#'}>
                                <Button variant="outline" size="lg" className="w-full sm:w-auto uppercase tracking-widest border-white text-white hover:bg-white hover:text-primary">{secondaryCtaText}</Button>
                            </a>
                        )}
                    </motion.div>
                    {children}
                </div>
            </Container>

            {/* Decorative element */}
            <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-secondary/10 skew-x-12 transform origin-bottom-right pointer-events-none" />
        </div>
    );
};

export default HeroSection;
