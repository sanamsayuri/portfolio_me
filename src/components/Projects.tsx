'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projects = [
    {
        title: "Portfolio Website",
        description: "Bento grid layout, theme toggle, and glassy micro-interactions built for a premium feel.",
        tech: ["Next.js", "Tailwind", "Framer Motion"],
        imageGradient: "from-blue-500 to-cyan-400",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072&ixlib=rb-4.0.3",
    },
    {
        title: "Infrastructure Automation",
        description: "Automated environment provisioning and deployments with IaC and CI/CD pipelines.",
        tech: ["Terraform", "GitHub Actions", "Docker"],
        imageGradient: "from-purple-500 to-indigo-500",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1974&ixlib=rb-4.0.3",
    },
    {
        title: "Observability Setup",
        description: "Dashboards, alerts, and tracing for fast incident response and better SLOs.",
        tech: ["Prometheus", "Grafana", "OpenTelemetry"],
        imageGradient: "from-orange-400 to-rose-400",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015&ixlib=rb-4.0.3",
    },
    {
        title: "Backend Service",
        description: "Secure API with auth, background jobs, and database migrations built for maintainability.",
        tech: ["Node.js", "Postgres", "Docker"],
        imageGradient: "from-emerald-400 to-teal-500",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3",
    },
];

export default function ProjectsCard() {
    return (
        <div className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Projects</p>
                    <h2 className="mt-2 text-lg font-semibold tracking-tight">Featured work</h2>
                    <p className="mt-2 text-sm text-muted">
                        A few recent builds across cloud, DevOps, and product engineering.
                    </p>
                </div>

                <a
                    href="#contact"
                    className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-foreground/90 transition hover:bg-white/[0.06] sm:inline-flex"
                >
                    Request case study
                </a>
            </div>

            <div className="bento-scroll mt-5 grid max-h-[520px] grid-cols-1 gap-4 overflow-auto pr-1 md:grid-cols-2">
                {projects.map((project, index) => (
                    <motion.article
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-120px" }}
                        transition={{ duration: 0.45, delay: index * 0.06 }}
                        key={project.title}
                        className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_10px_28px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:bg-surface-2"
                    >
                        <div className={`relative aspect-[16/10] bg-gradient-to-br ${project.imageGradient}`}>
                            <Image
                                src={project.image}
                                alt={`${project.title} Preview`}
                                fill
                                className="object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-95"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        </div>

                        <div className="flex flex-1 flex-col gap-3 p-5">
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-semibold tracking-tight">{project.title}</h3>
                                <a
                                    href="#"
                                    className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface text-foreground/80 transition hover:bg-surface-2 hover:text-foreground"
                                    aria-label={`Open ${project.title}`}
                                >
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </div>

                            <p className="text-sm leading-relaxed text-muted">{project.description}</p>

                            <div className="mt-auto flex flex-wrap gap-2 pt-1">
                                {project.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full border border-border bg-surface px-3 py-1 text-[11px] text-muted"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    );
}
