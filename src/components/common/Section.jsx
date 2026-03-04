import React from 'react';
import { twMerge } from 'tailwind-merge';

const Section = ({ children, className, id, bg = 'white' }) => {
    const bgClasses = {
        white: 'bg-white',
        slate: 'bg-slate-50',
        primary: 'bg-primary text-white',
    };

    return (
        <section
            id={id}
            className={twMerge(
                'section-padding',
                bgClasses[bg] || '',
                className
            )}
        >
            <div className="container-custom">
                {children}
            </div>
        </section>
    );
};

export default Section;
