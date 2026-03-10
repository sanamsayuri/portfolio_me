'use client';

import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

const skillsCategories = [
    {
        category: "Frontend",
        skills: ["HTML5", "CSS3 / Tailwind", "JavaScript / TypeScript", "React", "Next.js"],
    },
    {
        category: "Backend",
        skills: ["Java", "Python", "Node.js", "Express"],
    },
    {
        category: "Databases",
        skills: ["SQL", "PostgreSQL", "MongoDB"],
    },
    {
        category: "Tools & Infrastructure",
        skills: ["Linux", "Git / GitHub", "Cloud Services", "Automation", "CI/CD"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading
                title="Skills & Expertise"
                subtitle="A comprehensive toolkit for building robust digital solutions from end to end."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                {skillsCategories.map((group, groupIdx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
                        key={groupIdx}
                        className="p-8 rounded-[2rem] bg-secondary dark:bg-[#151516] flex flex-col"
                    >
                        <h3 className="text-xl font-semibold mb-6 tracking-tight text-foreground border-b border-border pb-4">
                            {group.category}
                        </h3>
                        <ul className="space-y-4 flex-1">
                            {group.skills.map((skill, skillIdx) => (
                                <li key={skillIdx} className="flex items-center space-x-3 group">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-150 transition-transform" />
                                    <span className="text-muted group-hover:text-foreground transition-colors font-medium">
                                        {skill}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
