import FloatingNav from '@/components/FloatingNav';
import ProjectsCard from '@/components/Projects';
import BentoCard from '@/components/bento/BentoCard';
import {
  AboutCard,
  CertificationsCard,
  ContactCard,
  ExperienceCard,
  HeroCard,
  StatsCard,
  TechStackCard,
} from '@/components/bento/cards';

export default function Home() {
  return (
    <main className="min-h-screen">
      <FloatingNav />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(110,231,255,0.18),transparent_60%)] blur-2xl" />
          <div className="absolute -left-24 top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.18),transparent_62%)] blur-2xl" />
          <div className="absolute -right-28 top-72 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_60%)] blur-2xl" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <BentoCard id="home" className="md:col-span-7">
            <HeroCard />
          </BentoCard>

          <BentoCard className="md:col-span-5">
            <AboutCard />
          </BentoCard>

          <BentoCard className="md:col-span-4">
            <TechStackCard />
          </BentoCard>

          <BentoCard id="experience" className="md:col-span-4">
            <ExperienceCard />
          </BentoCard>

          <BentoCard className="md:col-span-4">
            <CertificationsCard />
          </BentoCard>

          <BentoCard id="projects" className="md:col-span-8">
            <ProjectsCard />
          </BentoCard>

          <BentoCard className="md:col-span-4">
            <StatsCard />
          </BentoCard>

          <BentoCard id="contact" className="md:col-span-12">
            <ContactCard />
          </BentoCard>
        </div>
      </div>
    </main>
  );
}
