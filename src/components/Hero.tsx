'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px] dark:bg-accent/10 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl max-auto z-10"
            >
                <span className="text-sm md:text-base font-medium tracking-wider text-muted uppercase mb-4 block">
                    Portfolio
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-balance">
                    Building Modern Websites & Mobile Apps That Solve Real Problems.
                </h1>

                <p className="text-xl md:text-2xl text-muted text-balance mb-12 max-w-2xl mx-auto font-light">
                    I&apos;m <span className="text-foreground font-medium">Sonam</span> — a Website and Mobile App Developer and Tech Solution Provider helping businesses build scalable digital solutions.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#projects" className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform w-full sm:w-auto text-lg">
                        View Projects
                    </a>
                    <a href="#contact" className="px-8 py-4 rounded-full glass hover:bg-white/90 dark:hover:bg-white/10 transition-colors hover:scale-105 duration-300 w-full sm:w-auto text-lg">
                        Contact Me
                    </a>
                </div>
            </motion.div>

            {/* Scroll indicator down bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-foreground/50 to-transparent relative overflow-hidden">
                    <motion.div
                        animate={{ top: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute left-0 w-full h-1/2 bg-foreground"
                    />
                </div>
            </motion.div>
        </section>
    );
}
