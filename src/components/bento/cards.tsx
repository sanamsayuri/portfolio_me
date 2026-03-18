'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Cloud,
  Cpu,
  Database,
  Github,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/cn';

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold tracking-tight text-foreground">{children}</h2>;
}

function CardKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
      {children}
    </p>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-3 py-1 text-xs font-medium text-foreground/90">
      {children}
    </span>
  );
}

function NeonButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
        variant === 'primary' &&
          'bg-gradient-to-b from-white/15 to-white/5 text-foreground shadow-[0_12px_30px_rgba(0,0,0,0.35)] ring-1 ring-white/10 hover:from-white/20 hover:to-white/10',
        variant === 'secondary' &&
          'bg-white/[0.04] text-foreground/90 ring-1 ring-white/10 hover:bg-white/[0.06]',
      )}
    >
      {children}
    </a>
  );
}

export function HeroCard() {
  return (
    <div className="flex h-full flex-col gap-5 sm:gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <CardKicker>Available for freelance</CardKicker>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Sonam <span className="text-foreground/60">—</span>{' '}
            <span className="bg-gradient-to-r from-cyan-200 via-cyan-300 to-violet-200 bg-clip-text text-transparent">
              Cloud &amp; DevOps Engineer
            </span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            I build reliable cloud infrastructure, automate delivery pipelines, and ship
            high-performance web apps with a clean, modern UX.
          </p>
        </div>

        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:h-16 sm:w-16">
          <Image
            src="/profile.png"
            alt="Profile avatar"
            fill
            sizes="(max-width: 768px) 56px, 64px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Pill>
          <Cloud className="h-3.5 w-3.5 text-cyan-200/90" />
          AWS / Azure
        </Pill>
        <Pill>
          <Layers className="h-3.5 w-3.5 text-cyan-200/90" />
          Kubernetes
        </Pill>
        <Pill>
          <Terminal className="h-3.5 w-3.5 text-cyan-200/90" />
          IaC + CI/CD
        </Pill>
        <Pill>
          <ShieldCheck className="h-3.5 w-3.5 text-cyan-200/90" />
          Security-minded
        </Pill>
      </div>

      <div className="mt-auto flex flex-col gap-3 sm:flex-row">
        <NeonButton href="#projects">
          View Projects <ArrowRight className="h-4 w-4" />
        </NeonButton>
        <NeonButton href="#contact" variant="secondary">
          Contact Me
        </NeonButton>
      </div>
    </div>
  );
}

export function AboutCard() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-2">
        <CardKicker>About</CardKicker>
        <CardTitle>Minimal, reliable, production-first.</CardTitle>
        <p className="text-sm leading-relaxed text-muted">
          I’m an IT professional focused on cloud platforms, DevOps automation, and backend
          systems. I care about fast feedback loops, observable services, and a premium
          frontend that stays lightweight.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          ['Cloud', 'VPC • IAM • Observability'],
          ['DevOps', 'Pipelines • GitOps • IaC'],
          ['Backend', 'APIs • Auth • Datastores'],
          ['Quality', 'SLOs • Monitoring • Runbooks'],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-3"
          >
            <div className="text-sm font-semibold tracking-tight">{k}</div>
            <div className="mt-1 text-xs text-muted">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-violet-400/10 p-4">
        <p className="text-xs text-muted">
          Currently exploring: platform engineering patterns, cost-aware architectures, and
          DX-focused internal tooling.
        </p>
      </div>
    </div>
  );
}

export function TechStackCard() {
  const items = [
    { label: 'AWS', icon: Cloud },
    { label: 'Docker', icon: Layers },
    { label: 'Kubernetes', icon: Cpu },
    { label: 'Linux', icon: Terminal },
    { label: 'CI/CD', icon: ShieldCheck },
    { label: 'Postgres', icon: Database },
  ];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-2">
        <CardKicker>Tech stack</CardKicker>
        <CardTitle>Tools I ship with</CardTitle>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((it) => (
          <motion.div
            key={it.label}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition"
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05]">
              <it.icon className="h-4 w-4 text-cyan-200/90" />
            </div>
            <div className="text-sm font-medium">{it.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        {['Terraform', 'Helm', 'Prometheus', 'Grafana', 'GitHub Actions', 'Argo CD'].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ExperienceCard() {
  const timeline = [
    {
      role: 'Cloud / DevOps Engineer',
      company: 'Company Name',
      time: '2024 — Present',
      points: ['CI/CD pipelines', 'K8s deployments', 'Monitoring + incident response'],
    },
    {
      role: 'Application Support Engineer',
      company: 'Company Name',
      time: '2022 — 2024',
      points: ['Production troubleshooting', 'Automation scripts', 'SLA improvements'],
    },
  ];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-2">
        <CardKicker>Experience</CardKicker>
        <CardTitle>Timeline</CardTitle>
      </div>

      <ol className="relative space-y-4">
        <div className="pointer-events-none absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-white/0 via-white/15 to-white/0" />
        {timeline.map((t) => (
          <li key={t.role} className="relative pl-10">
            <div className="absolute left-0 top-2 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-white/[0.06]">
              <div className="h-2 w-2 rounded-full bg-cyan-300/80" />
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-sm font-semibold tracking-tight">{t.role}</div>
                <div className="text-xs text-muted">{t.time}</div>
              </div>
              <div className="mt-0.5 text-xs text-foreground/70">{t.company}</div>
              <ul className="mt-2 grid gap-1 text-xs text-muted">
                {t.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CertificationsCard() {
  const certs = [
    { name: 'AWS Certified (placeholder)', year: '2025' },
    { name: 'Kubernetes (placeholder)', year: '2024' },
    { name: 'Linux / Networking (placeholder)', year: '2023' },
  ];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-2">
        <CardKicker>Certifications</CardKicker>
        <CardTitle>Achievements</CardTitle>
      </div>

      <div className="grid gap-3">
        {certs.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-3"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05]">
                <Award className="h-4 w-4 text-violet-200/90" />
              </div>
              <div>
                <div className="text-sm font-medium">{c.name}</div>
                <div className="text-xs text-muted">Credential</div>
              </div>
            </div>
            <div className="text-xs text-muted">{c.year}</div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-3">
        <div className="text-xs text-muted">
          Swap these placeholders for your real certs (AWS, Azure, CKA, etc.).
        </div>
      </div>
    </div>
  );
}

export function StatsCard() {
  const stats = [
    { k: 'Years', v: '3+' },
    { k: 'Projects', v: '12+' },
    { k: 'Uptime mindset', v: '24/7' },
  ];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-2">
        <CardKicker>Stats</CardKicker>
        <CardTitle>Fun signals</CardTitle>
      </div>

      <div className="grid gap-3">
        {stats.map((s) => (
          <div
            key={s.k}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.02] p-4"
          >
            <div className="text-xs text-muted">{s.k}</div>
            <div className="mt-1 text-2xl font-semibold tracking-tight">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-cyan-200/80" />
          Shipping is a team sport — reliability wins.
        </div>
      </div>
    </div>
  );
}

export function ContactCard() {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:items-center">
      <div className="space-y-2 md:col-span-7">
        <CardKicker>Contact</CardKicker>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Let’s build something that feels premium and runs like a machine.
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          Prefer email? That’s perfect. I can also connect on LinkedIn or share code on GitHub.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
        <NeonButton href="mailto:hello@example.com">
          <Mail className="h-4 w-4" /> Email me
        </NeonButton>

        <div className="flex items-center gap-2">
          <a
            href="#"
            aria-label="LinkedIn"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground/80 transition hover:bg-white/[0.06] hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground/80 transition hover:bg-white/[0.06] hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs text-muted md:text-right">
          <span className="font-medium text-foreground/80">Tip:</span> update `hello@example.com`
          and the social links in `ContactCard`.
        </div>
      </div>
    </div>
  );
}

