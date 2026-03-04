import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ServiceCard = ({
    id,
    title,
    description,
    image,
    icon: Icon
}) => {
    return (
        <motion.div
            whileHover={{ y: -8, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
            className="bg-white rounded-lg overflow-hidden shadow-premium group"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-secondary p-2 rounded-full shadow-lg">
                    {Icon && <Icon className="w-5 h-5 text-primary" />}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-2">
                    {description}
                </p>
                <NavLink
                    to={`/services#${id}`}
                    className="inline-flex items-center text-primary font-bold hover:text-secondary group/link"
                >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </NavLink>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
