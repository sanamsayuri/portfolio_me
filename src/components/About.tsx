'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="py-24 px-6 md:px-12 lg:px-24 bg-secondary dark:bg-[#111111]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2"
                >
                    <SectionHeading
                        title="About Me"
                        subtitle="I build digital experiences that combine innovative design with robust engineering."
                    />
                    <div className="text-lg text-muted space-y-6 text-balance">
                        <p>
                            With a background in Information Technology and experience in application support engineering, I specialize in building modern websites, scalable applications, and technology solutions that help businesses grow.
                        </p>
                        <p>
                            My approach to development mirrors the philosophy of the world&apos;s leading tech companies: focusing on the user, prioritizing clean aesthetics, and ensuring technical excellence under the hood.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-bold text-xl mb-2 text-foreground">Web Development</h4>
                            <p className="text-sm text-muted">React, Next.js, Modern CSS</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl mb-2 text-foreground">Mobile Apps</h4>
                            <p className="text-sm text-muted">Cross-platform & Native architectures</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl mb-2 text-foreground">Technical Support</h4>
                            <p className="text-sm text-muted">System stability & troubleshooting</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl mb-2 text-foreground">Problem Solving</h4>
                            <p className="text-sm text-muted">Scalable technology solutions</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full md:w-1/2 aspect-square md:aspect-[4/5] rounded-[2rem] bg-gradient-to-tr from-accent/20 to-foreground/5 dark:mix-blend-lighten flex items-center justify-center p-4 relative overflow-hidden glass-card"
                >
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent z-10" />
                    <div className="w-full h-full rounded-2xl border border-white/20 dark:border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-xl z-0 overflow-hidden relative group">
                        <Image
                            src="/profile.png"
                            alt="Profile"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
