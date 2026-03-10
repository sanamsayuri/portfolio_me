'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section id="contact" className="py-32 px-6 md:px-12 bg-secondary dark:bg-[#111111]">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="p-10 md:p-16 rounded-[3rem] glass-card"
                >
                    <SectionHeading
                        title="Get in Touch"
                        subtitle="Let&apos;s build something great together. Whether you have a specific project in mind or just want to explore possibilities."
                    />

                    <form className="mt-12 space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground ml-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full h-14 px-6 rounded-2xl bg-white/50 dark:bg-black/50 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-foreground ml-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full h-14 px-6 rounded-2xl bg-white/50 dark:bg-black/50 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all"
                                    placeholder="hello@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-foreground ml-2">Message</label>
                            <textarea
                                id="message"
                                rows={5}
                                className="w-full p-6 rounded-2xl bg-white/50 dark:bg-black/50 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all resize-none"
                                placeholder="Tell me about your project..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full md:w-auto px-10 py-5 rounded-full bg-foreground text-background font-medium hover:scale-[1.02] transition-transform text-lg mt-4"
                        >
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
