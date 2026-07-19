import { motion } from 'framer-motion';
import { Search, Copy, Rocket } from 'lucide-react';
import Section from '../../../components/common/Section';

const STEPS = [
  {
    icon: Search,
    title: 'Find a component',
    description: 'Search or browse by category to find the building block you need.',
  },
  {
    icon: Copy,
    title: 'Copy the YAML',
    description: 'One click copies clean, production-ready YAML to your clipboard.',
  },
  {
    icon: Rocket,
    title: 'Paste into Studio',
    description: 'Paste into the Power Apps Studio tree view — done. Assets download alongside.',
  },
];

/** Three-step "how it works" strip with connecting line on desktop. */
export default function HowItWorksSection() {
  return (
    <Section
      className="bg-surface"
      eyebrow="How it works"
      title="From browse to build in three steps"
      subtitle="No installs, no packages, no build pipeline — just YAML that pastes cleanly."
    >
      <div className="relative grid gap-10 md:grid-cols-3">
        {/* Connector line (desktop only) */}
        <div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-border md:block"
        />
        {STEPS.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: index * 0.12 }}
            className="relative flex flex-col items-center text-center"
          >
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-card">
              <step.icon className="h-7 w-7 text-white" aria-hidden="true" />
            </span>
            <span className="mt-5 text-sm font-semibold uppercase tracking-widest text-primary">
              Step {index + 1}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-text">{step.title}</h3>
            <p className="mt-2 max-w-xs leading-relaxed text-muted">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
