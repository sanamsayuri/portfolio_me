'use client';

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <div className="text-center md:text-left mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{title}</h2>
            {subtitle && <p className="text-xl text-muted text-balance max-w-2xl">{subtitle}</p>}
        </div>
    );
}
