'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "Portfolio Website",
        description: "A premium, Apple-inspired personal portfolio designed to showcase projects and services with modern aesthetics and smooth animations.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
        imageGradient: "from-blue-500 to-cyan-400",
    },
    {
        title: "Chat Application",
        description: "Real-time communication app utilizing WebSocket protocols with secure authentication and modern UI.",
        tech: ["React", "Node.js", "Socket.io"],
        imageGradient: "from-purple-500 to-indigo-500",
    },
    {
        title: "Business Landing Page",
        description: "High-conversion landing page optimized for performance, SEO, and accessibility with CMS integration.",
        tech: ["HTML5", "Vanilla CSS", "JavaScript"],
        imageGradient: "from-orange-400 to-rose-400",
    },
    {
        title: "Automation Tool",
        description: "Internal business process automation scripts designed to enhance productivity and reduce manual data entry tasks.",
        tech: ["Python", "Pandas", "Selenium"],
        imageGradient: "from-emerald-400 to-teal-500",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 px-6 md:px-12 bg-secondary dark:bg-[#111111]">
            <div className="max-w-7xl mx-auto">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="A selection of recent work building digital products."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
                    {projects.map((project, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            key={index}
                            className="group flex flex-col rounded-[2.5rem] overflow-hidden bg-background border border-border shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            {/* Image Placeholder area */}
                            <div className={`w-full aspect-video bg-gradient-to-br ${project.imageGradient} relative overflow-hidden flex items-center justify-center p-8`}>
                                {/* Mock UI Element */}
                                <div className="w-full h-full bg-background/20 backdrop-blur-sm rounded-xl border border-white/30 shadow-2xl relative overflow-hidden transition-transform duration-700 group-hover:scale-[1.03] group-hover:-translate-y-2">
                                    <div className="h-6 w-full border-b border-white/20 flex px-3 items-center space-x-1.5 bg-black/10">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-400/80"></div>
                                    </div>
                                    <div className="flex-1 w-full bg-white/5 p-4 inset-x-0 absolute top-6 bottom-0 font-mono text-[10px] text-white/70 overflow-hidden break-words">
                                        {`// Mockup for ${project.title}\n`}
                                        {`const techStack = [${project.tech.map(t => `'${t}'`).join(', ')}];\n\n`}
                                        {`function init() {\n`}
                                        {`  console.log("Loading modules...");\n`}
                                        {`  renderUI();\n`}
                                        {`}`}
                                    </div>
                                </div>
                            </div>

                            <div className="p-10 flex-1 flex flex-col">
                                <h3 className="text-3xl font-bold tracking-tight mb-3 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-muted text-lg mb-8 flex-1 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary dark:bg-[#2c2c2e] text-foreground tracking-wide">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <a href="#" className="w-12 h-12 rounded-full bg-secondary dark:bg-[#2c2c2e] flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
