'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

const techStack = [
    "React", "Next.js", "TypeScript", "Tailwind CSS",
    "Node.js", "Python", "Java", "PostgreSQL",
    "Git", "Docker", "Linux", "Figma"
];

export default function TechStack() {
    return (
        <section className="py-24 px-6 md:px-12 bg-background overflow-hidden relative border-y border-border">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-16 text-balance">
                    Powered by modern technologies.
                </h2>

                {/* Infinite Marquee effect for tech stack */}
                <div className="relative flex overflow-x-hidden">
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                        className="flex whitespace-nowrap gap-4 md:gap-8 px-4"
                    >
                        {[...techStack, ...techStack, ...techStack].map((tech, idx) => (
                            <div
                                key={idx}
                                className="px-8 py-4 rounded-full border border-border bg-secondary dark:bg-[#151516] text-foreground font-medium text-lg uppercase tracking-wider backdrop-blur-md hover:bg-foreground hover:text-background transition-colors cursor-default"
                            >
                                {tech}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
