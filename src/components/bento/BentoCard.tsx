'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export default function BentoCard({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={cn(
        'group relative overflow-hidden rounded-[26px] border border-border bg-surface p-5 backdrop-blur-xl',
        'shadow-[0_10px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.45)]',
        'ring-1 ring-black/[0.04] dark:ring-white/[0.04] transition will-change-transform',
        'hover:bg-surface-2',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-2xl" />
        <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-violet-400/10 blur-2xl" />
      </div>

      <div className="relative">{children}</div>
    </motion.section>
  );
}

