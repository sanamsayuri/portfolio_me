'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';
import { Globe, Smartphone, ServerCog, Wrench } from 'lucide-react';

const services = [
    {
        title: "Website Development",
        description: "Custom modern websites using latest technologies tailored for scalable performance.",
        icon: <Globe className="w-8 h-8" />,
    },
    {
        title: "Mobile App Development",
        description: "High-performance Android and cross-platform applications built with precision.",
        icon: <Smartphone className="w-8 h-8" />,
    },
    {
        title: "Tech Solutions",
        description: "Helping businesses automate workflows and optimize their technology systems.",
        icon: <ServerCog className="w-8 h-8" />,
    },
    {
        title: "Technical Support",
        description: "Troubleshooting applications, systems, and robust infrastructure setups.",
        icon: <Wrench className="w-8 h-8" />,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    title="Services"
                    subtitle="End-to-end digital solutions designed to help your business thrive in the modern landscape."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                    {services.map((service, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index}
                            className="group p-10 rounded-[2rem] glass-card relative overflow-hidden transition-all duration-500 hover:-translate-y-2 dark:bg-[#151516]/60 border border-border"
                        >
                            <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-150 duration-700 ease-out" />

                            <div className="mb-8 w-16 h-16 rounded-2xl flex items-center justify-center text-foreground bg-secondary dark:bg-white/5 shadow-sm border border-black/5 dark:border-white/5">
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-semibold mb-4 tracking-tight">
                                {service.title}
                            </h3>

                            <p className="text-muted leading-relaxed text-lg max-w-[85%]">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
