import { motion } from 'framer-motion';
import { Copy, Download, Eye, Moon, Search, ShieldCheck } from 'lucide-react';
import Section from '../../../components/common/Section';

const FEATURES = [
  {
    icon: Copy,
    title: 'Copy-paste YAML',
    description:
      'Every component ships as clean Power Apps YAML. Copy it and paste straight into Studio.',
  },
  {
    icon: Eye,
    title: 'Live previews',
    description: 'See exactly what a component looks like before you add it to your app.',
  },
  {
    icon: Download,
    title: 'Downloadable assets',
    description: 'Icons, images and media bundles come packaged with each component.',
  },
  {
    icon: Search,
    title: 'Instant search',
    description: 'Fuzzy search across titles, tags and categories — press Ctrl+K anywhere.',
  },
  {
    icon: ShieldCheck,
    title: 'Production quality',
    description: 'Named controls, consistent theming and accessibility baked into every snippet.',
  },
  {
    icon: Moon,
    title: 'Dark mode ready',
    description: 'Browse comfortably day or night. Your preference is remembered.',
  },
];

/** "Why PowerKit" feature grid with staggered reveal. */
export default function FeaturesSection() {
  return (
    <Section
      eyebrow="Why PowerKit"
      title="Everything you need to ship faster"
      subtitle="A complete workflow for reusable Power Apps components — from discovery to paste."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-border bg-surface p-7 shadow-soft transition-shadow hover:shadow-card"
          >
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
              <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold text-text">{feature.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
