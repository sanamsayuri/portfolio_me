'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function FloatingNav() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed left-1/2 top-4 z-50 w-[min(920px,calc(100%-1.5rem))] -translate-x-1/2"
    >
      <div className="flex items-center justify-between gap-3 rounded-[22px] border border-border bg-surface px-3 py-2 shadow-[0_18px_60px_rgba(0,0,0,0.20)] dark:shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        <a
          href="#home"
          className="rounded-2xl px-3 py-2 text-sm font-semibold tracking-tight text-foreground/90 transition hover:bg-surface-2"
        >
          Sonam
        </a>

        <nav className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-2xl px-3 py-2 text-sm text-foreground/80 transition hover:bg-surface-2 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:hello@example.com"
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface text-foreground/80 transition hover:bg-surface-2 hover:text-foreground"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface text-foreground/80 transition hover:bg-surface-2 hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-surface text-foreground/80 transition hover:bg-surface-2 hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </motion.div>
  );
}

